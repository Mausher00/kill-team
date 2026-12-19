"""Tablas de armas desde el texto maquetado (pdftotext -layout), respetando columnas."""
import re, json, sys, unicodedata

ROW = re.compile(r'^(\s*)(\S.*?)\s+(\d+)\s+(\d\s*\+)\s+(\d+\s*/\s*\d+|\*|-)\s*(.*)$')

def norm(s):
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFC', s)).strip().upper()

def parse(name, cards):
    lines = open(f'{name}.layout.txt', encoding='utf-8').read().split('\n')
    names = sorted([c['name'] for c in cards], key=len, reverse=True)
    out = {}
    i = 0
    while i < len(lines):
        L = lines[i]
        if 'NOMBRE' in L and re.search(r'ATA?Q', L) and 'DAÑO' in L:
            # ficha a la que pertenece: buscar hacia atrás
            prev = lines[max(0, i - 5):i]
            # solo las líneas de esta ficha (tras la línea de palabras clave de la anterior) y su columna izquierda
            k = max([n for n, x in enumerate(prev) if re.search(r'[A-ZÁÉÍÓÚ]+ ?, [A-ZÁÉÍÓÚ]', x)], default=-1)
            ctx = ' '.join(norm(re.split(r'\s{4,}', x.strip())[0]) for x in prev[k + 1:] if x.strip())
            hits = [(ctx.rfind(norm(n)), len(n), n) for n in names if norm(n) in ctx]
            owner = max(hits)[2] if hits else None
            if owner is None:
                # nombre partido en dos líneas: probar uniendo
                ctx2 = re.sub(r'\s+\d.*$', '', ctx)
                owner = next((n for n in names if all(w in ctx for w in norm(n).split())), None)
            rcol = L.find('REGLAS')
            ncol = L.find('NOMBRE')
            ws = []
            j = i + 1
            while j < len(lines):
                s = lines[j]
                if not s.strip(): break
                if len(s) - len(s.lstrip()) < max(ncol - 3, 2) and not ROW.match(s): break
                m = ROW.match(s)
                if m and m.group(3):
                    ws.append({'n': m.group(2).strip(), 'a': int(m.group(3)), 'i': m.group(4).replace(' ', ''),
                               'd': m.group(5).replace(' ', ''), 'r': m.group(6).strip()})
                elif ws:
                    st = len(s) - len(s.lstrip())
                    txt = s.strip()
                    # puede haber texto en ambas columnas: dividir por un hueco grande
                    parts = re.split(r'\s{3,}', txt)
                    if st >= rcol - 4:
                        ws[-1]['r'] = (ws[-1]['r'] + ' ' + txt).strip()
                    elif len(parts) >= 2:
                        ws[-1]['n'] += ' ' + parts[0]
                        ws[-1]['r'] = (ws[-1]['r'] + ' ' + ' '.join(parts[1:])).strip()
                    else:
                        ws[-1]['n'] += ' ' + txt
                else:
                    break
                j += 1
            if owner and owner not in out:
                for w in ws:
                    w['r'] = re.sub(r'\s+,', ',', w['r']).strip()
                    if w['r'] == '-': w['r'] = ''
                    w['n'] = re.sub(r'\s+', ' ', w['n'])
                out[owner] = ws
            i = j
        i += 1
    return out

if __name__ == '__main__':
    name = sys.argv[1]
    d = json.load(open(f'out/{name}.json'))
    res = parse(name, d['cards'])
    for c in d['cards']:
        new = res.get(c['name'])
        if new is None: print('!! sin tabla:', c['name']); continue
        old = [w['n'] for w in c['weapons']]
        nn = [w['n'] for w in new]
        if old != nn or len(new) != len(c['weapons']):
            print('~', c['name']); print('    antes:', old); print('    ahora:', nn)


# ── Lector por coordenadas (PyMuPDF): columnas de la cabecera de la tabla ──
def _wtxt(w): return w[4]

def parse_xy(name, cards):
    """Tablas de armas leyendo palabras con coordenadas. Más fiable que el texto maquetado
    cuando hay llamadas de nota (Rifle voltaico¹) o nombres en dos líneas."""
    import pymupdf as fitz
    doc = fitz.open(name + '.pdf')
    names = [c['name'] for c in cards]
    def owner_of(words, y_hdr):
        # cabecera de atributos (LPA) más cercana por encima de la tabla y nombre a su izquierda
        lpas = [w for w in words if w[4] == 'LPA' and w[1] < y_hdr]
        if not lpas: return None
        L = max(lpas, key=lambda w: w[1])
        cand = [w for w in words if w[2] < L[0] - 5 and L[1] - 14 < w[1] < L[1] + 26 and re.search(r'[A-ZÁÉÍÓÚÑ]', w[4])]
        txt = norm(' '.join(w[4] for w in sorted(cand, key=lambda w: (round(w[1]), w[0]))))
        txt = re.sub(r'[\d"+]+', ' ', txt); toks = set(txt.split())
        best = None
        for n in names:
            nt = set(norm(n).split())
            if nt and nt <= toks and (best is None or len(nt) > len(set(norm(best).split()))): best = n
        return best
    C = lambda w: (w[0] + w[2]) / 2
    out = {}
    for page in doc:
        words = page.get_text('words')
        heads = [w for w in words if w[4] == 'NOMBRE']
        for h in heads:
            row = [w for w in words if abs(w[1] - h[1]) < 3]
            def col(*keys):
                c = [w for w in row if w[4].rstrip('.') in keys]
                return c[0][0] if c else None
            xa, xi, xd, xr = col('ATAQ', 'ATQ', 'A', 'ATQ.'), col('IMP', 'IMP.'), col('DAÑO', 'D'), col('REGLAS')
            if None in (xa, xi, xd, xr): continue
            own = owner_of(words, h[1])
            if not own or own in out: continue
            # palabras bajo la cabecera, en la franja de la tabla
            below = sorted([w for w in words if w[1] > h[3] - 1 and w[0] >= h[0] - 8 and w[1] < h[3] + 170], key=lambda w: (w[1], w[0]))
            # filas: líneas con ATQ, IMP y DAÑO numéricos
            rows, last_y = [], h[3]
            ys = sorted({round(w[1], 1) for w in below})
            for y in ys:
                ln = [w for w in below if abs(w[1] - y) < 2.5]
                at = ' '.join(w[4] for w in ln if xa - 4 <= C(w) < xi - 4)
                im = ' '.join(w[4] for w in ln if xi - 4 <= C(w) < xd - 4)
                da = ' '.join(w[4] for w in ln if xd - 4 <= C(w) < xr - 4)
                if re.fullmatch(r'\d+', at) and re.fullmatch(r'\d\s*\+', im) and re.fullmatch(r'\d+\s*/\s*\d+|\*|-', da):
                    if rows and abs(rows[-1]['y'] - y) < 2.5: continue
                    if y - last_y > 30: break
                    rows.append({'y': y, 'a': int(at), 'i': im.replace(' ', ''), 'd': da.replace(' ', '')}); last_y = y
            if not rows: continue
            # cada palabra de nombre o reglas va a la fila más cercana en vertical (celdas de varias líneas)
            lim = rows[-1]['y'] + 12
            for r in rows: r['nw'], r['rw'] = [], []
            for w in below:
                if w[1] > lim or (xa - 4 <= C(w) < xr - 4): continue
                r = min(rows, key=lambda r: abs(r['y'] - w[1]))
                if abs(r['y'] - w[1]) > 12: continue
                (r['nw'] if C(w) < xa - 4 else r['rw']).append(w)
            def reading(ww):
                out, cl = [], []
                for w in sorted(ww, key=lambda w: w[1]):
                    if cl and abs(w[1] - cl[0][1]) > 2.5: out += sorted(cl, key=lambda w: w[0]); cl = []
                    cl.append(w)
                return ' '.join(w[4] for w in out + sorted(cl, key=lambda w: w[0]))
            ws = []
            for r in rows:
                ws.append({'n': reading(r['nw']), 'a': r['a'], 'i': r['i'], 'd': r['d'], 'r': reading(r['rw'])})
            ws = [w for w in ws if w['a'] is not None]
            for w in ws:
                w['n'] = re.sub(r'(?<=[a-záéíóúñ)])\d$', '', re.sub(r'\s+', ' ', w['n']).strip())   # llamada de nota
                w['r'] = re.sub(r'\s+,', ',', w['r']).strip()
                if w['r'] == '-': w['r'] = ''
            if ws: out[own] = ws
    return out

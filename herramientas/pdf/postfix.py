"""Retoques tras build.py sobre los js/data/<comando>.js regenerados.

Uso: python postfix.py archivo.js [...]   (lo llama actualizar.py)

1. Retratos: si la ficha apunta a un .jpg y existe el .webp, usa el .webp.
2. Agentes que falten en el PDF nuevo pero estaban en la versión anterior del
   archivo (git HEAD) se conservan tal cual (p. ej. el PDF español de la Mano del
   Arconte de oct. 2026 no trae la ficha del Archisibarita). Se avisa por pantalla.
3. Si la versión quedó vacía, se toma la fecha de la primera fe de erratas.
4. Correcciones a mano de parches.json: {"<archivo>.js": {"<id de agente>": {campo: valor}}}
   para fichas con maquetación que los extractores no leen bien.
"""
import os, re, subprocess, sys, json

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
MONTHS = 'Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre'

def op_blocks(src):
    i = src.find('  ops: [')
    if i < 0: return {}
    return {m.group(1): m.group(0) for m in re.finditer(r'\n    \{\n      id: "([^"]+)".*?\n    \},', src[i:], re.S)}

def fix(path):
    rel = os.path.relpath(path, ROOT).replace(os.sep, '/')
    src = open(path, encoding='utf-8').read()
    # 1. retratos
    def img(m):
        p = m.group(1)
        w = p[:-4] + '.webp'
        return f'img: "{w}"' if os.path.exists(os.path.join(ROOT, w)) else m.group(0)
    src = re.sub(r'img: "([^"]+\.jpg)"', img, src)
    # 2. agentes que desaparecen
    try:
        old = subprocess.run(['git', '-C', ROOT, 'show', 'HEAD:' + rel], capture_output=True, text=True, encoding='utf-8', check=True).stdout
    except Exception:
        old = ''
    if old:
        ob, nb = op_blocks(old), op_blocks(src)
        missing = [k for k in ob if k not in nb]
        if missing:
            i = src.index('  ops: [') + len('  ops: [')
            src = src[:i] + ''.join(ob[k] for k in missing) + src[i:]
            print(f'  {rel}: se conservan de la versión anterior: {", ".join(missing)}')
    # 3. versión vacía
    if re.search(r'\n  version: "",', src):
        m = re.search(rf'v: "[^"]*?\b({MONTHS}) (\d{{4}})', src)
        if m: src = src.replace('\n  version: "",', f'\n  version: "{m.group(1)} {m.group(2)}",', 1)
        else:
            sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
            from rosters import META
            dv = next((x.get('version') for x in META.values() if x['file'] == os.path.basename(path)), None)
            if dv: src = src.replace('\n  version: "",', f'\n  version: "{dv}",', 1)
    # 4. parches a mano
    pj = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'parches.json')
    patches = json.load(open(pj, encoding='utf-8')).get(os.path.basename(path), {}) if os.path.exists(pj) else {}
    blocks = op_blocks(src)
    for oid, fields in patches.items():
        b = blocks.get(oid)
        if not b: print(f'  parche sin agente {oid} en {rel}'); continue
        nb = b
        for k, v in fields.items():
            js = json.dumps(v, ensure_ascii=False)
            if isinstance(v, list):
                nb = re.sub(rf'\n      {k}: \[\n.*?\n      \],|\n      {k}: \[[^\n]*\],', lambda m: f'\n      {k}: ' + js + ',', nb, count=1, flags=re.S)
            else:
                nb = re.sub(rf'\n      {k}: [^\n]*,', lambda m: f'\n      {k}: ' + js + ',', nb, count=1)
        src = src.replace(b, nb)
    open(path, 'w', encoding='utf-8').write(src)

if __name__ == '__main__':
    for p in sys.argv[1:]: fix(p)

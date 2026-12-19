"""Comandos añadidos en diciembre de 2026 (PDF en español de Warhammer Community).
Metadatos y composición transcritos de la página «Selección de comando» de cada PDF.
Se fusionan con META y ROSTERS en rosters.py."""
from rosters import lo, each, E, EQUIP, META as _META, ROSTERS as _ROSTERS

def M(id, name, sub, icon, tags, source, desc, strip=None, types=None, version=None):
    d = dict(id=id, file=id + '.js', name=name, sub=sub, icon=icon, img=f'imagenes/{id}.webp',
             imgdir=id + '-img', tags=tags, source=source, desc=desc)
    if strip: d['strip'] = strip
    if types: d['types'] = types
    if version: d['version'] = version
    return d

META, ROSTERS = {}, {}

# ── Comando Clado de Batalla ──────────────────────────────────
META['battleclade'] = M('clado-batalla', 'Clado de Batalla', 'Adeptus Mechanicus', '⚙️', ['Imperium', 'Infiltración', 'Reconocimiento'],
    'Battleclade (ago. 2026)', 'Tecnoarqueólogos del Mechanicus al mando de servidores conectados por una red noosférica.',
    strip=[' DE CLADO DE BATALLA'])
ROSTERS['battleclade'] = {
  'archetypes': ['Infiltración', 'Reconocimiento'],
  'required': [{'type': 'TECNOARQUEÓLOGO', 'count': 1}, {'type': 'SUPERVISOR DE SERVIDORES', 'count': 1}],
  'pool': {'slots': 8, 'note': 'Salvo Servidores de combate, cada agente solo una vez. Hasta un Servidor de combate con rifle de fusión y hasta tres con cebador incendine.',
    'entries': [E('SERVIDOR AUTOTRANSMISOR'), E('SERVIDOR IRRUPTOR'),
      E('SERVIDOR DE COMBATE', 3, key='sc-incendine', label='Servidor de combate · cebador incendine'),
      E('SERVIDOR DE COMBATE', 1, key='sc-fusion', label='Servidor de combate · rifle de fusión'),
      E('SERVIDOR DE COMBATE', None, key='sc-phosphor', label='Servidor de combate · bláster phosphor'),
      E('SERVIDOR DE ARMAMENTO', key='sa-voltaico', label='Servidor de armamento · rifle voltaico pesado'),
      E('SERVIDOR DE ARMAMENTO', key='sa-bolter', label='Servidor de armamento · bólter pesado'),
      E('SERVIDOR TECNOMÉDICO')]},
  'equipment': EQUIP}

# ── Filos de Khaine ───────────────────────────────────────────
META['blades_of_khaine'] = M('filos-khaine', 'Filos de Khaine', 'Aeldari', '🗡️', ['Aeldari', 'Buscar y destruir'],
    'Blades of Khaine (abr. 2026)', 'Guerreros Aspecto de los templos Vengador Implacable, Espectro Aullante y Escorpión Asesino.')
ROSTERS['blades_of_khaine'] = {
  'archetypes': ['Buscar y destruir', 'Seguridad', 'Reconocimiento', 'Infiltración'],
  'required': [],
  'pool': {'slots': 8, 'note': '1 Exarca y 7 Combatientes. Arquetipo: Buscar y destruir o el de la Senda más común (Vengador Implacable: Seguridad; Espectro Aullante: Reconocimiento; Escorpión Asesino: Infiltración).',
    'entries': [
      E('EXARCA VENGADOR IMPLACABLE', section='Exarca (elige 1)', loadouts=lo('Catapulta shuriken; puños', 'Catapulta shuriken doble; culatas',
        *each(['Espada implacable', 'Arma de energía'], ['Pistola shuriken', 'Escudo iridiscente']))),
      E('EXARCA ESPECTRO AULLANTE', section='Exarca (elige 1)', loadouts=lo('Espadas gemelas', 'Pistola shuriken; ejecutora', 'Pistola shuriken; arma de energía',
        'Pistola shuriken; triskelión', 'Triskelión; arma de energía')),
      E('EXARCA ESCORPIÓN ASESINO', section='Exarca (elige 1)', loadouts=lo('Pistola shuriken; sable mordedor', 'Pistola shuriken; pinza de escorpión y espada sierra',
        'Pistolas shuriken dobles; espadas sierra dobles')),
      E('COMBATIENTE VENGADOR IMPLACABLE', None, section='Combatientes'), E('COMBATIENTE ESPECTRO AULLANTE', None, section='Combatientes'),
      E('COMBATIENTE ESCORPIÓN ASESINO', None, section='Combatientes')]},
  'constraints': [{'types': ['EXARCA VENGADOR IMPLACABLE', 'EXARCA ESPECTRO AULLANTE', 'EXARCA ESCORPIÓN ASESINO'], 'min': 1, 'max': 1, 'label': '1 Exarca', 'msg': 'Elige exactamente un Exarca.'}],
  'equipment': EQUIP}

# ── Ungidos ───────────────────────────────────────────────────
META['blooded'] = M('ungidos', 'Ungidos', 'Astra Militarum traidor', '🩸', ['Caos', 'Infiltración', 'Buscar y destruir'],
    'Blooded (oct. 2026)', 'Soldados traidores que se ganan el favor de los Dioses Oscuros con cada muerte, propia o ajena.',
    strip=[' TRAIDOR'])
ROSTERS['blooded'] = {
  'archetypes': ['Infiltración', 'Buscar y destruir'],
  'required': [{'type': 'CABECILLA', 'count': 1, 'loadouts': lo(*each(['Pistola automática', 'Pistola láser'], ['Espada sierra', 'Arma de energía']),
      'Pistola bólter; espada sierra', 'Bólter; bayoneta', 'Pistola de plasma; hoja improvisada')}],
  'pool': {'slots': 9, 'note': 'Salvo Soldados, cada agente solo una vez. Ejecutor y Ogrete cuentan como dos selecciones. Máximo tres Tiradores y Francotirador en total, y solo un arma de plasma.',
    'entries': [E('GRANADERO DE AZUFRE'), E('CARNICERO'), E('COMUNICADOR'), E('DESOLLADOR'), E('MATÓN'), E('LIMPIATRINCHERAS'), E('MATASANOS'),
      E('TIRADOR', key='t-llamas', label='Tirador · lanzallamas'), E('TIRADOR', key='t-granadas', label='Tirador · lanzagranadas'),
      E('TIRADOR', key='t-fusion', label='Tirador · rifle de fusión'), E('TIRADOR', key='t-plasma', label='Tirador · rifle de plasma'),
      E('FRANCOTIRADOR'), E('EJECUTOR', cost=2), E('OGRETE', cost=2), E('SOLDADO', None)]},
  'constraints': [{'types': ['TIRADOR', 'FRANCOTIRADOR'], 'max': 3, 'label': 'Máx. 3 Tiradores/Francotirador', 'msg': 'No puedes elegir más de tres Tiradores y Francotirador en total.'},
                  {'match': 'plasma', 'max': 1, 'label': 'Máx. 1 plasma', 'msg': 'Solo puedes tener un agente con arma de plasma.'}],
  'equipment': EQUIP}

# ── Hermanos de Progenie ──────────────────────────────────────
META['brood_brothers'] = M('hermanos-progenie', 'Hermanos de Progenie', 'Culto Genestealer', '🧬', ['Culto Genestealer', 'Infiltración', 'Seguridad'],
    'Brood Brothers (dic. 2026)', 'Guardias Imperiales corrompidos por el Culto Genestealer, apoyados por su conciliábulo.',
    strip=[' HERMANO DE PROGENIE'])
ROSTERS['brood_brothers'] = {
  'archetypes': ['Infiltración', 'Seguridad'],
  'required': [{'type': 'COMANDANTE', 'count': 1, 'loadouts': lo('Pistola bólter; espada sierra y garra', 'Rifle automático de tambor; bayoneta', 'Pistola láser; arma de energía y garra')}],
  'pool': {'slots': 12, 'note': '9 agentes de la primera lista y 3 selecciones de la segunda. Salvo Soldados, cada agente solo una vez. Máx. 3 Tiradores/Francotirador. Solo un agente del Conciliábulo (Magus, Patriarca, Primus): si lo incluyes, el Comandante pierde LÍDER. Hasta tres veces puedes cambiar una selección de la segunda lista por un ardid a 0PM.',
    'entries': [E('AGITADOR', section='Hermanos (9)'), E('TIRADOR', key='t-llamas', label='Tirador · lanzallamas', section='Hermanos (9)'),
      E('TIRADOR', key='t-granadas', label='Tirador · lanzagranadas', section='Hermanos (9)'), E('TIRADOR', key='t-fusion', label='Tirador · rifle de fusión', section='Hermanos (9)'),
      E('TIRADOR', key='t-plasma', label='Tirador · rifle de plasma', section='Hermanos (9)'), E('PORTAICONO', section='Hermanos (9)'), E('NAVAJERO', section='Hermanos (9)'),
      E('MÉDICO', section='Hermanos (9)'), E('ZAPADOR', section='Hermanos (9)'), E('FRANCOTIRADOR', section='Hermanos (9)'), E('SOLDADO', None, section='Hermanos (9)'),
      E('VETERANO', section='Hermanos (9)'), E('VOCOOPERADOR', section='Hermanos (9)'),
      E('FAMILIAR PSÍQUICO', 2, cost=0.5, section='Conciliábulo y apoyo (3)', label='Familiar psíquico (van de dos en dos: los dos cuentan como una selección)'),
      E('MAGUS', cost=2, section='Conciliábulo y apoyo (3)'), E('PATRIARCA', cost=3, section='Conciliábulo y apoyo (3)'), E('PRIMUS', cost=2, section='Conciliábulo y apoyo (3)'),
      E('SOLDADO', None, key='soldado-2', label='Soldado (segunda lista)', section='Conciliábulo y apoyo (3)'),
      E('ARDID_0PM', 3, section='Conciliábulo y apoyo (3)', note='Sustituye a una selección de la segunda lista. Elige qué ardid pasa a costar 0PM.')]},
  'constraints': [{'types': ['TIRADOR', 'FRANCOTIRADOR'], 'max': 3, 'label': 'Máx. 3 Tiradores/Francotirador', 'msg': 'No puedes elegir más de tres Tiradores y Francotirador en total.'},
                  {'types': ['MAGUS', 'PATRIARCA', 'PRIMUS'], 'max': 1, 'label': 'Máx. 1 Conciliábulo', 'msg': 'Solo puedes incluir un agente del Conciliábulo (Magus, Patriarca o Primus).'}],
  'equipment': EQUIP}

# ── Círculo Canóptico ─────────────────────────────────────────
META['canoptek_circle'] = M('circulo-canoptico', 'Círculo Canóptico', 'Necrones', '🦂', ['Necrones', 'Reconocimiento', 'Seguridad'],
    'Canoptek Circle (oct. 2026)', 'Un Geomante necrón y sus constructos canópticos, que tejen matrices de nodos de obeliscos.',
    strip=[' MACROCITO CANÓPTICO', ' CANÓPTICO'])
ROSTERS['canoptek_circle'] = {
  'archetypes': ['Reconocimiento', 'Seguridad'],
  'required': [{'type': 'GEOMANTE', 'count': 1},
    {'type': 'TREPATUMBAS', 'count': 1, 'loadouts': lo('Segador gauss doble; garras', 'Aislador transdimensional; garras')},
    {'type': 'TREPATUMBAS', 'count': 1, 'loadouts': lo('Segador gauss doble; garras', 'Aislador transdimensional; garras')},
    {'type': 'ACELERADOR', 'count': 1}, {'type': 'REANIMADOR', 'count': 1}] +
    [{'type': 'COMBATIENTE', 'count': 1, 'loadouts': lo('Escalpelo gauss; garras y cola', 'Lanzapartículas tesla; garras y cola')} for _ in range(3)],
  'pool': {'slots': 0, 'note': 'Composición fija: elige el armamento de cada Trepatumbas y Combatiente por separado. Solo un aislador transdimensional.', 'entries': []},
  'constraints': [{'match': 'aislador', 'max': 1, 'label': 'Máx. 1 aislador', 'msg': 'Solo puedes incluir un aislador transdimensional.'}],
  'equipment': EQUIP}

# ── Insidiadoras Celestes ─────────────────────────────────────
META['celestian_insidiants'] = M('insidiadoras-celestes', 'Insidiadoras Celestes', 'Adepta Sororitas', '⚔️', ['Imperium', 'Seguridad', 'Buscar y destruir'],
    'Celestian Insidiants (dic. 2026)', 'Celestes de la Adepta Sororitas especializadas en dar caza a psíquicos y herejes con reliquias nulificadoras.',
    strip=['INSIDIADORA '])
ROSTERS['celestian_insidiants'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [{'type': 'SUPERIORA', 'count': 1, 'loadouts': lo('Lanzaestacas condenación; pistola bólter reliquia; maza nulificadora', 'Pistola infierno; maza nulificadora')}],
  'pool': {'slots': 8, 'note': 'Salvo Incineradoras y Combatientes, cada agente solo una vez. Hasta dos Incineradoras.',
    'entries': [E('ABJURADORA'), E('CENSORA'), E('INCINERADORA', 2), E('DENUNCIA'), E('MORTISANCTUS'), E('RELICARIA'), E('COMBATIENTE', None)]},
  'equipment': EQUIP}

# ── Culto del Caos ────────────────────────────────────────────
META['chaos_cult'] = M('culto-caos', 'Culto del Caos', 'Herejes', '👁️', ['Caos', 'Infiltración', 'Buscar y destruir'],
    'Chaos Cult (dic. 2026)', 'Devotos fanáticos que mutan en horrores bendecidos por los Dioses del Caos a medida que avanza la batalla.')
ROSTERS['chaos_cult'] = {
  'archetypes': ['Infiltración', 'Buscar y destruir'],
  'required': [{'type': 'DEMAGOGO DEL CULTO', 'count': 1}, {'type': 'FILO BENDECIDO', 'count': 2}, {'type': 'DEVOTO DEL CAOS', 'count': 9},
               {'type': 'ICONARCA', 'count': 1}, {'type': 'BRUJO MENTAL', 'count': 1}],
  'pool': {'slots': 0, 'note': 'Composición fija. Durante la batalla, los Devotos pueden convertirse en Mutantes y Tormentos del Caos.', 'entries': []},
  'equipment': EQUIP}

# ── Corsarios del Vacío ───────────────────────────────────────
META['corsair_voidscarred'] = M('corsarios-vacio', 'Corsarios del Vacío', 'Aeldari', '🏴‍☠️', ['Aeldari', 'Infiltración', 'Reconocimiento'],
    'Corsair Voidscarred (ene. 2026)', 'Piratas aeldari curtidos por el vacío, que mezclan audacia, tecnología robada y psíquicos errantes.',
    strip=[' DEL VACÍO'], types={'TRAZACAMINOS DEL VACÍO': 'TRAZACAMINOS DEL VACÍO'})
ROSTERS['corsair_voidscarred'] = {
  'archetypes': ['Infiltración', 'Reconocimiento'],
  'required': [{'type': 'FERARCA', 'count': 1, 'loadouts': lo('Rifle shuriken; pistola shuriken; arma de energía', 'Neurodisruptor; arma de energía')}],
  'pool': {'slots': 8, 'note': 'Salvo Combatientes, cada agente solo una vez. No puedes incluir a la vez un bláster y un cañón espectral.',
    'entries': [E('REPARTEDESTINOS'), E('TIRADOR', loadouts=lo('Bláster; pistola shuriken; puños', 'Desgarrador; pistola shuriken; puños')),
      E('TIRADOR PESADO', loadouts=lo('Cañón shuriken; pistola shuriken; puños', 'Cañón espectral; pistola shuriken; puños')),
      E('KURNATHI'), E('CAZADOR KURNITA'), E('CORRESOMBRAS'), E('TEJEALMAS'), E('PISTOLERO TORMENTAESTELAR'), E('TRAZACAMINOS DEL VACÍO'),
      E('COMBATIENTE', None, key='comb-energia', label='Combatiente · arma de energía'),
      E('COMBATIENTE', None, key='comb-rifle', label='Combatiente · rifle shuriken')]},
  'constraints': [{'match': 'bláster|cañón espectral', 'max': 1, 'label': 'Bláster o cañón espectral', 'msg': 'No puedes incluir a la vez un bláster y un cañón espectral.'}],
  'equipment': EQUIP}

# ── Vigías de la Muerte ───────────────────────────────────────
META['deathwatch'] = M('vigias-muerte', 'Vigías de la Muerte', 'Adeptus Astartes', '💀', ['Imperium', 'Seguridad', 'Buscar y destruir'],
    'Deathwatch (dic. 2026)', 'Veteranos de élite de muchos Capítulos, armados con munición especial para cazar xenos.',
    strip=[' DE LOS VIGÍAS DE LA MUERTE', 'VETERANO '])
ROSTERS['deathwatch'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [],
  'pool': {'slots': 5, 'note': 'Cada agente solo una vez. Solo un agente GRAVIS (Bombardero, Irruptor o Matahordas).',
    'entries': [E('SARGENTO VIGÍA'), E('ÉGIDA'), E('ESPADERO'), E('BOMBARDERO'), E('IRRUPTOR'), E('DEMOLEDOR'), E('DISRUPTOR'), E('TIRADOR'),
      E('CORTACABEZAS'), E('MATAHORDAS'), E('OJO PRECISO')]},
  'constraints': [{'types': ['BOMBARDERO', 'IRRUPTOR', 'MATAHORDAS'], 'max': 1, 'label': 'Máx. 1 GRAVIS', 'msg': 'Solo puedes incluir un agente GRAVIS (Bombardero, Irruptor o Matahordas).'}],
  'equipment': EQUIP}

# ── Recorrestrellas Elucidianos ───────────────────────────────
META['elucidian_starstriders'] = M('recorrestrellas', 'Recorrestrellas Elucidianos', 'Agentes del Imperium', '🌟', ['Imperium', 'Reconocimiento', 'Seguridad'],
    'Elucidian Starstriders (dic. 2026)', 'La comitiva de la Comerciante Independiente Elucia Vhane: tripulantes, mercenarios y especialistas a sueldo.')
ROSTERS['elucidian_starstriders'] = {
  'archetypes': ['Reconocimiento', 'Seguridad'],
  'required': [{'type': 'ELUCIA VHANE', 'count': 1}, {'type': 'CÁNIDO', 'count': 1}, {'type': 'EJECUTORA DEL CULTO DE LA MUERTE', 'count': 1},
    {'type': 'LECTRO-MAESTRE', 'count': 1}, {'type': 'ADEPTO REJUVENAT', 'count': 1}, {'type': 'CONTRAMAESTRE DEL VACÍO', 'count': 1},
    {'type': 'INFANTE DEL VACÍO', 'count': 3, 'loadouts': lo('Rifle láser; culata')}, {'type': 'INFANTE DEL VACÍO', 'count': 1, 'loadouts': lo('Cañón rotatorio; culata')}],
  'pool': {'slots': 0, 'note': 'Composición fija.', 'entries': []},
  'equipment': EQUIP}

# ── Señores Dragoneros Exoditas ───────────────────────────────
META['exodite_dragon_masters'] = M('senores-dragoneros', 'Señores Dragoneros Exoditas', 'Aeldari', '🐉', ['Aeldari', 'Buscar y destruir'],
    'Exodite Dragon Masters (dic. 2026)', 'Jinetes exoditas a lomos de dracocorceles, acompañados por dracolitas, que defienden su mundo virgen.',
    strip=['SEÑOR DRAGONERO '])
ROSTERS['exodite_dragon_masters'] = {
  'archetypes': ['Buscar y destruir'],
  'required': [{'type': 'FILO DEL CLAN', 'count': 1}, {'type': 'LEYACECHADOR', 'count': 1}, {'type': 'CANTARROCA', 'count': 1}, {'type': 'DRACOLITA', 'count': 2}],
  'pool': {'slots': 0, 'note': 'Composición fija. Cada Señor Dragonero elige hasta 2 mejoras propias (ver reglas de facción).', 'entries': []},
  'equipment': EQUIP}

# ── Bandaestirpe Acechante ────────────────────────────────────
META['farstalker_kinband'] = M('bandaestirpe-acechante', 'Bandaestirpe Acechante', "Imperio T'au (kroot)", '🦅', ["T'au", 'Infiltración', 'Reconocimiento'],
    'Farstalker Kinband (jul. 2026)', 'Cazadores kroot mercenarios con mastines de guerra y un arsenal de armas de caza.',
    strip=[' KROOT'])
ROSTERS['farstalker_kinband'] = {
  'archetypes': ['Infiltración', 'Reconocimiento'],
  'required': [{'type': 'NEGOCIAMUERTES', 'count': 1, 'loadouts': lo('Rifle Kroot; filo ritual', 'Arma de inducción; filo ritual')}],
  'pool': {'slots': 11, 'note': 'Salvo Mastines de guerra y Combatientes, cada agente solo una vez. Hasta dos Mastines de guerra.',
    'entries': [E('CAZAARQUERO'), E('SANGREFRÍA'), E('CORTAPIELES'), E('MASTÍN DE GUERRA', 2), E('LARGAVISTA'), E('PISTOLERO'), E('ACECHADOR'), E('RASTREADOR'),
      E('TIRADOR PESADO', loadouts=lo('Desollador dvorgita; arma de filo', 'Triballesta londaxi; arma de filo')),
      E('COMBATIENTE', None, key='comb-rifle', label='Combatiente · rifle Kroot'), E('COMBATIENTE', None, key='comb-trabuco', label='Combatiente · trabuco Kroot')]},
  'equipment': EQUIP}

# ── Expoliagores Impíos ───────────────────────────────────────
META['fellgor_ravagers'] = M('expoliagores', 'Expoliagores Impíos', 'Caos (hombres bestia)', '🐐', ['Caos', 'Reconocimiento', 'Buscar y destruir'],
    'Fellgor Ravagers (oct. 2026)', 'Hombres bestia del Caos que acechan a sus presas en manada y se enfurecen al oler la sangre.',
    strip=['EXPOLIAGOR '])
ROSTERS['fellgor_ravagers'] = {
  'archetypes': ['Reconocimiento', 'Buscar y destruir'],
  'required': [{'type': 'CUERNOFÉRREO', 'count': 1, 'loadouts': lo('Pistola corrompida; espada sierra corrompida', 'Pistola de plasma; maza bestial')}],
  'pool': {'slots': 9, 'note': 'Salvo Combatientes, cada agente solo una vez.',
    'entries': [E('PENA DE MUERTE'), E('FLUJOGREY'), E('PORTALACRAS'), E('CUERNOENTRAÑAS'), E('DOMADOR'), E('TRITURADOR'), E('CHAMÁN'), E('PUTRECUERNO'), E('VÁNDALO'),
      E('COMBATIENTE', None, key='comb-maza', label='Combatiente · maza bestial'), E('COMBATIENTE', None, key='comb-cuchilla', label='Combatiente · cuchilla')]},
  'equipment': EQUIP}


# ── Infectados Geller ─────────────────────────────────────────
META['gellerpox_infected'] = M('infectados-geller', 'Infectados Geller', 'Caos (Nurgle)', '🦠', ['Caos', 'Seguridad', 'Buscar y destruir'],
    'Gellerpox Infected (oct. 2026)', 'Tripulantes mutados por una plaga de la disformidad, acompañados por ferronurgletes y alimañas mutantes.',
    strip=[' INFECTADO GELLER'])
ROSTERS['gellerpox_infected'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [{'type': 'VULGRAR TRIMALDITO', 'count': 1}, {'type': 'ENGENDRO ABOTARGADO', 'count': 1}, {'type': 'AULLACARNES', 'count': 1},
    {'type': 'ZANCATERROR', 'count': 1}, {'type': 'FERRONURGLETE', 'count': 4},
    {'type': 'MUTANTE', 'count': 1, 'loadouts': lo('Granada frag; hacha pesada')}, {'type': 'MUTANTE', 'count': 2, 'loadouts': lo('Granada frag; arma improvisada')}],
  'pool': {'slots': 0, 'note': 'Composición fija. Si eliges el equipo de facción Alimañas mutantes, añade el número de alimañas que indica.',
    'entries': [E('MALDIPULGAS', 3, cost=0, section='Alimañas mutantes (con su equipo)'), E('ENJAMBRE CEGADOR', 3, cost=0, section='Alimañas mutantes (con su equipo)'),
      E('PLAGUSANO', 3, cost=0, section='Alimañas mutantes (con su equipo)')]},
  'equipment': EQUIP}

# ── Siembrasangres ────────────────────────────────────────────
META['goremongers'] = M('siembrasangres', 'Siembrasangres', 'Caos (Khorne)', '🪓', ['Caos', 'Reconocimiento', 'Buscar y destruir'],
    'Goremongers (oct. 2026)', 'Cultistas de Khorne que acechan a sus presas y se bañan en su sangre en nombre del Dios de la Sangre.',
    strip=['SIEMBRASANGRE ', ' SIEMBRASANGRE'])
ROSTERS['goremongers'] = {
  'archetypes': ['Reconocimiento', 'Buscar y destruir'],
  'required': [{'type': 'HERALDO DE SANGRE', 'count': 1}],
  'pool': {'slots': 7, 'note': 'Salvo Aspirantes, cada agente solo una vez.',
    'entries': [E('ASPIRANTE', None), E('CAZASANGRE'), E('EMPALADOR'), E('INCITADOR'), E('RECLAMACRÁNEOS'), E('ACECHANTE')]},
  'equipment': EQUIP}

# ── Yaegirs Hernkyn ───────────────────────────────────────────
META['hernkyn_yaegirs'] = M('yaegirs-hernkyn', 'Yaegirs Hernkyn', 'Ligas de los Votann', '🔥', ['Votann', 'Infiltración', 'Buscar y destruir'],
    'Hernkyn Yaegirs (dic. 2026)', 'Exploradores Kin de largo alcance que cazan en la vanguardia de las Ligas de los Votann.',
    strip=[' YAEGIR'])
ROSTERS['hernkyn_yaegirs'] = {
  'archetypes': ['Infiltración', 'Buscar y destruir'],
  'required': [{'type': 'THEYN', 'count': 1}],
  'pool': {'slots': 9, 'note': 'Salvo Combatientes, cada agente solo una vez.',
    'entries': [E('FILOFAMILIAR'), E('FANFARRÓN'), E('TIRADOR'), E('FERROBRAEK'), E('RIFLEFAMILIAR'), E('RASTREADOR'),
      E('COMBATIENTE', None, key='comb-rebolt', label='Combatiente · rebóltver'), E('COMBATIENTE', None, key='comb-escopeta', label='Combatiente · escopeta bólter')]},
  'equipment': EQUIP}

# ── Círculo de Hierotecnólogos ────────────────────────────────
META['hierotek_circle'] = M('hierotecnologos', 'Círculo de Hierotecnólogos', 'Necrones', '☥', ['Necrones', 'Reconocimiento', 'Seguridad'],
    'Hierotek Circle (dic. 2026)', 'Criptecnólogos necrones escoltados por Inmortales y plasmacitas, maestros de la ciencia arcana.',
    strip=[' INMORTAL'])
ROSTERS['hierotek_circle'] = {
  'archetypes': ['Reconocimiento', 'Seguridad'],
  'required': [{'type': 'ACELERADOR PLASMACITA', 'count': 1}, {'type': 'REANIMADOR PLASMACITA', 'count': 1}],
  'pool': {'slots': 6, 'note': '1 criptecnólogo líder y 5 agentes. Salvo Omnicidas y Guardianes, cada agente solo una vez.',
    'entries': [E('CRONOMANTE', section='Líder (elige 1)', loadouts=lo('Bastón eónico', 'Lanza entrópica')), E('PSICOMANTE', section='Líder (elige 1)'),
      E('TECNOMANTE', section='Líder (elige 1)'),
      E('APRENTECNÓLOGO', section='Agentes (5)'), E('OMNICIDA', None, section='Agentes (5)'),
      E('DESPOTECNÓLOGO', section='Agentes (5)', loadouts=lo('Bláster gauss; bayoneta', 'Carabina tesla; bayoneta')),
      E('GUARDIÁN', None, key='g-gauss', label='Guardián · bláster gauss', section='Agentes (5)'),
      E('GUARDIÁN', None, key='g-tesla', label='Guardián · carabina tesla', section='Agentes (5)')]},
  'constraints': [{'types': ['CRONOMANTE', 'PSICOMANTE', 'TECNOMANTE'], 'min': 1, 'max': 1, 'label': '1 líder', 'msg': 'Elige exactamente un Cronomante, Psicomante o Tecnomante.'}],
  'equipment': EQUIP}

# ── Clado de Caza ─────────────────────────────────────────────
META['hunter_clade'] = M('clado-caza', 'Clado de Caza', 'Adeptus Mechanicus', '🎯', ['Imperium', 'Reconocimiento', 'Buscar y destruir'],
    'Hunter Clade (oct. 2026)', 'Skitarii y sicarianos del Adeptus Mechanicus enviados a cazar presas con precisión implacable.')
_alfa = lambda car: lo(car + '; culata', 'Pistola radium artesanal; arma de energía', *each(['Pistola voltaica', 'Pistola bláster phosphor'], ['Maza voltaica', 'Vara táser']))
ROSTERS['hunter_clade'] = {
  'archetypes': ['Reconocimiento', 'Buscar y destruir'],
  'required': [],
  'pool': {'slots': 10, 'note': '1 líder y 9 agentes. Salvo Tiradores y Combatientes, cada agente solo una vez. Máx. 1 Diktat, 1 Supervisor, 5 sicarianos; un rifle voltaico, un caliver de plasma y un arcabuz transuránico como mucho.',
    'entries': [
      E('PRINCEPS INFILTRADOR SICARIANO', section='Líder (elige 1)', loadouts=lo(*each(['Bláster flechete', 'Carabina'], ['Arma de energía', 'Vara táser']))),
      E('PRINCEPS FERRACECHADOR SICARIANO', section='Líder (elige 1)'),
      E('ALFA EXPLORADOR SKITARII', section='Líder (elige 1)', loadouts=_alfa('Fusil galvánico')),
      E('ALFA DE VANGUARDIA SKITARII', section='Líder (elige 1)', loadouts=_alfa('Carabina radium')),
      E('COMBATIENTE INFILTRADOR SICARIANO', None, section='Agentes (9)', loadouts=lo(*each(['Bláster flechete', 'Carabina'], ['Arma de energía', 'Vara táser']))),
      E('COMBATIENTE FERRACECHADOR SICARIANO', None, section='Agentes (9)', loadouts=lo('Garracorde y cuchilla transónica', 'Filos transónicos')),
      E('DIKTAT EXPLORADOR SKITARII', section='Agentes (9)'),
      E('TIRADOR EXPLORADOR SKITARII', None, section='Agentes (9)', loadouts=lo('Rifle voltaico; culata', 'Caliver de plasma; culata', 'Arcabuz transuránico; culata')),
      E('SUPERVISOR EXPLORADOR SKITARII', section='Agentes (9)'), E('COMBATIENTE EXPLORADOR SKITARII', None, section='Agentes (9)'),
      E('DIKTAT DE VANGUARDIA SKITARII', section='Agentes (9)'),
      E('TIRADOR DE VANGUARDIA SKITARII', None, section='Agentes (9)', loadouts=lo('Rifle voltaico; culata', 'Caliver de plasma; culata', 'Arcabuz transuránico; culata')),
      E('SUPERVISOR DE VANGUARDIA SKITARII', section='Agentes (9)'), E('COMBATIENTE DE VANGUARDIA SKITARII', None, section='Agentes (9)')]},
  'constraints': [
    {'types': ['PRINCEPS INFILTRADOR SICARIANO', 'PRINCEPS FERRACECHADOR SICARIANO', 'ALFA EXPLORADOR SKITARII', 'ALFA DE VANGUARDIA SKITARII'], 'min': 1, 'max': 1, 'label': '1 líder', 'msg': 'Elige exactamente un líder.'},
    {'types': ['DIKTAT EXPLORADOR SKITARII', 'DIKTAT DE VANGUARDIA SKITARII'], 'max': 1, 'label': 'Máx. 1 Diktat', 'msg': 'Solo puedes incluir un Diktat.'},
    {'types': ['SUPERVISOR EXPLORADOR SKITARII', 'SUPERVISOR DE VANGUARDIA SKITARII'], 'max': 1, 'label': 'Máx. 1 Supervisor', 'msg': 'Solo puedes incluir un Supervisor.'},
    {'types': ['PRINCEPS INFILTRADOR SICARIANO', 'PRINCEPS FERRACECHADOR SICARIANO', 'COMBATIENTE INFILTRADOR SICARIANO', 'COMBATIENTE FERRACECHADOR SICARIANO'], 'max': 5, 'label': 'Máx. 5 sicarianos', 'msg': 'Solo puedes incluir hasta cinco agentes SICARIANO.'},
    {'match': 'rifle voltaico', 'max': 1, 'label': 'Máx. 1 rifle voltaico', 'msg': 'Solo puedes incluir un rifle voltaico.'},
    {'match': 'caliver', 'max': 1, 'label': 'Máx. 1 caliver', 'msg': 'Solo puedes incluir un caliver de plasma.'},
    {'match': 'arcabuz', 'max': 1, 'label': 'Máx. 1 arcabuz', 'msg': 'Solo puedes incluir un arcabuz transuránico.'}],
  'equipment': EQUIP}

# ── Abordadores de la Armada Imperial ─────────────────────────
META['imperial_navy_breachers'] = M('abordadores-armada', 'Abordadores de la Armada Imperial', 'Astra Militarum', '⚓', ['Imperium', 'Seguridad', 'Buscar y destruir'],
    'Imperial Navy Breachers (dic. 2026)', 'Infantes de la Armada Imperial especializados en abordajes y combate en pasillos.',
    strip=[' DE LA ARMADA'], types={'SARGENTO DE LA ARMADA': 'SARGENTO'})
ROSTERS['imperial_navy_breachers'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [{'type': 'SARGENTO', 'count': 1, 'loadouts': lo('Escopeta de la Armada; hacha de la Armada',
      *each(['Pistola bólter', 'Pistola automática heredada'], ['Espada sierra', 'Arma de energía']))}],
  'pool': {'slots': 11, 'note': 'Salvo Infantes, cada agente solo una vez. Hasta dos Tiradores. Espectrocráneo solo con Interferidor y Unidad G.A.T.O. solo con Prospector; esos dos cuentan como media opción cada uno.',
    'entries': [E('INFANTE', None), E('HACHERO'), E('UNIDAD G.A.T.O.', half=True), E('DEFENSOR'), E('ESPECTROCRÁNEO', half=True), E('GRANADERO'),
      E('TIRADOR', key='t-repetidor', label='Tirador · repetidor láser de la Armada'), E('TIRADOR', key='t-fusion', label='Tirador · rifle de fusión'),
      E('TIRADOR', key='t-plasma', label='Tirador · rifle de plasma'), E('CORTAHIERROS'), E('PROSPECTOR'), E('INTERFERIDOR')]},
  'constraints': [{'types': ['TIRADOR'], 'max': 2, 'label': 'Máx. 2 Tiradores', 'msg': 'Solo puedes incluir hasta dos Tiradores.'}],
  'equipment': EQUIP}


# ── Kasrkin ───────────────────────────────────────────────────
META['kasrkin'] = M('kasrkin', 'Kasrkin', 'Astra Militarum', '🎖️', ['Imperium', 'Reconocimiento', 'Buscar y destruir'],
    'Kasrkin (abr. 2026)', 'Tropas de asalto de élite de Cadia, equipadas con armas láser potenciadas y entrenamiento impecable.',
    strip=[' KASRKIN'])
ROSTERS['kasrkin'] = {
  'archetypes': ['Reconocimiento', 'Buscar y destruir'],
  'required': [{'type': 'SARGENTO', 'count': 1, 'loadouts': lo('Pistola bólter; arma de energía', 'Rifle láser potenciado; culata', 'Pistola láser potenciada; arma de energía', 'Pistola de plasma; espada sierra')}],
  'pool': {'slots': 9, 'note': 'Salvo Soldados, cada agente solo una vez. Máximo cuatro Tiradores y Francotirador en total.',
    'entries': [E('MÉDICO DE COMBATE'), E('SOLDADO DE DEMOLICIONES'), E('TIRADOR', key='t-llamas', label='Tirador · lanzallamas'),
      E('TIRADOR', key='t-granadas', label='Tirador · lanzagranadas'), E('TIRADOR', key='t-repetidor', label='Tirador · fusil repetidor potenciado'),
      E('TIRADOR', key='t-fusion', label='Tirador · rifle de fusión'), E('TIRADOR', key='t-plasma', label='Tirador · rifle de plasma'),
      E('SOLDADO DE RECONOCIMIENTO'), E('FRANCOTIRADOR'), E('SOLDADO', None), E('VOCOSOLDADO')]},
  'constraints': [{'types': ['TIRADOR', 'FRANCOTIRADOR'], 'max': 4, 'label': 'Máx. 4 Tiradores/Francotirador', 'msg': 'No puedes elegir más de cuatro Tiradores y Francotirador en total.'}],
  'equipment': EQUIP}

# ── Legión de los Condenados ──────────────────────────────────
META['legion_of_the_damned'] = M('legion-condenados', 'Legión de los Condenados', 'Adeptus Astartes', '🔥', ['Imperium', 'Seguridad', 'Buscar y destruir'],
    'Legion of the Damned (dic. 2026)', 'Marines Espaciales espectrales envueltos en llamas que aparecen de la nada en las horas más oscuras.',
    strip=[' DE LA LEGIÓN'], version='Diciembre 2026')
ROSTERS['legion_of_the_damned'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [{'type': 'SARGENTO', 'count': 1, 'loadouts': lo('Pistola bólter; filo llameante', 'Pistola de plasma; espada sierra')}],
  'pool': {'slots': 7, 'note': 'Salvo Espectros, cada agente solo una vez.',
    'entries': [E('TIRADOR', loadouts=lo('Pistola bólter; rifle de fusión; armas espectrales', 'Pistola bólter; rifle de plasma; armas espectrales')),
      E('ANCIANO'), E('INCINERADOR'), E('ESPECTRO', None)]},
  'equipment': EQUIP}

# ── Legionarios ───────────────────────────────────────────────
META['legionaries'] = M('legionarios', 'Legionarios', 'Astartes Herejes del Caos', '😈', ['Caos', 'Seguridad', 'Buscar y destruir'],
    'Legionaries (oct. 2026)', 'Marines Espaciales del Caos veteranos de la Larga Guerra, consagrados a los Dioses Oscuros.',
    strip=['LEGIONARIO '])
ROSTERS['legionaries'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [],
  'pool': {'slots': 6, 'note': '1 líder y 5 agentes. Salvo Combatientes, cada agente solo una vez.',
    'entries': [
      E('CAMPEÓN ASPIRANTE', section='Líder (elige 1)', loadouts=lo(*each(['Pistola de plasma', 'Pistola bólter corrompida'], ['Arma de energía', 'Espada sierra corrompida', 'Maza de energía', 'Puño de energía']))),
      E('ELEGIDO', section='Líder (elige 1)', loadouts=lo('Pistola de plasma; filo daemónico', 'Pistola bólter corrompida; filo daemónico')),
      E('UNGIDO', section='Agentes (5)'), E('ACÓLITO FUEGOIMPÍO', section='Agentes (5)'), E('CARNICERO', section='Agentes (5)'),
      E('PORTADOR DEL ICONO', section='Agentes (5)', loadouts=lo('Bólter; puños', 'Pistola bólter; espada sierra')), E('LACERADOR', section='Agentes (5)'),
      E('TIRADOR', section='Agentes (5)', loadouts=lo('Pistola bólter; lanzallamas; puños', 'Pistola bólter; rifle de fusión; puños', 'Pistola bólter; rifle de plasma; puños')),
      E('TIRADOR PESADO', section='Agentes (5)', loadouts=lo('Pistola bólter; bólter pesado; puños', 'Pistola bólter; lanzamisiles; puños', 'Pistola bólter; cañón ametrallador Segador; puños')),
      E('COMBATIENTE', None, key='comb-bolter', label='Combatiente · bólter', section='Agentes (5)'),
      E('COMBATIENTE', None, key='comb-espada', label='Combatiente · espada sierra', section='Agentes (5)')]},
  'constraints': [{'types': ['CAMPEÓN ASPIRANTE', 'ELEGIDO'], 'min': 1, 'max': 1, 'label': '1 líder', 'msg': 'Elige un Campeón aspirante o un Elegido.'}],
  'equipment': EQUIP}

# ── Peña de Noblez ────────────────────────────────────────────
META['nobz_mob'] = M('pena-noblez', 'Peña de Noblez', 'Orkos', '👑', ['Orkos', 'Seguridad', 'Buscar y destruir'],
    'Nobz Mob (dic. 2026)', 'Los orkos más grandes y brutos de la tribu, con sus kanijos sirvientes cargando con todo lo demás.', version='Diciembre 2026')
ROSTERS['nobz_mob'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [{'type': 'JEFE KAZIKE', 'count': 1, 'loadouts': lo(*each(['Garra d’energía', 'Rebanadora ezpezial'], ['Akribillador ezpezial', 'Kombikobete']), 'Akribillador pezado ezpezial; pinchapeña')},
    {'type': 'KANIJO BOMBAZ', 'count': 1}, {'type': 'KANIJO PIZTOLAZ', 'count': 1}, {'type': 'KANIJO KUCHILLOZ', 'count': 1}],
  'pool': {'slots': 4, 'note': 'Salvo Jefes nobles, cada agente solo una vez.',
    'entries': [E('JEFE NOBLE', None, loadouts=lo(*each(['Garra d’energía', 'Rebanadora ezpezial'], ['Akribillador ezpezial', 'Kombikobete']))),
      E('JEFE DAKKA'), E('JEFE KORTA'), E('JEFE GARRA'), E('JEFE MACHAKA', loadouts=lo('Kombikobete; partebokaz', 'Akribillador ezpezial; partebokaz')), E('JEFE KEMA')]},
  'equipment': EQUIP}

# ── Marines de Plaga ──────────────────────────────────────────
META['plague_marines'] = M('marines-plaga', 'Marines de Plaga', 'Death Guard', '☣️', ['Caos', 'Seguridad', 'Buscar y destruir'],
    'Plague Marines (oct. 2026)', 'Guerreros de la Guardia de la Muerte bendecidos por Nurgle: lentos, putrefactos y casi imposibles de abatir.',
    strip=[' MARINE DE PLAGA'])
ROSTERS['plague_marines'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [{'type': 'CAMPEÓN', 'count': 1}],
  'pool': {'slots': 5, 'note': 'Cada agente solo una vez.',
    'entries': [E('BOMBARDERO'), E('LUCHADOR'), E('TIRADOR PESADO'), E('PORTAICONO'), E('CONJURAPLAGAS MALIGNO'), E('COMBATIENTE')]},
  'equipment': EQUIP}

# ── Rátidos ───────────────────────────────────────────────────
META['ratlings'] = M('ratidos', 'Rátidos', 'Astra Militarum', '🐭', ['Imperium', 'Seguridad', 'Infiltración'],
    'Ratlings (dic. 2026)', 'Francotiradores abhumanos escurridizos y ladrones consumados, con escolta de ogretes.',
    strip=[' RÁTIDO'])
ROSTERS['ratlings'] = {
  'archetypes': ['Seguridad', 'Infiltración'],
  'required': [{'type': 'CONSEGUIDOR', 'count': 1, 'loadouts': lo('Rifle de batalla; puños', 'Rifle de francotirador; puños')}],
  'pool': {'slots': 10, 'note': 'Salvo Francotiradores, Ogretes y Torogretes, cada agente solo una vez. Máximo tres de esos tres en total. Hasta tres veces puedes cambiar un agente por un ardid a 0PM.',
    'entries': [E('CHUCHO DE BATALLA'), E('DINAMITERO'), E('FRANCOTIRADOR', None), E('FURRIEL'), E('INCURSOR'), E('OGRETE', None), E('OJEADOR'), E('PELLEJODURO'),
      E('PEZ GORDO'), E('VOCOLADRÓN'), E('SIGILOSO'),
      E('TOROGRETE', None, loadouts=lo(*each(['Guantelete granadero', 'Maza de energía'], ['Escudo burdo', 'Pavés blindado']))),
      E('ARDID_0PM', 3, note='Sustituye a un agente. Elige qué ardid pasa a costar 0PM.')]},
  'constraints': [{'types': ['FRANCOTIRADOR', 'OGRETE', 'TOROGRETE'], 'max': 3, 'label': 'Máx. 3 Francotiradores/Ogretes', 'msg': 'No puedes elegir más de tres Francotiradores, Ogretes y Torogretes en total.'}],
  'equipment': EQUIP}


# ── Mántifex ──────────────────────────────────────────────────
META['raveners'] = M('mantifex', 'Mántifex', 'Tiránidos', '🐛', ['Tiránidos', 'Infiltración', 'Buscar y destruir'],
    'Raveners (oct. 2026)', 'Bioformas tiránidas que excavan bajo el campo de batalla y emergen para despedazar a sus presas.',
    strip=['MÁNTIFEX '])
ROSTERS['raveners'] = {
  'archetypes': ['Infiltración', 'Buscar y destruir'],
  'required': [{'type': 'PRIMUS', 'count': 1}],
  'pool': {'slots': 4, 'note': 'Salvo Combatientes, cada agente solo una vez.',
    'entries': [E('GARRAVIL'), E('GUADAÑA TRÉMULA'), E('ESCUPEVENENO'), E('COMBATIENTE', None), E('DEMOLEDOR')]},
  'equipment': EQUIP}

# ── Santificadores ────────────────────────────────────────────
META['sanctifiers'] = M('santificadores', 'Santificadores', 'Adeptus Ministorum', '🕯️', ['Imperium', 'Seguridad', 'Buscar y destruir'],
    'Sanctifiers (feb. 2026)', 'Fanáticos del Culto Imperial guiados por un Confesor, que purgan la herejía con fuego y sermones.',
    strip=['SANTIFICADOR '])
ROSTERS['sanctifiers'] = {
  'archetypes': ['Seguridad', 'Buscar y destruir'],
  'required': [{'type': 'CONFESOR', 'count': 1}, {'type': 'QUERUBÍN', 'count': 1}],
  'pool': {'slots': 9, 'note': 'Salvo Predicadores, cada agente solo una vez. Hasta cuatro Predicadores. Solo una opción con brasero de fuego sagrado.',
    'entries': [E('CONFLAGRADOR'), E('ASESINO DEL CULTO DE LA MUERTE'), E('ABAD INSTRUCTOR'), E('MILAGRERO'),
      E('MISIONERO', key='mis-llamas', label='Misionero · lanzallamas del Ministorum', loadouts=lo('Lanzallamas del Ministorum; brasero de fuego sagrado', 'Lanzallamas del Ministorum; culata')),
      E('MISIONERO', key='mis-rifle', label='Misionero · rifle', loadouts=lo('Rifle de fusión; espada sierra', 'Rifle de plasma; espada sierra; brasero de fuego sagrado')),
      E('PERSEGUIDOR'), E('PREDICADOR', 4), E('RELIQUIANTE'), E('SALVACIONISTA')]},
  'constraints': [{'match': 'brasero', 'max': 1, 'label': 'Máx. 1 brasero', 'msg': 'Solo puedes elegir una opción con brasero de fuego sagrado.'}],
  'equipment': EQUIP}

# ── Escuadra de Exploradores ──────────────────────────────────
META['scout_squad'] = M('exploradores', 'Escuadra de Exploradores', 'Adeptus Astartes', '🔭', ['Imperium', 'Infiltración', 'Reconocimiento'],
    'Scout Squad (dic. 2026)', 'Neófitos de los Marines Espaciales que se infiltran por delante del Capítulo para sabotear y vigilar.',
    strip=[' EXPLORADOR'])
ROSTERS['scout_squad'] = {
  'archetypes': ['Infiltración', 'Reconocimiento'],
  'required': [{'type': 'SARGENTO', 'count': 1, 'loadouts': lo('Escopeta Astartes; puños', 'Bólter; puños', 'Pistola bólter; espada sierra')}],
  'pool': {'slots': 8, 'note': 'Salvo Combatientes, cada agente solo una vez.',
    'entries': [E('TIRADOR PESADO', key='tp-bolter', label='Tirador pesado · bólter pesado'), E('TIRADOR PESADO', key='tp-misiles', label='Tirador pesado · lanzamisiles'),
      E('CAZADOR'), E('FRANCOTIRADOR'), E('RASTREADOR'),
      E('COMBATIENTE', None, key='comb-escopeta', label='Combatiente · escopeta Astartes'), E('COMBATIENTE', None, key='comb-bolter', label='Combatiente · bólter'),
      E('COMBATIENTE', None, key='comb-filo', label='Combatiente · filopuñal')]},
  'equipment': EQUIP}

# ── Escuadra Espectro ─────────────────────────────────────────
META['spectre_squad'] = M('escuadra-espectro', 'Escuadra Espectro', 'Astra Militarum', '👻', ['Imperium', 'Infiltración', 'Reconocimiento'],
    'Spectre Squad (oct. 2026)', 'Exploradores veteranos de la Guardia Imperial expertos en camuflaje, emboscadas y fuego de supresión.',
    strip=['ESPECTRO '])
_las = lo('Rifle láser pesado; culata', 'Carabina láser; culata')
ROSTERS['spectre_squad'] = {
  'archetypes': ['Infiltración', 'Reconocimiento'],
  'required': [{'type': 'SARGENTO VETERANO', 'count': 1}, {'type': 'VOCOBALIZA', 'count': 1}],
  'pool': {'slots': 9, 'note': 'Salvo Soldados, cada agente solo una vez. Los agentes con rifle láser pesado o carabina láser eligen una de las dos.',
    'entries': [E('MEDICAE DE CAMPO', loadouts=_las), E('GRANADERO', loadouts=_las), E('GUÍA', loadouts=_las),
      E('TIRADOR', loadouts=lo('Rifle de fusión; culata', 'Rifle de plasma; culata')), E('TIRADOR PESADO'), E('CARGADOR'), E('FRANCOTIRADOR'),
      E('AMETRALLADOR'), E('SOLDADO', None, loadouts=_las), E('VOCOOPERADOR', loadouts=_las)]},
  'equipment': EQUIP}

# ── Compañía de Bailarines del Vacío ──────────────────────────
META['void_dancer_troupe'] = M('bailarines-vacio', 'Compañía de Bailarines del Vacío', 'Arlequines', '🎭', ['Aeldari', 'Infiltración', 'Reconocimiento'],
    'Void-Dancer Troupe (oct. 2026)', 'Arlequines de Cegorach que convierten la batalla en una danza letal de acrobacias e ilusiones.')
_pist, _cc = ['Neurodisruptor', 'Pistola fundidora', 'Pistola shuriken'], ['Abrazo', 'Arma de filo', 'Beso', 'Caricia']
ROSTERS['void_dancer_troupe'] = {
  'archetypes': ['Infiltración', 'Reconocimiento'],
  'required': [{'type': 'PRIMADONNA', 'count': 1, 'loadouts': lo(*each(_pist, _cc + ['Arma de energía']))}],
  'pool': {'slots': 7, 'note': 'Salvo Intérpretes, cada agente solo una vez. Hasta una pistola fundidora y un neurodisruptor en total.',
    'entries': [E('BUFÓN DE MUERTE'), E('INTÉRPRETE', None, loadouts=lo(*each(_pist, _cc))),
      E('VIDENTE DE SOMBRAS', loadouts=lo('Granada alucinógena; neurodisruptor; vara de bruma', 'Granada alucinógena; pistola shuriken; vara de bruma'))]},
  'constraints': [{'match': 'fundidora', 'max': 1, 'label': 'Máx. 1 pistola fundidora', 'msg': 'Solo puedes incluir una pistola fundidora.'},
                  {'match': 'neurodisruptor', 'max': 1, 'label': 'Máx. 1 neurodisruptor', 'msg': 'Solo puedes incluir un neurodisruptor.'}],
  'equipment': EQUIP}

# ── Aquelarre Disforme ────────────────────────────────────────
META['warpcoven'] = M('aquelarre-disforme', 'Aquelarre Disforme', 'Mil Hijos', '🌀', ['Caos', 'Reconocimiento', 'Seguridad'],
    'Warpcoven (dic. 2026)', 'Hechiceros de los Mil Hijos con sus Marines Rúbrica y tzaangors, maestros de la brujería de Tzeentch.')
_hech = lo('Bastón de psicofuerza; pistola bólter infierno', 'Bastón de psicofuerza; khopesh prosperiano', 'Bastón de psicofuerza; pistola de llamas disformes')
ROSTERS['warpcoven'] = {
  'archetypes': ['Reconocimiento', 'Seguridad'],
  'required': [],
  'pool': {'slots': 6, 'note': 'Al menos un Hechicero (uno de ellos es LÍDER y suma 1 herida). Salvo Combatientes y Tiradores, cada agente solo una vez; hasta dos Tiradores. Los tzaangors cuentan como media opción. Máx. 1 pistola de llamas disformes y 1 cañón cosechaalmas.',
    'entries': [E('HECHICERO DEL DESTINO', loadouts=_hech), E('HECHICERO TEMPÍREO', loadouts=_hech), E('HECHICERO DEL FUEGO DISFORME', loadouts=_hech),
      E('TIRADOR MARINE RÚBRICA', 2, loadouts=lo('Lanzallamas disforme; puños', 'Cañón cosechaalmas; puños')),
      E('PORTAICONO MARINE RÚBRICA'), E('COMBATIENTE MARINE RÚBRICA', None),
      E('CAMPEÓN TZAANGOR', half=True, loadouts=lo('Gran hacha', 'Espadón')), E('PORTACUERNO TZAANGOR', half=True), E('PORTAICONO TZAANGOR', half=True),
      E('COMBATIENTE TZAANGOR', None, half=True, loadouts=lo('Armas de Tzaangor', 'Arma y escudo de Tzaangor', 'Pistola automática; espada sierra'))]},
  'constraints': [{'types': ['HECHICERO DEL DESTINO', 'HECHICERO TEMPÍREO', 'HECHICERO DEL FUEGO DISFORME'], 'min': 1, 'label': 'Mín. 1 Hechicero', 'msg': 'Debes elegir al menos un Hechicero.'},
                  {'match': 'llamas disformes', 'max': 1, 'label': 'Máx. 1 pistola de llamas', 'msg': 'Solo puedes incluir una pistola de llamas disformes.'},
                  {'match': 'cosechaalmas', 'max': 1, 'label': 'Máx. 1 cosechaalmas', 'msg': 'Solo puedes incluir un cañón cosechaalmas.'}],
  'equipment': EQUIP}

# ── Exploradores Lobo ─────────────────────────────────────────
META['wolf_scouts'] = M('exploradores-lobo', 'Exploradores Lobo', 'Lobos Espaciales', '🐺', ['Imperium', 'Reconocimiento', 'Buscar y destruir'],
    'Wolf Scouts (dic. 2026)', 'Veteranos solitarios de los Lobos Espaciales que cazan por delante de las manadas junto a un lobo fenrisiano.',
    strip=[' EXPLORADOR LOBO'])
ROSTERS['wolf_scouts'] = {
  'archetypes': ['Reconocimiento', 'Buscar y destruir'],
  'required': [{'type': 'LOBO FENRISIANO', 'count': 1}],
  'pool': {'slots': 5, 'note': 'Salvo Cazadores, cada agente solo una vez.',
    'entries': [E('JEFE DE MANADA'), E('PORTACOLMILLOS'), E('OJOGÉLIDO'), E('TIRADOR'), E('MAESTRO TRAMPERO'), E('SACERDOTE RÚNICO ESCALDO'), E('CAZADOR', None)]},
  'equipment': EQUIP}

# ── Filosierpe ────────────────────────────────────────────────
META['wyrmblade'] = M('filosierpe', 'Filosierpe', 'Culto Genestealer', '🐍', ['Culto Genestealer', 'Infiltración', 'Buscar y destruir'],
    'Wyrmblade (dic. 2025)', 'Neófitos híbridos y activos del culto genestealer que emergen de las sombras para sembrar el caos.',
    types={'TIRADOR NEÓFITO': 'TIRADOR', 'TIRADOR PESADO NEÓFITO': 'TIRADOR PESADO', 'PORTADOR DEL ICONO NEÓFITO': 'PORTADOR DEL ICONO', 'COMBATIENTE NEÓFITO': 'COMBATIENTE'})
ROSTERS['wyrmblade'] = {
  'archetypes': ['Infiltración', 'Buscar y destruir'],
  'required': [{'type': 'LÍDER NEÓFITO', 'count': 1, 'loadouts': lo('Rifle automático; culata', 'Escopeta; culata',
      *each(['Pistola automática artesanal', 'Pistola bólter', 'Pistola telaraña'], ['Espada sierra', 'Maza de energía', 'Pico de energía']))}],
  'pool': {'slots': 13, 'note': 'Salvo Combatientes, cada agente solo una vez. Hasta dos Tiradores, dos Tiradores pesados y dos Activos del culto (Kelermorfo, Locus y Sanctus, que cuentan como dos selecciones).',
    'entries': [E('KELERMORFO', cost=2), E('LOCUS', cost=2), E('FRANCOTIRADOR SANCTUS', cost=2), E('ZARPA SANCTUS', cost=2),
      E('TIRADOR', key='t-llamas', label='Tirador · lanzallamas'), E('TIRADOR', key='t-granadas', label='Tirador · lanzagranadas'), E('TIRADOR', key='t-redes', label='Tirador · lanzarredes'),
      E('TIRADOR PESADO', key='tp-amp', label='Tirador pesado · ametralladora pesada'), E('TIRADOR PESADO', key='tp-laser', label='Tirador pesado · láser de minería'),
      E('TIRADOR PESADO', key='tp-sismico', label='Tirador pesado · cañón sísmico'),
      E('PORTADOR DEL ICONO', loadouts=lo('Rifle automático; culata', 'Escopeta; culata')),
      E('COMBATIENTE', None, key='comb-rifle', label='Combatiente · rifle automático'), E('COMBATIENTE', None, key='comb-escopeta', label='Combatiente · escopeta')]},
  'constraints': [{'types': ['TIRADOR'], 'max': 2, 'label': 'Máx. 2 Tiradores', 'msg': 'Solo puedes incluir hasta dos Tiradores.'},
                  {'types': ['TIRADOR PESADO'], 'max': 2, 'label': 'Máx. 2 Tiradores pesados', 'msg': 'Solo puedes incluir hasta dos Tiradores pesados.'},
                  {'types': ['KELERMORFO', 'LOCUS', 'FRANCOTIRADOR SANCTUS', 'ZARPA SANCTUS'], 'max': 2, 'label': 'Máx. 2 Activos del culto', 'msg': 'Solo puedes incluir hasta dos Activos del culto.'}],
  'equipment': EQUIP}

# ── Exoarmaduras XV26 Sigilo ──────────────────────────────────
META['xv26_stealth_battlesuits'] = M('xv26-sigilo', 'Exoarmaduras XV26 Sigilo', "Imperio T'au", '🛡️', ["T'au", 'Infiltración', 'Reconocimiento'],
    'XV26 Stealth Battlesuits (oct. 2026)', "Guerreros del fuego t'au en exoarmaduras con camuflaje activo, apoyados por drones.",
    strip=[' XV26'])
_xv = lo('Cañón rotativo; puños', 'Bláster fundidor; puños')
ROSTERS['xv26_stealth_battlesuits'] = {
  'archetypes': ['Infiltración', 'Reconocimiento'],
  'required': [{'type': 'SHAS’VRE', 'count': 1, 'loadouts': lo('Pistola de inducción; cañón rotativo', 'Pistola de inducción; bláster fundidor')},
               {'type': 'DRON TELEMÉTRICO MV75', 'count': 1}, {'type': 'DRON DE COMBATE MV15', 'count': 1}],
  'pool': {'slots': 4, 'note': 'Salvo Infiltradores, cada agente solo una vez. Hasta dos blásteres fundidores en total.',
    'entries': [E('DESIGNADOR', loadouts=_xv), E('INFILTRADOR', None, loadouts=_xv), E('LIBERADOR', loadouts=_xv), E('FARO CELESTE', loadouts=_xv), E('NEUTRALIZADOR', loadouts=_xv)]},
  'constraints': [{'match': 'fundidor', 'max': 2, 'label': 'Máx. 2 blásteres fundidores', 'msg': 'Solo puedes incluir hasta dos blásteres fundidores.'}],
  'equipment': EQUIP}

# ── Operativos Inquisitoriales ────────────────────────────────
META['inquisitorial_agents'] = M('operativos-inquisitoriales', 'Operativos Inquisitoriales', 'Inquisición', '🔍', ['Imperium', 'Seguridad', 'Reconocimiento'],
    'Inquisitorial Agents (dic. 2026)', 'El séquito de un Interrogador de la Inquisición, con especialistas y tropas decomisadas a otras ramas del Imperium.',
    strip=['OPERATIVO '], types={'SERVIDOR DE ATAQUE DECOMISADO': 'SERVIDOR DE ATAQUE'})
_dec = 'Decomisados (un solo grupo)'
ROSTERS['inquisitorial_agents'] = {
  'archetypes': ['Seguridad', 'Reconocimiento'],
  'required': [{'type': 'INTERROGADOR', 'count': 1}, {'type': 'BIBLIOCRÁNEO', 'count': 1}],
  'pool': {'slots': 10, 'note': '5 operativos y otros 5 operativos o agentes DECOMISADO de un solo grupo de la Requisición inquisitorial. Cada agente solo una vez (dos Servidores de ataque con opciones distintas si no hay decomisados). Máx. 3 armas con Penetración (solo una con Penetración 2). Aquí solo están los grupos cuyas fichas trae este PDF (Hermanas del Silencio y Vástagos Tempestus); los de Korps, Exacción, Abordadores y Kasrkin usan las fichas de sus propios comandos.',
    'entries': [E('AUTOSABIO', section='Operativos'), E('BUSCAINFIELES', section='Operativos'), E('VETERANO DE MUNDO LETAL', section='Operativos'), E('ILUMINADOR', section='Operativos'),
      E('ARCANOSORCISTA', section='Operativos'), E('MÍSTICO', section='Operativos'), E('LEGIONARIO PENAL', section='Operativos'), E('PISTOLERO', section='Operativos'),
      E('SERVIDOR DE ATAQUE', key='sa-bolter', label='Servidor de ataque · bólter pesado', section='Operativos'),
      E('SERVIDOR DE ATAQUE', key='sa-fusion', label='Servidor de ataque · cañón de fusión', section='Operativos'),
      E('SERVIDOR DE ATAQUE', key='sa-plasma', label='Servidor de ataque · cañón de plasma', section='Operativos'),
      E('HERMANA DEL SILENCIO PERSEGUIDORA', None, section=_dec), E('HERMANA DEL SILENCIO ACECHADORA', None, section=_dec), E('HERMANA DEL SILENCIO BUSCABRUJAS', None, section=_dec),
      E('VÁSTAGO TEMPESTUS TIRADOR', None, section=_dec), E('VÁSTAGO TEMPESTUS MÉDICO', section=_dec), E('VÁSTAGO TEMPESTUS SOLDADO', None, section=_dec),
      E('VÁSTAGO TEMPESTUS VOCOOPERADOR', section=_dec)]},
  'constraints': [{'types': ['SERVIDOR DE ATAQUE'], 'max': 2, 'label': 'Máx. 2 Servidores', 'msg': 'Solo puedes incluir hasta dos Servidores de ataque (con opciones distintas).'},
                  {'types': ['HERMANA DEL SILENCIO PERSEGUIDORA', 'HERMANA DEL SILENCIO ACECHADORA', 'HERMANA DEL SILENCIO BUSCABRUJAS', 'VÁSTAGO TEMPESTUS TIRADOR', 'VÁSTAGO TEMPESTUS MÉDICO', 'VÁSTAGO TEMPESTUS SOLDADO', 'VÁSTAGO TEMPESTUS VOCOOPERADOR'], 'max': 5, 'label': 'Máx. 5 decomisados', 'msg': 'Solo puedes incluir hasta cinco agentes DECOMISADO.'}],
  'equipment': EQUIP}


_META.update(META)
_ROSTERS.update(ROSTERS)

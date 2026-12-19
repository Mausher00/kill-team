// ============================================================
//  data/kasrkin.js — Kasrkin
//  Generado desde el PDF oficial: Kasrkin (abr. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['kasrkin'] = {
  id: "kasrkin",
  name: "Kasrkin",
  subfaction: "Astra Militarum",
  icon: "🎖️",
  img: "imagenes/kasrkin.webp",
  desc: "Tropas de asalto de élite de Cadia, equipadas con armas láser potenciadas y entrenamiento impecable.",
  tags: ["Imperium", "Reconocimiento", "Buscar y destruir"],
  version: "Abril 2026",
  source: "Kasrkin (abr. 2026)",
  ops: [
    {
      id: "sargento",
      name: "Sargento Kasrkin",
      type: "SARGENTO",
      img: "imagenes/kasrkin-img/sargento-kasrkin.jpg",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 9 },
      kw: ["KASRKIN", "IMPERIUM", "ASTRA MILITARUM", "LÍDER", "SARGENTO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Pistola láser potenciada", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Rifle láser potenciado", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Espada sierra", a: 4, i: "3+", d: "4/5", r: [] },
        { n: "Culata", a: 3, i: "3+", d: "2/3", r: [] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Liderazgo veterano",
          t: "Siempre que este agente esté en la zona de aniquilación y uses el GAMBITO ESTRATÉGICO HABILIDAD CON ARMAS, puedes elegir una HABILIDAD CON ARMAS adicional.",
        },
        {
          n: "Orden Táctica (0PA)",
          t: "Elige un agente KASRKIN amigo. A continuación elige una HABILIDAD CON ARMAS adicional pero no puede ser la misma para que la tenga ese agente hasta el paso de preparación de la siguiente fase de estrategia. Esto es además de cualquier Habilidad con armas que tenga, pero no puedes elegir una que tenga ya. Alternativamente, en lugar de resolver el efecto de arriba, si tu marcador de Barrer área se encuentra en la zona de aniquilación, puedes retirarlo y volver a colocarlo. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "medico-de-combate",
      name: "Médico de Combate Kasrkin",
      type: "MÉDICO DE COMBATE",
      img: "imagenes/kasrkin-img/medico-de-combate-kasrkin.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["KASRKIN", "IMPERIUM", "ASTRA MILITARUM", "MÉDICO", "MÉDICO DE COMBATE"],
      w: [{ n: "Rifle láser potenciado", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "¡Sanitario!",
          t: "La primera vez durante cada punto de inflexión que otro agente KASRKIN amigo vaya a resultar incapacitado mientras era visible para este agente y estaba a 3\" o menos de él, puedes usar esta regla siempre que ni este ni ese agente estén en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede entonces realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Resta 1 a los atributos LPA de este y de ese agente hasta el final de sus próximas activaciones respectivamente, y si esta regla fue usada durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario.",
        },
        {
          n: "Botiquín (0PA)",
          t: "Elige un agente KASRKIN amigo en la zona de control de este agente para que recupere hasta 2D3 heridas perdidas. No puede ser un agente con el que se haya usado la regla ¡Sanitario! durante este punto de inflexión. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "soldado-de-demoliciones",
      name: "Soldado de Demoliciones Kasrkin",
      type: "SOLDADO DE DEMOLICIONES",
      img: "imagenes/kasrkin-img/soldado-de-demoliciones-kasrkin.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["KASRKIN", "IMPERIUM", "ASTRA MILITARUM", "SOLDADO DE DEMOLICIÓN"],
      w: [{ n: "Pistola láser potenciada", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Mina de fusión",
          t: "Este agente lleva tu marcador de Mina de fusión. Puede realizar la acción de Recoger marcador con ese marcador, y cuando realiza la acción de Colocar marcador con ese marcador, puede realizar inmediatamente una acción libre de Correr. Ese marcador no puede colocarse en la zona de control de un agente enemigo (si este agente queda incapacitado mientras lleva ese marcador y el marcador no puede colocarse, se retira junto a este agente).",
        },
        {
          n: "Mina de proximidad",
          t: "La primera vez que tu marcador de Mina de fusión quede en la zona de control de otro agente, retira ese marcador e inflige 2D6+3 daños a ese agente; si no resulta incapacitado, termina su acción (si estaba realizando una), aunque los efectos de la misma no se hayan completado. Si no puede ser colocado, muévelo la distancia mínima hasta que se pueda. Ten en cuenta que este agente se ignora en lo que respecta a estos efectos (no puede activar el marcador ni sufrir daño debido a él).",
        },
        {
          n: "Blindaje antiexplosiones",
          t: "Siempre que un agente dispare contra este agente con un arma que tenga la regla de arma Área o Ráfaga (salvo armas que tengan un perfil de barrido), puedes repetir uno de tus dados de defensa. Además, este agente no se ve afectado por la regla de arma x\" Devastadora x (es decir, Devastadora con una distancia) a menos que sea el blanco en esa secuencia.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador Kasrkin",
      type: "TIRADOR",
      img: "imagenes/kasrkin-img/tirador-kasrkin.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["KASRKIN", "IMPERIUM", "ASTRA MILITARUM", "TIRADOR"],
      w: [
        { n: "Lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 8\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Lanzagranadas (frag)", a: 4, i: "3+", d: "2/4", r: ["Área 2\""] },
        { n: "Lanzagranadas (perforante)", a: 4, i: "3+", d: "4/5", r: ["Penetración 1"] },
        { n: "Fusil repetidor potenciado (concentrado)", a: 5, i: "3+", d: "3/4", r: ["Críticos de penetración 1"] },
        { n: "Fusil repetidor potenciado (barrido)", a: 4, i: "3+", d: "3/4", r: ["Críticos de penetración 1", "Ráfaga 1\""] },
        { n: "Rifle de fusión", a: 4, i: "3+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecargado)", a: 4, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "soldado-de-reconocimiento",
      name: "Soldado de Reconocimiento Kasrkin",
      type: "SOLDADO DE RECONOCIMIENTO",
      img: "imagenes/kasrkin-img/soldado-de-reconocimiento-kasrkin.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["KASRKIN", "IMPERIUM", "ASTRA MILITARUM", "SOLDADO DE RECONOCIMIENTO"],
      w: [{ n: "Rifle láser potenciado", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Reconocer zona de aniquilación",
          t: "El ardid de estrategia Reubicarse te cuesta 0PM si este agente es el agente KASRKIN amigo elegido.",
        },
        {
          n: "Escaneo Auspex (1PA)",
          t: "Hasta el inicio de la siguiente activación de este agente o hasta que sea incapacitado (lo que ocurra antes), siempre que un agente enemigo esté a 8\" o menos de este agente, ese agente enemigo está siendo escaneado. Siempre que un agente KASRKIN amigo dispare contra un agente enemigo que está siendo escaneado, ese agente enemigo no puede estar ofuscado. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "francotirador",
      name: "Francotirador Kasrkin",
      type: "FRANCOTIRADOR",
      img: "imagenes/kasrkin-img/francotirador-kasrkin.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["KASRKIN", "IMPERIUM", "ASTRA MILITARUM", "FRANCOTIRADOR"],
      w: [
        {
          n: "Rifle de francotirador potenciado (oculto)",
          a: 4,
          i: "2+",
          d: "3/3",
          r: ["Devastadora 3", "Pesada", "Silenciosa", "Posición oculta*"],
        },
        { n: "Rifle de francotirador potenciado (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle de francotirador potenciado (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Capa de camuflaje",
          t: "Cuando un agente dispara contra este agente:\n• Ignora la regla de arma Saturación.\n• Si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional, o puedes guardar una salvación por cobertura como éxito crítico en su lugar. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
        },
        { n: "Posición oculta", t: "Este agente solo puede usar esta arma la primera vez que realice una acción de Disparar durante la batalla." },
      ],
    },
    {
      id: "soldado",
      name: "Soldado Kasrkin",
      type: "SOLDADO",
      img: "imagenes/kasrkin-img/soldado-kasrkin.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["KASRKIN", "IMPERIUM", "ASTRA MILITARUM", "SOLDADO"],
      w: [{ n: "Rifle láser potenciado", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Equipo adaptable",
          t: "Puedes llevar a cabo cada una de las siguientes opciones una vez por punto de inflexión:\n• Un agente SOLDADO KASRKIN amigo puede realizar la acción Granada de humo.\n• Un agente SOLDADO KASRKIN amigo puede realizar la acción Granada aturdidora. Las reglas para esas acciones figuran en el equipo universal. Realizar esas acciones usando esta regla no cuenta para sus límites de acciones (es decir, si también eliges esas granadas como equipo).",
        },
      ],
    },
    {
      id: "vocosoldado",
      name: "Vocosoldado Kasrkin",
      type: "VOCOSOLDADO",
      img: "imagenes/kasrkin-img/vocosoldado-kasrkin.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["KASRKIN", "IMPERIUM", "ASTRA MILITARUM", "VOCOSOLDADO"],
      w: [{ n: "Rifle láser potenciado", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Comunicaciones de Batalla (1PA)",
          t: "Elige otro agente KASRKIN amigo distinto. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA (hasta un máximo de 3 tras sumar todos los cambios a su LPA). Este agente puede realizar esta acción dos veces durante su activación, pero no puede realizarla si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Habilidad con armas",
    type: "REGLA DE FACCIÓN",
    text: "GAMBITO ESTRATÉGICO. Elige una HABILIDAD CON ARMAS para que la tengan los agentes KASRKIN amigos hasta el paso de Preparación de la siguiente fase de estrategia.",
    orders: [
      { n: "Acribilladlos", t: "Las armas a distancia de los agentes KASRKIN amigos tienen la regla de arma Severa." },
      {
        n: "¡Por Cadia!",
        t: "Suma 1 al atributo Ataque de las armas de combate de los agentes KASRKIN amigos (hasta un máximo de 4). Siempre que un agente KASRKIN amigo combata, la primera vez que golpees durante esa secuencia, inflige 1 daño adicional.",
      },
      { n: "Golpead deprisa", t: "Cuando un agente KASRKIN amigo realice una acción de Reposicionarse, suma 1\" a su atributo Movimiento." },
      {
        n: "Fríos como el hielo",
        t: "Siempre que un agente KASRKIN amigo combate o contraataca, o que un agente dispara contra él, la primera vez que un dado de ataque inflija Daño normal de 3 o más a este agente durante esa secuencia, reduce en 1 el daño que le inflige ese dado.",
      },
      {
        n: "Fuego rápido",
        t: "Cada agente KASRKIN amigo que no realice una acción en la que se mueva durante su activación puede realizar dos acciones de Disparar (que no sean Ponerse en guardia) durante esa activación, pero debe elegir una pistola bólter, una pistola láser potenciada o un rifle láser potenciado para ambas acciones.",
      },
    ],
  },
  frs: [
    {
      name: "Habilidad con armas",
      text: "GAMBITO ESTRATÉGICO. Elige una HABILIDAD CON ARMAS para que la tengan los agentes KASRKIN amigos hasta el paso de Preparación de la siguiente fase de estrategia.",
      subs: [
        { n: "Acribilladlos", t: "Las armas a distancia de los agentes KASRKIN amigos tienen la regla de arma Severa." },
        {
          n: "¡Por Cadia!",
          t: "Suma 1 al atributo Ataque de las armas de combate de los agentes KASRKIN amigos (hasta un máximo de 4). Siempre que un agente KASRKIN amigo combata, la primera vez que golpees durante esa secuencia, inflige 1 daño adicional.",
        },
        { n: "Golpead deprisa", t: "Cuando un agente KASRKIN amigo realice una acción de Reposicionarse, suma 1\" a su atributo Movimiento." },
        {
          n: "Fríos como el hielo",
          t: "Siempre que un agente KASRKIN amigo combate o contraataca, o que un agente dispara contra él, la primera vez que un dado de ataque inflija Daño normal de 3 o más a este agente durante esa secuencia, reduce en 1 el daño que le inflige ese dado.",
        },
      ],
    },
    {
      name: "Fuego rápido",
      text: "Cada agente KASRKIN amigo que no realice una acción en la que se mueva durante su activación puede realizar dos acciones de Disparar (que no sean Ponerse en guardia) durante esa activación, pero debe elegir una pistola bólter, una pistola láser potenciada o un rifle láser potenciado para ambas acciones.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Pelear a cubierto",
        t: "Siempre que un agente dispare contra un agente KASRKIN amigo que esté a cubierto, puedes repetir uno de tus dados de defensa.",
      },
      {
        n: "Barrer área",
        t: "Coloca tu marcador de Barrer área en la zona de aniquilación. Siempre que un agente KASRKIN amigo a 5\" o menos en horizontal de ese marcador dispare contra un agente que también esté a 5\" o menos en horizontal de ese marcador, las armas de ese agente amigo tienen la regla de arma Incesante. En el paso de Preparación de la siguiente fase de estrategia, retira ese marcador.",
      },
      {
        n: "Pauta de eliminación",
        t: "Siempre que un agente KASRKIN amigo dispare con un arma potenciada contra un agente que no puede guardar salvaciones por cobertura o o que está siendo escaneado (ver SOLDADO DE RECONOCIMIENTO), esa arma tiene la regla de arma Críticos de penetración 1, o Penetración 1 si es un fusil repetidor potenciado.",
      },
      {
        n: "Reubicarse",
        t: "Elige un agente KASRKIN amigo que esté a más de 3\" de todo agente enemigo. Ese agente, y todos los demás agentes KASRKIN amigos que estén tanto a 3\" o menos de ese agente como a más de 3\" de todos los agentes enemigos, pueden realizar inmediatamente una acción libre de Correr en el orden que elijas. No puedes usar este ardid durante el primer punto de inflexión.",
      },
    ],
    f: [
      {
        n: "Cubrir la retirada",
        t: "Usa este ardid de tiroteo cuando un agente KASRKIN amigo realice una acción de Retroceder a 6\" o menos de otro agente KASRKIN amigo que esté fuera de la zona de control de todos los agentes enemigos. Después de que ese agente amigo termine de moverse, pero antes de que termine la acción de Retroceder, el otro agente amigo puede realizar inmediatamente una acción libre de Disparar (para ello, puedes cambiar su orden a Trabarse).",
      },
      {
        n: "Neutralizar blanco",
        t: "Usa este ardid de tiroteo después de tirar los dados de ataque de un agente KASRKIN amigo si está disparando contra un agente que no puede guardar salvaciones por cobertura o que está siendo escaneado (ver SOLDADO DE RECONOCIMIENTO). Puedes repetir cualquiera de tus dados de ataque.",
      },
      {
        n: "Tomar la iniciativa",
        t: "Usa este ardid de tiroteo al inicio de la fase de tiroteo. 1 agente KASRKIN amigo puede realizar inmediatamente una acción de 1PA como acción libre, pero no puede mover durante esa acción. No puedes usar este ardid si eres el jugador con la iniciativa.",
      },
      {
        n: "No cedáis terreno",
        t: "Usa este ardid de tiroteo durante la activación de un agente KASRKIN amigo, o al final de la fase de tiroteo. Elige uno de tus marcadores de misión o un marcador de objetivo. Hasta el final de la activación o hasta el inicio del siguiente punto de inflexión respectivamente, si el LPA total de los agentes KASRKIN amigos que disputan ese marcador es 2, y el LPA total de los agentes enemigos que lo disputan es igual, los agentes KASRKIN amigos controlan dicho marcador.",
      },
    ],
  },
  eq: [
    {
      n: "Mira de largo alcance",
      t: "Siempre que un agente KASRKIN amigo dispare contra un agente a más de 6\" de él, las armas potenciadas de ese agente amigo tienen la regla de arma Saturación.",
    },
    {
      n: "Reliquias de cadia",
      t: "Una vez por punto de inflexión, cuando un agente KASRKIN amigo dispare, combata o contraataque, si sacas 2 o más fallos puedes descartar 1 de ellos para guardar otro como éxito normal en su lugar.",
    },
    {
      n: "Guardamanos",
      t: "Siempre que un agente KASRKIN amigo dispare contra un agente a 3\" o menos de él, las armas a distancia de su hoja de datos (salvo las armas que incluyan “pistola” en el nombre, p.ej. pistola láser potenciada, todos los perfiles de una pistola de plasma, etc.) tienen la regla de arma Certera 1.",
    },
    { n: "Filodagas", t: "Los agentes KASRKIN amigos tienen la siguiente arma de combate:\n▸ Filodaga — ATQ 3 · IMP 4+ · DAÑO 3/4" },
  ],
  er: [
    {
      v: "Fe de erratas · Abril 2026",
      ee: [
        {
          s: "Agente sargento, regla liderazgo veterano",
          t: "Cambiar la parte relevante a: “[…] puedes seleccionar una HABILIDAD CON ARMAS adicional pero no puede ser la misma”.",
        },
        { s: "Agente sargento", t: "Añadida la regla adicional “LIDERAZGO VETERANO”." },
        {
          s: "Agente sargento, acción orden táctica",
          t: "Cambia el primer efecto a: “Elige 1 agente KASRKIN amigo, luego elige 1 HABILIDAD CON ARMAS para ese agente (en lugar de la que ya tenga) hasta el paso de Preparación de la siguiente fase de estrategia. Esta puede ser adicional a cualquier HABILIDAD CON ARMAS que ya tenga, pero no pueden ser la misma”.",
        },
        {
          s: "Agente",
          t: "Cambia el efecto a: “Hasta el inicio de la siguiente activación de este agente, o hasta que resulte incapacitado (lo que ocurra antes), siempre que un agente enemigo esté a 8\" o menos de este agente, ese agente enemigo está siendo escaneado. Siempre que un agente KASRKIN amigo dispare contra un agente enemigo que esté siendo escaneado, ese agente enemigo no cuenta como ofuscado (si lo está)”.",
        },
        {
          s: "Agente soldado de reconocimiento, regla reconocer zona de aniquilación",
          t: "Borra la segunda y tercera frases “Si este agente forma parte de un comando OPERATIVO INQUISITORIAL, aún puedes usar esta regla (reemplaza KASRKIN en ese ardid por OPERATIVO INQUISITORIAL ). Esto tiene preferencia sobre la restricción de la regla Requisición inquisitorial, y no puedes usar ese ardid con un comando OPERATIVO INQUISITORIAL a menos que se elija a este agente.”",
        },
        {
          s: "Agente médico de combate, regla ¡sanitario!",
          t: "Cambiar a: “La primera vez durante cada punto de inflexión que otro agente KASRKIN amigo vaya a resultar incapacitado mientras era visible para este agente y estaba a 3\" o menos de él, puedes usar esta regla siempre que ni este ni ese agente estén en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede entonces realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Resta 1 a los atributos LPA de este y de ese agente hasta el final de sus próximas activaciones respectivamente, y si esta regla fue usada durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        { s: "Reglas de facción", t: "Añadida regla “Fuego rápido”." },
        {
          s: "Reglas de facción, habilidad con armas",
          t: "Fríos como el hielo Cambiar la parte relevante a: “[...] la primera vez que un dado de ataque inflija un Daño Normal de 3 o más a este agente durante esa secuencia, [...]” ¡Por Cadia! Añade este texto al final: “Siempre que un agente KASRKIN ) amigo combata, la primera vez que golpees durante esa secuencia inflige 1 daño adicional”. Acribilladlos Cambiar a: “[...] las armas de los agentes KASRKIN amigos tienen la regla de arma Severa”.",
        },
        {
          s: "Ardides de estrategia, barrer área",
          t: "Cambia la parte relevante de la segunda frase por “[…] las armas de ese agente amigo tienen la regla de arma Incesante”.",
        },
        {
          s: "Ardides de estrategia, pauta de eliminación",
          t: "Cambiar la parte relevante a: “[...] contra un agente que o bien no puede guardar salvaciones por cobertura o que está siendo escaneado (ver SOLDADO DE RECONOCIMIENTO), esa arma tiene la regla de arma Críticos de penetración 1, [...]”",
        },
        {
          s: "Ardides de tiroteo, neutralizar blanco",
          t: "Cambia la parte relevante de la primera frase por: “[...] si dispara contra un agente que o bien no puede guardar salvaciones por cobertura o bien está siendo escaneado (ver SOLDADO DE RECONOCIMIENTO)”.",
        },
        {
          s: "Ardides de tiroteo, cubrir la retirada",
          t: "Cambia la parte relevante de la primera frase por: “[...] a 6\" o menos de otro agente KASRKIN amigo apostado que esté […]” Cambia la parte relevante de la última frase por: “[...] ese otro agente amigo puede realizar inmediatamente una acción de disparar libre ( para ello, puedes cambiar su orden a Trabarse).",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Buscar y destruir"],
    required: [
      {
        type: "SARGENTO",
        count: 1,
        loadouts: [
          { label: "Pistola bólter; arma de energía", w: [{ n: "Pistola bólter" }, { n: "Arma de energía" }] },
          { label: "Rifle láser potenciado; culata", w: [{ n: "Rifle láser potenciado" }, { n: "Culata" }] },
          { label: "Pistola láser potenciada; arma de energía", w: [{ n: "Pistola láser potenciada" }, { n: "Arma de energía" }] },
          { label: "Pistola de plasma; espada sierra", w: [{ n: "Pistola de plasma" }, { n: "Espada sierra" }] },
        ],
      },
    ],
    pool: {
      slots: 9,
      note: "Salvo Soldados, cada agente solo una vez. Máximo cuatro Tiradores y Francotirador en total.",
      entries: [
        { type: "MÉDICO DE COMBATE", max: 1 },
        { type: "SOLDADO DE DEMOLICIONES", max: 1 },
        { type: "TIRADOR", max: 1, key: "t-llamas", label: "Tirador · lanzallamas" },
        { type: "TIRADOR", max: 1, key: "t-granadas", label: "Tirador · lanzagranadas" },
        { type: "TIRADOR", max: 1, key: "t-repetidor", label: "Tirador · fusil repetidor potenciado" },
        { type: "TIRADOR", max: 1, key: "t-fusion", label: "Tirador · rifle de fusión" },
        { type: "TIRADOR", max: 1, key: "t-plasma", label: "Tirador · rifle de plasma" },
        { type: "SOLDADO DE RECONOCIMIENTO", max: 1 },
        { type: "FRANCOTIRADOR", max: 1 },
        { type: "SOLDADO", max: null },
        { type: "VOCOSOLDADO", max: 1 },
      ],
    },
    constraints: [
      {
        types: ["TIRADOR", "FRANCOTIRADOR"],
        max: 4,
        label: "Máx. 4 Tiradores/Francotirador",
        msg: "No puedes elegir más de cuatro Tiradores y Francotirador en total.",
      },
    ],
    equipment: {
      slots: 4,
      universal: [
        "deposito-municion",
        "alambre-puas",
        "aparato-comunicaciones",
        "minas",
        "barricadas-ligeras",
        "barricada-pesada",
        "escaleras",
        "granadas-especiales",
        "granadas-explosivas",
        "carga-demolicion",
        "barricada-portatil",
      ],
    },
  },
};

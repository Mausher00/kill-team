// ============================================================
//  data/aquelarre-disforme.js — Aquelarre Disforme
//  Generado desde el PDF oficial: Warpcoven (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['aquelarre-disforme'] = {
  id: "aquelarre-disforme",
  name: "Aquelarre Disforme",
  subfaction: "Mil Hijos",
  icon: "🌀",
  img: "imagenes/aquelarre-disforme.webp",
  desc: "Hechiceros de los Mil Hijos con sus Marines Rúbrica y tzaangors, maestros de la brujería de Tzeentch.",
  tags: ["Caos", "Reconocimiento", "Seguridad"],
  version: "Noviembre 2026",
  source: "Warpcoven (dic. 2026)",
  ops: [
    {
      id: "hechicero-del-destino",
      name: "Hechicero del Destino",
      type: "HECHICERO DEL DESTINO",
      img: "imagenes/aquelarre-disforme-img/hechicero-del-destino.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["AQUELARRE DISFORME", "CAOS", "ASTARTES HEREJES", "PSÍQUICO", "HECHICERO", "DESTINO"],
      w: [
        { n: "Proyectil de condenación", a: 4, i: "3+", d: "4/2", r: ["PSÍQUICA", "Devastadora 2", "Letal 5+"] },
        { n: "Pistola bólter infierno", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de llamas disformes", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\"", "Penetración 1", "Ráfaga 1\""] },
        { n: "Bastón de psicofuerza", a: 4, i: "3+", d: "4/6", r: ["PSÍQUICA", "Choque"] },
        { n: "Khopesh prosperiano", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Protección del Destino (1PA)",
          t: "PSÍQUICA. Elige un agente AQUELARRE DISFORME amigo visible para este agente. Hasta el inicio de la siguiente activación de este agente, hasta que resulte incapacitado o hasta que un agente amigo realice de nuevo esta acción (lo que ocurra antes), siempre que un agente dispare contra ese agente elegido, puedes repetir cualesquiera de tus dados de defensa. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Sabotear Destino (1PA)",
          t: "PSÍQUICA. Elige un agente enemigo a 9\" o menos de este agente y visible para él. Hasta el inicio de la siguiente activación de este agente, hasta que resulte incapacitado o hasta que un agente amigo realice de nuevo esta acción (lo que ocurra antes), siempre que ese agente enemigo dispare, combata o contraataque, tu oponente debe repetir sus dados de ataque con un resultado de 6, y al determinar el control de un marcador, el atributo LPA del agente enemigo se considera 1 menos de lo que es. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio es acumulable con esto. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "hechicero-tempireo",
      name: "Hechicero Tempíreo",
      type: "HECHICERO TEMPÍREO",
      img: "imagenes/aquelarre-disforme-img/hechicero-tempireo.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["AQUELARRE DISFORME", "CAOS", "ASTARTES HEREJES", "PSÍQUICO", "HECHICERO", "TEMPÍREO"],
      w: [
        { n: "Descarga de flujo", a: 4, i: "3+", d: "3/4", r: ["PSÍQUICA", "Área 2\"", "Desgarradora"] },
        { n: "Pistola bólter infierno", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de llamas disformes", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\"", "Penetración 1", "Ráfaga 1\""] },
        { n: "Bastón de psicofuerza", a: 4, i: "3+", d: "4/6", r: ["PSÍQUICA", "Choque"] },
        { n: "Khopesh prosperiano", a: 4, i: "3+", d: "4/6", r: ["Equilibrada", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Ritual de Reconstitución (1PA)",
          t: "PSÍQUICA. Elige un agente AQUELARRE DISFORME amigo a 6\" o menos de este agente y visible para él. Dicho agente recupera hasta un máximo de 2D3 heridas perdidas. Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo, o si algún agente amigo realizó esta acción en este punto de inflexión.",
          isAct: true,
        },
        {
          n: "Flujo Temporal (1PA)",
          t: "PSÍQUICA. Elige un agente AQUELARRE DISFORME amigo a 6\" o menos de este agente y visible para él, y coloca tu marcador de Flujo temporal en la zona de control de dicho agente. Al final de la siguiente activación de ese agente, si no ha resultado incapacitado y sigue estando completamente a 6\" o menos de tu marcador de Flujo temporal, retira ese agente de la zona de aniquilación y vuelve a colocarlo en una ubicación en que pueda ser colocado y de modo que tenga tu marcador de Flujo temporal en su zona de control (o tan cerca como sea posible). A continuación, retira tu marcador de Flujo temporal de la zona de aniquilación. Si el agente no está completamente a 6\" o menos de tu marcador de Flujo temporal (incluso si está incapacitado), retira el marcador de la zona de aniquilación. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, o si tu marcador de Flujo temporal está actualmente en la zona de aniquilación.",
          isAct: true,
        },
      ],
    },
    {
      id: "hechicero-del-fuego-disforme",
      name: "Hechicero del Fuego Disforme",
      type: "HECHICERO DEL FUEGO DISFORME",
      img: "imagenes/aquelarre-disforme-img/hechicero-del-fuego-disforme.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["AQUELARRE DISFORME", "CAOS", "ASTARTES HEREJES", "PSÍQUICO", "HECHICERO", "FUEGO DISFORME"],
      w: [
        { n: "Tormenta de fuego", a: 5, i: "4+", d: "2/3", r: ["PSÍQUICA", "Buscadora (Ligero)", "Ráfaga 2\"", "Saturación"] },
        { n: "Pistola bólter infierno", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Quemar mente", a: 5, i: "4+", d: "1/1", r: ["PSÍQUICA", "Buscadora (Ligero)", "Letal 5+", "Saturación", "Quemar mente*"] },
        { n: "Pistola de llamas disformes", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\"", "Penetración 1", "Ráfaga 1\""] },
        { n: "Bastón de psicofuerza", a: 4, i: "3+", d: "4/6", r: ["PSÍQUICA", "Choque"] },
        { n: "Khopesh prosperiano", a: 4, i: "3+", d: "4/6", r: ["Equilibrada", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Quemar mente",
          t: "En el paso de Resolver dados de ataque, si infliges daño con algún éxito crítico, el agente contra el que se usa esta arma gana una de tus fichas de Quemar mente (si no tiene una ya) hasta el final de su siguiente activación, hasta que resulte incapacitado o hasta que un agente amigo use de nuevo esta arma (lo que ocurra antes). Mientras un agente tenga una de tus fichas de Quemar mente, empeora en 1 el atributo Impactar de sus armas (esto no se acumula con estar lesionado).",
        },
        {
          n: "Prender (1PA)",
          t: "PSÍQUICA. Elige un agente enemigo visible para este agente. Hasta el inicio de la siguiente activación de este agente, hasta que resulte incapacitado o hasta que un agente amigo realice de nuevo esta acción (lo que ocurra antes), ese agente enemigo obtiene una de tus fichas de Prender (si no tiene una ya). Cuando un agente AQUELARRE DISFORME amigo dispare, combata o contraataque contra un agente enemigo que tenga una de tus fichas de Prender, las armas de ese agente amigo tienen la regla de armas Incesante. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "tirador-marine-rubrica",
      name: "Tirador Marine Rúbrica",
      type: "TIRADOR MARINE RÚBRICA",
      img: "imagenes/aquelarre-disforme-img/tirador-marine-rubrica.jpg",
      s: { lpa: 3, mov: "5\"", salv: "2+", h: 14 },
      kw: ["AQUELARRE DISFORME", "CAOS", "ASTARTES HEREJES", "MARINE RÚBRICA", "TIRADOR"],
      w: [
        { n: "Cañón cosechaalmas (concentrado)", a: 5, i: "3+", d: "4/5", r: ["Penetración 1"] },
        { n: "Cañón cosechaalmas (barrido)", a: 4, i: "3+", d: "4/5", r: ["Penetración 1", "Ráfaga 1\""] },
        { n: "Lanzallamas disforme", a: 4, i: "2+", d: "4/4", r: ["Alcance 8\"", "Penetración 1", "Ráfaga 2\"", "Saturación"] },
        { n: "Puños", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Autómata hechizado",
          t: "Siempre que este agente es activado, resta 1 a su atributo LPA hasta el final de esa activación a menos que haya un agente HECHICERO AQUELARRE DISFORME a 9\" o menos de él.",
        },
      ],
    },
    {
      id: "portaicono-marine-rubrica",
      name: "Portaicono Marine Rúbrica",
      type: "PORTAICONO MARINE RÚBRICA",
      img: "imagenes/aquelarre-disforme-img/portaicono-marine-rubrica.jpg",
      s: { lpa: 3, mov: "5\"", salv: "2+", h: 14 },
      kw: ["AQUELARRE DISFORME", "CAOS", "ASTARTES HEREJES", "MARINE RÚBRICA", "PORTAICONO"],
      w: [{ n: "Bólter infierno", a: 4, i: "3+", d: "3/4", r: ["Penetración 1"] }, { n: "Puños", a: 3, i: "3+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Autómata hechizado",
          t: "Siempre que este agente es activado, resta 1 a su atributo LPA hasta el final de esa activación a menos que haya un agente HECHICERO AQUELARRE DISFORME a 9\" o menos de él.",
        },
        {
          n: "Portador del icono",
          t: "Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuese 1 mayor de lo que es. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto.",
        },
      ],
    },
    {
      id: "combatiente-marine-rubrica",
      name: "Combatiente Marine Rúbrica",
      type: "COMBATIENTE MARINE RÚBRICA",
      img: "imagenes/aquelarre-disforme-img/combatiente-marine-rubrica.jpg",
      s: { lpa: 3, mov: "5\"", salv: "2+", h: 14 },
      kw: ["AQUELARRE DISFORME", "CAOS", "ASTARTES HEREJES", "MARINE RÚBRICA", "COMBATIENTE"],
      w: [{ n: "Bólter infierno", a: 4, i: "3+", d: "3/4", r: ["Penetración 1"] }, { n: "Puños", a: 3, i: "3+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Autómata hechizado",
          t: "Siempre que este agente es activado, resta 1 a su atributo LPA hasta el final de esa activación a menos que haya un agente HECHICERO AQUELARRE DISFORME a 9\" o menos de él.",
        },
        {
          n: "Lento y decidido",
          t: "Cuando este agente dispara, si no ha realizado acciones de Cargar o Reposicionarse durante la activación, o si es una reacción, sus armas a distancia tienen la regla de armas Incesante. Ten en cuenta que este agente no tiene prohibido realizar dichas acciones tras disparar.",
        },
      ],
    },
    {
      id: "campeon-tzaangor",
      name: "Campeón Tzaangor",
      type: "CAMPEÓN TZAANGOR",
      img: "imagenes/aquelarre-disforme-img/campeon-tzaangor.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["AQUELARRE DISFORME", "CAOS", "TZAANGOR", "CAMPEÓN"],
      w: [
        { n: "Gran hacha", a: 4, i: "3+", d: "4/5", r: ["Brutal", "Letal 5+"] },
        { n: "Espadón", a: 4, i: "3+", d: "4/5", r: ["Desgarradora", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Brutalidad salvaje",
          t: "La primera vez que este agente realice una acción de Combatir durante cada una de sus activaciones, si no resulta incapacitado, puede realizar inmediatamente una acción libre de Combatir a continuación (y no hace falta que elijas al mismo agente enemigo para combatir contra él). Esto tiene preferencia sobre las restricciones de acción.",
        },
      ],
    },
    {
      id: "portacuerno-tzaangor",
      name: "Portacuerno Tzaangor",
      type: "PORTACUERNO TZAANGOR",
      img: "imagenes/aquelarre-disforme-img/portacuerno-tzaangor.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 9 },
      kw: ["AQUELARRE DISFORME", "CAOS", "TZAANGOR", "PORTACUERNO"],
      w: [{ n: "Daga", a: 4, i: "4+", d: "3/5", r: [] }],
      ru: [
        {
          n: "Cuerno de la Manada (0PA)",
          t: "Hasta el Paso de preparación de la siguiente fase de estrategia, suma 1\" al atributo Movimiento de los agentes TZAANGOR AQUELARRE DISFORME amigos. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "portaicono-tzaangor",
      name: "Portaicono Tzaangor",
      type: "PORTAICONO TZAANGOR",
      img: "imagenes/aquelarre-disforme-img/portaicono-tzaangor.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 9 },
      kw: ["AQUELARRE DISFORME", "CAOS", "TZAANGOR", "PORTAICONO"],
      w: [{ n: "Daga", a: 4, i: "4+", d: "3/5", r: [] }],
      ru: [
        {
          n: "Estandarte del rebaño",
          t: "Siempre que un dado de ataque inflija un Daño normal de 3 o más a un agente TZAANGOR AQUELARRE DISFORME amigo que esté a 3\" o menos de este agente y sea visible para él, resta 1 a ese daño infligido.",
        },
        {
          n: "Portador del icono",
          t: "Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuese 1 mayor de lo que es. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto.",
        },
      ],
    },
    {
      id: "combatiente-tzaangor",
      name: "Combatiente Tzaangor",
      type: "COMBATIENTE TZAANGOR",
      img: "imagenes/aquelarre-disforme-img/combatiente-tzaangor.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 9 },
      kw: ["AQUELARRE DISFORME", "CAOS", "TZAANGOR", "COMBATIENTE"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Espada sierra", a: 4, i: "4+", d: "4/5", r: [] },
        { n: "Arma y escudo de Tzaangor", a: 4, i: "4+", d: "3/4", r: ["Escudo*"] },
        { n: "Armas de Tzaangor", a: 4, i: "4+", d: "4/5", r: ["Equilibrada"] },
      ],
      ru: [
        {
          n: "Cazadores de reliquias",
          t: "Una vez por batalla, un agente COMBATIENTE TZAANGOR AQUELARRE DISFORME amigo puede realizar una acción de Recoger marcador, Colocar marcador o acción de misión por 1 PA menos si dicho agente amigo está en el territorio de tu oponente.",
        },
        {
          n: "Escudo",
          t: "Este agente tiene un atributo Salvación de 4+, y cuando este agente combata o contraataque con esta arma, cada uno de tus bloqueos puede asignarse para bloquear dos éxitos sin resolver (en lugar de uno).",
        },
      ],
    },
  ],
  fr: {
    name: "Dones de tzeentch",
    type: "REGLA DE FACCIÓN",
    text: "Cuando elijas a un agente HECHICERO para la batalla, debes elegir un DON DE TZEENTCH (ver abajo) para que tenga durante esta batalla. No puedes elegir cada DON DE TZEENTCH más de una vez por batalla. Visión incorpórea Las armas a distancia de este agente tienen la regla de armas Saturación. Cuando este agente dispara, los agentes enemigos no pueden estar ofuscados. Caminante temporal Suma 1\" al atributo Movimiento de este agente. Ecos de la Disformidad Una vez por batalla, cuando reacciones con este agente, puedes cambiar su orden primero. Hinchazón disforme Suma 1 al atributo Daño normal de las armas de combate de este agente. Apéndice mutante Que haya un agente enemigo en la zona de control de este agente no le impide realizar la acción de Recoger marcador o acciones de misión. Una vez por activación, este agente puede realizar una acción de Recoger marcador, Colocar marcador o de misión por 1 PA menos. Vuelo inmaterial Elige una de las armas a distancia PSÍQUICAS de este agente. Esa arma tiene la regla de armas Devastadora 1. Si eliges un proyectil de condenación, su regla de armas Devastadora 2 se sustituye por 2\" Devastadora 2. Si eliges tormenta de fuego o quemar mente (HECHICERO DEL FUEGO DISFORME), cuando ese agente realiza la acción de Disparar, elige la regla de arma Buscadora Ligero o Devastadora\n1. Esa armas tendrá esa regla hasta el final de la acción (no puede tener ambas). Maestro del Immaterium Suma 3\" a los requisitos de distancia de las acciones PSÍQUICAS de este agente que tenga un requisito de distancia. Recuerda que, con respecto a la acción Flujo temporal del HECHICERO TEMPÍREO, este don solo afecta a la distancia del primer efecto de esa regla",
    orders: [
      {
        n: "Astartes",
        t: "Durante la activación de cada agente ASTARTES HEREJES AQUELARRE DISFORME amigo, este puede realizar o bien dos acciones de Combatir, o bien dos acciones de Disparar. Si son dos acciones de Disparar y se elige un cañón cosechaalmas o un lanzallamas disforme para ambas, debe gastarse 1 PA adicional en la segunda acción. No puedes elegir la misma arma a distancia PSÍQUICA más de una vez por activación. Cada agente ASTARTES HEREJES AQUELARRE DISFORME amigo puede reaccionar sin importar cuál sea su orden. Cuando un HECHICERO AQUELARRE DISFORME lo haga, puede realizar una acción libre adicional de 1PA durante esa reacción, pero ambas acciones deben ser diferentes y no puedes realizar las acciones de Combatir y Disparar durante la misma reacción",
      },
    ],
  },
  frs: [
    {
      name: "Dones de tzeentch",
      text: "Cuando elijas a un agente HECHICERO para la batalla, debes elegir un DON DE TZEENTCH (ver abajo) para que tenga durante esta batalla. No puedes elegir cada DON DE TZEENTCH más de una vez por batalla. Visión incorpórea Las armas a distancia de este agente tienen la regla de armas Saturación. Cuando este agente dispara, los agentes enemigos no pueden estar ofuscados. Caminante temporal Suma 1\" al atributo Movimiento de este agente. Ecos de la Disformidad Una vez por batalla, cuando reacciones con este agente, puedes cambiar su orden primero. Hinchazón disforme Suma 1 al atributo Daño normal de las armas de combate de este agente. Apéndice mutante Que haya un agente enemigo en la zona de control de este agente no le impide realizar la acción de Recoger marcador o acciones de misión. Una vez por activación, este agente puede realizar una acción de Recoger marcador, Colocar marcador o de misión por 1 PA menos. Vuelo inmaterial Elige una de las armas a distancia PSÍQUICAS de este agente. Esa arma tiene la regla de armas Devastadora 1. Si eliges un proyectil de condenación, su regla de armas Devastadora 2 se sustituye por 2\" Devastadora 2. Si eliges tormenta de fuego o quemar mente (HECHICERO DEL FUEGO DISFORME), cuando ese agente realiza la acción de Disparar, elige la regla de arma Buscadora Ligero o Devastadora\n1. Esa armas tendrá esa regla hasta el final de la acción (no puede tener ambas). Maestro del Immaterium Suma 3\" a los requisitos de distancia de las acciones PSÍQUICAS de este agente que tenga un requisito de distancia. Recuerda que, con respecto a la acción Flujo temporal del HECHICERO TEMPÍREO, este don solo afecta a la distancia del primer efecto de esa regla",
      subs: [],
    },
    {
      name: "Astartes",
      text: "Durante la activación de cada agente ASTARTES HEREJES AQUELARRE DISFORME amigo, este puede realizar o bien dos acciones de Combatir, o bien dos acciones de Disparar. Si son dos acciones de Disparar y se elige un cañón cosechaalmas o un lanzallamas disforme para ambas, debe gastarse 1 PA adicional en la segunda acción. No puedes elegir la misma arma a distancia PSÍQUICA más de una vez por activación. Cada agente ASTARTES HEREJES AQUELARRE DISFORME amigo puede reaccionar sin importar cuál sea su orden. Cuando un HECHICERO AQUELARRE DISFORME lo haga, puede realizar una acción libre adicional de 1PA durante esa reacción, pero ambas acciones deben ser diferentes y no puedes realizar las acciones de Combatir y Disparar durante la misma reacción",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Protección etérea",
        t: "Siempre que un agente dispare contra un agente AQUELARRE DISFORME amigo, las armas con la regla de arma Penetración 1 tienen, en su lugar, la regla Críticos de penetración 1.",
      },
      {
        n: "Rebaño salvaje",
        t: "Las armas de combate de los agentes TZAANGOR AQUELARRE DISFORME tienen la regla de armas Certera 1. Cuando un agente TZAANGOR AQUELARRE DISFORME amigo es asistido por un agente AQUELARRE DISFORME amigo, o combate estando a 6\" o menos de un agente HECHICERO AQUELARRE DISFORME amigo y siendo visible para él, las armas de combate de ese agente TZAANGOR AQUELARRE DISFORME amigo tienen también la regla de armas Severa.",
      },
      {
        n: "El destino es mi arma",
        t: "Tira dos D6 y guárdalos (déjalos a un lado). En la siguiente fase de tiroteo de este punto de inflexión, cuando un agente dispare, combata o contraataque, después de que tú o tu oponente tiréis dados de ataque pero antes de repetir tiradas, puedes usar uno de tus dados guardados para reemplazar uno de los D6 tirados en esa secuencia (tuyo o de tu oponente); esos dados de reemplazo no pueden repetirse y se descarta al final de la secuencia. A continuación, si el resultado combinado de ambos dados guardados era menor que 9, descarta el otro dado. No puedes usar más de un dado guardado por secuencia. Descarta los dados guardados restantes al final del punto de inflexión.",
      },
      {
        n: "Hermandad de hechiceros",
        t: "Las armas PSÍQUICAS de los agentes HECHICERO AQUELARRE DISFORME amigos tienen la regla de armas Equilibrada, o Incesante en su lugar si hay otro HECHICERO AQUELARRE DISFORME amigo a 9\" o menos de ese agente.",
      },
    ],
    f: [
      {
        n: "Todo es polvo",
        t: "Usa este ardid de tiroteo cuando un dado de ataque inflige Daño normal a un agente MARINE RÚBRICA AQUELARRE DISFORME amigo. Reduce en 1 el daño que inflige ese dado.",
      },
      {
        n: "Rebaño mutante",
        t: "Usa este ardid de tiroteo cuando actives un agente TZAANGOR AQUELARRE DISFORME. Elige otro agente TZAANGOR AQUELARRE DISFORME amigo apostado a 2\" o menos de ese agente y visible para él para que se active al mismo tiempo. Completa sus activaciones una acción tras otra, en cualquier orden.",
      },
      {
        n: "Plan caprichoso",
        t: "Usa este ardid de tiroteo al final de la activación de un agente HECHICERO AQUELARRE DISFORME amigo. Ese agente amigo puede realizar inmediatamente una acción libre de Correr (aunque haya realizado una acción que le impide realizar acciones de Correr), o en lugar de eso puedes cambiarle la orden.",
      },
      {
        n: "Cábala psíquica",
        t: "Usa este ardid de tiroteo cuando se activa un agente HECHICERO AQUELARRE DISFORME amigo. Elige otro agente HECHICERO AQUELARRE DISFORME amigo a 9\" o menos del primero y visible para él, luego elige una de las acciones únicas PSÍQUICAS o armas a distancia PSÍQUICAS de ese segundo agente amigo; el primer agente amigo tiene dicha acción única o arma a distancia hasta el final de su activación. No puedes elegir un arma a distancia PSÍQUICA que haya usado ese otro agente amigo durante este punto de inflexión, y ese otro agente amigo no puede usar el arma elegida durante este punto de inflexión",
      },
    ],
  },
  eq: [
    {
      n: "Balas hechizadas",
      t: "Los bólteres infierno, pistolas bólter infierno y pistolas automáticas de los agentes AQUELARRE DISFORME amigos tienen la regla de armas Devastadora 1.",
    },
    {
      n: "Pergaminos de hechicería",
      t: "Una vez por batalla, cuando un agente HECHICERO AQUELARRE DISFORME amigo sea activado o reaccione, puedes elegir un DON DE TZEENTCH diferente al que tenga. Dicho agente lo tendrá hasta el final de la batalla (pierde el que tenía previamente). No puedes elegir un DON DE TZEENTCH que tenga otro agente amigo. Ten en cuenta que si usas esta regla cuando un agente amigo reacciona y seleccionas Ecos de la Disformidad, puede usarse inmediatamente para cambiar la orden del agente.",
    },
    {
      n: "Armas faucesdaemónicas",
      t: "Suma 1 al atributo Ataque de las armas de combate de agentes MARINE RÚBRICA AQUELARRE DISFORME amigos. Cuando un agente MARINE RÚBRICA AQUELARRE DISFORME amigo contraataca, sus armas de combate tienen la regla de armas Certera 1.",
    },
    {
      n: "Túnicas arcanas",
      t: "Una vez por punto de inflexión, cuando un dado de ataque vaya a infligir Daño crítico a un agente HECHICERO AQUELARRE DISFORME amigo, puedes decidir que ese dado inflija Daño normal en su lugar. No puedes usar esta regla más de una vez por punto de inflexión para cada agente HECHICERO AQUELARRE DISFORME amigo.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Reglas de facción, Astartes",
          t: "Añade esta frase adicional al final del segundo párrafo: \"Cuando un HECHICERO AQUELARRE DISFORME lo haga, puede realizar una acción libre adicional de 1PA durante esa reacción, pero ambas acciones deben ser diferentes y no puedes realizar las acciones de Combatir y Disparar durante la misma reacción\".",
        },
        {
          s: "Regla de facción dones de tzeentch, ecos de la disformidad",
          t: "Cambia a: \"Cuando reacciones con este agente, puedes cambiar su orden primero, y este puede realizar una acción de 1PA adicional gratis durante esa reacción, pero ambas acciones deben ser distintas\".",
        },
        {
          s: "Equipo de facción, pergaminos de hechicería",
          t: "Se elimina la parte relevante de la primera frase: \"Ten en cuenta que si usas esta regla cuando un agente amigo reacciona y seleccionas Ecos de la Disformidad, puede usarse inmediatamente para cambiar la orden del agente y que este realice una acción libre durante la reacción\".",
        },
        {
          s: "Reglas de facción, dones de tzeentch, bombardeo astral",
          t: "Añade este texto al final del párrafo: “Si eliges seleccionas Tormenta de fuego o Quemar mente (HECHICERO DEL FUEGO DISFORME), siempre que ese agente realice la acción de Disparar, elige la regla de arma Buscadora Ligero o Devastadora 1. Esa arma la tiene hasta el final de la acción (no puede tener ambas)\".",
        },
        {
          s: "Regla de facción dones de tzeentch, maestro del immaterium",
          t: "Añade este texto al final: “Ten en cuenta que para la acción Flujo Temporal del HECHICERO TEMPÍREO, este don solo afecta a la distancia en el primer efecto de esa regla\".",
        },
        {
          s: "Ardides de estrategia, hermandad de hechiceros",
          t: "Cambia a: “Las armas PSÍQUICAS de los agentes HECHICERO AQUELARRE DISFORME amigos tienen la regla de armas Equilibrada, o Incesante en su lugar si hay otro HECHICERO AQUELARRE DISFORME amigo a 9\" o menos de ese agente”.",
        },
        {
          s: "Ardides de estrategia, el destino es mi arma",
          t: "Cambia las partes relevantes de la segunda frase por: “[…] esos dados de reemplazo no pueden cambiarse, repetirse, ni guardarse como éxitos o éxitos críticos si no lo son, y se descartan al final de esa secuencia”.",
        },
        {
          s: "Ardides de estrategia, protección etérea",
          t: "Cambia a: “Siempre que un agente dispare contra un agente AQUELARRE DISFORME amigo, las armas con la regla de arma Penetración 1 tienen en su lugar la regla de arma Críticos de penetración 1”.",
        },
        {
          s: "Ardides de tiroteo, cábala psíquica",
          t: "Añade este texto al final del párrafo: “No puedes elegir un arma a distancia PSÍQUICA que haya sido usada por ese otro agente amigo durante este punto de inflexión, y ese otro agente amigo no puede usar el arma elegida durante este punto de inflexión\".",
        },
        {
          s: "Ardides de tiroteo, plan caprichoso",
          t: "Cambia la última frase a: ”Ese agente amigo puede realizar inmediatamente una acción libre de Correr (aunque haya realizado una acción que le impide realizar acciones de Correr), y/o en lugar de eso puedes cambiarle la orden.”",
        },
        { s: "Agentes marines rúbrica", t: "Cambia su atributo Salvación a “2+”." },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        { s: "Agentes hechicero", t: "Cambia su atributo Heridas a “15”." },
        { s: "Agentes hechicero, arma khopesh prosperiano", t: "Cambia su atributo Atq a “5”. Borra la regla de arma \"Severa”." },
        { s: "Agente hechicero del destino, arma proyectil de condenación", t: "Cambia el atributo Daño a “4/2”." },
        { s: "Agente hechicero del fuego disforme, arma quemar mente", t: "“Regla de arma “Buscadora” cambiada a “Buscadora (Ligero)\"." },
        {
          s: "Agente hechicero del fuego disforme, acción prender",
          t: "Cambiar la parte relevante de la cuarta frase del efecto a: “[…] las armas de ese agente amigo tienen la regla de arma Incesante”.",
        },
        {
          s: "Agente hechicero tempíreo, acción ritual de reconstitución",
          t: "Cambia la condición a: “Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, ni si un agente amigo ya ha realizado esta acción durante este punto de inflexión”.",
        },
        {
          s: "Agente portaicono tzaangor, regla estandarte del rebaño",
          t: "Cambiar la parte relevante a: “Siempre que un dado de ataque inflija daño normal de 3 o más […].”",
        },
        { s: "Agente combatiente tzaangor, regla cazadores de reliquias", t: "Cambiar la parte relevante a: “Una vez por batalla, […]”" },
        { s: "Agente combatiente tzaangor, arma pistola automática", t: "Añade la regla “Alcance 8\"”." },
        {
          s: "Equipo de facción, túnicas arcanas",
          t: "Cambia a: “1 vez por punto de inflexión, siempre que un dado de ataque vaya a infligir daño crítico a un agente HECHICERO AQUELARRE DISFORME amigo, puedes usar esta regla. Si lo haces, ese dado de ataque inflige daño normal en su lugar. No puedes usar esta regla más de 1 vez por punto de inflexión para cada agente HECHICERO AQUELARRE DISFORME amigo”.",
        },
        {
          s: "Equipo de facción, pergaminos de hechicería",
          t: "Cambia las dos primeras frases por: “1 vez por batalla, cuando un agente HECHICERO AQUELARRE DISFORME amigo sea activado o reaccione, puedes elegir un DON DE TZEENTCH diferente que ese agente tendrá hasta el final de la batalla (pierde cualquier otro que tuviera previamente). No puede ser el mismo DON DE TZEENTCH que ya tenga otro agente amigo. Esto tiene preferencia sobre las reglas normales de Dones de Tzeentch”. Esta sección aclara interacciones complejas o ambiguas entre reglas. P: Para el ardid de tiroteo Cábala psíquica, ¿el agente HECHICERO obtiene también cualquier beneficio que el otro agente HECHICERO tenga por la regla de facción Dones de Tzeentch (p.ej., Giro del destino)? R: No.",
        },
        {
          s: "Selección de comando",
          t: "Cambia el punto de flecha a: “5 agentes AQUELARRE DISFORME elegidos de la siguiente lista:” Borra las partes relevantes del primer párrafo: “Debes elegir por lo menos 1 agente HECHICERO amigo, y 1 de tus agentes HECHICERO elegidos debe tener la clave LÍDER para esta batalla. Suma 1 al atributo Heridas de ese agente LÍDER para esta batalla. Salvo agentes COMBATIENTE y TIRADOR, tu comando solo puede incluir 1 de cada uno de los agentes de esta lista. Tu comando solo puede incluir hasta 2 agentes TIRADOR”.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Seguridad"],
    required: [],
    pool: {
      slots: 6,
      note: "Al menos un Hechicero (uno de ellos es LÍDER y suma 1 herida). Salvo Combatientes y Tiradores, cada agente solo una vez; hasta dos Tiradores. Los tzaangors cuentan como media opción. Máx. 1 pistola de llamas disformes y 1 cañón cosechaalmas.",
      entries: [
        {
          type: "HECHICERO DEL DESTINO",
          max: 1,
          loadouts: [
            { label: "Bastón de psicofuerza; pistola bólter infierno", w: [{ n: "Bastón de psicofuerza" }, { n: "Pistola bólter infierno" }] },
            { label: "Bastón de psicofuerza; khopesh prosperiano", w: [{ n: "Bastón de psicofuerza" }, { n: "Khopesh prosperiano" }] },
            {
              label: "Bastón de psicofuerza; pistola de llamas disformes",
              w: [{ n: "Bastón de psicofuerza" }, { n: "Pistola de llamas disformes" }],
            },
          ],
        },
        {
          type: "HECHICERO TEMPÍREO",
          max: 1,
          loadouts: [
            { label: "Bastón de psicofuerza; pistola bólter infierno", w: [{ n: "Bastón de psicofuerza" }, { n: "Pistola bólter infierno" }] },
            { label: "Bastón de psicofuerza; khopesh prosperiano", w: [{ n: "Bastón de psicofuerza" }, { n: "Khopesh prosperiano" }] },
            {
              label: "Bastón de psicofuerza; pistola de llamas disformes",
              w: [{ n: "Bastón de psicofuerza" }, { n: "Pistola de llamas disformes" }],
            },
          ],
        },
        {
          type: "HECHICERO DEL FUEGO DISFORME",
          max: 1,
          loadouts: [
            { label: "Bastón de psicofuerza; pistola bólter infierno", w: [{ n: "Bastón de psicofuerza" }, { n: "Pistola bólter infierno" }] },
            { label: "Bastón de psicofuerza; khopesh prosperiano", w: [{ n: "Bastón de psicofuerza" }, { n: "Khopesh prosperiano" }] },
            {
              label: "Bastón de psicofuerza; pistola de llamas disformes",
              w: [{ n: "Bastón de psicofuerza" }, { n: "Pistola de llamas disformes" }],
            },
          ],
        },
        {
          type: "TIRADOR MARINE RÚBRICA",
          max: 2,
          loadouts: [
            { label: "Lanzallamas disforme; puños", w: [{ n: "Lanzallamas disforme" }, { n: "Puños" }] },
            { label: "Cañón cosechaalmas; puños", w: [{ n: "Cañón cosechaalmas" }, { n: "Puños" }] },
          ],
        },
        { type: "PORTAICONO MARINE RÚBRICA", max: 1 },
        { type: "COMBATIENTE MARINE RÚBRICA", max: null },
        {
          type: "CAMPEÓN TZAANGOR",
          max: 1,
          half: true,
          loadouts: [{ label: "Gran hacha", w: [{ n: "Gran hacha" }] }, { label: "Espadón", w: [{ n: "Espadón" }] }],
        },
        { type: "PORTACUERNO TZAANGOR", max: 1, half: true },
        { type: "PORTAICONO TZAANGOR", max: 1, half: true },
        {
          type: "COMBATIENTE TZAANGOR",
          max: null,
          half: true,
          loadouts: [
            { label: "Armas de Tzaangor", w: [{ n: "Armas de Tzaangor" }] },
            { label: "Arma y escudo de Tzaangor", w: [{ n: "Arma y escudo de Tzaangor" }] },
            { label: "Pistola automática; espada sierra", w: [{ n: "Pistola automática" }, { n: "Espada sierra" }] },
          ],
        },
      ],
    },
    constraints: [
      {
        types: ["HECHICERO DEL DESTINO", "HECHICERO TEMPÍREO", "HECHICERO DEL FUEGO DISFORME"],
        min: 1,
        label: "Mín. 1 Hechicero",
        msg: "Debes elegir al menos un Hechicero.",
      },
      { match: "llamas disformes", max: 1, label: "Máx. 1 pistola de llamas", msg: "Solo puedes incluir una pistola de llamas disformes." },
      { match: "cosechaalmas", max: 1, label: "Máx. 1 cosechaalmas", msg: "Solo puedes incluir un cañón cosechaalmas." },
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

// ============================================================
//  data/legionarios.js — Legionarios
//  Generado desde el PDF oficial: Legionaries (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['legionarios'] = {
  id: "legionarios",
  name: "Legionarios",
  subfaction: "Astartes Herejes del Caos",
  icon: "😈",
  img: "imagenes/legionarios.webp",
  desc: "Marines Espaciales del Caos veteranos de la Larga Guerra, consagrados a los Dioses Oscuros.",
  tags: ["Caos", "Seguridad", "Buscar y destruir"],
  version: "Octubre 2026",
  source: "Legionaries (oct. 2026)",
  ops: [
    {
      id: "campeon-aspirante",
      name: "Legionario Campeón Aspirante",
      type: "CAMPEÓN ASPIRANTE",
      img: "imagenes/legionarios-img/legionario-campeon-aspirante.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "LÍDER", "CAMPEÓN ASPIRANTE"],
      w: [
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Pistola bólter corrompida", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Puño de energía", a: 5, i: "4+", d: "5/7", r: ["Brutal"] },
        { n: "Maza de energía", a: 5, i: "3+", d: "4/6", r: ["Choque"] },
        { n: "Arma de energía", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
        { n: "Espada sierra corrompida", a: 5, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "A ojos de los dioses",
          t: "Una vez durante cada activación de este agente, si incapacita a un agente enemigo, suma 1 a su atributo LPA hasta el final de esa activación.",
        },
      ],
    },
    {
      id: "elegido",
      name: "Legionario Elegido",
      type: "ELEGIDO",
      img: "imagenes/legionarios-img/legionario-elegido.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "LÍDER", "ELEGIDO"],
      w: [
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Pistola bólter corrompida", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Filo daemónico", a: 5, i: "3+", d: "4/7", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Aura daemónica",
          t: "Siempre que un agente enemigo realice una acción de Retroceder estando en la zona de control de este agente, puedes usar esta regla. Si lo haces, tira 1D6: con 3+, ese agente enemigo no puede realizar dicha acción durante esa activación o reacción (los PA gastados en ella se recuperan).",
        },
        {
          n: "Engullir alma",
          t: "Después de que este agente combata o contraataque, si no ha resultado incapacitado pero ha incapacitado a su vez a un agente enemigo durante esa secuencia, recupera hasta 1D3+1 heridas perdidas.",
        },
      ],
    },
    {
      id: "ungido",
      name: "Legionario Ungido",
      type: "UNGIDO",
      img: "imagenes/legionarios-img/legionario-ungido.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "UNGIDO"],
      w: [{ n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] }, { n: "Garra daemónica", a: 5, i: "3+", d: "4/5", r: ["Desgarradora"] }],
      ru: [
        { n: "Liberar daemon", t: "Una vez por batalla, cuando este agente sea activado, puedes usar esta regla." },
        {
          n: "Si lo haces, hasta el final de la batalla",
          t: "• Este agente no puede realizar la acción de Recoger marcador o acciones de misión (salvo Abrir brecha y Operar portillo). Si está llevando un marcador, debe realizar inmediatamente una acción de Colocar marcador por 0PA (esto tiene preferencia sobre todas las demás reglas).\n• Los Daños normales y críticos de 4 o más infligen 1 daño menos a este agente. Si este agente tiene la clave NURGLE, no puedes reducir el daño de un dado de ataque en más de 1. Es decir, no puedes usar ambas reglas para reducir un Daño Normal de 4 o más en 2 puntos.\n• Su garra daemónica tiene las reglas de armas Incesante y Letal 5+.",
        },
      ],
    },
    {
      id: "acolito-fuegoimpio",
      name: "Legionario Acólito Fuegoimpío",
      type: "ACÓLITO FUEGOIMPÍO",
      img: "imagenes/legionarios-img/legionario-acolito-fuegoimpio.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "PSÍQUICO", "ACÓLITO FUEGOIMPÍO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Estallido ígneo", a: 4, i: "3+", d: "3/4", r: ["Área 2\"", "1\" Devastadora 1", "Saturación", "Psíquica"] },
        { n: "Drenaje vital", a: 5, i: "3+", d: "3/3", r: ["Saturación", "Psíquica", "Drenar vida*"] },
        { n: "Daga impía", a: 5, i: "3+", d: "3/4", r: ["Desgarradora", "Psíquica", "Drenar vida*"] },
      ],
      ru: [
        {
          n: "Drenar vida",
          t: "Cuando elijas esta arma, puedes usar esta regla. Si lo haces, al inicio del paso de Resolver dados de ataque, puedes elegir un agente LEGIONARIO amigo a 6\" o menos de este agente y visible para él. Por cada dado de ataque que resuelvas en ese paso e inflija daño, el agente amigo elegido recupera 1 herida perdida, o 1D3 heridas perdidas si era un éxito crítico- No puedes usar esta regla de arma más de una vez por punto de inflexión.",
        },
      ],
    },
    {
      id: "carnicero",
      name: "Legionario Carnicero",
      type: "CARNICERO",
      img: "imagenes/legionarios-img/legionario-carnicero.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "CARNICERO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Hacha sierra a dos manos", a: 5, i: "4+", d: "5/7", r: ["Brutal"] },
      ],
      ru: [
        {
          n: "Acometida devastadora",
          t: "• Siempre que este agente combata o contraataque, los agentes enemigos no pueden apoyar.\n• Al final de la activación o reacción de cada agente enemigo, puedes elegir a un agente enemigo a 2\" o menos de este agente. Este agente puede realizar una acción libre de Cargar (para ello, puedes cambiar su orden a Trabarse), pero no puede moverse más de 2\" y debe terminar dicho movimiento en la zona de control del agente enemigo elegido.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Legionario Tirador",
      type: "TIRADOR",
      img: "imagenes/legionarios-img/legionario-tirador.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "TIRADOR"],
      w: [
        { n: "Lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 8”", "Ráfaga 2”", "Saturación"] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8”"] },
        { n: "Rifle de fusión", a: 4, i: "3+", d: "6/3", r: ["Alcance 6”", "Devastadora 4", "Penetración 2"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "tirador-pesado",
      name: "Legionario Tirador Pesado",
      type: "TIRADOR PESADO",
      img: "imagenes/legionarios-img/legionario-tirador-pesado.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "TIRADOR PESADO"],
      w: [
        { n: "Bólter pesado (concentrado)", a: 5, i: "3+", d: "4/5", r: ["Críticos de penetración 1", "Pesada (solo Reposicionarse)"] },
        { n: "Bólter pesado (barrido)", a: 4, i: "3+", d: "4/5", r: ["Críticos de penetración 1", "Pesada (solo Reposicionarse)", "Ráfaga 1\""] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Lanzamisiles (frag)", a: 4, i: "3+", d: "3/5", r: ["Área 2”", "Pesada (solo Reposicionarse)"] },
        { n: "Lanzamisiles (perforante)", a: 4, i: "3+", d: "5/7", r: ["Penetración 1", "Pesada (solo Reposicionarse)"] },
        { n: "Cañón ametrallador Segador (concentrado)", a: 5, i: "3+", d: "3/4", r: ["Castigadora", "Incesante", "Pesada (solo Reposicionarse)"] },
        {
          n: "Cañón ametrallador Segador (barrido)",
          a: 4,
          i: "3+",
          d: "3/4",
          r: ["Castigadora", "Incesante", "Pesada (solo Reposicionarse)", "Ráfaga 2"],
        },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "portador-del-icono",
      name: "Legionario Portador del Icono",
      type: "PORTADOR DEL ICONO",
      img: "imagenes/legionarios-img/legionario-portador-del-icono.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "PORTADOR DEL ICONO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Espada sierra", a: 5, i: "3+", d: "4/5", r: [] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Portador del icono",
          t: "Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuese 1 mayor de lo que es. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto.",
        },
        {
          n: "Favor de los Dioses Oscuros",
          t: "En el paso de Preparación de cada fase de estrategia, si este agente controla un marcador de objetivo que no ha sido mancillado, ese marcador se considera mancillado durante la batalla y ganas 1PM. Si algún agente (amigo o enemigo) ha mancillado un marcador de objetivo, no puedes mancillar dicho marcador de objetivo.",
        },
      ],
    },
    {
      id: "lacerador",
      name: "Legionario Lacerador",
      type: "LACERADOR",
      img: "imagenes/legionarios-img/legionario-lacerador.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 16 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "LACERADOR"],
      w: [{ n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] }, { n: "Filos de desollar", a: 5, i: "3+", d: "3/5", r: ["Letal 5+"] }],
      ru: [
        {
          n: "Reflejos feroces",
          t: "Siempre que este agente contraataque, tú resuelves el primer dado de ataque (es decir, el defensor antes que el atacante).",
        },
        {
          n: "Desmembramiento horripilante",
          t: "Siempre que este agente incapacite a un agente enemigo al combatir o contraatacar, elige otro agente enemigo distinto a 3\" o menos de él y visible para él, o a 3\" o menos del agente enemigo incapacitado. Resta 1 al atributo LPA de ese agente enemigo hasta el final de su siguiente activación.",
        },
        {
          n: "Marca Macabra (2PA)",
          t: "Coloca tu marcador Macabro en la zona de control de este agente.\n• Siempre que un agente enemigo se encuentre a 3\" o menos de tu marcador Macabro, tu oponente debe gastar 1 PA adicional para que ese agente enemigo realice la acción de Recoger marcador o acciones de misión.\n• Al determinar el control de un marcador, el atributo LPA total de los agentes enemigos que lo disputan se considera como si fuese 1 menos, si al menos uno de esos agentes enemigos se encuentra a 3\" o menos de tu marcador Macabro. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto. Este agente solo puede realizar esta acción una vez por batalla, y no puede realizarla si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Legionario Combatiente",
      type: "COMBATIENTE",
      img: "imagenes/legionarios-img/legionario-combatiente.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["LEGIONARIO", "CAOS", "ASTARTES HEREJES", "COMBATIENTE"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Espada sierra", a: 5, i: "3+", d: "4/5", r: [] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Pacto infernal",
          t: "Una vez por batalla, cuando un agente COMBATIENTE LEGIONARIO amigo se active, puedes usar esta regla. Si lo haces, cambia su clave Marcas del Caos.",
        },
      ],
    },
  ],
  fr: {
    name: "Marcas del caos",
    type: "REGLA DE FACCIÓN",
    text: "Siempre que elijas un agente LEGIONARIO para la batalla, debes elegir una de las siguientes claves para que la tenga durante esta batalla: KHORNE, NURGLE, SLAANESH, TZEENTCH, ABSOLUTO. Cada agente puede tener una clave distinta, pero un agente ACÓLITO FUEGOIMPÍO no puede tener la clave KHORNE. Los agentes LEGIONARIO amigos tienen una regla adicional determinada por esta clave. Además, los ardides de LEGIONARIO tienen beneficios adicionales para los agentes con la clave relevante.",
    orders: [
      { n: "Khorne", t: "Acometida iracunda Las armas de combate de este agente tienen la regla de armas Severa." },
      { n: "Tzeentch", t: "Guía empírea Las armas a distancia de este agente tienen la regla de armas Severa." },
      {
        n: "Absoluto",
        t: "Incursores feroces Cuando este agente dispare, combata o contraataque contra un agente enemigo a 6\" o menos de él, las armas de este agente tienen la regla de armas Incesante.",
      },
      {
        n: "Nurgle",
        t: "Vigor repugnante Siempre que se inflija Daño normal de 3 o más a este agente, tira 1D6: con 5+, se le inflige 1 daño menos.",
      },
      { n: "Slaanesh", t: "Agilidad antinatural Suma 1\" al atributo Movimiento de este agente." },
      {
        n: "Astartes",
        t: "Durante la activación de cada agente LEGIONARIO amigo, puede realizar o bien dos acciones de Combatir, o bien dos acciones de Disparar. Si se decide realizar dos acciones de Disparar, debe seleccionarse para al menos una de ellas una pistola bólter, un bólter o una pistola bólter corrompida. Cada agente LEGIONARIO amigo puede reaccionar sin importar cuál sea su orden.",
      },
    ],
  },
  frs: [
    {
      name: "Marcas del caos",
      text: "Siempre que elijas un agente LEGIONARIO para la batalla, debes elegir una de las siguientes claves para que la tenga durante esta batalla: KHORNE, NURGLE, SLAANESH, TZEENTCH, ABSOLUTO. Cada agente puede tener una clave distinta, pero un agente ACÓLITO FUEGOIMPÍO no puede tener la clave KHORNE. Los agentes LEGIONARIO amigos tienen una regla adicional determinada por esta clave. Además, los ardides de LEGIONARIO tienen beneficios adicionales para los agentes con la clave relevante.",
      subs: [
        { n: "Khorne", t: "Acometida iracunda Las armas de combate de este agente tienen la regla de armas Severa." },
        { n: "Tzeentch", t: "Guía empírea Las armas a distancia de este agente tienen la regla de armas Severa." },
        {
          n: "Absoluto",
          t: "Incursores feroces Cuando este agente dispare, combata o contraataque contra un agente enemigo a 6\" o menos de él, las armas de este agente tienen la regla de armas Incesante.",
        },
        {
          n: "Nurgle",
          t: "Vigor repugnante Siempre que se inflija Daño normal de 3 o más a este agente, tira 1D6: con 5+, se le inflige 1 daño menos.",
        },
        { n: "Slaanesh", t: "Agilidad antinatural Suma 1\" al atributo Movimiento de este agente." },
      ],
    },
    {
      name: "Astartes",
      text: "Durante la activación de cada agente LEGIONARIO amigo, puede realizar o bien dos acciones de Combatir, o bien dos acciones de Disparar. Si se decide realizar dos acciones de Disparar, debe seleccionarse para al menos una de ellas una pistola bólter, un bólter o una pistola bólter corrompida. Cada agente LEGIONARIO amigo puede reaccionar sin importar cuál sea su orden.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Sangre para el dios de la sangre",
        t: "Siempre que un agente LEGIONARIO amigo (salvo KHORNE) combata, la primera vez que golpees durante esa secuencia inflige 1 daño adicional (hasta un máximo de 7). Suma 1 a ambos atributos Daño de las armas de combate de los agentes LEGIONARIO KHORNE amigos (hasta un máximo de 7).",
      },
      {
        n: "Implacable",
        t: "Siempre que un agente dispare a un agente LEGIONARIO amigo, las armas con la regla de arma Penetración 1 tienen en su lugar la regla de arma Críticos de penetración 1. Siempre que un agente dispare contra un agente LEGIONARIO NURGLE amigo, las armas con la regla de arma Penetración 1 tienen la regla de arma Críticos de Penetración 1 en su lugar.",
      },
      {
        n: "Velocidad mercurial",
        t: "Cuando un agente LEGIONARIO amigo que realizó durante este punto de inflexión una acción en la que movió combata o contraataque, empeora en 1 el atributo Impactar de las armas de combate del agente enemigo. Siempre que un agente dispare a un agente LEGIONARIO SLAANESH amigo a más de 6” de él que haya realizado una acción en la que se moviera durante este punto de inflexión, empeora en 1 el atributo Impactar de las armas del agente enemigo. En todos los casos de este ardid, eso no se acumula con estar lesionado.",
      },
      {
        n: "Hados caprichosos",
        t: "Cuando un agente LEGIONARIO amigo dispare contra un agente enemigo apostado, las armas a distancia de ese agente amigo tienen la regla de arma Equilibrada. Cuando un agente dispara contra un agente LEGIONARIO TZEENTCH amigo apostado, en el paso de Tirar dados de defensa, si guardas algún éxito crítico puedes guardar uno de tus fallos como un éxito normal, en lugar de descartarlo.",
      },
    ],
    f: [
      {
        n: "Masacre sin fin",
        t: "Usa este ardid de tiroteo cuando un agente LEGIONARIO KHORNE amigo resulte incapacitado mientras combate o contraataca. En esa secuencia puedes golpear al agente enemigo con uno de tus éxitos sin resolver, antes de retirarlo de la zona de aniquilación.",
      },
      {
        n: "Mutabilidad y cambio",
        t: "Usa este ardid de tiroteo cuando un agente LEGIONARIO TZEENTCH amigo sea activado. Hasta el final de la activación de ese agente, suma 1 a su atributo LPA, pero no puede realizar la misma acción más de 1 vez durante esa activación. Si es un agente combatiente, la clave Marcas del Caos de ese agente no puede cambiar durante este punto de inflexión (ver la regla adicional Pacto infernal).",
      },
      {
        n: "Aura maligna",
        t: "Usa este ardid de tiroteo cuando un agente LEGIONARIO NURGLE amigo realice una acción de Disparar, al elegir un blanco válido. Hasta el final de esa acción, si ese agente dispara contra un agente enemigo a 3\" o menos de él (incluyendo posibles blancos secundarios), las armas a distancia de ese agente amigo tienen la regla de arma Penetración 1.",
      },
      {
        n: "Fascinación enfermiza",
        t: "Usa este ardid de tiroteo durante la activación de un agente LEGIONARIO SLAANESH amigo, antes o después de que realice una acción. Elige un agente enemigo a 4\" o menos de ese agente amigo y visible para él. Hasta el final de la siguiente activación de ese agente enemigo, resta 1 a su atributo LPA.",
      },
    ],
  },
  eq: [
    {
      n: "Armadura con salvaguardas",
      t: "GAMBITO ESTRATÉGICO. Elige un agente LEGIONARIO amigo. Hasta el paso de Preparación de la siguiente fase de estrategia, el atributo Salvación de ese agente cambia a 2+.",
    },
    {
      n: "Balas corrompidas",
      t: "Una vez por punto de inflexión, cuando un agente LEGIONARIO amigo realice una acción de Disparar y elijas un bólter o una pistola bólter, puedes usar esta regla. Si lo haces, hasta el final de esa acción el arma en cuestión tiene la regla de armas Desgarradora.",
    },
    {
      n: "Talismanes del caos",
      t: "GAMBITO ESTRATÉGICO. Elige una clave Marcas del Caos. Una vez durante cada una de sus activaciones, cuando un agente LEGIONARIO amigo que tenga esa clave dispare, combata o contraataque y saques dos o más fallos, puedes infligir 1D3 daños a ese agente amigo para descartar uno de ellos y guardar el otro como un éxito normal en su lugar. Ten en cuenta que, si era la acción de Disparar y ese daño incapacita a ese agente amigo, la acción no termina (continúa la secuencia con tus dados de ataque exitosos).",
    },
    {
      n: "Filos maléficos",
      t: "Los agentes LEGIONARIO amigos tienen la siguiente arma de combate:\nATQ IMP DAÑO\n▸ Filo maléfico — ATQ 5 · IMP 3+ · DAÑO 3/4",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Octubre 2026",
      ee: [
        {
          s: "Agente ungido, regla liberar daemon",
          t: "Cambiar la primera frase del primer punto a: \"Este agente no puede realizar la acción de Recoger marcador o acciones de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        {
          s: "Ardides de estrategia, implacable",
          t: "Clave “NURGLE” movida a otro párrafo, párrafos reordenados, y primer párrafo cambiado por: “Siempre que un agente dispare contra un agente LEGIONARIO amigo, las armas con la regla de arma Penetración 1 tienen en su lugar la regla de arma Críticos de penetración 1”.",
        },
        {
          s: "Ardides de estrategia, sangre para el dios de la sangre",
          t: "Cambia la parte relevante del primer párrafo por: “[…] inflige 1 daño adicional (hasta un máximo de 7)\". Cambia la parte relevante del segundo párrafo por: “Armas de combate de los agentes LEGIONARIO KHORNE amigos (hasta un máximo de 7)\".",
        },
        {
          s: "Ardides de estrategia, velocidad mercurial",
          t: "Cambia los dos primeros párrafos a: ”Cuando un agente LEGIONARIO amigo que durante este punto de inflexión haya realizado una acción en la que se haya movido combata o contraataque, empeora en 1 el atributo Impactar de las armas de combate del agente enemigo. Cuando un agente dispare contra un agente LEGIONARIO SLAANESH amigo a más de 6\" de él que durante este punto de inflexión haya realizado una acción en la que se haya movido, empeora en 1 el atributo Impactar de las armas del agente enemigo\".",
        },
        {
          s: "Ardides de estrategia, hados caprichosos",
          t: "Cambia el primer párrafo por: “Cuando un agente LEGIONARIO amigo dispare contra un agente enemigo apostado, las armas a distancia de ese agente amigo tienen la regla de arma Equilibrada; si el arma ya tenía esa regla (p.ej. un cañón ametrallador Segador), tiene la regla de armas Implacable\".",
        },
        {
          s: "Ardides de tiroteo, mutabilidad y cambio",
          t: "Cambia la segunda frase a: “Hasta el final de la activación de ese agente, suma 1 a su atributo LPA, pero no puede realizar la misma acción más de 1 vez durante esa activación”. Añade este texto al final del párrafo: “Si es un agente GUERRERO, la clave Marcas del Caos de ese agente no puede cambiarse durante este turno de inflexión (ver regla adicional Pacto Infernal)\".",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente elegido, regla engullir alma",
          t: "Cambia a: Engullir alma: Después de que este agente combata o contraataque, si no ha resultado incapacitado pero ha incapacitado a su vez a un agente enemigo o ha infligido Daño crítico durante esa secuencia, recupera 1D3+1 heridas perdidas.",
        },
        {
          s: "Agente ungido, regla liberar daemon",
          t: "Añade este texto al final del segundo punto: \"Esto no se acumula a la regla Vigor repugnante (ver regla de facción Marcas del Caos)\".",
        },
        {
          s: "Agente acólito fuegoimpío, regla de arma drenar vida",
          t: "Cambia a: “Cuando elijas esta arma, puedes usar esta regla. Si lo haces, al inicio del paso Resolver dados de ataque, puedes elegir un agente LEGIONARIO amigo a 6\" o menos de este agente y visible para él. Por cada dado de ataque que resuelvas durante ese paso que inflija daño, ese agente amigo recupera 1 herida perdida, o 1D3 heridas perdidas si fue un éxito crítico. Solo puedes usar esta regla de arma 1 vez por punto de inflexión\".",
        },
        {
          s: "Agente portador del icono, regla favor de los dioses oscuros",
          t: "Cambia a: ”En el Paso de preparación de cada fase de estrategia, si este agente controla un marcador de objetivo que no esté mancillado, ese marcador de objetivo está mancillado para la batalla y ganas 1PM. Ten en cuenta que si algún agente (incluidos agentes enemigos) ha mancillado un marcador de objetivo, no puedes mancillar ese marcador de objetivo\".",
        },
        {
          s: "Agente combatiente, regla pacto infernal",
          t: "Cambia a: “1 vez por batalla, cuando un agente COMBATIENTE LEGIONARIO amigo sea activado, puedes usar esta regla. Si lo haces, cambia la clave Marcas del Caos de ese agente\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [],
    pool: {
      slots: 6,
      note: "1 líder y 5 agentes. Salvo Combatientes, cada agente solo una vez.",
      entries: [
        {
          type: "CAMPEÓN ASPIRANTE",
          max: 1,
          section: "Líder (elige 1)",
          loadouts: [
            { label: "Pistola de plasma; arma de energía", w: [{ n: "Pistola de plasma" }, { n: "Arma de energía" }] },
            { label: "Pistola de plasma; espada sierra corrompida", w: [{ n: "Pistola de plasma" }, { n: "Espada sierra corrompida" }] },
            { label: "Pistola de plasma; maza de energía", w: [{ n: "Pistola de plasma" }, { n: "Maza de energía" }] },
            { label: "Pistola de plasma; puño de energía", w: [{ n: "Pistola de plasma" }, { n: "Puño de energía" }] },
            { label: "Pistola bólter corrompida; arma de energía", w: [{ n: "Pistola bólter corrompida" }, { n: "Arma de energía" }] },
            {
              label: "Pistola bólter corrompida; espada sierra corrompida",
              w: [{ n: "Pistola bólter corrompida" }, { n: "Espada sierra corrompida" }],
            },
            { label: "Pistola bólter corrompida; maza de energía", w: [{ n: "Pistola bólter corrompida" }, { n: "Maza de energía" }] },
            { label: "Pistola bólter corrompida; puño de energía", w: [{ n: "Pistola bólter corrompida" }, { n: "Puño de energía" }] },
          ],
        },
        {
          type: "ELEGIDO",
          max: 1,
          section: "Líder (elige 1)",
          loadouts: [
            { label: "Pistola de plasma; filo daemónico", w: [{ n: "Pistola de plasma" }, { n: "Filo daemónico" }] },
            { label: "Pistola bólter corrompida; filo daemónico", w: [{ n: "Pistola bólter corrompida" }, { n: "Filo daemónico" }] },
          ],
        },
        { type: "UNGIDO", max: 1, section: "Agentes (5)" },
        { type: "ACÓLITO FUEGOIMPÍO", max: 1, section: "Agentes (5)" },
        { type: "CARNICERO", max: 1, section: "Agentes (5)" },
        {
          type: "PORTADOR DEL ICONO",
          max: 1,
          section: "Agentes (5)",
          loadouts: [
            { label: "Bólter; puños", w: [{ n: "Bólter" }, { n: "Puños" }] },
            { label: "Pistola bólter; espada sierra", w: [{ n: "Pistola bólter" }, { n: "Espada sierra" }] },
          ],
        },
        { type: "LACERADOR", max: 1, section: "Agentes (5)" },
        {
          type: "TIRADOR",
          max: 1,
          section: "Agentes (5)",
          loadouts: [
            { label: "Pistola bólter; lanzallamas; puños", w: [{ n: "Pistola bólter" }, { n: "Lanzallamas" }, { n: "Puños" }] },
            { label: "Pistola bólter; rifle de fusión; puños", w: [{ n: "Pistola bólter" }, { n: "Rifle de fusión" }, { n: "Puños" }] },
            { label: "Pistola bólter; rifle de plasma; puños", w: [{ n: "Pistola bólter" }, { n: "Rifle de plasma" }, { n: "Puños" }] },
          ],
        },
        {
          type: "TIRADOR PESADO",
          max: 1,
          section: "Agentes (5)",
          loadouts: [
            { label: "Pistola bólter; bólter pesado; puños", w: [{ n: "Pistola bólter" }, { n: "Bólter pesado" }, { n: "Puños" }] },
            { label: "Pistola bólter; lanzamisiles; puños", w: [{ n: "Pistola bólter" }, { n: "Lanzamisiles" }, { n: "Puños" }] },
            {
              label: "Pistola bólter; cañón ametrallador Segador; puños",
              w: [{ n: "Pistola bólter" }, { n: "Cañón ametrallador Segador" }, { n: "Puños" }],
            },
          ],
        },
        { type: "COMBATIENTE", max: null, key: "comb-bolter", label: "Combatiente · bólter", section: "Agentes (5)" },
        { type: "COMBATIENTE", max: null, key: "comb-espada", label: "Combatiente · espada sierra", section: "Agentes (5)" },
      ],
    },
    constraints: [{ types: ["CAMPEÓN ASPIRANTE", "ELEGIDO"], min: 1, max: 1, label: "1 líder", msg: "Elige un Campeón aspirante o un Elegido." }],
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

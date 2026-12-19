// ============================================================
//  data/ungidos.js — Ungidos
//  Generado desde el PDF oficial: Blooded (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['ungidos'] = {
  id: "ungidos",
  name: "Ungidos",
  subfaction: "Astra Militarum traidor",
  icon: "🩸",
  img: "imagenes/ungidos.webp",
  desc: "Soldados traidores que se ganan el favor de los Dioses Oscuros con cada muerte, propia o ajena.",
  tags: ["Caos", "Infiltración", "Buscar y destruir"],
  version: "Octubre 2026",
  source: "Blooded (oct. 2026)",
  ops: [
    {
      id: "cabecilla",
      name: "Cabecilla Traidor",
      type: "CABECILLA",
      img: "imagenes/ungidos-img/cabecilla-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["UNGIDO", "CAOS", "LÍDER", "CABECILLA"],
      w: [
        { n: "Pistola automática", a: 4, i: "3+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Pistola láser", a: 4, i: "3+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Bayoneta", a: 3, i: "3+", d: "2/3", r: [] },
        { n: "Espada sierra", a: 4, i: "3+", d: "4/5", r: [] },
        { n: "Hoja improvisada", a: 4, i: "3+", d: "2/3", r: [] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+ LAS REGLAS CONTINÚAN EN EL REVERSO"] },
      ],
      ru: [
        {
          n: "Icono Ungido",
          t: "Una vez por punto de inflexión, cuando un agente UNGIDO amigo con una de tus fichas de Ungido sea incapacitado estando a 6\" o menos de este agente, puedes recuperar esa ficha.",
        },
        {
          n: "Liderar por la fuerza",
          t: "Mientras este agente tenga una de tus fichas de Ungido o se encuentre completamente en el territorio de tu oponente, se considerará que está bajo la MIRADA DE LOS DIOSES.",
        },
      ],
    },
    {
      id: "granadero-de-azufre",
      name: "Granadero de Azufre Traidor",
      type: "GRANADERO DE AZUFRE",
      img: "imagenes/ungidos-img/granadero-de-azufre-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["UNGIDO", "CAOS", "GRANADERO DE AZUFRE"],
      w: [
        { n: "Rifle láser", a: 4, i: "4+", d: "2/3", r: [] },
        {
          n: "Bomba diabólyka",
          a: 4,
          i: "3+",
          d: "4/3",
          r: ["Alcance 6\"", "Área 2\"", "Devastadora 2", "Limitada 1", "Pene- tración 1", "Pesada (solo Reposicionarse)", "Saturación"],
        },
        { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Granadero",
          t: "Este agente puede usar granadas frag y perforantes (ver equipo universal). Eso no cuenta para su límite de usos (p. ej. si también has seleccionado esas granadas como equipo para otros agentes). Cuando este agente usa una granada frag o perforante, mejora en 1 el atributo Impactar de esa arma.",
        },
        {
          n: "Deceso explosivo",
          t: "Si este agente queda incapacitado, antes de retirarlo de la zona de aniquilación, puedes usar esta regla. Si lo haces, tira dos D6, o un D6 si este agente se encuentra en la zona de control de un agente enemigo. Si algún resultado es un 4+, inflige 1D3+2 daños a cada agente a 2\" o menos de este agente y visible para él (tira por separado por cada uno). Si este agente no ha usado su bomba diabólyka durante la batalla, en su lugar inflige 1D6+2 daños.",
        },
      ],
    },
    {
      id: "carnicero",
      name: "Carnicero Traidor",
      type: "CARNICERO",
      img: "imagenes/ungidos-img/carnicero-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["UNGIDO", "CAOS", "CARNICERO"],
      w: [{ n: "Arma de energía y cuchilla", a: 4, i: "3+", d: "4/6", r: ["Incesante", "Letal 5+", "Ofrenda de sangre*"] }],
      ru: [
        {
          n: "Alimento impío",
          t: "Si este agente combate o contraataca e incapacita al agente enemigo en esa secuencia, recupera hasta 1D3 heridas perdidas. Esto se acumula con el equipo Símbolos de adoración sangrienta.",
        },
        {
          n: "Ofrenda de sangre",
          t: "Cada vez que este agente combate o contraataca con esta arma, la primera vez que golpeas con un éxito crítico durante esa secuencia obtienes una ficha de Ungido.",
        },
      ],
    },
    {
      id: "matasanos",
      name: "Matasanos Traidor",
      type: "MATASANOS",
      img: "imagenes/ungidos-img/matasanos-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["UNGIDO", "CAOS", "MATASANOS"],
      w: [
        { n: "Rifle láser", a: 4, i: "4+", d: "2/3", r: [] },
        { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] },
        { n: "Aguja de estimulantes", a: 3, i: "5+", d: "1/4", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Dosis regulares",
          t: "Al final del paso de Elegir agentes, si este agente es elegido para desplegarse, puedes elegir otro agente UNGIDO amigo para que obtenga una regla de ESTIMULANTES en esta batalla (salvo Revitalizado).",
        },
        {
          n: "Reglas de ESTIMULANTES",
          t: "• Revitalizado: El agente recupera hasta 2D3 heridas perdidas.\n• Enfurecido: Las armas de combate del agente tienen la regla de arma Implacable.\n• Fortificado: Siempre que un dado de ataque inflija 3 o más daños al agente, tira 1D6. Con un 5+, resta 1 a ese daño infligido.",
        },
        {
          n: "Estimulantes (1PA)",
          t: "Elige un agente UNGIDO amigo en la zona de control de este agente, a continuación elige la regla de ESTIMULANTES Revitalizado, o una regla distinta de ESTIMULANTES, para que dicho agente la obtenga en esta batalla. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "comunicador",
      name: "Comunicador Traidor",
      type: "COMUNICADOR",
      img: "imagenes/ungidos-img/comunicador-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["UNGIDO", "CAOS", "COMUNICADOR"],
      w: [{ n: "Rifle láser", a: 4, i: "4+", d: "2/3", r: [] }, { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Señal (1PA)",
          t: "APOYO. Elige un agente UNGIDO amigo distinto (salvo OGRETE) a 6\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Esta agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Actuación Sacrílega (1PA)",
          t: "Obtienes una ficha de Ungido. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o si no tiene una de tus fichas de Ungido.",
          isAct: true,
        },
      ],
    },
    {
      id: "ejecutor",
      name: "Ejecutor Traidor",
      type: "EJECUTOR",
      img: "imagenes/ungidos-img/ejecutor-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 9 },
      kw: ["UNGIDO", "CAOS", "EJECUTOR"],
      w: [{ n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] }, { n: "Puño de energía", a: 4, i: "4+", d: "5/7", r: ["Brutal"] }],
      ru: [
        {
          n: "Disciplina rigurosa",
          t: "• Mientras un agente UNGIDO amigo se encuentre a 6\" o menos de este agente, puedes ignorar cualquier cambio a sus atributos por estar lesionado (incluyendo a los atributos de sus armas).\n• Siempre que un agente UNGIDO amigo se active a 6” o menos de este agente, puedes ignorar cualquier cambio a los atributos de ese agente por estar lesionado hasta el final de su activación (incluidos los atributos de sus armas.",
        },
        {
          n: "Imponer Orden (1PA)",
          t: "Elige otro agente UNGIDO amigo a 3\" o menos de este agente y visible para él. Ese agente puede realizar inmediatamente una acción de 1PA gratis, pero no puede moverse más de 2\" durante esa acción. Si el agente amigo elegido es un COMUNICADOR, no puede realizar las acciones Actuación sacrílega ni Señal. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "desollador",
      name: "Desollador Traidor",
      type: "DESOLLADOR",
      img: "imagenes/ungidos-img/desollador-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["UNGIDO", "CAOS", "DESOLLADOR"],
      w: [{ n: "Cuchillas de desollar", a: 4, i: "3+", d: "3/4", r: ["Incesante", "Acechar*"] }],
      ru: [
        {
          n: "Acechar",
          t: "Cuando este agente combate o contraataca con esta arma, si hay terreno Ligero o Pesado en su zona de control, esta arma tiene la regla de arma Letal 5+.",
        },
        {
          n: "Mezquino",
          t: "Este agente puede realizar una acción de Cargar aún teniendo una orden de ocultarse. Si este agente queda incapacitado durante la acción de Combatir, puedes golpear al agente enemigo en esa secuencia con uno de tus éxitos sin resolver antes de retirarlo de la zona de aniquilación.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador Traidor",
      type: "TIRADOR",
      img: "imagenes/ungidos-img/tirador-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["UNGIDO", "CAOS", "TIRADOR"],
      w: [
        { n: "Lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 8\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Lanzagranadas (frag)", a: 4, i: "4+", d: "2/4", r: ["Área 2\""] },
        { n: "Lanzagranadas (perforante)", a: 4, i: "4+", d: "4/5", r: ["Penetración 1"] },
        { n: "Rifle de fusión", a: 4, i: "4+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "4+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "4+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "ogrete",
      name: "Ogrete Traidor",
      type: "OGRETE",
      img: "imagenes/ungidos-img/ogrete-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 16 },
      kw: ["UNGIDO", "CAOS", "OGRETE"],
      w: [{ n: "Maza de energía y garra mutante", a: 4, i: "3+", d: "5/6", r: ["Choque", "Desgarradora"] }],
      ru: [
        {
          n: "Avalancha de músculo",
          t: "Cada vez que este agente termine su movimiento durante una acción de Cargar, puedes infligir 1D3 daños a un agente enemigo en su zona de control.",
        },
        {
          n: "Potenciación química",
          t: "Puedes ignorar cualquier cambio al atributo LPA de este agente, y además no se ve afectado por las reglas de arma Aturdidora y Choque de agentes enemigos.",
        },
        {
          n: "Grandote",
          t: "Cuando tu oponente elige un blanco válido, si este agente tiene una orden de ocultarse no se considera a cubierto debido a terreno Ligero. Esto puede permitir que el agente sea tomado como blanco (suponiendo que sea visible), pero no le niega la salvación por cobertura de la que disponga.",
        },
        {
          n: "Zoquete",
          t: "Debes gastar 1 PA adicional para que este agente realice acciones de Recoger marcador y acciones de misión (salvo Abrir brecha y Operar portillo).",
        },
      ],
    },
    {
      id: "francotirador",
      name: "Francotirador Traidor",
      type: "FRANCOTIRADOR",
      img: "imagenes/ungidos-img/francotirador-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["UNGIDO", "CAOS", "FRANCOTIRADOR"],
      w: [
        { n: "Rifle láser telescópico (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle láser telescópico (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 1", "Pesada (solo Correr)", "Silenciosa"] },
        { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Capa de camuflaje",
          t: "Siempre que un agente dispare contra este agente, si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
        },
        {
          n: "Un nombre susurrado en sangre",
          t: "Puedes usar este GAMBITO ESTRATÉGICO en el primer punto de inflexión. Elige un agente enemigo. Cuando este agente dispare contra dicho agente enemigo, se considerará que tiene una de tus fichas de Ungido y está bajo la MIRADA DE LOS DIOSES.",
        },
      ],
    },
    {
      id: "maton",
      name: "Matón Traidor",
      type: "MATÓN",
      img: "imagenes/ungidos-img/maton-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["UNGIDO", "CAOS", "MATÓN"],
      w: [{ n: "Garrote pesado", a: 4, i: "3+", d: "4/4", r: ["Brutal"] }],
      ru: [
        {
          n: "Robusto",
          t: "Cuando este agente combate o contraataca, o un agente le dispara, los Daños normales de 3 o más le infligen 1 daño menos. Esto no se acumula con la regla Revitalizado de los ESTIMULANTES (ver MATASANOS)",
        },
      ],
    },
    {
      id: "limpiatrincheras",
      name: "Limpiatrincheras Traidor",
      type: "LIMPIATRINCHERAS",
      img: "imagenes/ungidos-img/limpiatrincheras-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 9 },
      kw: ["UNGIDO", "CAOS", "LIMPIATRINCHERAS"],
      w: [{ n: "Escopeta", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] }, { n: "Bayoneta y escudo", a: 3, i: "3+", d: "2/3", r: ["Escudo*"] }],
      ru: [
        {
          n: "Escudo",
          t: "Cuando este agente combate o contraataca con esta arma, cada uno de tus bloqueos puede asignarse para bloquear dos éxitos sin resolver (en lugar de uno).",
        },
        {
          n: "Escudarse",
          t: "Cada vez que este agente es activado, puedes usar esta regla. Si lo haces, hasta el inicio de la siguiente activación de este agente:\n• Resta 2\" a su atributo Movimiento.\n• Cuando un agente dispare a este agente, puedes repetir cualquiera de tus dados de defensa.",
        },
      ],
    },
    {
      id: "soldado",
      name: "Soldado Traidor",
      type: "SOLDADO",
      img: "imagenes/ungidos-img/soldado-traidor.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["UNGIDO", "CAOS", "SOLDADO"],
      w: [{ n: "Rifle láser", a: 4, i: "4+", d: "2/3", r: [] }, { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Activación en grupo",
          t: "Cuando este agente quede usado, debes activar a continuación otro agente SOLDADO UNGIDO amigo apostado (si es posible) antes de que active tu oponente. Cuando ese otro agente quede usado, tu oponente activa de manera normal (es decir, no puedes activar más de dos agentes sucesivos mediante esta regla).",
        },
      ],
    },
  ],
  fr: {
    name: "Ungidos",
    type: "REGLA DE FACCIÓN",
    text: "Obtienes una ficha de Ungido:\n• En el paso de preparación de cada fase de estrategia.\n• La primera vez que un agente enemigo quede incapacitado durante cada punto de inflexión.\n• La primera vez que un agente amigo quede incapacitado estando a 6\" o menos de un enemigo durante cada punto de inflexión. Como GAMBITO ESTRATÉGICO, puedes asignar cualquiera de tus fichas de Ungido no asignadas a agentes UNGIDO amigos. Ningún agente puede tener más de una ficha de Ungido. A continuación, si cuatro o más agentes amigos en la zona de aniquilación tienen una de tus fichas de Ungido, puedes elegir a uno de ellos para que esté bajo la mirada de los dioses hasta el final del punto de inflexión. Si un agente UNGIDO amigo tiene una de tus fichas de Ungido, sus armas tienen la regla de arma Certera 1. Si ese agente UNGIDO amigo está bajo la mirada de los dioses, puedes guardar uno de tus éxitos normales debidos a la regla de arma Certera 1 como éxito crítico en su lugar.",
    orders: [],
  },
  frs: [
    {
      name: "Ungidos",
      text: "Obtienes una ficha de Ungido:\n• En el paso de preparación de cada fase de estrategia.\n• La primera vez que un agente enemigo quede incapacitado durante cada punto de inflexión.\n• La primera vez que un agente amigo quede incapacitado estando a 6\" o menos de un enemigo durante cada punto de inflexión. Como GAMBITO ESTRATÉGICO, puedes asignar cualquiera de tus fichas de Ungido no asignadas a agentes UNGIDO amigos. Ningún agente puede tener más de una ficha de Ungido. A continuación, si cuatro o más agentes amigos en la zona de aniquilación tienen una de tus fichas de Ungido, puedes elegir a uno de ellos para que esté bajo la mirada de los dioses hasta el final del punto de inflexión. Si un agente UNGIDO amigo tiene una de tus fichas de Ungido, sus armas tienen la regla de arma Certera 1. Si ese agente UNGIDO amigo está bajo la mirada de los dioses, puedes guardar uno de tus éxitos normales debidos a la regla de arma Certera 1 como éxito crítico en su lugar.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Aspirante temerario",
        t: "Cuando un agente UNGIDO amigo que se encuentre completamente dentro del territorio de tu oponente y no tenga una de tus fichas de Ungido dispare o combata, sus armas tienen la regla de arma Certera 1. Si un agente UNGIDO amigo que tenga una de tus fichas de Ungido está completamente dentro del territorio de tu oponente, sus armas tienen la regla de arma Castigadora.",
      },
      {
        n: "Aguante malévolo",
        t: "Siempre que un agente dispare contra un agente UNGIDO amigo que tenga una de tus fichas de Ungido o se encuentre completamente dentro del territorio de tu oponente, puedes repetir uno de tus dados de defensa.",
      },
      {
        n: "Ejecución gloriosa",
        t: "Elige un agente enemigo. Hasta el final del punto de inflexión, siempre que un agente UNGIDO amigo dispare, combata o contraataque contra ese agente enemigo, sus armas tienen la regla de arma Incesante, o Implacable si el agente que dispara, combate o contraataca tiene una de tus fichas de Ungido.",
      },
      {
        n: "Final rencoroso",
        t: "Siempre que un agente UNGIDO amigo resulte incapacitado, antes de retirarlo de la zona de aniquilación, tira 1D3: con un 3 (o 2+ si ese agente amigo tiene una de tus fichas de Ungido), inflige tantos daños como el resultado de la tirada a un agente enemigo a 2\" o menos del mismo y visible para él.",
      },
    ],
    f: [
      {
        n: "Momento de importancia",
        t: "Usa este ardid de tiroteo durante la activación de un agente UNGIDO amigo que esté bajo la MIRADA DE LOS DIOSES, antes o después de que realice una acción. Hasta el final de la activación de dicho agente, suma 1 a su atributo LPA.",
      },
      {
        n: "Recompensa merecida",
        t: "Usa este ardid de tiroteo cuando un agente enemigo resulte incapacitado por un agente UNGIDO amigo que se encuentre a 2\" o menos del mismo y tenga una de tus fichas de Ungido. Obtienes una ficha de Ungido.",
      },
      {
        n: "Frío desinterés",
        t: "Usa este ardid de tiroteo cuando un agente UNGIDO amigo realice una acción de Disparar y estés eligiendo un blanco válido. Tener otros agentes UNGIDO amigos en la zona de control de un agente enemigo no te impide elegir a dicho agente enemigo. Hasta el final de esa acción, siempre que descartes un dado de ataque como fallo, inflige daño igual al resultado del dado a un agente amigo a tu elección dentro de la zona de control del blanco.",
      },
      {
        n: "Favor oscuro",
        t: "Usa este ardid de tiroteo cuando un agente UNGIDO amigo que tenga una de tus fichas de Ungido sea elegido como blanco válido de una acción de Disparar, o sea elegido para combatir contra él durante la acción de Combatir. Elige un agente UNGIDO amigo distinto a 3\" o menos de ese primer agente amigo y visible para él, para que en su lugar se convierta en el blanco válido o sea el elegido para combatir contra él, según sea apropiado (aunque normalmente no fuera válido para ello). Si la acción era de Combatir, se considerará que ese otro agente se encuentra en la zona de control del agente que combate mientras dure esa acción. Si es la acción de Disparar, ese otro agente solo está en cobertura u ofuscado si el blanco original lo estaba. Este ardid no tiene ningún efecto si la acción era de Disparar y el arma a distancia en cuestión tiene la regla de arma Área o Ráfaga.",
      },
    ],
  },
  eq: [
    {
      n: "Trofeos siniestros",
      t: "Cuando un agente enemigo dispara, combate o contraataca contra un agente UNGIDO amigo que tenga una de tus fichas de Ungido y se encuentre a 2\" o menos de él, tu oponente no puede repetir los resultados de 1 en sus dados de ataque.",
    },
    {
      n: "Símbolos de adoración sangrienta",
      t: "Cada vez que un agente UNGIDO amigo termina una acción, si no durante esa acción no ha quedado incapacitado pero ha infligido daños a algún agente enemigo, recupera 1 herida perdida.",
    },
    { n: "Sello del caos", t: "El ardid de tiroteo Recompensa merecida te cuesta 0 PM." },
    {
      n: "Cuchillas viles",
      t: "Durante esta batalla, suma 1 a ambos atributos de Daño de cada bayoneta, bayoneta y escudo, y hoja improvisada de los agentes UNGIDO amigos.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Octubre 2026",
      ee: [
        {
          s: "Agente ogrete, regla zoquete",
          t: "Cambiar la parte relevante a: \"Debes gastar 1 PA adicional para que este agente realice la acción de Recoger marcador o acciones de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        { s: "Selección de comando", t: "“MATASANOS” añadido al segundo punto de flecha de la lista de puntos." },
        {
          s: "Ardides de tiroteo, oscuro favor",
          t: "Añade este texto al final del primer párrafo: “Si es la acción de Disparar, ese otro agente solo está a cubierto u ofuscado si el blanco original lo estaba.”",
        },
        {
          s: "Ardides de estrategia, final rencoroso",
          t: "Cambiar la parte relevante a: “Siempre que un agente UNGIDO amigo resulte incapacitado, antes de retirarlo de la zona de aniquilación, tira […]”",
        },
        {
          s: "Ardides de estrategia, ejecución gloriosa",
          t: "Cambia la primera frase a: “Elige un agente enemigo que sea visible para un agente UNGIDO amigo”.",
        },
        {
          s: "Agente matón, regla robusto",
          t: "Añade este texto al final: \"Esto no se acumula con la regla Revitalizado de los ESTIMULANTES (ver MATASANOS)\".",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente granadero de azufre traidor, regla deceso explosivo",
          t: "Cambia la primera frase a: “Si este agente resulta incapacitado, antes de retirarlo de la zona de aniquilación, puedes usar esta regla.”",
        },
        {
          s: "Agente cabecilla, regla liderar por la fuerza",
          t: "Cambiar la parte relevante a: “Siempre que este agente tenga una de tus fichas de Ungido, o esté completamente en el territorio del oponente, [...]”",
        },
        {
          s: "Agente sentenciador, regla disciplina rigurosa",
          t: "Añade este punto al final: “Siempre que un agente UNGIDO amigo se active a 6\" o menos de este agente, puedes ignorar cualquier cambio a los atributos de ese agente por estar lesionado hasta el final de su activación (incluidos los atributos de sus armas\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Buscar y destruir"],
    required: [
      {
        type: "CABECILLA",
        count: 1,
        loadouts: [
          { label: "Pistola automática; espada sierra", w: [{ n: "Pistola automática" }, { n: "Espada sierra" }] },
          { label: "Pistola automática; arma de energía", w: [{ n: "Pistola automática" }, { n: "Arma de energía" }] },
          { label: "Pistola láser; espada sierra", w: [{ n: "Pistola láser" }, { n: "Espada sierra" }] },
          { label: "Pistola láser; arma de energía", w: [{ n: "Pistola láser" }, { n: "Arma de energía" }] },
          { label: "Pistola bólter; espada sierra", w: [{ n: "Pistola bólter" }, { n: "Espada sierra" }] },
          { label: "Bólter; bayoneta", w: [{ n: "Bólter" }, { n: "Bayoneta" }] },
          { label: "Pistola de plasma; hoja improvisada", w: [{ n: "Pistola de plasma" }, { n: "Hoja improvisada" }] },
        ],
      },
    ],
    pool: {
      slots: 9,
      note: "Salvo Soldados, cada agente solo una vez. Ejecutor y Ogrete cuentan como dos selecciones. Máximo tres Tiradores y Francotirador en total, y solo un arma de plasma.",
      entries: [
        { type: "GRANADERO DE AZUFRE", max: 1 },
        { type: "CARNICERO", max: 1 },
        { type: "COMUNICADOR", max: 1 },
        { type: "DESOLLADOR", max: 1 },
        { type: "MATÓN", max: 1 },
        { type: "LIMPIATRINCHERAS", max: 1 },
        { type: "MATASANOS", max: 1 },
        { type: "TIRADOR", max: 1, key: "t-llamas", label: "Tirador · lanzallamas" },
        { type: "TIRADOR", max: 1, key: "t-granadas", label: "Tirador · lanzagranadas" },
        { type: "TIRADOR", max: 1, key: "t-fusion", label: "Tirador · rifle de fusión" },
        { type: "TIRADOR", max: 1, key: "t-plasma", label: "Tirador · rifle de plasma" },
        { type: "FRANCOTIRADOR", max: 1 },
        { type: "EJECUTOR", max: 1, cost: 2 },
        { type: "OGRETE", max: 1, cost: 2 },
        { type: "SOLDADO", max: null },
      ],
    },
    constraints: [
      {
        types: ["TIRADOR", "FRANCOTIRADOR"],
        max: 3,
        label: "Máx. 3 Tiradores/Francotirador",
        msg: "No puedes elegir más de tres Tiradores y Francotirador en total.",
      },
      { match: "plasma", max: 1, label: "Máx. 1 plasma", msg: "Solo puedes tener un agente con arma de plasma." },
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

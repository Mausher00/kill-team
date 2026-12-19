// ============================================================
//  data/insidiadoras-celestes.js — Insidiadoras Celestes
//  Generado desde el PDF oficial: Celestian Insidiants (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['insidiadoras-celestes'] = {
  id: "insidiadoras-celestes",
  name: "Insidiadoras Celestes",
  subfaction: "Adepta Sororitas",
  icon: "⚔️",
  img: "imagenes/insidiadoras-celestes.webp",
  desc: "Celestes de la Adepta Sororitas especializadas en dar caza a psíquicos y herejes con reliquias nulificadoras.",
  tags: ["Imperium", "Seguridad", "Buscar y destruir"],
  version: "Noviembre 2026",
  source: "Celestian Insidiants (dic. 2026)",
  ops: [
    {
      id: "superiora",
      name: "Insidiadora Superiora",
      type: "SUPERIORA",
      img: "imagenes/insidiadoras-celestes-img/insidiadora-superiora.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 10 },
      kw: ["INSIDIADORA CELESTE", "IMPERIUM", "ADEPTA SORORITAS", "LÍDER", "SUPERIORA"],
      w: [
        {
          n: "Lanzaestacas condenación reliquia",
          a: 4,
          i: "3+",
          d: "2/2",
          r: ["AntiPSÍQUICO*", "Críticos de penetración 1", "Devastadora 2", "Letal 5+", "Silenciosa"],
        },
        { n: "Pistola bólter reliquia", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Letal 5+"] },
        { n: "Pistola infierno", a: 4, i: "3+", d: "4/2", r: ["Alcance 3\"", "Devastadora 3", "Penetración 2"] },
        { n: "Maza nulificadora", a: 4, i: "3+", d: "4/4", r: ["AntiPSÍQUICO*", "Choque"] },
      ],
      ru: [
        {
          n: "Ejemplo santo",
          t: "Una vez por punto de inflexión, si esta agente es INSPIRADORA, puedes usar un ardid de tiroteo por 0PM si esta es la agente INSIDIADORA CELESTE especificada (incluyendo Repetición de mando si se tiró el dado de ataque o defensa para esta agente).",
        },
        {
          n: "Mentora Espiritual (1PA)",
          t: "APOYO. Elige una agente INSIDIADORA CELESTE amiga a 6” o menos de esta agente y visible para ella. Esa agente se vuelve INSPIRADORA. Esta agente no puede realizar esta acción sin está en la zona de control de algún agente enemigo, ni más de una vez por punto de inflexión.",
          isAct: true,
        },
      ],
    },
    {
      id: "abjuradora",
      name: "Insidiadora Abjuradora",
      type: "ABJURADORA",
      img: "imagenes/insidiadoras-celestes-img/insidiadora-abjuradora.webp",
      s: { lpa: 2, mov: "6\"", salv: "2+", h: 11 },
      kw: ["INSIDIADORA CELESTE", "IMPERIUM", "ADEPTA SORORITAS", "ABJURADORA"],
      w: [
        { n: "Espada bendita y praesidium protectiva (defensiva)", a: 4, i: "3+", d: "4/6", r: ["Escudo*"] },
        { n: "Espada bendita y praesidium protectiva (ofensiva)", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Escudo",
          t: "Cuando esta agente combate o contraataca con este perfil de arma, cada uno de tus bloqueos puede asignarse para bloquear dos éxitos sin resolver (en lugar de uno).",
        },
        {
          n: "Defensora santa",
          t: "Una vez por punto de inflexión, puedes usar esta regla cuando una agente INSIDIADORA CELESTE amiga a 2\" o menos de esta agente y visible para ella sea elegida como blanco válido de una acción de Disparar o para combatir contra ella durante una acción de Combatir. Si lo haces, esta agente es tomada como blanco válido en su lugar (incluso si normalmente no sería válido). Si es una acción de Combatir, esta agente se considera que está en la zona de control del agente que combate mientras dure esa acción. Si es una acción de Disparar, esta agente solo está tras cobertura u ofuscada si lo estaba el blanco original. Esta regla no tiene efecto si es una acción de Disparar y el arma a distancia tiene la regla de armas Área o Ráfaga.",
        },
      ],
    },
    {
      id: "censora",
      name: "Insidiadora Censora",
      type: "CENSORA",
      img: "imagenes/insidiadoras-celestes-img/insidiadora-censora.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 9 },
      kw: ["INSIDIADORA CELESTE", "IMPERIUM", "ADEPTA SORORITAS", "CENSORA"],
      w: [{ n: "Vara de monición", a: 4, i: "4+", d: "5/5", r: ["AntiPSÍQUICO*", "Brutal", "Choque"] }],
      ru: [
        {
          n: "Portadora de la vara de monición",
          t: "Al determinar el control de un marcador, trata el atributo LPA de esta agente como si fuese 1 mayor de lo que es. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto.",
        },
        {
          n: "Campo nulificador",
          t: "Esta agente empieza la batalla con un alcance nulificador de 1\". Siempre que un agente enemigo esté en el alcance nulificador de esta agente, resta 2\" al atributo Movimiento de ese agente enemigo y empeora en 1 el atributo Impactar de sus armas (esto no se acumula con estar lesionado).",
        },
        {
          n: "Ritual de Nulificación (1PA)",
          t: "Suma 1\" al alcance nulificador de esta agente (hasta un máximo de 5\"). Las fichas de Nulificación de la guía de fichas y marcadores están numeradas, así que usa la ficha numerada que corresponda al alcance nulificador de esta agente. Esta agente no puede realizar esta acción si está en la zona de control de un agente enemigo, ni más de una vez por punto de inflexión.",
          isAct: true,
        },
      ],
    },
    {
      id: "incineradora",
      name: "Insidiadora Incineradora",
      type: "INCINERADORA",
      img: "imagenes/insidiadoras-celestes-img/insidiadora-incineradora.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 9 },
      kw: ["INSIDIADORA CELESTE", "IMPERIUM", "ADEPTA SORORITAS", "INCINERADORA"],
      w: [
        { n: "Pistola lanzallamas (normal)", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\"", "Ráfaga 1\"", "Saturación"] },
        { n: "Pistola lanzallamas (tromba)", a: 4, i: "2+", d: "3/3", r: ["Alcance 4\"", "Buscadora (Ligero)", "Ráfaga 0\"1", "Saturación"] },
        { n: "Maza nulificadora", a: 4, i: "3+", d: "4/4", r: ["AntiPSÍQUICO*", "Choque"] },
      ],
      ru: [
        {
          n: "Pira de inspiración",
          t: "Una vez por punto de inflexión, puedes usar esta regla cuando esta agente inflija daño a un agente enemigo con cualquier perfil de su pistola lanzallamas pero no lo incapacite. Si lo haces, puedes elegir una agente INSIDIADORA CELESTE amiga a 6\" o menos de esta agente. Esa agente se vuelve INSPIRADORA. 1Recuerda que Ráfaga 0\" significa que no puedes elegir blancos secundarios, pero esta arma sigue teniendo la regla de armas Ráfaga a efectos de todas las demás reglas, p.ej., la regla de Fortaleza compacta (ver Zona de aniquilación: Volkus, Libro básico de Kill Team).",
        },
      ],
    },
    {
      id: "denuncia",
      name: "Insidiadora Denuncia",
      type: "DENUNCIA",
      img: "imagenes/insidiadoras-celestes-img/insidiadora-denuncia.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 9 },
      kw: ["INSIDIADORAS CELESTES", "IMPERIUM", "ADEPTA SORORITAS", "DENUNCIA"],
      w: [
        { n: "Voz de condenación", a: 5, i: "3+", d: "1/1", r: ["Alcance 6\"", "Aturdidora", "Buscadora"] },
        { n: "Báculo de declamación", a: 4, i: "3+", d: "3/3", r: ["Choque"] },
      ],
      ru: [
        {
          n: "Exorcista acusadora",
          t: "Siempre que esta agente sea INSPIRADORA, el ardid de estrategia Sospechar y eliminar te cuesta 0PM si el agente enemigo o el marcador que elijas es visible para esta agente o está a 6\" o menos de ella.",
        },
        {
          n: "Contad Sus Hazañas (1PA)",
          t: "APOYO. Elige una agente INSIDIADORA CELESTE INSPIRADORA amiga a 6\" o menos de esta agente y visible para ella. Esa agente ya no es INSPIRADORA. Después, elige otra agente INSIDIADORA CELESTE amiga a 6\" o menos de esta agente y visible para ella. Resuelve una EXALTACIÓN de la regla de facción Martirio sobre esa agente (que no sea Exigencia). Esta agente no puede realizar esta acción si está en la zona de control de algún agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "mortisanctus",
      name: "Insidiadora Mortisanctus",
      type: "MORTISANCTUS",
      img: "imagenes/insidiadoras-celestes-img/insidiadora-mortisanctus.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 9 },
      kw: ["INSIDIADORA CELESTE", "IMPERIUM", "ADEPTA SORORITAS", "MORTISANCTUS"],
      w: [{ n: "Espadón bendito", a: 4, i: "3+", d: "4/6", r: ["Brutal", "Letal 5+"] }],
      ru: [
        {
          n: "Ultimátum fervoroso",
          t: "GAMBITO ESTRATÉGICO de una vez por batalla. Elige un agente enemigo a 8\" o menos de esta agente para lanzarle un ultimátum. Tu oponente debe aceptar o rechazar ese ultimátum (si es un agente no jugador, tira 1D6: con 4+, acepta el ultimátum; de lo contrario, lo rechaza). Si acepta el ultimátum, siempre que esta agente combate o contraataca contra ese agente enemigo, suma 1 al atributo Ataque del espadón bendito de esta agente. La primera vez durante la batalla que esta agente incapacite a ese agente enemigo mientras esté combatiendo o contraatacando, suma 1 al atributo Ataque del espadón bendito de esta agente hasta el final de la batalla. En cualquier caso, esto será hasta un máximo de 5. Si rechaza el ultimátum, siempre que ese agente enemigo combata o contraataque contra una agente INSIDIADORA CELESTE amiga, resta 1 al atributo Ataque de las armas de ese agente enemigo.",
        },
        {
          n: "Postura de esgrima",
          t: "Cuando esta agente combata o contraataque, puedes resolver uno de tus éxitos antes del orden normal. Si lo haces, ese éxito debe usarse para bloquear.",
        },
      ],
    },
    {
      id: "relicaria",
      name: "Insidiadora Relicaria",
      type: "RELICARIA",
      img: "imagenes/insidiadoras-celestes-img/insidiadora-relicaria.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 9 },
      kw: ["INSIDIADORA CELESTE", "IMPERIUM", "ADEPTA SORORITAS", "RELICARIA"],
      w: [
        { n: "Lanzaestacas condenación", a: 4, i: "3+", d: "2/2", r: ["AntiPSÍQUICO*", "Críticos de penetración 1", "Devastadora 1", "Silenciosa"] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Culata", a: 3, i: "3+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Portadora del simulacrum nullificatus",
          t: "Al determinar el control de un marcador, considera el atributo LPA total de los agentes enemigos que lo disputen como si fuera 1 menor si al menos uno de esos agentes enemigos está a 3\" o menos de esta agente. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio es acumulable con esto.",
        },
        {
          n: "Devoción",
          t: "Al final de cada una de las activaciones de esta agente, si es INSPIRADORA y controla un marcador de objetivo o uno de tus marcadores de misión, una agente INSIDIADORA CELESTE amiga a 6\" o menos de ella y para la que esta agente sea visible se vuelve INSPIRADORA.",
        },
      ],
    },
    {
      id: "combatiente",
      name: "Insidiadora Combatiente",
      type: "COMBATIENTE",
      img: "imagenes/insidiadoras-celestes-img/insidiadora-combatiente.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 9 },
      kw: ["INSIDIADORA CELESTE", "IMPERIUM", "ADEPTA SORORITAS", "COMBATIENTE"],
      w: [
        { n: "Lanzaestacas condenación", a: 4, i: "3+", d: "2/2", r: ["AntiPSÍQUICO*", "Críticos de penetración 1", "Devastadora 1", "Silenciosa"] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Maza nulificadora", a: 4, i: "3+", d: "4/4", r: ["AntiPSÍQUICO*", "Choque"] },
      ],
      ru: [
        {
          n: "Golpes inspirados",
          t: "Siempre que esta agente sea INSPIRADORA, suma 1 al atributo Daño crítico de las armas de su tarjeta de datos.",
        },
      ],
    },
  ],
  fr: {
    name: "Exaltaciones",
    type: "REGLA DE FACCIÓN",
    text: "EXALTACIÓN EFECTO Hasta el final de la batalla, suma 1 al atributo LPA de esa Ardor agente. No puedes elegir esta EXALTACIÓN para una agente SUPERIORA. Hasta el final de la batalla, las armas de la tarjeta de datos Ira de esa agente tienen la regla de armas Incesante. Esa agente recupera hasta Restauración 1D3+2 heridas perdidas. Esa agente puede realizar de inmediato una acción de Cargar o Correr (si es de Cargar, no puede mover más Exigencia de 3\"), pero debe terminar ese movimiento más cerca de esa agente INSPIRADORA incapacitada.",
    orders: [
      {
        n: "Armas de las cazadoras de brujos",
        t: "Las armas a distancia PSÍQUICA no pueden infligir daño a agentes INSIDIADORA CELESTE amigas. Las agentes INSIDIADORA CELESTE amigas no pueden ser elegidas para los efectos de acciones PSÍQUICA y se considera que nunca están en el alcance requerido por esas acciones. Mientras un agente esté a 3\" o menos de una agente INSIDIADORA CELESTE amiga:\n• Ese agente no puede realizar acciones PSÍQUICA ni usar reglas adicionales PSÍQUICA.\n• Ese agente no puede usar armas a distancia PSÍQUICA.\n• Las armas de combate PSÍQUICA no tienen reglas de armas y no pueden tener atributos Daño mayores que 3/4. Algunas armas de las reglas de este comando tienen la regla de armas AntiPSÍQUICO, indicada abajo. *AntiPSÍQUICO: Cuando esta arma se use contra un agente que tenga la clave PSÍQUICO, tiene la regla de armas Letal 5+.",
      },
      {
        n: "Martirio",
        t: "Siempre que una agente INSIDIADORA CELESTE INSPIRADORA amiga sea incapacitada, antes de retirarla de la zona de aniquilación, elige otra agente INSIDIADORA CELESTE amiga para quien esa agente sea visible o que esté a 6\" o menos de ella. La agente elegida gana una EXALTACIÓN (las agentes incapacitadas no pueden ser elegidas para una EXALTACIÓN).",
      },
      {
        n: "Inspiración",
        t: "Siempre que una agente INSIDIADORA CELESTE amiga:\n• Incapacita a un agente enemigo que tenga un atributo Heridas de 6 o más, esa agente amiga se vuelve INSPIRADORA.\n• Realiza una acción de Cargar, antes de mover, se vuelve INSPIRADORA. Siempre que una agente INSIDIADORA CELESTE amiga sea INSPIRADORA, las armas de su tarjeta de datos tienen la regla de armas Severa.",
      },
    ],
  },
  frs: [
    {
      name: "Exaltaciones",
      text: "EXALTACIÓN EFECTO Hasta el final de la batalla, suma 1 al atributo LPA de esa Ardor agente. No puedes elegir esta EXALTACIÓN para una agente SUPERIORA. Hasta el final de la batalla, las armas de la tarjeta de datos Ira de esa agente tienen la regla de armas Incesante. Esa agente recupera hasta Restauración 1D3+2 heridas perdidas. Esa agente puede realizar de inmediato una acción de Cargar o Correr (si es de Cargar, no puede mover más Exigencia de 3\"), pero debe terminar ese movimiento más cerca de esa agente INSPIRADORA incapacitada.",
      subs: [],
    },
    {
      name: "Armas de las cazadoras de brujos",
      text: "Las armas a distancia PSÍQUICA no pueden infligir daño a agentes INSIDIADORA CELESTE amigas. Las agentes INSIDIADORA CELESTE amigas no pueden ser elegidas para los efectos de acciones PSÍQUICA y se considera que nunca están en el alcance requerido por esas acciones. Mientras un agente esté a 3\" o menos de una agente INSIDIADORA CELESTE amiga:\n• Ese agente no puede realizar acciones PSÍQUICA ni usar reglas adicionales PSÍQUICA.\n• Ese agente no puede usar armas a distancia PSÍQUICA.\n• Las armas de combate PSÍQUICA no tienen reglas de armas y no pueden tener atributos Daño mayores que 3/4. Algunas armas de las reglas de este comando tienen la regla de armas AntiPSÍQUICO, indicada abajo. *AntiPSÍQUICO: Cuando esta arma se use contra un agente que tenga la clave PSÍQUICO, tiene la regla de armas Letal 5+.",
      subs: [],
    },
    {
      name: "Martirio",
      text: "Siempre que una agente INSIDIADORA CELESTE INSPIRADORA amiga sea incapacitada, antes de retirarla de la zona de aniquilación, elige otra agente INSIDIADORA CELESTE amiga para quien esa agente sea visible o que esté a 6\" o menos de ella. La agente elegida gana una EXALTACIÓN (las agentes incapacitadas no pueden ser elegidas para una EXALTACIÓN).",
      subs: [],
    },
    {
      name: "Inspiración",
      text: "Siempre que una agente INSIDIADORA CELESTE amiga:\n• Incapacita a un agente enemigo que tenga un atributo Heridas de 6 o más, esa agente amiga se vuelve INSPIRADORA.\n• Realiza una acción de Cargar, antes de mover, se vuelve INSPIRADORA. Siempre que una agente INSIDIADORA CELESTE amiga sea INSPIRADORA, las armas de su tarjeta de datos tienen la regla de armas Severa.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Sufrimiento y sacrificio",
        t: "Siempre que una agente INSIDIADORA CELESTE amiga herida dispare, combata o contraataque contra un agente enemigo, sus armas tienen la regla de armas Equilibrada.",
      },
      {
        n: "Resiliencia santa",
        t: "Siempre que una agente INSIDIADORA CELESTE INSPIRADORA amiga esté combatiendo o contraatacando, los daños normales y críticos de 4 o más infligen 1 daño menos a esa agente amiga.",
      },
      {
        n: "Sospechar y eliminar",
        t: "Elige un agente enemigo o un marcador. Si eliges un agente enemigo, ese agente y todos los demás agentes enemigos visibles para él y a 2\" o menos de él obtienen una de tus fichas de Sospecha hasta el final del punto de inflexión. Si elegiste un marcador, cada agente enemigo que dispute ese marcador obtiene una de tus fichas de Sospecha hasta el final del punto de inflexión. Siempre que una agente INSIDIADORA CELESTE amiga dispare o combata contra un agente que tiene una de tus fichas de Sospecha, las armas de esa agente amiga tienen la regla de armas Castigadora.",
      },
      {
        n: "Determinación iracunda",
        t: "Siempre que un agente dispare contra una agente INSIDIADORA CELESTE amiga que tenga una orden de trabarse, puedes repetir uno de tus dados de defensa.",
      },
    ],
    f: [
      {
        n: "Persecución inquebrantable",
        t: "Usa este ardid de tiroteo durante la activación de una agente INSIDIADORA CELESTE amiga, antes o después de que realice una acción. Hasta el final de la activación de esa agente, puedes ignorar cualquier cambio a su atributo Movimiento. Si esa agente es INSPIRADORA, suma 1\" a su atributo Movimiento hasta el final de esa activación. Si esa agente se vuelve INSPIRADORA por realizar una acción de Cargar, puedes usar este ardid antes de que mueva para obtener el movimiento adicional (esto tiene prioridad sobre la regla de no cambiar atributos durante una acción).",
      },
      {
        n: "Odio ardiente",
        t: "Usa este ardid de tiroteo después de tirar tus dados de ataque para una agente INSIDIADORA CELESTE amiga si está disparando, combatiendo o contraatacando contra un agente enemigo que no tenga la clave IMPERIUM. Hasta el final de esa secuencia, las armas de esa agente amiga tienen la regla de armas Incesante; si ese agente enemigo tiene también las claves CAOS y/o PSÍQUICO, en su lugar, hasta el final de esa secuencia, las armas de esa agente amiga tienen la regla de armas Implacable.",
      },
      {
        n: "Gloria a las mártires",
        t: "Usa este ardid de tiroteo cuando una agente INSIDIADORA CELESTE amiga quede incapacitada al combatir o contraatacar. Puedes golpear al agente enemigo en esa secuencia con uno de tus éxitos sin resolver antes de retirarla de la zona de aniquilación. Si, como resultado, ese agente enemigo queda incapacitado, esa agente amiga se vuelve INSPIRADORA antes de retirarla de la zona de aniquilación y puedes resolver la regla de facción Martirio.",
      },
      {
        n: "Fe y furia",
        t: "Usa este ardid de tiroteo cuando una agente INSIDIADORA CELESTE amiga esté combatiendo y golpees al agente enemigo en esa secuencia con un éxito crítico. Tras resolver ese golpe, inflige 1D3 daños a cada otro agente enemigo a 2\" o menos de esa agente amiga y visible para ella en el orden que elijas (tira por separado para cada uno). Ten en cuenta que la agente amiga se volverá INSPIRADORA si algún agente enemigo con un atributo Heridas de 6 o más queda incapacitado como resultado de este daño.",
      },
    ],
  },
  eq: [
    {
      n: "Reliquias santas",
      t: "Puedes usar esta regla siempre que un dado de ataque vaya a infligir daño a una agente INSIDIADORA CELESTE amiga. Si lo haces, tira 1D6, o 2D6 si esa agente es INSPIRADORA: si sacas algún 6, ignora el daño infligido por ese dado de ataque. No puedes ignorar más de un dado de ataque por punto de inflexión y dos dados de ataque por batalla con esta regla.",
    },
    {
      n: "Autoflagelante",
      t: "Puedes usar esta regla siempre que se active una agente INSIDIADORA CELESTE amiga. Si la usas, tira 1D6 e inflige a esa agente tantos daños como la mitad del resultado (redondea al alza); con 4+, además esa agente se vuelve INSPIRADORA. No puedes hacer INSPIRADORA con esta regla a más de una agente amiga en cada punto de inflexión.",
    },
    {
      n: "Granadas antipsíquicos",
      t: "Este equipo te permite elegir dos granadas especiales del equipo de granadas especiales (ver equipo universal) y deben ser todas granadas aturdidoras. Si también eliges ese equipo como equipo normal, no puedes elegir granadas aturdidoras (para tener más de dos). Siempre que un agente realice un chequeo de aturdimiento como resultado de la acción Granada aturdidora de una agente INSIDIADORA CELESTE amiga, si el resultado es 3+, también infliges tantos daños contra él como la mitad del resultado (redondea al alza). Si ese primer agente tiene la clave PSÍQUICO, le infliges en su lugar tantos daños como el resultado de la tirada.",
    },
    {
      n: "Vocifera mortis",
      t: "Una vez por batalla, puedes usar esta regla cuando una agente INSIDIADORA CELESTE INSPIRADORA amiga quede incapacitada. Si lo haces, de cara a la regla de facción Martirio la otra agente INSIDIADORA CELESTE amiga que elijas puede ser una que no sea visible para esa agente ni esté a 6\" o menos de ella.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Equipo de facción, reliquias santas",
          t: "Cambia la última frase a: \"No puedes ignorar más de un dado de ataque por punto de inflexión y dos dados de ataque por batalla con esta regla\".",
        },
        {
          s: "Agente denuncia, acción contad sus hazañas",
          t: "Cambia la última frase del efecto a: “Resuelve una EXALTACIÓN de la regla de facción Martirio sobre esa agente (salvo Exigencia)”. Esta sección aclara interacciones complejas o ambiguas entre reglas. P: ¿Puede un agente a 3\" o menos de alguna agente INSIDIADORA CELESTE elegirse para una regla o acción PSÍQUICA por otro agente fuera de esa distancia? A: No. Un agente no puede beneficiarse de ser elegido para, ni usar de ninguna manera una regla PSÍQUICA mientras esté dentro del alcance de alguna AGENTE INSIDIADORA CELESTE amiga. Ninguna regla PSÍQUICA tiene efecto alguno sobre agentes dentro de la distancia especificada por la regla de facción Armas de las cazadoras de brujos.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [
      {
        type: "SUPERIORA",
        count: 1,
        loadouts: [
          {
            label: "Lanzaestacas condenación; pistola bólter reliquia; maza nulificadora",
            w: [{ n: "Lanzaestacas condenación" }, { n: "Pistola bólter reliquia" }, { n: "Maza nulificadora" }],
          },
          { label: "Pistola infierno; maza nulificadora", w: [{ n: "Pistola infierno" }, { n: "Maza nulificadora" }] },
        ],
      },
    ],
    pool: {
      slots: 8,
      note: "Salvo Incineradoras y Combatientes, cada agente solo una vez. Hasta dos Incineradoras.",
      entries: [
        { type: "ABJURADORA", max: 1 },
        { type: "CENSORA", max: 1 },
        { type: "INCINERADORA", max: 2 },
        { type: "DENUNCIA", max: 1 },
        { type: "MORTISANCTUS", max: 1 },
        { type: "RELICARIA", max: 1 },
        { type: "COMBATIENTE", max: null },
      ],
    },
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

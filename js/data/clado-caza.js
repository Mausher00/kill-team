// ============================================================
//  data/clado-caza.js — Clado de Caza
//  Generado desde el PDF oficial: Hunter Clade (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['clado-caza'] = {
  id: "clado-caza",
  name: "Clado de Caza",
  subfaction: "Adeptus Mechanicus",
  icon: "🎯",
  img: "imagenes/clado-caza.webp",
  desc: "Skitarii y sicarianos del Adeptus Mechanicus enviados a cazar presas con precisión implacable.",
  tags: ["Imperium", "Reconocimiento", "Buscar y destruir"],
  version: "Octubre 2026",
  source: "Hunter Clade (oct. 2026)",
  ops: [
    {
      id: "princeps-ferracechador-sicariano",
      name: "Princeps Ferracechador Sicariano",
      type: "PRINCEPS FERRACECHADOR SICARIANO",
      img: "imagenes/clado-caza-img/princeps-ferracechador-sicariano.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 11 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "LÍDER", "SICARIANO", "FERRACECHADOR", "PRINCEPS"],
      w: [{ n: "Garracorde y filos transónicos", a: 5, i: "3+", d: "4/6", r: ["Desgarradora", "Equilibrada"] }],
      ru: [
        {
          n: "Cántico de Destrucción",
          t: "Cuando un agente FERRACECHADOR CLADO DE CAZA amigo a 3\" o menos de este agente combate, la primera vez que golpees con un éxito crítico durante esa secuencia, inflige 1 daño adicional.",
        },
        {
          n: "Acechador del yermo",
          t: "Siempre que un agente dispare contra este agente, si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional o en su lugar puedes guardar una salvación por cobertura como éxito crítico. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
        },
        {
          n: "Protocolo de control",
          t: "Puedes usar el ardid de tiroteo Sobreescribir orden por 0PM si el agente CLADO DE CAZA amigo especificado es visible para este agente.",
        },
      ],
    },
    {
      id: "princeps-infiltrador-sicariano",
      name: "Princeps Infiltrador Sicariano",
      type: "PRINCEPS INFILTRADOR SICARIANO",
      img: "imagenes/clado-caza-img/princeps-infiltrador-sicariano.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 11 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "LÍDER", "SICARIANO", "INFILTRADOR", "PRINCEPS"],
      w: [
        { n: "Bláster flechete", a: 5, i: "3+", d: "2/2", r: ["Alcance 8\"", "Saturación", "Silenciosa"] },
        { n: "Carabina", a: 4, i: "3+", d: "3/4", r: ["Incesante"] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
        { n: "Vara táser", a: 4, i: "3+", d: "3/4", r: ["Choque", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Cántico de Salmo ensombrecedor",
          t: "Siempre que un agente INFILTRADOR CLADO DE CAZA amigo está a 3\" o menos de este agente, tiene una orden de ocultarse y está a cubierto, ese agente amigo no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.",
        },
        {
          n: "Protocolo de control",
          t: "Puedes usar el ardid de tiroteo Sobreescribir orden por 0PM si el agente CLADO DE CAZA amigo especificado es visible para este agente.",
        },
      ],
    },
    {
      id: "alfa-explorador-skitarii",
      name: "Alfa Explorador Skitarii",
      type: "ALFA EXPLORADOR SKITARII",
      img: "imagenes/clado-caza-img/alfa-explorador-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "LÍDER", "SKITARII", "EXPLORADOR", "ALFA"],
      w: [
        { n: "Pistola voltaica", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Aturdidora", "Penetración 1"] },
        { n: "Fusil galvánico", a: 4, i: "3+", d: "3/4", r: ["Críticos de penetración 1", "Pesada (solo Reposicionarse)"] },
        { n: "Pistola radium artesanal", a: 4, i: "3+", d: "2/4", r: ["Alcance 8\"", "Desgarradora", "Equilibrada"] },
        { n: "Pistola bláster phosphor", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Área 1\"", "Severa"] },
        { n: "Maza voltaica", a: 4, i: "4+", d: "4/5", r: ["Choque"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
        { n: "Arma de energía", a: 4, i: "4+", d: "4/6", r: ["Letal 5+"] },
        { n: "Vara táser", a: 4, i: "4+", d: "3/4", r: ["Choque", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Cántico de Eliminación",
          t: "Mientras un agente EXPLORADOR CLADO DE CAZA amigo esté a 3\" o menos de este agente, las armas a distancia de ese agente amigo tienen la regla de armas Castigadora.",
        },
        {
          n: "Protocolos de apuntado",
          t: "Cuando este agente dispara, si no se ha movido durante la activación o si es una reacción, las armas a distancia de su tarjeta de datos tiene la regla de armas Letal 5+. Ten en cuenta que este agente no tiene prohibido moverse tras disparar.",
        },
        {
          n: "Protocolo de control",
          t: "Puedes usar el ardid de tiroteo Sobreescribir orden por 0PM si el agente CLADO DE CAZA amigo especificado es visible para este agente.",
        },
      ],
    },
    {
      id: "alfa-de-vanguardia-skitarii",
      name: "Alfa de Vanguardia Skitarii",
      type: "ALFA DE VANGUARDIA SKITARII",
      img: "imagenes/clado-caza-img/alfa-de-vanguardia-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "LÍDER", "SKITARII", "VANGUARDIA", "ALFA"],
      w: [
        { n: "Pistola voltaica", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Aturdidora", "Penetración 1"] },
        { n: "Pistola radium artesanal", a: 4, i: "3+", d: "2/4", r: ["Alcance 8\"", "Desgarradora", "Equilibrada"] },
        { n: "Pistola bláster phosphor", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Área 1\"", "Severa"] },
        { n: "Carabina radium", a: 4, i: "3+", d: "2/4", r: ["Desgarradora"] },
        { n: "Maza voltaica", a: 4, i: "4+", d: "4/5", r: ["Choque"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
        { n: "Arma de energía", a: 4, i: "4+", d: "4/6", r: ["Letal 5+"] },
        { n: "Vara táser", a: 4, i: "4+", d: "3/4", r: ["Choque", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Cántico del Brillo",
          t: "Mientras un agente enemigo esté a 3\" o menos de este agente y bajo los efectos de la regla Irradiación, resta 1 al atributo Ataque de las armas de ese agente enemigo.",
        },
        {
          n: "Irradiación",
          t: "Mientras un agente enemigo esté a 2\" o menos de algún agente VANGUARDIA CLADO DE CAZA amigo, empeora en 1 el atributo Impactar de las armas de ese agente enemigo. Esto no se acumula con estar lesionado.",
        },
        {
          n: "Protocolo de control",
          t: "Puedes usar el ardid de tiroteo Sobreescribir orden por 0PM si el agente CLADO DE CAZA amigo especificado es visible para este agente.",
        },
      ],
    },
    {
      id: "combatiente-infiltrador-sicariano",
      name: "Combatiente Infiltrador Sicariano",
      type: "COMBATIENTE INFILTRADOR SICARIANO",
      img: "imagenes/clado-caza-img/combatiente-infiltrador-sicariano.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 10 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SICARIANO", "INFILTRADOR", "COMBATIENTE"],
      w: [
        { n: "Bláster flechete", a: 5, i: "3+", d: "2/2", r: ["Alcance 8\"", "Saturación", "Silenciosa"] },
        { n: "Carabina", a: 4, i: "3+", d: "3/4", r: ["Incesante"] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
        { n: "Vara táser", a: 4, i: "3+", d: "3/4", r: ["Choque", "Letal 5+"] },
      ],
      ru: [],
    },
    {
      id: "combatiente-ferracechador-sicariano",
      name: "Combatiente Ferracechador Sicariano",
      type: "COMBATIENTE FERRACECHADOR SICARIANO",
      img: "imagenes/clado-caza-img/combatiente-ferracechador-sicariano.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 10 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SICARIANO", "FERRACECHADOR", "COMBATIENTE"],
      w: [
        { n: "Garracorde y cuchilla transónica", a: 5, i: "3+", d: "4/5", r: ["Equilibrada"] },
        { n: "Filos transónicos", a: 5, i: "3+", d: "4/6", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Acechador del yermo",
          t: "Siempre que un agente dispare contra este agente, si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional o en su lugar puedes guardar una salvación por cobertura como éxito crítico. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
        },
      ],
    },
    {
      id: "diktat-explorador-skitarii",
      name: "Diktat Explorador Skitarii",
      type: "DIKTAT EXPLORADOR SKITARII",
      img: "imagenes/clado-caza-img/diktat-explorador-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SKITARII", "EXPLORADOR", "DIKTAT"],
      w: [
        { n: "Fusil galvánico", a: 4, i: "3+", d: "3/4", r: ["Críticos de penetración 1", "Pesada (solo Reposicionarse)"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Protocolos de apuntado",
          t: "Cuando este agente dispara, si no se ha movido durante la activación o si es una reacción, las armas a distancia de su tarjeta de datos tiene la regla de armas Letal 5+. Ten en cuenta que este agente no tiene prohibido moverse tras disparar.",
        },
        {
          n: "Señal (1PA)",
          t: "APOYO. Elige un agente CLADO DE CAZA amigo distinto a 6\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "tirador-explorador-skitarii",
      name: "Tirador Explorador Skitarii",
      type: "TIRADOR EXPLORADOR SKITARII",
      img: "imagenes/clado-caza-img/tirador-explorador-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SKITARII", "EXPLORADOR", "TIRADOR"],
      w: [
        { n: "Rifle voltaico", a: 4, i: "3+", d: "4/5", r: ["Aturdidora", "Penetración 1"] },
        { n: "Caliver de plasma (normal)", a: 4, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Caliver de plasma (sobrecarga)", a: 4, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Arcabuz transuránico (móvil)", a: 4, i: "3+", d: "4/3", r: ["Devastadora 2", "Pesada (solo Correr)", "Penetración 1"] },
        { n: "Arcabuz transuránico (inmóvil)", a: 4, i: "2+", d: "4/3", r: ["Devastadora 3", "Penetración 1", "Pesada", "Severa"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Protocolos de apuntado",
          t: "Cuando este agente dispara, si no se ha movido durante la activación o si es una reacción, las armas a distancia de su tarjeta de datos tiene la regla de armas Letal 5+. Ten en cuenta que este agente no tiene prohibido moverse tras disparar. 60x35 25 1 2",
        },
      ],
    },
    {
      id: "supervisor-explorador-skitarii",
      name: "Supervisor Explorador Skitarii",
      type: "SUPERVISOR EXPLORADOR SKITARII",
      img: "imagenes/clado-caza-img/supervisor-explorador-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SKITARII", "EXPLORADOR", "SUPERVISOR"],
      w: [
        { n: "Fusil galvánico", a: 4, i: "3+", d: "3/4", r: ["Críticos de penetración 1", "Pesada (solo Reposicionarse)"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Protocolos de apuntado",
          t: "Cuando este agente dispara, si no se ha movido durante la activación o si es una reacción, las armas a distancia de su tarjeta de datos tiene la regla de armas Letal 5+. Ten en cuenta que este agente no tiene prohibido moverse tras disparar.",
        },
        {
          n: "Avistar (1PA)",
          t: "APOYO. Elige un agente enemigo visible para este agente. Hasta el final del punto de inflexión, siempre que un agente CLADO DE CAZA amigo a 3\" o menos de este agente dispare contra ese agente enemigo, puedes usar este efecto.",
          isAct: true,
        },
        {
          n: "Si lo haces",
          t: "• Las armas a distancia de ese agente amigo tienen la regla de arma Buscadora (Ligero).\n• Ese agente enemigo no puede estar ofuscado. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
        },
      ],
    },
    {
      id: "combatiente-explorador-skitarii",
      name: "Combatiente Explorador Skitarii",
      type: "COMBATIENTE EXPLORADOR SKITARII",
      img: "imagenes/clado-caza-img/combatiente-explorador-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SKITARII", "EXPLORADOR", "COMBATIENTE"],
      w: [
        { n: "Fusil galvánico", a: 4, i: "3+", d: "3/4", r: ["Críticos de penetración 1", "Pesada (solo Reposicionarse)"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Protocolos de apuntado",
          t: "Cuando este agente dispara, si no se ha movido durante la activación o si es una reacción, las armas a distancia de su tarjeta de datos tiene la regla de armas Letal 5+. Ten en cuenta que este agente no tiene prohibido moverse tras disparar.",
        },
      ],
    },
    {
      id: "diktat-de-vanguardia-skitarii",
      name: "Diktat de Vanguardia Skitarii",
      type: "DIKTAT DE VANGUARDIA SKITARII",
      img: "imagenes/clado-caza-img/diktat-de-vanguardia-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SKITARII", "VANGUARDIA", "DIKTAT"],
      w: [{ n: "Carabina radium", a: 4, i: "3+", d: "2/4", r: ["Desgarradora"] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Irradiación",
          t: "Mientras un agente enemigo esté a 2\" o menos de algún agente VANGUARDIA CLADO DE CAZA amigo, empeora en 1 el atributo Impactar de las armas de ese agente enemigo. Esto no se acumula con estar lesionado.",
        },
        {
          n: "Señal (1PA)",
          t: "APOYO. Elige un agente CLADO DE CAZA amigo distinto a 6\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "tirador-de-vanguardia-skitarii",
      name: "Tirador de Vanguardia Skitarii",
      type: "TIRADOR DE VANGUARDIA SKITARII",
      img: "imagenes/clado-caza-img/tirador-de-vanguardia-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SKITARII", "VANGUARDIA", "TIRADOR"],
      w: [
        { n: "Rifle voltaico", a: 4, i: "3+", d: "4/5", r: ["Aturdidora", "Penetración 1"] },
        { n: "Caliver de plasma (normal)", a: 4, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Caliver de plasma (sobrecarga)", a: 4, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Arcabuz transuránico (móvil)", a: 4, i: "3+", d: "4/3", r: ["Devastadora 2", "Pesada (solo Correr)", "Penetración 1"] },
        { n: "Arcabuz transuránico (inmóvil)", a: 4, i: "2+", d: "4/3", r: ["Devastadora 3", "Penetración 1", "Pesada", "Severa"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Irradiación",
          t: "Mientras un agente enemigo esté a 2\" o menos de algún agente VANGUARDIA CLADO DE CAZA amigo, empeora en 1 el atributo Impactar de las armas de ese agente enemigo. Esto no se acumula con estar lesionado. 60x35 25 1 2",
        },
      ],
    },
    {
      id: "supervisor-de-vanguardia-skitarii",
      name: "Supervisor de Vanguardia Skitarii",
      type: "SUPERVISOR DE VANGUARDIA SKITARII",
      img: "imagenes/clado-caza-img/supervisor-de-vanguardia-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SKITARII", "VANGUARDIA", "SUPERVISOR"],
      w: [{ n: "Carabina radium", a: 4, i: "3+", d: "2/4", r: ["Desgarradora"] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Irradiación",
          t: "Mientras un agente enemigo esté a 2\" o menos de algún agente VANGUARDIA CLADO DE CAZA amigo, empeora en 1 el atributo Impactar de las armas de ese agente enemigo. Esto no se acumula con estar lesionado.",
        },
        {
          n: "Avistar (1PA)",
          t: "APOYO. Elige un agente enemigo visible para este agente. Hasta el final del punto de inflexión, siempre que un agente CLADO DE CAZA amigo a 3\" o menos de este agente dispare contra ese agente enemigo, puedes usar este efecto.",
          isAct: true,
        },
        {
          n: "Si lo haces",
          t: "• Las armas a distancia de ese agente amigo tienen la regla de arma Buscadora (Ligero).\n• Ese agente enemigo no puede estar ofuscado. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
        },
      ],
    },
    {
      id: "combatiente-de-vanguardia-skitarii",
      name: "Combatiente de Vanguardia Skitarii",
      type: "COMBATIENTE DE VANGUARDIA SKITARII",
      img: "imagenes/clado-caza-img/combatiente-de-vanguardia-skitarii.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["CLADO DE CAZA", "IMPERIUM", "ADEPTUS MECHANICUS", "SKITARII", "VANGUARDIA", "COMBATIENTE"],
      w: [{ n: "Carabina radium", a: 4, i: "3+", d: "2/4", r: ["Desgarradora"] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Irradiación",
          t: "Mientras un agente enemigo esté a 2\" o menos de algún agente VANGUARDIA CLADO DE CAZA amigo, empeora en 1 el atributo Impactar de las armas de ese agente enemigo. Esto no se acumula con estar lesionado.",
        },
      ],
    },
  ],
  fr: {
    name: "Imperativos doctrinales",
    type: "REGLA DE FACCIÓN",
    text: "Al final del paso de Seleccionar agentes, elige 1 IMPERATIVO DOCTRINAL como Modo primario de tu comando hasta el final de la batalla. Recuerda que elegir un Modo primario no te da automáticamente los efectos de ese imperativo doctrinal durante la batalla. Aún debes elegirlo como un gambito estratégico, como se explica a continuación. GAMBITO ESTRATÉGICO. Elige 1 IMPERATIVO DOCTRINAL para los agentes CLADO DE CAZA amigos, el cual tendrán hasta el paso de Preparación de la siguiente fase de Estrategia. Cada IMPERATIVO DOCTRINAL tiene una regla de Optimización y una de Menosprecio, ambas en efecto mientras tu comando tenga ese IMPERATIVO DOCTRINAL. Una vez por batalla, al elegir un IMPERATIVO DOCTRINAL como Modo primario de tu comando, puedes ignorar su regla de Menosprecio. No puedes elegir más de 7 de estos agentes en total. Salvo agentes TIRADOR y COMBATIENTE, tu comando solo puede incluir uno de cada uno de los agentes de esta lista. Tu comando solo puede incluir hasta un agente DIKTAT, hasta un agente SUPERVISOR y hasta cinco agentes SICARIANO. Tu comando solo puede incluir hasta un rifle voltaico, hasta un caliver de plasma y hasta un arcabuz transuránico.",
    orders: [],
  },
  frs: [
    {
      name: "Imperativos doctrinales",
      text: "Al final del paso de Seleccionar agentes, elige 1 IMPERATIVO DOCTRINAL como Modo primario de tu comando hasta el final de la batalla. Recuerda que elegir un Modo primario no te da automáticamente los efectos de ese imperativo doctrinal durante la batalla. Aún debes elegirlo como un gambito estratégico, como se explica a continuación. GAMBITO ESTRATÉGICO. Elige 1 IMPERATIVO DOCTRINAL para los agentes CLADO DE CAZA amigos, el cual tendrán hasta el paso de Preparación de la siguiente fase de Estrategia. Cada IMPERATIVO DOCTRINAL tiene una regla de Optimización y una de Menosprecio, ambas en efecto mientras tu comando tenga ese IMPERATIVO DOCTRINAL. Una vez por batalla, al elegir un IMPERATIVO DOCTRINAL como Modo primario de tu comando, puedes ignorar su regla de Menosprecio. No puedes elegir más de 7 de estos agentes en total. Salvo agentes TIRADOR y COMBATIENTE, tu comando solo puede incluir uno de cada uno de los agentes de esta lista. Tu comando solo puede incluir hasta un agente DIKTAT, hasta un agente SUPERVISOR y hasta cinco agentes SICARIANO. Tu comando solo puede incluir hasta un rifle voltaico, hasta un caliver de plasma y hasta un arcabuz transuránico.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Radiación debilitante",
        t: "Siempre que un agente enemigo dispara, combate o contraataca contra un agente VANGUARDIA CLADO DE CAZA amigo, si ese agente enemigo está bajo los efectos de la regla Irradiación (ver agentes VANGUARDIA), resta 1 al atributo Daño normal de sus armas (hasta un mínimo de 3).",
      },
      {
        n: "Interferencia neurostática",
        t: "Siempre que un agente enemigo a 6\" o menos de un agente INFILTRADOR CLADO DE CAZA amigo dispare, combata o contraataque, tu oponente no puede repetir sus dados de ataque.",
      },
      {
        n: "Protocolo de avanzadilla",
        t: "Cada agente EXPLORADOR CLADO DE CAZA amigo que tenga una orden de ocultarse y esté a más de 6\" de todo agente enemigo puede realizar inmediatamente una acción en el orden tu elección de Correr. No puedes usar este ardid durante el primer punto de inflexión.",
      },
      {
        n: "Agentes aceleradores",
        t: "Durante la activación de cada agente FERRACECHADOR CLADO DE CAZA amigo, puede realizar dos acciones de Combatir, y una de ellas puede ser una acción libre.",
      },
    ],
    f: [
      {
        n: "Edicto de control",
        t: "Usa este ardid de tiroteo cuando sea tu turno de activar un agente amigo. Elige un agente LÍDER CLADO DE CAZA amigo y otro agente CLADO DE CAZA amigo apostado a 3\" o menos de ese agente y visible para ese agente LÍDER; activa uno de ellos como es habitual. Cuando ese primer agente amigo que activas es usado, puedes activar el otro agente amigo antes de que active tu oponente. En cuanto ese otro agente quede usado, tu oponente activa de manera normal. Al usar este ardid, no puedes elegir más de un agente SICARIANO CLADO DE CAZA.",
      },
      {
        n: "Sobrecarga de código de desecho",
        t: "Usa este ardid de tiroteo cuando un agente INFILTRADOR CLADO DE CAZA amigo sea activado. Alternativamente, usa este ardid de tiroteo cuando un INFILTRADOR CLADO DE CAZA o un agente enemigo a 3\" o menos de ese agente amigo, vaya a realizar una acción de Recoger marcador o una acción de misión (salvo Abrir brecha y Operar portillo). Hasta el inicio de la siguiente activación de ese agente amigo, al determinar el control de un marcador, considera el atributo LPA total de los agentes enemigos que lo estén disputando como si fuera 1 menos si al menos uno de esos agentes enemigos está a 3\" o menos de ese agente amigo. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio es acumulable con esto, y esto puede cambiar el control de un marcador antes de realizar la acción.",
      },
      {
        n: "Sobreescribir orden",
        t: "Usa este ardid de tiroteo cuando actives un agente CLADO DE CAZA amigo. Elige un IMPERATIVO DOCTRINAL para que tenga ese agente en lugar del actual (si tiene alguno) hasta el paso de preparación de la siguiente fase de estrategia.\n• Bastión: Mejora en 1 el atributo Salvación de este agente. Además, cuando un agente dispara contra este agente, puedes tirar un dado de defensa adicional. Si usas este ardid durante una acción de Disparar, el atributo Salvación de este agente cambia inmediatamente (teniendo esto prioridad sobre las reglas básicas).\n• Agresor: Puedes ignorar la primera distancia vertical de 2\" que este agente recorra en 1 acción de Trepar.\n• Neutral: Ninguna. Ten en cuenta que puedes usar este ardid tras tirar dados de ataque o defensa por este agente, o antes o después de guardar o repetir esos dados.",
      },
      {
        n: "Imperativo del omnissiah",
        t: "Usa este ardid de tiroteo durante la activación de un agente CLADO DE CAZA amigo. Alternativamente, úsalo cuando un agente enemigo dispare contra un agente CLADO DE CAZA amigo, al final del paso de Tirar dados de ataque. Hasta el paso de preparación de la siguiente fase de estrategia, ese agente amigo tiene una regla adicional determinada por su IMPERATIVO DOCTRINAL en curso, de esta manera:\n• Protector: Las armas a distancia de este agente tienen la regla de armas Severa.\n• Conquistador: Cuando este agente combate, tras resolver tu primer dado de ataque durante una secuencia, puedes resolver otro de inmediato (antes que tu oponente).",
      },
    ],
  },
  eq: [
    {
      n: "Bombardeo radioactivo",
      t: "GAMBITO ESTRATÉGICO de una vez por batalla, a partir de cualquier punto de inflexión. Elige un marcador de objetivo. Tira un dado por cada agente enemigo en la zona de control de ese marcador de objetivo, o en esa zona de descenso, y resta 1 si alguna parte de la peana de ese agente está bajo terreno Aventajado: con 4+, resta 1 al atributo LPA de ese agente hasta el final de su siguiente activación; con un 6, inflígele además 1D3 daños (tira por separado para cada uno).",
    },
    {
      n: "Enlace mental extremis",
      t: "Una vez por batalla, puedes usar el ardid de tiroteo Edicto de control por 0PM, pero en lugar de activar a los agentes amigos elegidos en sucesión, actívalos a la vez. Completa sus activaciones acción por acción, en cualquier orden.",
    },
    {
      n: "Sistemas redundantes",
      t: "Una vez por punto de inflexión, cuando un agente CLADO DE CAZA amigo sea activado, si no está en la zona de control de agentes enemigos, puedes usar esta regla. Si lo haces, ese agente amigo recupera hasta un máximo de 1D3+2 heridas perdidas.",
    },
    {
      n: "Campo refractor",
      t: "Una vez por punto de inflexión, cuando un agente dispare contra un agente CLADO DE CAZA amigo, al inicio del paso de Tirar dados de defensa puedes usar esta regla. Si lo haces, hasta el final de esa secuencia empeora en 1 la x de la regla de armas Penetración (si la hay). Eso significa que Penetración 1 se ignoraría.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Octubre 2026",
      ee: [
        {
          s: "Ardides de tiroteo, sobrecarga de código de desecho",
          t: "Cambia la parte relevante de la segunda frase por: \"[…] vaya a realizar una acción de Recoger marcador o una acción de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        { s: "Selección de comando", t: "Cambia el asterisco a: “No puedes elegir más de 7 de estos agentes combinados”." },
        {
          s: "Agente princeps infiltrador, regla cántico de salmo ensombrecedor",
          t: "Cambiar las partes relevantes a: “[…] ese agente amigo no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, Terreno aventajado) salvo estar a 2\" o menos\".",
        },
        {
          s: "Agentes princeps ferracechador sicariano, princeps infiltrador sicariano, alfa explorador skitarii y alfa de vanguardia skitarii",
          t: "Añadida regla adición “Protocolo de control”.",
        },
        { s: "Todos los agentes", t: "Añadida la clave “IMPERIUM”." },
        {
          s: "Ardides de tiroteo, imperativo del omnissiah",
          t: "Cambia el primer párrafo por: “Usa este ardid de tiroteo durante la activación de un agente CLADO DE CAZA amigo. Alternativamente, úsalo cuando un agente enemigo dispare a un agente CLADO DE CAZA amigo, al final del paso de Tirar dados de ataque. Inflige 1D3+1 daños a ese agente amigo. Hasta el paso de Preparación de la siguiente fase de estrategia, ese agente amigo tiene un regla adicional determinada por su IMPERATIVO DE DOCTRINA en curso, de esta manera:” Añade este texto al final del tercer punto: “Si usas este ardid durante una acción de Disparar, el atributo Salvación de este agente cambia inmediatamente (esto tiene preferencia frente a las reglas básicas)\". Esta sección aclara interacciones complejas o ambiguas entre reglas. P: ¿Cómo se debe medir el movimiento de un TIRADOR con un arcabuz transuránico (peana de 60 x 35 mm) si ese agente pivota durante el movimiento? R: Ninguna parte de su peana puede mover más de la distancia permitida, por lo que si pivota, incluye la distancia pivotada al medir. Por ejemplo, si el agente puede mover 6\" y la parte frontal de la peana ha hecho tal cosa, pero la parte trasera de la peana ha pivotado 90° en el proceso, eso habrá causado que la parte trasera de la peana se haya movido más de 6\", que es más de la distancia permitida.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Ardides de tiroteo, imperativo del omnissiah",
          t: "Elimina la tercera frase del primer párrafo: “Inflige 1D3+1 daños a ese agente amigo\". Cambia el cuarto punto a: “Agresor: Puedes ignorar la primera distancia vertical de 2\" que este agente recorra en 1 acción de Trepar”.",
        },
        {
          s: "Regla de facción, imperativos doctrinales",
          t: "Cambia el primer párrafo por: \"Al final del paso de Seleccionar agentes, elige 1 IMPERATIVO DOCTRINAL como Modo primario de tu comando hasta el final de la batalla. Recuerda que elegir un Modo primario no te da automáticamente los efectos de ese IMPERATIVO DOCTRINAL durante la batalla. Aún debes elegirlo como un GAMBITO ESTRATÉGICO, como se explica a continuación. GAMBITO ESTRATÉGICO. Elige un IMPERATIVO DOCTRINAL para los agentes CLADO DE CAZA amigos hasta el paso de Preparación de la siguiente fase de estrategia. Cada IMPERATIVO DOCTRINAL tiene una regla de Optimización y otra de Menosprecio, estando ambas en efecto mientras tu comando tenga ese IMPERATIVO DOCTRINAL. Una vez por batalla, al elegir un IMPERATIVO DOCTRINAL como Modo primario de tu comando, puedes ignorar su regla de Menosprecio\". Optimización de Imperativo Bastión, cámbiala por: “El daño normal de 3 o más inflige 1 daño menos a los agentes CLADO DE CAZA amigos\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Buscar y destruir"],
    required: [],
    pool: {
      slots: 10,
      note: "1 líder y 9 agentes. Salvo Tiradores y Combatientes, cada agente solo una vez. Máx. 1 Diktat, 1 Supervisor, 5 sicarianos; un rifle voltaico, un caliver de plasma y un arcabuz transuránico como mucho.",
      entries: [
        {
          type: "PRINCEPS INFILTRADOR SICARIANO",
          max: 1,
          section: "Líder (elige 1)",
          loadouts: [
            { label: "Bláster flechete; arma de energía", w: [{ n: "Bláster flechete" }, { n: "Arma de energía" }] },
            { label: "Bláster flechete; vara táser", w: [{ n: "Bláster flechete" }, { n: "Vara táser" }] },
            { label: "Carabina; arma de energía", w: [{ n: "Carabina" }, { n: "Arma de energía" }] },
            { label: "Carabina; vara táser", w: [{ n: "Carabina" }, { n: "Vara táser" }] },
          ],
        },
        { type: "PRINCEPS FERRACECHADOR SICARIANO", max: 1, section: "Líder (elige 1)" },
        {
          type: "ALFA EXPLORADOR SKITARII",
          max: 1,
          section: "Líder (elige 1)",
          loadouts: [
            { label: "Fusil galvánico; culata", w: [{ n: "Fusil galvánico" }, { n: "Culata" }] },
            { label: "Pistola radium artesanal; arma de energía", w: [{ n: "Pistola radium artesanal" }, { n: "Arma de energía" }] },
            { label: "Pistola voltaica; maza voltaica", w: [{ n: "Pistola voltaica" }, { n: "Maza voltaica" }] },
            { label: "Pistola voltaica; vara táser", w: [{ n: "Pistola voltaica" }, { n: "Vara táser" }] },
            { label: "Pistola bláster phosphor; maza voltaica", w: [{ n: "Pistola bláster phosphor" }, { n: "Maza voltaica" }] },
            { label: "Pistola bláster phosphor; vara táser", w: [{ n: "Pistola bláster phosphor" }, { n: "Vara táser" }] },
          ],
        },
        {
          type: "ALFA DE VANGUARDIA SKITARII",
          max: 1,
          section: "Líder (elige 1)",
          loadouts: [
            { label: "Carabina radium; culata", w: [{ n: "Carabina radium" }, { n: "Culata" }] },
            { label: "Pistola radium artesanal; arma de energía", w: [{ n: "Pistola radium artesanal" }, { n: "Arma de energía" }] },
            { label: "Pistola voltaica; maza voltaica", w: [{ n: "Pistola voltaica" }, { n: "Maza voltaica" }] },
            { label: "Pistola voltaica; vara táser", w: [{ n: "Pistola voltaica" }, { n: "Vara táser" }] },
            { label: "Pistola bláster phosphor; maza voltaica", w: [{ n: "Pistola bláster phosphor" }, { n: "Maza voltaica" }] },
            { label: "Pistola bláster phosphor; vara táser", w: [{ n: "Pistola bláster phosphor" }, { n: "Vara táser" }] },
          ],
        },
        {
          type: "COMBATIENTE INFILTRADOR SICARIANO",
          max: null,
          section: "Agentes (9)",
          loadouts: [
            { label: "Bláster flechete; arma de energía", w: [{ n: "Bláster flechete" }, { n: "Arma de energía" }] },
            { label: "Bláster flechete; vara táser", w: [{ n: "Bláster flechete" }, { n: "Vara táser" }] },
            { label: "Carabina; arma de energía", w: [{ n: "Carabina" }, { n: "Arma de energía" }] },
            { label: "Carabina; vara táser", w: [{ n: "Carabina" }, { n: "Vara táser" }] },
          ],
        },
        {
          type: "COMBATIENTE FERRACECHADOR SICARIANO",
          max: null,
          section: "Agentes (9)",
          loadouts: [
            { label: "Garracorde y cuchilla transónica", w: [{ n: "Garracorde y cuchilla transónica" }] },
            { label: "Filos transónicos", w: [{ n: "Filos transónicos" }] },
          ],
        },
        { type: "DIKTAT EXPLORADOR SKITARII", max: 1, section: "Agentes (9)" },
        {
          type: "TIRADOR EXPLORADOR SKITARII",
          max: null,
          section: "Agentes (9)",
          loadouts: [
            { label: "Rifle voltaico; culata", w: [{ n: "Rifle voltaico" }, { n: "Culata" }] },
            { label: "Caliver de plasma; culata", w: [{ n: "Caliver de plasma" }, { n: "Culata" }] },
            { label: "Arcabuz transuránico; culata", w: [{ n: "Arcabuz transuránico" }, { n: "Culata" }] },
          ],
        },
        { type: "SUPERVISOR EXPLORADOR SKITARII", max: 1, section: "Agentes (9)" },
        { type: "COMBATIENTE EXPLORADOR SKITARII", max: null, section: "Agentes (9)" },
        { type: "DIKTAT DE VANGUARDIA SKITARII", max: 1, section: "Agentes (9)" },
        {
          type: "TIRADOR DE VANGUARDIA SKITARII",
          max: null,
          section: "Agentes (9)",
          loadouts: [
            { label: "Rifle voltaico; culata", w: [{ n: "Rifle voltaico" }, { n: "Culata" }] },
            { label: "Caliver de plasma; culata", w: [{ n: "Caliver de plasma" }, { n: "Culata" }] },
            { label: "Arcabuz transuránico; culata", w: [{ n: "Arcabuz transuránico" }, { n: "Culata" }] },
          ],
        },
        { type: "SUPERVISOR DE VANGUARDIA SKITARII", max: 1, section: "Agentes (9)" },
        { type: "COMBATIENTE DE VANGUARDIA SKITARII", max: null, section: "Agentes (9)" },
      ],
    },
    constraints: [
      {
        types: ["PRINCEPS INFILTRADOR SICARIANO", "PRINCEPS FERRACECHADOR SICARIANO", "ALFA EXPLORADOR SKITARII", "ALFA DE VANGUARDIA SKITARII"],
        min: 1,
        max: 1,
        label: "1 líder",
        msg: "Elige exactamente un líder.",
      },
      {
        types: ["DIKTAT EXPLORADOR SKITARII", "DIKTAT DE VANGUARDIA SKITARII"],
        max: 1,
        label: "Máx. 1 Diktat",
        msg: "Solo puedes incluir un Diktat.",
      },
      {
        types: ["SUPERVISOR EXPLORADOR SKITARII", "SUPERVISOR DE VANGUARDIA SKITARII"],
        max: 1,
        label: "Máx. 1 Supervisor",
        msg: "Solo puedes incluir un Supervisor.",
      },
      {
        types: [
          "PRINCEPS INFILTRADOR SICARIANO",
          "PRINCEPS FERRACECHADOR SICARIANO",
          "COMBATIENTE INFILTRADOR SICARIANO",
          "COMBATIENTE FERRACECHADOR SICARIANO",
        ],
        max: 5,
        label: "Máx. 5 sicarianos",
        msg: "Solo puedes incluir hasta cinco agentes SICARIANO.",
      },
      { match: "rifle voltaico", max: 1, label: "Máx. 1 rifle voltaico", msg: "Solo puedes incluir un rifle voltaico." },
      { match: "caliver", max: 1, label: "Máx. 1 caliver", msg: "Solo puedes incluir un caliver de plasma." },
      { match: "arcabuz", max: 1, label: "Máx. 1 arcabuz", msg: "Solo puedes incluir un arcabuz transuránico." },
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

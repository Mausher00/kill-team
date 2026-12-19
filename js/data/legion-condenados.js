// ============================================================
//  data/legion-condenados.js — Legión de los Condenados
//  Generado desde el PDF oficial: Legion of the Damned (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['legion-condenados'] = {
  id: "legion-condenados",
  name: "Legión de los Condenados",
  subfaction: "Adeptus Astartes",
  icon: "🔥",
  img: "imagenes/legion-condenados.webp",
  desc: "Marines Espaciales espectrales envueltos en llamas que aparecen de la nada en las horas más oscuras.",
  tags: ["Imperium", "Seguridad", "Buscar y destruir"],
  version: "Diciembre 2026",
  source: "Legion of the Damned (dic. 2026)",
  ops: [
    {
      id: "sargento",
      name: "Sargento de la Legión",
      type: "SARGENTO",
      img: "imagenes/legion-condenados-img/sargento-de-la-legion.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 13 },
      kw: ["LEGIÓN DE LOS CONDENADOS", "IMPERIUM", "ADEPTUS ASTARTES", "LÍDER", "SARGENTO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Filo llameante", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
        { n: "Espada sierra", a: 5, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Anclado en la realidad",
          t: "Aumenta en 1 el nivel de PIROMORTIS de este agente. Siempre que este agente reaccione, puedes primero cambiar su orden.",
        },
        {
          n: "Aura de hierro",
          t: "Una vez por batalla, cuando un dado de ataque inflija Daño normal a este agente, puedes ignorar ese daño infligido.",
        },
      ],
    },
    {
      id: "anciano",
      name: "Anciano de la Legión",
      type: "ANCIANO",
      img: "imagenes/legion-condenados-img/anciano-de-la-legion.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 12 },
      kw: ["LEGIÓN DE LOS CONDENADOS", "IMPERIUM", "ADEPTUS ASTARTES", "ANCIANO"],
      w: [{ n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Armas espectrales", a: 4, i: "3+", d: "3/4", r: ["Brutal"] }],
      ru: [
        {
          n: "Vexila Mortis",
          t: "Una vez por punto de inflexión, cuando un agente LEGIÓN DE LOS CONDENADOS amigo, visible para este agente, y a 6\" o menos de él se active o se materialice, puedes usar esta regla. Si lo haces, hasta el final del punto de inflexión, aumenta en 1 el nivel de PIROMORTIS de ese agente.",
        },
        {
          n: "Portador del icono",
          t: "Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuese 1 mayor de lo que es. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador de la Legión",
      type: "TIRADOR",
      img: "imagenes/legion-condenados-img/tirador-de-la-legion.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 12 },
      kw: ["LEGIÓN DE LOS CONDENADOS", "IMPERIUM", "ADEPTUS ASTARTES", "TIRADOR"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Rifle de fusión", a: 4, i: "3+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Armas espectrales", a: 4, i: "3+", d: "3/4", r: ["Brutal"] },
      ],
      ru: [],
    },
    {
      id: "incinerador",
      name: "Incinerador de la Legión",
      type: "INCINERADOR",
      img: "imagenes/legion-condenados-img/incinerador-de-la-legion.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 12 },
      kw: ["LEGIÓN DE LOS CONDENADOS", "IMPERIUM", "ADEPTUS ASTARTES", "INCINERADOR"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        {
          n: "Lanzallamas pesado (normal)",
          a: 5,
          i: "2+",
          d: "3/3",
          r: ["Alcance 8\"", "Pesada (solo Reposicionarse)", "Ráfaga 2\"", "Saturación"],
        },
        {
          n: "Lanzallamas pesado (tromba)",
          a: 4,
          i: "2+",
          d: "3/3",
          r: ["Alcance 4\"", "Buscadora (Ligero)", "Pesada (solo Reposicionarse)", "Saturación", "Ráfaga 0\"*"],
        },
        { n: "Armas espectrales", a: 4, i: "3+", d: "3/4", r: ["Brutal"] },
      ],
      ru: [
        {
          n: "Nota",
          t: "Recuerda que Ráfaga 0\" significa que no puedes elegir blancos secundarios, pero esta arma sigue teniendo la regla de armas Ráfaga a efectos de todas las demás reglas, p.ej., la regla de Fortaleza compacta (ver Zona de aniquilación: Volkus, Libro básico de Kill Team).",
        },
        {
          n: "Vanguardia llameante",
          t: "Cuando este agente se materializa, ignora la regla de arma Pesada de las armas de su tarjeta de datos hasta el final de esa activación.",
        },
      ],
    },
    {
      id: "espectro",
      name: "Espectro de la Legión",
      type: "ESPECTRO",
      img: "imagenes/legion-condenados-img/espectro-de-la-legion.webp",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 12 },
      kw: ["LEGIÓN DE LOS CONDENADOS", "IMPERIUM", "ADEPTUS ASTARTES", "ESPECTRO"],
      w: [{ n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Armas espectrales", a: 4, i: "3+", d: "3/4", r: ["Brutal"] }],
      ru: [
        {
          n: "Venganza llameante",
          t: "Cuando este agente se materializa, puedes hacer una de las siguientes cosas:\n• Se considera que este agente ha hecho una acción de Correr en lugar de una de Reposicionarse, lo cual tiene preferencia sobre las reglas normales de Llegar en momentos de necesidad.\n• Aumenta en 1 el nivel de PIROMORTIS de este agente hasta el final de esa activación.",
        },
      ],
    },
  ],
  fr: {
    name: "Piromortis",
    type: "REGLA DE FACCIÓN",
    text: "Cada agente LEGIÓN DE LOS CONDENADOS amigo tiene un nivel de PIROMORTIS que equivale al número de punto de inflexión (hasta un máximo de 4). Cada agente LEGIÓN DE LOS CONDENADOS amigo tiene reglas adicionales determinadas por su nivel de PIROMORTIS. Estas son acumulativas, por lo que si un agente amigo tiene un nivel de PIROMORTIS de 3, tiene también las reglas adicionales de los niveles 1 y 2. Ten en cuenta que el nivel de PIROMORTIS de un agente LEGIÓN DE LOS CONDENADOS no puede ser mayor que 4. En la fase de tiroteo, los agentes LEGIÓN DE LOS CONDENADOS amigos en reserva se activan de forma normal, pero no pueden hacer tal cosa hasta que no haya otros agentes amigos en la zona de aniquilación que puedan elegirse. Cuando activas un agente en reserva, se materializa. Para ello, despliégalo en la zona de aniquilación en una ubicación en la que pueda situarse del siguiente modo (deja de estar en reserva):\n• Completamente dentro de tu alcance de manifestación y disputando uno de tus marcadores de Manifestación, o completamente dentro de tu zona de descenso.\n• Si se despliega fuera de tu zona de descenso o en la zona de control de un agente enemigo, asígnale una orden de trabarse; si no es así, asígnale la orden que elijas. Se considera que el agente realiza una acción de Reposicionarse (gasta los PA para ello). Después, retira uno de tus marcadores de Manifestación (debe ser el que está en la zona de control del agente, a menos que el agente se haya desplegado completamente dentro de tu zona de descenso) y continúa con su activación de forma normal. No puedes desplegar más de dos agentes por punto de inflexión mediante esta regla, y una vez lo hayas hecho, los demás agentes LEGIÓN DE LOS CONDENADOS amigos en reserva quedan usados.",
    orders: [
      {
        n: "Llegar en momentos de necesidad",
        t: "Al desplegar un comando LEGIÓN DE LOS CONDENADOS antes de la batalla, 1 agente SARGENTO LEGIÓN DE LOS CONDENADOS amigo y otro agente LEGIÓN DE LOS CONDENADOS amigo deben desplegarse de forma normal. Todos los demás agentes LEGIÓN DE LOS CONDENADOS amigos deben desplegarse en reserva: déjalos a un lado fuera de la zona de aniquilación. Como GAMBITO ESTRATÉGICO en el primer, segundo y tercer puntos de inflexión, coloca dos de tus marcadores de Manifestación completamente dentro de tu alcance de manifestación. Tu alcance de manifestación es un número de pulgadas en horizontal desde tu zona de descenso igual al doble del número de punto de inflexión.",
      },
      {
        n: "Llegar en momentos de necesidad · Nivel de reglas adicionales piromortis",
        t: "Ninguna. El atributo LPA de este agente pasa a ser 3 (cualquier cambio actual y futuro se aplica a este nuevo valor). Este agente puede reaccionar sin importar cuál sea su orden. Durante la activación de este agente, puede realizar o bien dos acciones de Disparar, o bien dos acciones de Combatir. Si son dos acciones de Disparar, se debe elegir una pistola bólter o un bólter al menos para una de ellas. Suma 1 a ambos atributos Daño de las armas de este agente. Al final de cada activación/reacción, si este agente ha incapacitado a algún agente, debe hacer un chequeo de desmaterializarse. Para ello, tira 1D3 por cada agente enemigo al que haya incapacitado durante esa activación/ reacción. Si algún resultado es un 1, haz lo siguiente en este orden:\n• PSÍQUICA. Inflige 1D3 daños a cada agente enemigo visible y a 2\" o menos de este agente (tira por separado para cada uno).\n• Incapacita a este agente.",
      },
    ],
  },
  frs: [
    {
      name: "Piromortis",
      text: "Cada agente LEGIÓN DE LOS CONDENADOS amigo tiene un nivel de PIROMORTIS que equivale al número de punto de inflexión (hasta un máximo de 4). Cada agente LEGIÓN DE LOS CONDENADOS amigo tiene reglas adicionales determinadas por su nivel de PIROMORTIS. Estas son acumulativas, por lo que si un agente amigo tiene un nivel de PIROMORTIS de 3, tiene también las reglas adicionales de los niveles 1 y 2. Ten en cuenta que el nivel de PIROMORTIS de un agente LEGIÓN DE LOS CONDENADOS no puede ser mayor que 4. En la fase de tiroteo, los agentes LEGIÓN DE LOS CONDENADOS amigos en reserva se activan de forma normal, pero no pueden hacer tal cosa hasta que no haya otros agentes amigos en la zona de aniquilación que puedan elegirse. Cuando activas un agente en reserva, se materializa. Para ello, despliégalo en la zona de aniquilación en una ubicación en la que pueda situarse del siguiente modo (deja de estar en reserva):\n• Completamente dentro de tu alcance de manifestación y disputando uno de tus marcadores de Manifestación, o completamente dentro de tu zona de descenso.\n• Si se despliega fuera de tu zona de descenso o en la zona de control de un agente enemigo, asígnale una orden de trabarse; si no es así, asígnale la orden que elijas. Se considera que el agente realiza una acción de Reposicionarse (gasta los PA para ello). Después, retira uno de tus marcadores de Manifestación (debe ser el que está en la zona de control del agente, a menos que el agente se haya desplegado completamente dentro de tu zona de descenso) y continúa con su activación de forma normal. No puedes desplegar más de dos agentes por punto de inflexión mediante esta regla, y una vez lo hayas hecho, los demás agentes LEGIÓN DE LOS CONDENADOS amigos en reserva quedan usados.",
      subs: [],
    },
    {
      name: "Llegar en momentos de necesidad",
      text: "Al desplegar un comando LEGIÓN DE LOS CONDENADOS antes de la batalla, 1 agente SARGENTO LEGIÓN DE LOS CONDENADOS amigo y otro agente LEGIÓN DE LOS CONDENADOS amigo deben desplegarse de forma normal. Todos los demás agentes LEGIÓN DE LOS CONDENADOS amigos deben desplegarse en reserva: déjalos a un lado fuera de la zona de aniquilación. Como GAMBITO ESTRATÉGICO en el primer, segundo y tercer puntos de inflexión, coloca dos de tus marcadores de Manifestación completamente dentro de tu alcance de manifestación. Tu alcance de manifestación es un número de pulgadas en horizontal desde tu zona de descenso igual al doble del número de punto de inflexión.",
      subs: [
        {
          n: "Nivel de reglas adicionales piromortis",
          t: "Ninguna. El atributo LPA de este agente pasa a ser 3 (cualquier cambio actual y futuro se aplica a este nuevo valor). Este agente puede reaccionar sin importar cuál sea su orden. Durante la activación de este agente, puede realizar o bien dos acciones de Disparar, o bien dos acciones de Combatir. Si son dos acciones de Disparar, se debe elegir una pistola bólter o un bólter al menos para una de ellas. Suma 1 a ambos atributos Daño de las armas de este agente. Al final de cada activación/reacción, si este agente ha incapacitado a algún agente, debe hacer un chequeo de desmaterializarse. Para ello, tira 1D3 por cada agente enemigo al que haya incapacitado durante esa activación/ reacción. Si algún resultado es un 1, haz lo siguiente en este orden:\n• PSÍQUICA. Inflige 1D3 daños a cada agente enemigo visible y a 2\" o menos de este agente (tira por separado para cada uno).\n• Incapacita a este agente.",
        },
      ],
    },
  ],
  pl: {
    s: [
      {
        n: "Proyectiles de condenación",
        t: "Siempre que un agente LEGIÓN DE LOS CONDENADOS amigo dispare con un bólter o una pistola bólter, si su nivel de PIROMORTIS es igual o mayor que el atributo LPA del blanco, las armas de ese agente amigo tienen la regla de arma Letal 5+.",
      },
      {
        n: "Rencor ardiente",
        t: "Obtienes tantos puntos de Rencor como el número del punto de inflexión (hasta un máximo de 4). Siempre que un agente LEGIÓN DE LOS CONDENADOS amigo dispare o combata contra un agente enemigo, tras tirar tus dados de ataque pero antes de repetir tiradas, si tu número de éxitos es menor que el nivel de PIROMORTIS de ese agente amigo, puedes gastar 1 de tus puntos de Rencor para repetir 1 de tus dados de ataque. Al final del punto de inflexión, descarta tus puntos de Rencor.",
      },
      {
        n: "Apariciones inmortales",
        t: "1 agente LEGIÓN DE LOS CONDENADOS amigo puede recuperar inmediatamente hasta X heridas perdidas. X es igual al nivel de PIROMORTIS de ese agente.",
      },
      {
        n: "Fuerza sobrenatural",
        t: "Siempre que un agente LEGIÓN DE LOS CONDENADOS amigo combata, suma 1 al atributo Ataque de sus armas de combate (hasta un máximo de 5).",
      },
    ],
    f: [
      {
        n: "Sembrar el miedo",
        t: "Usa este ardid de tiroteo cuando un agente LEGIÓN DE LOS CONDENADOS amigo incapacite a algún agente enemigo. Elige otro agente enemigo visible para el agente enemigo incapacitado y a 3\" o menos de él (o viceversa). Resta 1 al atributo LPA de ese agente enemigo elegido hasta el final de su siguiente activación.",
      },
      {
        n: "Mártires eternos",
        t: "Usa este ardid de tiroteo al final de la activación de un agente LEGIÓN DE LOS CONDENADOS amigo si tiene una orden de trabarse y no ha fallado un chequeo de desmaterializarse (consulta la regla de facción Piromortis y haz el chequeo en primer lugar si se aplica). Inflige 1D3 daños PSÍQUICOS a ese agente amigo y a cada agente enemigo visible y a 2\" o menos de él (tira por separado por cada uno).",
      },
      {
        n: "Formas espectrales",
        t: "Usa este ardid de tiroteo durante la activación de un agente LEGIÓN DE LOS CONDENADOS amigo, cuando realice una acción en la que se mueva. Hasta el final de esa activación, resta 2\" a su atributo Movimiento y ese agente puede mover a través de partes de elementos de terreno como si no estuvieran ahí, pero debe terminar esos movimientos en una ubicación en la que pueda ser colocado.",
      },
      {
        n: "La ira del Emperador",
        t: "Usa este ardid de tiroteo después de tirar tus dados de ataque para un agente LEGIÓN DE LOS CONDENADOS amigo si está disparando, combatiendo o contraatacando contra un agente enemigo que esté en tu territorio. Hasta el final de esa secuencia, las armas de ese agente amigo tienen la regla de armas Incesante; si es una activación en la que ese agente amigo se ha materializado, en su lugar, hasta el final de esa secuencia, sus armas tienen la regla de armas Implacable.",
      },
    ],
  },
  eq: [
    {
      n: "Proyectiles aparición",
      t: "Una vez por punto de inflexión, cuando un agente LEGIÓN DE LOS CONDENADOS amigo realice una acción de Disparar para la que elijas un bólter o una pistola bólter, puedes usar esta regla. Si lo haces, hasta el final del punto de inflexión, el arma en cuestión tiene las reglas de armas Saturación y 1\" Devastadora 1.",
    },
    {
      n: "Lector del tarot imperial",
      t: "En el paso de preparación de cada fase de estrategia, tira 3D6: si dos o más resultados son iguales, obtienes 1 PM. Además, si hay tres resultados iguales, o en cuanto hayas obtenido 2 PM con esta regla, no puedes usar esta regla durante el resto de la batalla.",
    },
    {
      n: "Sellos de execración",
      t: "Una vez por punto de inflexión, cuando un agente LEGIÓN DE LOS CONDENADOS amigo dispare, combata o contraataque, si sacas dos o más fallos, puedes descartar uno de ellos para guardar otro como un éxito normal en su lugar.",
    },
    {
      n: "Llamas fantasmales",
      t: "Una vez por punto de inflexión, cuando un agente enemigo termine una acción de Cargar con algún agente LEGIÓN DE LOS CONDENADOS amigo en su zona de control, puedes usar esta regla. Si lo haces, inflige 1D3 daños a ese agente enemigo.",
    },
  ],
  er: [],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [
      {
        type: "SARGENTO",
        count: 1,
        loadouts: [
          { label: "Pistola bólter; filo llameante", w: [{ n: "Pistola bólter" }, { n: "Filo llameante" }] },
          { label: "Pistola de plasma; espada sierra", w: [{ n: "Pistola de plasma" }, { n: "Espada sierra" }] },
        ],
      },
    ],
    pool: {
      slots: 7,
      note: "Salvo Espectros, cada agente solo una vez.",
      entries: [
        {
          type: "TIRADOR",
          max: 1,
          loadouts: [
            {
              label: "Pistola bólter; rifle de fusión; armas espectrales",
              w: [{ n: "Pistola bólter" }, { n: "Rifle de fusión" }, { n: "Armas espectrales" }],
            },
            {
              label: "Pistola bólter; rifle de plasma; armas espectrales",
              w: [{ n: "Pistola bólter" }, { n: "Rifle de plasma" }, { n: "Armas espectrales" }],
            },
          ],
        },
        { type: "ANCIANO", max: 1 },
        { type: "INCINERADOR", max: 1 },
        { type: "ESPECTRO", max: null },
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

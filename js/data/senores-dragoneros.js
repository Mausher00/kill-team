// ============================================================
//  data/senores-dragoneros.js — Señores Dragoneros Exoditas
//  Generado desde el PDF oficial: Exodite Dragon Masters (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['senores-dragoneros'] = {
  id: "senores-dragoneros",
  name: "Señores Dragoneros Exoditas",
  subfaction: "Aeldari",
  icon: "🐉",
  img: "imagenes/senores-dragoneros.webp",
  desc: "Jinetes exoditas a lomos de dracocorceles, acompañados por dracolitas, que defienden su mundo virgen.",
  tags: ["Aeldari", "Buscar y destruir"],
  version: "Noviembre 2026",
  source: "Exodite Dragon Masters (dic. 2026)",
  ops: [
    {
      id: "filo-del-clan",
      name: "Señor Dragonero Filo del Clan",
      type: "FILO DEL CLAN",
      img: "imagenes/senores-dragoneros-img/senor-dragonero-filo-del-clan.webp",
      s: { lpa: 4, mov: "12\"", salv: "3+", h: 24 },
      kw: ["SEÑOR DRAGONERO EXODITA", "AELDARI", "MONTADO", "FILO DEL CLAN"],
      w: [
        { n: "Carabina solar", a: 4, i: "3+", d: "3/3", r: ["Devastadora 1"] },
        { n: "Colmillos y espolones de dracocorcel", a: 6, i: "3+", d: "3/5", r: ["Brutal"] },
        { n: "Filos lunares", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Escudo de escamas",
          t: "Siempre que un agente dispare contra este agente, si no se guardan dados de ataque como éxitos críticos, empeora en 1 el x de la regla de armas Penetración (si lo hay). Eso significa que Penetración 1 se ignora.",
        },
        {
          n: "Mejoras de Filo del Clan",
          t: "Al elegir este agente para la batalla, elige hasta 2 reglas de Mejora de Filo del Clan distintas (ver Reglas de facción) y añádelas a su tarjeta de datos durante esta batalla. LPA HER SALV MOV 75 x 42",
        },
      ],
    },
    {
      id: "leyacechador",
      name: "Señor Dragonero Leyacechador",
      type: "LEYACECHADOR",
      img: "imagenes/senores-dragoneros-img/senor-dragonero-leyacechador.webp",
      s: {"lpa": 4, "mov": "12\"", "salv": "3+", "h": 24},
      kw: ["SEÑOR DRAGONERO EXODITA", "AELDARI", "MONTADO", "LEYACECHADOR"],
      w: [
        { n: "Rifle largo (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 1"] },
        { n: "Rifle largo (móvil)", a: 4, i: "3+", d: "3/3", r: ["Devastadora 3", "Apuntada*"] },
        { n: "Colmillos y espolones de dracocorcel", a: 6, i: "3+", d: "3/5", r: ["Brutal"] },
        { n: "Filo de caza", a: 3, i: "3+", d: "3/5", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Apuntada",
          t: "Este agente no puede usar esta arma durante una activación en la que haya movido más de 3\" y no puede moverse más de 3\" durante una activación en la que haya usado esta arma. Esta regla de arma no impide la acción de Ponerse en guardia.",
        },
        {
          n: "Escama oscura Implacable",
          t: "Puedes ignorar cualquier cambio al atributo Impactar del arma colmillos y espolones de dracocorcel de este agente por estar lesionado.",
        },
        {
          n: "Mejoras de Leyacechador",
          t: "Al elegir este agente para la batalla, elige hasta 2 reglas de Mejora de Leyacechador distintas (ver Reglas de facción) y añádelas a su tarjeta de datos durante esta batalla. LPA HER SALV MOV 12\" 75 x 42",
        },
      ],
    },
    {
      id: "cantarroca",
      name: "Señor Dragonero Cantarroca",
      type: "CANTARROCA",
      img: "imagenes/senores-dragoneros-img/senor-dragonero-cantarroca.webp",
      s: {"lpa": 4, "mov": "12\"", "salv": "3+", "h": 24},
      kw: ["SEÑOR DRAGONERO EXODITA", "AELDARI", "MONTADO", "PSÍQUICO", "CANTARROCA"],
      w: [{"n": "Carabina solar", "a": 4, "i": "3+", "d": "3/3", "r": ["Devastadora 1"]}, {"n": "Escupitajo de draco de cresta venenosa", "a": 4, "i": "3+", "d": "3/4", "r": ["Alcance 8\"", "Ráfaga 2\"", "Severa"]}, {"n": "Báculo pétreo", "a": 4, "i": "3+", "d": "3/5", "r": ["PSÍQUICA", "Aturdidora", "Choque", "Letal 5+"]}, {"n": "Colmillos y espolones de dracocorcel", "a": 6, "i": "3+", "d": "3/5", "r": ["Brutal"]}],
      ru: [
        {
          n: "Mejoras de Cantarroca",
          t: "Al elegir este agente para la batalla, elige hasta 2 reglas de Mejora de Cantarroca distintas (ver Reglas de facción) y añádelas a su tarjeta de datos durante esta batalla. Colmillos y espolones LPA HER SALV MOV 12\" 75 x 42",
        },
        {
          n: "Canción de Renovación (1PA)",
          t: "PSÍQUICA. Elige 1 agente SEÑOR DRAGONERO EXODITA amigo visible para este agente. Ese agente recupera hasta 2D3 heridas perdidas. PSÍQUICA. Alternativamente, cada agente SEÑOR DRAGONERO EXODITA amigo puede recuperar hasta 1D3 heridas perdidas. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, ni más de una vez por punto de inflexión. 12\"",
          isAct: true,
        },
      ],
    },
    {
      id: "dracolita",
      name: "Dracolita",
      type: "DRACOLITA",
      img: "imagenes/senores-dragoneros-img/dracolita.webp",
      s: {"lpa": 2, "mov": "8\"", "salv": "5+", "h": 7},
      kw: ["SEÑOR DRAGONERO EXODITA", "AELDARI", "DRACOLITA"],
      w: [{ n: "Colmillos y espolones", a: 4, i: "3+", d: "3/4", r: ["Desgarradora"] }],
      ru: [
        {
          n: "Evasión sobrenatural",
          t: "Siempre que este agente realice la acción de Cargar, Retroceder o Reposicionarse, si termina dicha acción a más de 2\" de su ubicación anterior, pasa a tener VELOCIDAD 4+. Si termina a más de 5\" de su ubicación anterior, en su lugar pasa a tener VELOCIDAD 7+. Al finalizar su activación, si no ha llegado a VELOCIDAD 4+ o 7+ durante dicha activación, pasa a tener VELOCIDAD 3-. Ten en cuenta que se trata de la distancia desde la ubicación anterior, no de la distancia recorrida (es decir, no puede simplemente regresar a su ubicación anterior y pasar a tener una alta VELOCIDAD).",
        },
        {
          n: "Bestia",
          t: "Este agente no puede realizar ninguna acción aparte de Cargar, Correr, Retroceder, Combatir, Ponerse en guardia, Recoger marcador, Colocar marcador, Reposicionarse y acciones de misión. Este agente no puede realizar las acciones de Recoger marcador, Colocar marcador, ni acciones de misión a menos que haya un agente LEYACECHADOR amigo que no esté incapacitado. Además, no puede usar armas que no estén en su tarjeta de datos.",
        },
      ],
    },
  ],
  fr: {
    name: "Agilidad de dracocorcel",
    type: "REGLA DE FACCIÓN",
    text: "Los agentes SEÑOR DRAGONERO EXODITA MONTADO no pueden realizar las acciones de Cargar, Correr, Retroceder ni Reposicionarse. En su lugar, pueden realizar sus acciones propias de Esprintar y Girar.",
    orders: [
      {
        n: "Esprintar (0PA)",
        t: "Mueve el agente activo a un lugar donde pueda colocarse. Esto debe ser directamente hacia delante o atrás en uno o más incrementos en línea recta. Cada incremento cuenta como 1\" (si es menor, redondea a 1\"). No puede mover más de 9\" hacia delante o 3\" hacia atrás por activación, y no puede mover más de 12\" por punto de inflexión. Antes o después de uno de los incrementos, puedes pivotar el agente activo hasta 45° (esto no gasta movimiento restante) y después mover toda la distancia restante.",
      },
      {
        n: "Girar (1PA)",
        t: "Pivota el agente activo hasta 45°. Esto no gasta nada de su movimiento restante. Un agente no puede realizar esta acción mientras Reacciona. A efectos de reglas del oponente, reglas de la misión, y reglas de la zona de aniquilación, esta acción se considera como la acción de Correr, o la de Cargar si el agente activo la termina en la zona de control de algún agente enemigo.",
      },
      {
        n: "Veloces cual rayo",
        t: "Cada agente SEÑOR DRAGONERO EXODITA amigo tiene tres niveles en su VELOCIDAD: VE- LOCIDAD 3-, VELOCIDAD 4+ y VELOCIDAD 7+. Un agente solo usa uno de sus niveles de VELOCIDAD a la vez, y comienza la batalla con VELOCIDAD 3-. Un agente SEÑOR DRAGONERO EXODITA MONTADO tiene VELOCIDAD 3- si cumple alguna de estas condiciones:\n• Termina la acción de Esprintar y, o bien movió hacia atrás, o bien lo hizo menos de 4\" hacia delante.\n• Termina su activación sin haber realizado la acción de Esprintar. Un agente SEÑOR DRAGONERO EXODITA MONTADO tiene VELOCIDAD 4+ si termina la acción de Esprintar y se ha movido 4\" o más durante ella, o, en su lugar, VELOCIDAD 7+ si se ha movido 7\" o más durante ella.",
      },
      {
        n: "Tácticas de dracocaballería",
        t: "Al desplegar un comando de SEÑORES DRAGONE- ROS EXODITAS antes de la batalla, el primer tercio de tu comando deben ser agentes DRACOLITA amigos desplegados normalmente. Cada agente SEÑOR DRAGONERO EXODITA MONTADO amigo posterior debe desplegarse en reserva: déjalo a un lado en lugar de en la zona de aniquilación. En la primera fase de tiroteo, cada agente SEÑOR DRAGONERO EXODITA MONTADO amigo desplegado en reserva se activa normalmente. En ese momento, despliégalo en un lugar donde pueda desplegarse en el suelo de la zona de aniquilación con su peana en contacto con el borde de esta (deja de estar en reserva). Se considera que el agente realiza la acción de Girar (gasta los PA adecuados) y entonces puedes seguir con su activación normalmente. Cada agente SEÑOR DRAGONERO EXODITA MONTADO amigo se activa 2 veces por punto de inflexión (solo se considera usado tras la segunda activación). No puedes gastar más de 3PA con él por activación, ni más de su atributo LPA por punto de inflexión. Los agentes SEÑOR DRAGONERO EXODITA MONTADO amigos no están nunca a cubierto ni ofuscados debido a (en ambos casos) terreno Ligero, ni a partes de terreno de una altura inferior a 2\", ni a terreno que no esté completamente interpuesto. Siempre que un agente SEÑOR DRAGONERO EXODITA MONTADO amigo vaya a realizar la acción de Combatir, los requisitos de distancia de su zona de control pueden cambiar a 1\" en horizontal y 4\" en vertical hasta el final de esa acción.",
      },
    ],
  },
  frs: [
    {
      name: "Agilidad de dracocorcel",
      text: "Los agentes SEÑOR DRAGONERO EXODITA MONTADO no pueden realizar las acciones de Cargar, Correr, Retroceder ni Reposicionarse. En su lugar, pueden realizar sus acciones propias de Esprintar y Girar.",
      subs: [
        {
          n: "Esprintar (0PA)",
          t: "Mueve el agente activo a un lugar donde pueda colocarse. Esto debe ser directamente hacia delante o atrás en uno o más incrementos en línea recta. Cada incremento cuenta como 1\" (si es menor, redondea a 1\"). No puede mover más de 9\" hacia delante o 3\" hacia atrás por activación, y no puede mover más de 12\" por punto de inflexión. Antes o después de uno de los incrementos, puedes pivotar el agente activo hasta 45° (esto no gasta movimiento restante) y después mover toda la distancia restante.",
        },
        {
          n: "Girar (1PA)",
          t: "Pivota el agente activo hasta 45°. Esto no gasta nada de su movimiento restante. Un agente no puede realizar esta acción mientras Reacciona. A efectos de reglas del oponente, reglas de la misión, y reglas de la zona de aniquilación, esta acción se considera como la acción de Correr, o la de Cargar si el agente activo la termina en la zona de control de algún agente enemigo.",
        },
      ],
    },
    {
      name: "Veloces cual rayo",
      text: "Cada agente SEÑOR DRAGONERO EXODITA amigo tiene tres niveles en su VELOCIDAD: VE- LOCIDAD 3-, VELOCIDAD 4+ y VELOCIDAD 7+. Un agente solo usa uno de sus niveles de VELOCIDAD a la vez, y comienza la batalla con VELOCIDAD 3-. Un agente SEÑOR DRAGONERO EXODITA MONTADO tiene VELOCIDAD 3- si cumple alguna de estas condiciones:\n• Termina la acción de Esprintar y, o bien movió hacia atrás, o bien lo hizo menos de 4\" hacia delante.\n• Termina su activación sin haber realizado la acción de Esprintar. Un agente SEÑOR DRAGONERO EXODITA MONTADO tiene VELOCIDAD 4+ si termina la acción de Esprintar y se ha movido 4\" o más durante ella, o, en su lugar, VELOCIDAD 7+ si se ha movido 7\" o más durante ella.",
      subs: [],
    },
    {
      name: "Tácticas de dracocaballería",
      text: "Al desplegar un comando de SEÑORES DRAGONE- ROS EXODITAS antes de la batalla, el primer tercio de tu comando deben ser agentes DRACOLITA amigos desplegados normalmente. Cada agente SEÑOR DRAGONERO EXODITA MONTADO amigo posterior debe desplegarse en reserva: déjalo a un lado en lugar de en la zona de aniquilación. En la primera fase de tiroteo, cada agente SEÑOR DRAGONERO EXODITA MONTADO amigo desplegado en reserva se activa normalmente. En ese momento, despliégalo en un lugar donde pueda desplegarse en el suelo de la zona de aniquilación con su peana en contacto con el borde de esta (deja de estar en reserva). Se considera que el agente realiza la acción de Girar (gasta los PA adecuados) y entonces puedes seguir con su activación normalmente. Cada agente SEÑOR DRAGONERO EXODITA MONTADO amigo se activa 2 veces por punto de inflexión (solo se considera usado tras la segunda activación). No puedes gastar más de 3PA con él por activación, ni más de su atributo LPA por punto de inflexión. Los agentes SEÑOR DRAGONERO EXODITA MONTADO amigos no están nunca a cubierto ni ofuscados debido a (en ambos casos) terreno Ligero, ni a partes de terreno de una altura inferior a 2\", ni a terreno que no esté completamente interpuesto. Siempre que un agente SEÑOR DRAGONERO EXODITA MONTADO amigo vaya a realizar la acción de Combatir, los requisitos de distancia de su zona de control pueden cambiar a 1\" en horizontal y 4\" en vertical hasta el final de esa acción.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Precisión veloz",
        t: "Siempre que un agente SEÑOR DRAGONERO EXODITA amigo dispare, si tiene VELOCIDAD 4+, sus armas a distancia tienen la regla de armas Equilibrada.",
      },
      {
        n: "Furia de draco",
        t: "Siempre que un agente SEÑOR DRAGONERO EXODITA amigo combata:\n• Si tiene VELOCIDAD 4+, sus armas de combate tienen la regla de arma Equilibrada.\n• Si tiene VELOCIDAD 7+, sus armas de combate tienen la regla de arma Incesante.",
      },
      {
        n: "Evasión sinuosa",
        t: "Siempre que un agente enemigo dispare contra un agente SEÑOR DRAGONERO EXODITA amigo a más 6\" de él, si ese agente amigo tiene VELOCIDAD 4+ o 7+, tu oponente no puede repetir sus dados de ataque.",
      },
      {
        n: "Chocar y derribar",
        t: "Una vez durante la activación de cada agente SEÑOR DRAGONERO EXODITA MONTADO amigo, al terminar el movimiento de la acción de Esprintar:\n• Si se ha movido 4\" o más durante esa acción, puedes infligir 1 daño a 1 agente enemigo en su zona de control.\n• Si se ha movido 7\" o más durante esa acción, o si es un agente FILO DEL CLAN, puedes, en su lugar, infligir 1D3 daños a 1 agente enemigo en su zona de control.",
      },
    ],
    f: [
      {
        n: "Espíritu de supervivencia",
        t: "Usa este ardid de tiroteo durante la activación o reacción de un agente SEÑOR DRAGONERO EXODITA MONTADO amigo, antes o después de realizar una acción. Hasta el inicio de su siguiente activación, puedes ignorar cualquier cambio a los atributos de las armas de ese agente por estar herido.",
      },
      {
        n: "Salto",
        t: "Usa este ardid de tiroteo cuando un agente SEÑOR DRAGONERO EXODITA MONTADO amigo realice la acción de Esprintar. En lugar de mover ese agente, retíralo de la zona de aniquilación y redespliégalo en un lugar donde pueda colocarse a 1\" en horizontal de su posición original. Esta distancia no puede medirse a través de elementos de terreno de una altura superior a 2\", y ese agente no puede desplegarse en un terreno Aventajado a una altura superior a 2\" sobre el suelo de la zona de aniquilación. Se considera que ese agente ha movido 4\" a efectos de calcular su movimiento restante y tiene VELOCIDAD 3-.",
      },
      {
        n: "Hambre feral",
        t: "Usa este ardid de tiroteo después de tirar los dados de ataque de un agente SEÑOR DRAGONERO EXODITA amigo, si está combatiendo con sus Colmillos y espolones o con sus Colmillos y espolones de dracocorcel contra un agente enemigo herido. Puedes repetir cualquiera de tus dados de ataque.",
      },
      {
        n: "Jinetes expertos",
        t: "Usa este ardid de tiroteo cuando un agente SEÑOR DRAGONERO EXODITA MONTADO amigo realice la acción de Esprintar durante su activación. Durante esa acción, ese agente puede realizar la acción de Recoger marcador, Colocar marcador o una acción de misión (puedes determinar el control durante esa acción para ello), y mover la distancia restante que le quede de esa acción de Esprintar después de realizarla.",
      },
    ],
  },
  eq: [
    {
      n: "Armadura de escamas de dragón",
      t: "Una vez por punto de inflexión, cuando un agente dispare contra un agente SEÑOR DRAGONERO EXODITA MONTADO amigo, en el paso de Tirar dados de defensa puedes guardar uno de tus éxitos normales como un éxito crítico en su lugar.",
    },
    {
      n: "Talismanes del clan",
      t: "Una vez por punto de inflexión, cuando un agente SEÑOR DRAGONERO EXODITA MONTADO amigo dispare, combata o contraataque, si obtienes dos o más fallos, puedes descartar uno de ellos para guardar otro como un éxito normal en su lugar.",
    },
    {
      n: "Matrices cristalinas de lileath",
      t: "Una vez por punto de inflexión, cuando un agente SEÑOR DRAGONERO EXODITA amigo realice una acción de Disparar y elijas una carabina solar o un perfil de su rifle largo, puedes usar esta regla. Si lo haces, hasta el final de esa activación, esa arma tiene la regla de arma Penetración 1.",
    },
    { n: "Joyas espirituales", t: "Siempre que un agente SEÑOR DRAGONERO EXODITA MONTADO amigo resulte incapacitado, ganas 1PM." },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Ardides de tiroteo, salto",
          t: "Cambia la última frase a: \"Se considera que ese agente ha movido 4\" a efectos de calcular su movimiento restante y tiene VELOCIDAD 3-\".",
        },
        {
          s: "Reglas de facción, agilidad de dracocorcel, acción esprintar",
          t: "Añade este texto al final de la condición: \"Un agente no puede realizar esta acción mientras tenga orden de ocultarse si la acción termina dentro de la zona de control de un agente enemigo\".",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Reglas de facción, agilidad de dracocorcel, acción girar",
          t: "Añade este texto al final de la condición: \"Un agente no puede realizar esta acción mientras tenga orden de ocultarse si la acción termina dentro de la zona de control de un agente enemigo\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Buscar y destruir"],
    required: [{ type: "FILO DEL CLAN", count: 1 }, { type: "LEYACECHADOR", count: 1 }, { type: "CANTARROCA", count: 1 }, { type: "DRACOLITA", count: 2 }],
    pool: { slots: 0, note: "Composición fija. Cada Señor Dragonero elige hasta 2 mejoras propias (ver reglas de facción).", entries: [] },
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

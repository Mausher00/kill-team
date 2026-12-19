// ============================================================
//  data/culto-caos.js — Culto del Caos
//  Generado desde el PDF oficial: Chaos Cult (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['culto-caos'] = {
  id: "culto-caos",
  name: "Culto del Caos",
  subfaction: "Herejes",
  icon: "👁️",
  img: "imagenes/culto-caos.webp",
  desc: "Devotos fanáticos que mutan en horrores bendecidos por los Dioses del Caos a medida que avanza la batalla.",
  tags: ["Caos", "Infiltración", "Buscar y destruir"],
  version: "Noviembre 2026",
  source: "Chaos Cult (dic. 2026)",
  ops: [
    {
      id: "demagogo-del-culto",
      name: "Demagogo del Culto",
      type: "DEMAGOGO DEL CULTO",
      img: "imagenes/culto-caos-img/demagogo-del-culto.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["CULTO DEL CAOS", "CAOS", "LÍDER", "CONGREGACIÓN OSCURA", "DEMAGOGO DEL CULTO"],
      w: [
        { n: "Báculo diabólico (a distancia)", a: 4, i: "4+", d: "3/6", r: ["Alcance 2\"", "Aturdidora"] },
        { n: "Pistola", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Báculo diabólico (combate)", a: 4, i: "4+", d: "3/6", r: ["Aturdidora", "Choque"] },
      ],
      ru: [
        {
          n: "¡matad, Mis Leales! (1PA)",
          t: "APOYO. Un agente CULTO DEL CAOS amigo distinto a 9\" o menos de este agente y visible para él puede realizar inmediatamente una acción libre de Combatir. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo. ¡CORRED, MIS LEALES! 1PA APOYO. Un agente CULTO DEL CAOS amigo distinto a 9\" o menos de este agente y visible para él puede efectuar inmediatamente una acción libre de Correr o Cargar (con la segunda, no puede moverse más de 3\"). Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "filo-bendecido",
      name: "Filo Bendecido",
      type: "FILO BENDECIDO",
      img: "imagenes/culto-caos-img/filo-bendecido.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["CULTO DEL CAOS", "CAOS", "CONGREGACIÓN OSCURA", "FILO BENDECIDO"],
      w: [{ n: "Espada de congregación", a: 4, i: "4+", d: "4/6", r: ["Letal 5+"] }],
      ru: [
        {
          n: "Cobrarse una parte",
          t: "Cada vez que un agente enemigo efectúe una acción de Retroceder mientras está en la zona de control de este agente, puedes usar esta regla. Si lo haces, inflige 1D3+1 daños a ese agente enemigo antes de que se mueva. Si ese agente enemigo está en la zona de control de dos de estos agentes, inflige en su lugar 2D3+2 daños a ese agente enemigo.",
        },
        {
          n: "Unidos en la misión",
          t: "Cada vez que este agente sea activado, puedes activar otro agente FILO BENDECIDO amigo apostado distinto a 6\" o menos de él al mismo tiempo. Completa sus activaciones una acción tras otra en cualquier orden.",
        },
      ],
    },
    {
      id: "iconarca",
      name: "Iconarca",
      type: "ICONARCA",
      img: "imagenes/culto-caos-img/iconarca.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["CULTO DEL CAOS", "CAOS", "CONGREGACIÓN OSCURA", "PSÍQUICO", "ICONARCA"],
      w: [
        { n: "Incensario ardiente", a: 4, i: "2+", d: "4/4", r: ["Alcance 5\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Pistola", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Arma de combate improvisada", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Portaicono",
          t: "Al determinar el control de un marcador, considera que el atributo LPA de este agente es 1 punto mayor de lo que es. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio será acumulable con esto.",
        },
        {
          n: "Icono Ruinoso (1PA)",
          t: "PSÍQUICA. Elige uno de los siguientes efectos para que esté activo hasta el inicio de la siguiente activación de este agente, hasta que quede incapacitado o hasta que realice de nuevo esta acción (lo que ocurra primero):\n• Potenciación: PSÍQUICA. Siempre que un agente CULTO DEL CAOS amigo esté a 4\" o menos de este agente, un Daño normal o Crítico de 4 o más inflige 1 daño menos a ese agente.\n• Deterioro: PSÍQUICA. Siempre que un agente enemigo esté a 4\" o menos de este agente, el Daño normal y Crítico inflige 1 daño más a ese agente. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "brujo-mental",
      name: "Brujo Mental",
      type: "BRUJO MENTAL",
      img: "imagenes/culto-caos-img/brujo-mental.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["CULTO DEL CAOS", "CAOS", "CONGREGACIÓN OSCURA", "PSÍQUICO", "BRUJO MENTAL"],
      w: [
        { n: "Mirada infernal", a: 5, i: "3+", d: "0/0", r: ["Alcance 6\"", "Devastadora 2", "Letal 3+", "PSÍQUICA"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        {
          n: "Asalto Mental Atroz (1PA)",
          t: "PSÍQUICA. Elige un agente enemigo que sea un blanco válido para este agente. Hasta el final de la siguiente activación de ese agente, resta 1 a su atributo LPA. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Vórtice Maléfico (1PA)",
          t: "PSÍQUICA. Retira tu marcador de Vórtice maléfico de la zona de aniquilación (de haberlo). A continuación, coloca tu marcador de Vórtice maléfico visible para este agente, o sobre un terreno Aventajado de un elemento de terreno que sea visible para este agente. Inflige 1 daño a cada agente enemigo con ese marcador en su zona de control. Además, en el paso de preparación de cada fase de estrategia, inflige 1 daño a cada agente enemigo con ese marcador en su zona de control. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "devoto-del-caos",
      name: "Devoto del Caos",
      type: "DEVOTO DEL CAOS",
      img: "imagenes/culto-caos-img/devoto-del-caos.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["CULTO DEL CAOS", "CAOS", "DEVOTO"],
      w: [{ n: "Pistola", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Arma de combate improvisada", a: 4, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Activación en grupo",
          t: "Cuando este agente quede usado, debes activar a continuación otro agente DEVOTO CULTO DEL CAOS amigo apostado (si es posible) antes de que active tu oponente. En cuanto ese otro agente quede usado, tu oponente activa de manera normal (es decir, no puedes activar más de dos agentes sucesivos mediante esta regla).",
        },
      ],
    },
    {
      id: "mutante-del-caos",
      name: "Mutante del Caos",
      type: "MUTANTE DEL CAOS",
      img: "imagenes/culto-caos-img/mutante-del-caos.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["CULTO DEL CAOS", "CAOS", "MUTANTE"],
      w: [{ n: "Apéndices blasfemos", a: 4, i: "4+", d: "3/4", r: ["Desgarradora", "Incesante"] }],
      ru: [
        {
          n: "Mutante maldito",
          t: "Este agente no puede realizar acciones únicas. Debes gastar 1 PA adicional para que este agente realice acciones de Recoger marcador y acciones de misión (salvo Abrir brecha y Operar portillo).",
        },
        {
          n: "Regeneración antinatural",
          t: "Siempre que un dado de ataque inflija un daño de 3 o más a este agente, tira 1D6: con 5+, resta 1 a ese daño infligido.",
        },
      ],
    },
    {
      id: "tormento-del-caos",
      name: "Tormento del Caos",
      type: "TORMENTO DEL CAOS",
      img: "imagenes/culto-caos-img/tormento-del-caos.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 13 },
      kw: ["CULTO DEL CAOS", "CAOS", "TORMENTO"],
      w: [{ n: "Terribles mutaciones", a: 5, i: "4+", d: "4/5", r: ["Desgarradora", "Incesante"] }],
      ru: [
        {
          n: "Tormento maldito",
          t: "Este agente no puede usar armas que no figuren en su tarjeta de datos, ni realizar acciones de Recoger marcador, acciones únicas o acciones de misión (salvo Abrir brecha u Operar portillo).",
        },
        {
          n: "Grandote",
          t: "Cuando tu oponente elige un blanco válido, si este agente tiene una orden de ocultarse no se considera a cubierto debido a terreno Ligero. Esto puede permitir que el agente sea tomado como blanco (suponiendo que sea visible), pero no le niega la salvación por cobertura de la que disponga.",
        },
        {
          n: "Regeneración antinatural",
          t: "Siempre que un dado de ataque inflija un daño de 3 o más a este agente, tira 1D6: con 5+, resta 1 a ese daño infligido.",
        },
      ],
    },
  ],
  fr: {
    name: "Dones malditos",
    type: "REGLA DE FACCIÓN",
    text: "",
    orders: [
      {
        n: "1. Alas deformes",
        t: "Siempre que este agente trepe, puedes considerar la distancia vertical como 2\" (sin importar lo lejos que se mueva verticalmente el agente en realidad). Cuando este agente se deja caer, ignora la distancia vertical.",
      },
      {
        n: "2. Veloz",
        t: "Suma 1\" al atributo Movimiento de este agente. Los DONES MALDITOS son reglas que obtienen los agentes CULTO DEL CAOS amigos cuando se convierten en otro tipo de agente (ver regla de facción Mutación). La primera vez que un agente DEVOTO amigo se convierte en un agente MUTANTE durante la batalla, elige tu DON MALDITO primario. La primera vez que un agente MUTANTE amigo se convierte en un agente TORMENTO durante la batalla, elige tu DON MALDITO secundario. Todos los agentes MUTANTE amigos tienen tu DON MALDITO primario, y todos los agentes TORMENTO amigos tienen tus DONES MALDITOS primario y secundario. No puedes elegir el mismo DON MALDITO más de una vez por batalla.",
      },
      {
        n: "5. Nervudo",
        t: "Puedes ignorar cualquier cambio al atributo Impactar de las armas de combate de este agente por estar lesionado. Las armas de combate de este agente tienen la regla de arma Brutal.",
      },
      {
        n: "6. Espinoso",
        t: "Siempre que este agente combate o contraataca:\n• Los agentes enemigos no pueden asistir.\n• La primera vez que golpees durante esta secuencia, también infliges 1 daño a cada otro agente enemigo en la zona de control de este agente, o 1D3 daños en su lugar si este agente es un TORMENTO (tira por separado por cada uno).",
      },
      { n: "3. Quitinoso", t: "Mejora en 1 el atributo Salvación de este agente." },
      {
        n: "4. Cornudo",
        t: "Siempre que este agente termine su movimiento durante una acción de Cargar, puedes infligir 1 daño a un agente enemigo en su zona de control, o en su lugar 1D3 daños si este agente es un TORMENTO.",
      },
      {
        n: "Mutación",
        t: "Durante la batalla, los agentes CULTO DEL CAOS amigos pueden MUTAR de la siguiente forma:\n• Como un GAMBITO ESTRATÉGICO, puedes MUTAR un número de agentes CULTO DEL CAOS amigos según el punto de inflexión: PI1 = 2, PI2 = 2, PI3 = 3, PI4+ = 4.\n• Siempre que un agente DEVOTO amigo incapacite a un agente enemigo en su zona de control, puede MUTAR.\n• Un mismo agente no puede MUTAR más de una vez por punto de inflexión. Siempre que un agente amigo MUTE, elige una de las siguientes opciones:\n• Si es un agente DEVOTO, conviértelo en un agente MUTANTE.\n• Si es un agente MUTANTE, conviértelo en un agente TORMENTO (con un máximo de dos veces por punto de inflexión).\n• Puede recuperar hasta 1D3+1 heridas perdidas. No puedes tener más de cinco agentes MUTANTE y tres agentes TORMENTO a la vez.Siempre que un agente amigo se convierta en un agente nuevo:\n• Cambia las miniaturas, asegurando que el centro de la peana de la miniatura nueva esté tan cerca como sea posible a donde se encontraba el centro de la peana de la miniatura anterior. Esto puede colocarla en la zona de control de agentes enemigos, y si la miniatura anterior lo estaba, la miniatura nueva debe estarlo si es posible.\n• El nuevo tipo de agente pierde tantas heridas como había perdido su anterior tipo de agente.\n• En relación a cualquier regla para la que fuera elegido antes, es el mismo agente. Simplemente, el agente pertenece a un nuevo tipo de agente y usará las reglas de tarjeta de datos y la miniatura del nuevo tipo.",
      },
    ],
  },
  frs: [
    {
      name: "Dones malditos",
      text: "",
      subs: [
        {
          n: "1. Alas deformes",
          t: "Siempre que este agente trepe, puedes considerar la distancia vertical como 2\" (sin importar lo lejos que se mueva verticalmente el agente en realidad). Cuando este agente se deja caer, ignora la distancia vertical.",
        },
        {
          n: "2. Veloz",
          t: "Suma 1\" al atributo Movimiento de este agente. Los DONES MALDITOS son reglas que obtienen los agentes CULTO DEL CAOS amigos cuando se convierten en otro tipo de agente (ver regla de facción Mutación). La primera vez que un agente DEVOTO amigo se convierte en un agente MUTANTE durante la batalla, elige tu DON MALDITO primario. La primera vez que un agente MUTANTE amigo se convierte en un agente TORMENTO durante la batalla, elige tu DON MALDITO secundario. Todos los agentes MUTANTE amigos tienen tu DON MALDITO primario, y todos los agentes TORMENTO amigos tienen tus DONES MALDITOS primario y secundario. No puedes elegir el mismo DON MALDITO más de una vez por batalla.",
        },
        {
          n: "5. Nervudo",
          t: "Puedes ignorar cualquier cambio al atributo Impactar de las armas de combate de este agente por estar lesionado. Las armas de combate de este agente tienen la regla de arma Brutal.",
        },
        {
          n: "6. Espinoso",
          t: "Siempre que este agente combate o contraataca:\n• Los agentes enemigos no pueden asistir.\n• La primera vez que golpees durante esta secuencia, también infliges 1 daño a cada otro agente enemigo en la zona de control de este agente, o 1D3 daños en su lugar si este agente es un TORMENTO (tira por separado por cada uno).",
        },
        { n: "3. Quitinoso", t: "Mejora en 1 el atributo Salvación de este agente." },
        {
          n: "4. Cornudo",
          t: "Siempre que este agente termine su movimiento durante una acción de Cargar, puedes infligir 1 daño a un agente enemigo en su zona de control, o en su lugar 1D3 daños si este agente es un TORMENTO.",
        },
      ],
    },
    {
      name: "Mutación",
      text: "Durante la batalla, los agentes CULTO DEL CAOS amigos pueden MUTAR de la siguiente forma:\n• Como un GAMBITO ESTRATÉGICO, puedes MUTAR un número de agentes CULTO DEL CAOS amigos según el punto de inflexión: PI1 = 2, PI2 = 2, PI3 = 3, PI4+ = 4.\n• Siempre que un agente DEVOTO amigo incapacite a un agente enemigo en su zona de control, puede MUTAR.\n• Un mismo agente no puede MUTAR más de una vez por punto de inflexión. Siempre que un agente amigo MUTE, elige una de las siguientes opciones:\n• Si es un agente DEVOTO, conviértelo en un agente MUTANTE.\n• Si es un agente MUTANTE, conviértelo en un agente TORMENTO (con un máximo de dos veces por punto de inflexión).\n• Puede recuperar hasta 1D3+1 heridas perdidas. No puedes tener más de cinco agentes MUTANTE y tres agentes TORMENTO a la vez.Siempre que un agente amigo se convierta en un agente nuevo:\n• Cambia las miniaturas, asegurando que el centro de la peana de la miniatura nueva esté tan cerca como sea posible a donde se encontraba el centro de la peana de la miniatura anterior. Esto puede colocarla en la zona de control de agentes enemigos, y si la miniatura anterior lo estaba, la miniatura nueva debe estarlo si es posible.\n• El nuevo tipo de agente pierde tantas heridas como había perdido su anterior tipo de agente.\n• En relación a cualquier regla para la que fuera elegido antes, es el mismo agente. Simplemente, el agente pertenece a un nuevo tipo de agente y usará las reglas de tarjeta de datos y la miniatura del nuevo tipo.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Exaltación en el dolor",
        t: "Puedes ignorar cualquier cambio al atributo Impactar de las armas de agentes CULTO DEL CAOS amigos debido a resultar lesionados. Siempre que un agente dispare a un agente CULTO DEL CAOS amigo que esté herido, puedes repetir uno de tus dados de defensa.",
      },
      {
        n: "Asalto ferviente",
        t: "Las armas de combate de los agentes CULTO DEL CAOS amigos tienen la regla de arma Certera 1, o la regla de arma Certera 2 si ese agente amigo es un agente MUTANTE o TORMENTO.",
      },
      {
        n: "Criaturas de pesadilla",
        t: "Al determinar el control de un marcador, considera el atributo LPA total de los agentes enemigos que lo estén disputando como si fuera 1 menos si por lo menos uno de esos agentes enemigos está a 2\" o menos de algún agente MUTANTE CULTO DEL CAOS o TORMENTO CULTO DEL CAOS amigo. Esto no es un cambio al atributo LPA, por lo que cualquier cambio se acumula con esto.",
      },
      {
        n: "Aura enfermiza",
        t: "Siempre que un agente enemigo se encuentre dentro de la zona de control de algún agente MUTANTE CULTO DEL CAOS o TORMENTO CULTO DEL CAOS amigo, empeora en 1 el atributo Impactar de las armas de ese agente enemigo. Esto no es acumulativo con estar lesionado.",
      },
    ],
    f: [
      {
        n: "Fiel seguidor",
        t: "Usa este ardid de tiroteo cuando un agente CONGREGACIÓN OSCURA CULTO DEL CAOS amigo sea elegido como blanco válido de una acción de Disparar o para combatir contra él durante una acción de Combatir. Elige un agente CULTO DEL CAOS amigo distinto (que no sea CONGREGACIÓN OSCURA) a 3\" o menos de ese agente CONGREGACIÓN OSCURA y visible para él para combatir o ser tomado como blanco válido en su lugar (aunque normalmente no fuera válido para ello). Si es una acción de Combatir, trata a ese otro agente como si estuviera en la zona de control del agente que combate mientras dure esa acción. Si es la acción de Disparar, ese otro agente solo está en cobertura u ofuscado si el blanco original lo estaba. Este ardid no tiene efecto si es una acción de Disparar y el arma a distancia tiene las reglas de arma Área o Ráfaga.",
      },
      {
        n: "Mutación horrenda",
        t: "Usa este ardid de tiroteo cuando se active un agente CULTO DEL CAOS amigo (que no sea CONGREGACIÓN OSCURA). Elige un DON MALDITO para que lo obtenga ese agente. Esto se añade a cualquier DON MALDITO que ya tenga. Cada agente amigo solo puede ser elegido para este ardid una vez por batalla, y si ese agente se convierte en otro diferente (ver regla de facción Mutación), sigue teniendo ese DON MALDITO.",
      },
      {
        n: "Muerte y frenesí",
        t: "Usa este ardid de tiroteo cuando un agente MUTANTE CULTO DEL CAOS o TORMENTO CULTO DEL CAOS amigo resulte incapacitado, antes de ser retirado de la zona de aniquilación. Inflige 1D3 daños (o en su lugar, 1D6 daños si ese agente amigo es un TORMENTO) a un agente enemigo a 2\" o menos de ese agente amigo y visible para él.",
      },
      {
        n: "Desata al daemon",
        t: "Usa este ardid de tiroteo durante la activación de un agente MUTANTE CULTO DEL CAOS amigo o TORMENTO CULTO DEL CAOS amigo, antes o después de que realice una acción. Durante esa activación, ese agente puede realizar dos acciones de Combatir, y una de ellas puede ser libre.",
      },
    ],
  },
  eq: [
    {
      n: "Escritura siniestra",
      t: "GAMBITO ESTRATÉGICO una vez por batalla. Cambia uno de tus DONES MALDITOS. Ten en cuenta que si es un DON MALDITO que el agente tenga por el ardid de tiroteo Mutación horrenda, solo ese agente se beneficia de esto.",
    },
    {
      n: "Disfraces",
      t: "Tras revelar esta opción de equipo, tira 1D3. Como un GAMBITO ESTRATÉGICO en el primer punto de inflexión, un número de agentes DEVOTO CULTO DEL CAOS amigos igual al resultado que se encuentren completamente en tu zona de descenso pueden realizar inmediatamente una acción libre de Reposicionarse, pero deben terminar ese movimiento completamente a 3\" o menos de tu zona de descenso.",
    },
    {
      n: "Talismán impío",
      t: "Una vez por punto de inflexión, cuando un agente dispara contra un agente CULTO DEL CAOS amigo, en el paso de tirar dados de defensa, puedes guardar uno de tus éxitos normales como un éxito crítico en su lugar.",
    },
    {
      n: "Bendición vil",
      t: "Una vez por batalla, cuando un dado de ataque inflija Daño normal a un agente CULTO DEL CAOS amigo (excepto DEVOTO), puedes ignorar dicho daño. Si ese agente amigo es un agente MUTANTE o TORMENTO, no puedes tirar por la regla Regeneración antinatural por ese dado de ataque y a continuación decidir usar esta regla sobre ese mismo dado: debes elegir una u otra.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Ardides de estrategia, aura enfermiza",
          t: "Cambiar la parte relevante a: \"Siempre que un agente enemigo se encuentre dentro de la zona de control de algún agente MUTANTE CULTO DEL CAOS o TORMENTO CULTO DEL CAOS amigo, […]\".",
        },
        {
          s: "Agente brujo mental, acción vórtice maléfico",
          t: "Cambia la cuarta y quinta frase a: \"Inflige 1 daño a cada agente enemigo con ese marcador en su zona de control. Además, en el paso de preparación de cada fase de estrategia, inflige 1 daño a cada agente enemigo con ese marcador en su zona de control\".",
        },
        { s: "Agente filo bendecido, tamaño de peana", t: "Cámbialo a “28”." },
        {
          s: "Agente mutante, regla mutante maldito",
          t: "Cambia la segunda frase a: \"Debes gastar 1 PA adicional para que este agente realice la acción de Recoger marcador o acciones de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        {
          s: "Agente tormento, regla tormento maldito",
          t: "Cambia a: “Este agente no puede usar armas que no figuren en su tarjeta de datos, ni realizar acciones de Recoger marcador, acciones únicas o acciones de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        {
          s: "Reglas de facción, dones malditos, espinoso",
          t: "Cambia la parte relevante del segundo punto a: “La primera vez que golpees durante esa secuencia, inflige también 1 daño […]”",
        },
        {
          s: "Reglas de facción, mutación",
          t: "El segundo punto del segundo párrafo se cambió a: “• Si es un agente MUTANTE, conviértelo en un agente TORMENTO (máximo dos veces por punto de inflexión)\".",
        },
        {
          s: "Reglas de facción, dones malditos, ala deforme",
          t: "Cambia la parte relevante de la primera frase por: “Siempre que este agente trepe, puedes tratar la distancia vertical como […]”",
        },
        {
          s: "Ardides de estrategia, exaltación en el dolor",
          t: "Cambia la primera frase a: ”Puedes ignorar cualquier cambio al atributo Impactar de las armas de agentes CULTO DEL CAOS amigos debidos a resultar lesionados (incluyendo los atributos de sus armas)\".",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Ardides de estrategia, asalto ferviente",
          t: "Cambia a: “Las armas de combate de los agentes CULTO DEL CAOS amigos tienen la regla de arma Certera 1, o la regla de arma Certera 2 si ese agente amigo es un agente MUTANTE o TORMENTO”.",
        },
        {
          s: "Ardides de tiroteo, fiel seguidor",
          t: "Añade este texto al final del primer párrafo: “Si es la acción de Disparar, ese otro agente solo está a cubierto u ofuscado si el blanco original lo estaba.”",
        },
        {
          s: "Ardides de tiroteo, muerte y frenesí",
          t: "Añade este texto al final de la primera frase: “Usa este ardid de tiroteo cuando un agente MUTANTE CULTO DEL CAOS amigo o TORMENTO CULTO DEL CAOS amigo resulte incapacitado, antes de ser retirado de la zona de aniquilación\".",
        },
        {
          s: "Ardides de tiroteo, desata al daemon",
          t: "Cambia la primera frase a: “Usa este ardid de tiroteo durante la activación de un agente MUTANTE CULTO DEL CAOS amigo o TORMENTO CULTO DEL CAOS amigo, antes o después de que realice una acción\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Buscar y destruir"],
    required: [
      { type: "DEMAGOGO DEL CULTO", count: 1 },
      { type: "FILO BENDECIDO", count: 2 },
      { type: "DEVOTO DEL CAOS", count: 9 },
      { type: "ICONARCA", count: 1 },
      { type: "BRUJO MENTAL", count: 1 },
    ],
    pool: { slots: 0, note: "Composición fija. Durante la batalla, los Devotos pueden convertirse en Mutantes y Tormentos del Caos.", entries: [] },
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

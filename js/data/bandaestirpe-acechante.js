// ============================================================
//  data/bandaestirpe-acechante.js — Bandaestirpe Acechante
//  Generado desde el PDF oficial: Farstalker Kinband (jul. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['bandaestirpe-acechante'] = {
  id: "bandaestirpe-acechante",
  name: "Bandaestirpe Acechante",
  subfaction: "Imperio T'au (kroot)",
  icon: "🦅",
  img: "imagenes/bandaestirpe-acechante.webp",
  desc: "Cazadores kroot mercenarios con mastines de guerra y un arsenal de armas de caza.",
  tags: ["T'au", "Infiltración", "Reconocimiento"],
  version: "Junio 2026",
  source: "Farstalker Kinband (jul. 2026)",
  ops: [
    {
      id: "negociamuertes",
      name: "Negociamuertes Kroot",
      type: "NEGOCIAMUERTES",
      img: "imagenes/bandaestirpe-acechante-img/negociamuertes-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 9 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "LÍDER", "KROOT", "NEGOCIAMUERTES"],
      w: [
        { n: "Rifle Kroot", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Arma de inducción", a: 4, i: "4+", d: "4/5", r: [] },
        { n: "Filo ritual", a: 4, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Ordenar la muerte",
          t: "GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación. Elige un agente enemigo para que sea tu presa marcada durante ese punto de inflexión. Siempre que un agente BANDAESTIRPE ACECHANTE amigo dispare, combata o contraataque contra tu presa marcada, las armas de ese agente amigo tienen la regla de armas Equilibrada. Si tu presa marcada resulta incapacitada, puedes elegir un nuevo agente enemigo para que sea tu presa marcada durante ese punto de inflexión (y puedes hacer esto varias veces durante dicho punto de inflexión).",
        },
        {
          n: "Chillido de victoria",
          t: "Siempre que tu presa marcada quede incapacitada, puedes elegir un agente BANDAESTIRPE ACECHANTE amigo a 6\" o menos de este agente. Hasta el final de la batalla, las armas de ese agente tienen la regla de armas Equilibrada. Cada agente amigo solo puede ser elegido para esta regla una vez por batalla.",
        },
      ],
    },
    {
      id: "cazaarquero",
      name: "Cazaarquero Kroot",
      type: "CAZAARQUERO",
      img: "imagenes/bandaestirpe-acechante-img/cazaarquero-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "CAZAARQUERO"],
      w: [
        { n: "Arco acelerador (flecha detonante)", a: 4, i: "3+", d: "4/5", r: ["Penetración 1"] },
        { n: "Arco acelerador (flecha planeadora)", a: 4, i: "3+", d: "3/4", r: ["Silenciosa"] },
        { n: "Arco acelerador (flecha voltaica)", a: 4, i: "3+", d: "3/5", r: ["Área 1\""] },
        { n: "Arma de filo", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Energizar (1PA)",
          t: "Hasta el final del punto de inflexión o hasta que este agente haya disparado con su arco acelerador (lo que ocurra antes), todos los perfiles de su arco acelerador tienen la regla de armas Letal 5+. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "sangrefria",
      name: "Sangrefría Kroot",
      type: "SANGREFRÍA",
      img: "imagenes/bandaestirpe-acechante-img/sangrefria-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 9 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "SANGREFRÍA"],
      w: [{ n: "Rifle Kroot", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Arma de filo", a: 3, i: "3+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Robusto",
          t: "Siempre que un dado de ataque vaya a infligir Daño crítico a este agente, puedes decidir que ese dado inflija Daño normal en su lugar.",
        },
        {
          n: "Sangre fría",
          t: "Siempre que este agente dispara, combate o contraataca contra un agente enemigo herido, las armas de este agente tienen la regla de armas Letal 5+; si ese agente enemigo está además lesionado, las armas de este agente también tienen la regla de armas Desgarradora.",
        },
      ],
    },
    {
      id: "cortapieles",
      name: "Cortapieles Kroot",
      type: "CORTAPIELES",
      img: "imagenes/bandaestirpe-acechante-img/cortapieles-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "CORTAPIELES"],
      w: [{ n: "Filos de Cortapieles", a: 4, i: "3+", d: "3/4", r: ["Incesante", "Letal 5+"] }],
      ru: [
        {
          n: "Duelista feroz",
          t: "Siempre que este agente combata o contraataque, por cada dado de ataque que tu oponente descarte como fallo inflige 1 daño al agente enemigo en esa secuencia.",
        },
        {
          n: "Asalto salvaje",
          t: "La primera vez que este agente realice una acción de Combatir durante cada una de sus activaciones, si ni él ni el agente enemigo resultan incapacitados en esa secuencia, este agente puede realizar inmediatamente a continuación una acción libre de Combatir, pero solo puede combatir contra ese agente enemigo (y solo si sigue siendo válido para combatir contra él). Esto tiene preferencia sobre las restricciones de acciones.",
        },
      ],
    },
    {
      id: "tirador-pesado",
      name: "Tirador Pesado Kroot",
      type: "TIRADOR PESADO",
      img: "imagenes/bandaestirpe-acechante-img/tirador-pesado-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "TIRADOR PESADO"],
      w: [
        { n: "Desollador dvorgita", a: 5, i: "2+", d: "3/3", r: ["Alcance 6\"", "Penetración 2", "Pesada (solo Reposicionarse)", "Ráfaga 2\""] },
        { n: "Triballesta londaxi", a: 5, i: "4+", d: "4/5", r: ["Desgarradora", "Penetración 1", "Pesada (solo Reposicionarse)"] },
        { n: "Arma de filo", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "mastin-de-guerra",
      name: "Mastín de Guerra Kroot",
      type: "MASTÍN DE GUERRA",
      img: "imagenes/bandaestirpe-acechante-img/mastin-de-guerra-kroot.webp",
      s: { lpa: 2, mov: "8\"", salv: "5+", h: 7 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "MASTÍN DE GUERRA"],
      w: [{ n: "Colmillos destripadores", a: 4, i: "3+", d: "3/4", r: ["Desgarradora"] }],
      ru: [
        {
          n: "Bestia",
          t: "Este agente no puede realizar ninguna acción que no sea Cargar, Correr, Retroceder, Combatir, Traer, Ponerse en guardia, Reposicionarse, Recoger marcador y Colocar marcador. No puede usar ninguna arma que no figure en su tarjeta de datos.",
        },
        {
          n: "Malhumorado",
          t: "Siempre que un agente enemigo realiza la acción de Combatir, si este agente es un agente válido contra el que combatir, puedes obligarle a elegir a este agente para combatir contra él. Siempre que un agente enemigo termina la acción de Cargar en la zona de control de otro agente BANDAESTIRPE ACECHANTE amigo a 3\" o menos de este agente, si este agente se encuentra fuera de la zona de control de todos los agentes enemigos, puede realizar inmediatamente una acción libre de Cargar, pero debe terminar dicho movimiento en la zona de control de ese agente enemigo.",
        },
        {
          n: "Traer (1PA)",
          t: "Realiza una acción libre de Correr o Reposicionarse con este agente. Durante ese movimiento, puede realizar una acción libre de Recoger marcador o Colocar marcador (puedes determinar el control durante esa acción para ello), y tras hacer tal cosa puede usar la distancia de movimiento que le quedase de la acción de Correr o Reposicionarse.",
          isAct: true,
        },
      ],
    },
    {
      id: "largavista",
      name: "Largavista Kroot",
      type: "LARGAVISTA",
      img: "imagenes/bandaestirpe-acechante-img/largavista-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "LARGAVISTA"],
      w: [
        { n: "Rifle de caza Kroot (oculto)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada", "Silenciosa", "Posición oculta*"] },
        { n: "Rifle de caza Kroot (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle de caza Kroot (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Arma de filo", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        { n: "Posición oculta", t: "Este agente solo puede usar esta arma la primera vez que realice una acción de Disparar durante la batalla." },
        {
          n: "Hasta el inicio de la siguiente activación de este agente",
          t: "• Los perfiles oculto e inmóvil de su rifle de caza Kroot tienen la regla de armas Letal 5+.\n• Cuando dispare con su rifle de caza Kroot, los agentes enemigos no pueden quedar ofuscados. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
        },
      ],
    },
    {
      id: "pistolero",
      name: "Pistolero Kroot",
      type: "PISTOLERO",
      img: "imagenes/bandaestirpe-acechante-img/pistolero-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "PISTOLERO"],
      w: [
        { n: "Pistolas Kroot dobles (concentradas)", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Incesante", "Letal 5+"] },
        { n: "Pistolas Kroot dobles (salva)", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Salva*"] },
        { n: "Arma de filo", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Desenfundado rápido",
          t: "Una vez por punto de inflexión, cuando un agente enemigo realice la acción de Disparar y este agente sea elegido como el blanco válido (o si sería un blanco secundario de la regla de armas Área), en caso de que este agente se encuentre apostado puedes interrumpir dicha acción para usar esta regla. Si lo haces, este agente puede realizar inmediatamente una acción libre de Disparar con sus pistolas Kroot dobles (concentradas) contra ese agente enemigo (puedes cambiar su orden a trabarse para ello), pero ese agente enemigo debe ser un blanco válido.",
        },
        {
          n: "Salva",
          t: "Elige hasta dos blancos válidos diferentes que no estén en la zona de control de agentes amigos. Dispara con esta arma contra ambos, en el orden que elijas (tira por cada secuencia por separado).",
        },
      ],
    },
    {
      id: "acechador",
      name: "Acechador Kroot",
      type: "ACECHADOR",
      img: "imagenes/bandaestirpe-acechante-img/acechador-kroot.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "ACECHADOR"],
      w: [
        { n: "Trabuco Kroot", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Filo de Acechador", a: 4, i: "3+", d: "3/4", r: ["Desgarradora", "Equilibrada"] },
      ],
      ru: [
        { n: "Acechador", t: "Este agente puede realizar una acción de Cargar aún teniendo una orden de ocultarse." },
        {
          n: "Ataque Furtivo (2PA)",
          t: "Realiza una acción libre de Cargar con este agente, pero que no exceda su atributo Movimiento (es decir, no le sumes 2\"). A continuación, realiza inmediatamente una acción libre de Combatir con este agente. La primera vez que golpees durante esa acción, puedes resolver inmediatamente otro de tus éxitos como un golpe (antes que tu oponente). Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, si tiene una orden de trabarse, o si no se encuentra a 1\" o menos de terreno Ligero o Pesado.",
          isAct: true,
        },
      ],
    },
    {
      id: "rastreador",
      name: "Rastreador Kroot",
      type: "RASTREADOR",
      img: "imagenes/bandaestirpe-acechante-img/rastreador-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "RASTREADOR"],
      w: [{ n: "Rifle Kroot", a: 4, i: "4+", d: "3/4", r: [] }, { n: "Arma de filo", a: 3, i: "3+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Marcado Para la Caza (1PA)",
          t: "Retira tu marcador de Pech’ra de la zona de aniquilación (si lo hay). A continuación coloca tu marcador de Pech’ra visible para este agente, o en terreno Aventajado de un elemento de terreno que sea visible para este agente. Siempre que un agente BANDAESTIRPE ACECHANTE amigo dispare contra un agente enemigo que tenga ese marcador en su zona de control, las armas a distancia de ese agente amigo tienen la regla de armas Buscadora (ligera). Al inicio de la siguiente activación de este agente, o si es retirado de la zona de aniquilación (lo que ocurra antes), retira tu marcador de Pech’ra de la zona de aniquilación. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Ojos en las Alturas (1PA)",
          t: "APOYO. Elige un agente BANDAESTIRPE ACECHANTE amigo distinto, a 6\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Combatiente Kroot",
      type: "COMBATIENTE",
      img: "imagenes/bandaestirpe-acechante-img/combatiente-kroot.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["BANDAESTIRPE ACECHANTE", "IMPERIO T’AU", "KROOT", "COMBATIENTE"],
      w: [
        { n: "Rifle Kroot", a: 4, i: "4+", d: "3/4", r: [] },
        { n: "Trabuco Kroot", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Arma de filo", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Listo para cualquier cosa",
          t: "Una vez por punto de inflexión, durante la activación de un agente COMBATIENTE amigo, puedes usar las reglas Carne, Bala perforante o Bala de toxinas (ver equipo de facción) para ese agente. Hacer eso no cuenta para su límite de una vez por punto de inflexión.",
        },
      ],
    },
  ],
  fr: {
    name: "Acechante",
    type: "REGLA DE FACCIÓN",
    text: "En el paso de Preparación de cada fase de estrategia, puedes cambiar la orden de hasta tres agentes BANDAESTIRPE ACECHANTE amigos que se encuentren en la zona de control de agentes enemigos. Cuando sea tu turno de reaccionar, en su lugar puedes cambiar el orden de un agente BANDAESTIRPE ACECHANTE amigo que no se encuentre en la zona de control de agentes enemigos. Esto sigue contando como tu reacción (de modo que tras ello la activación pasa a tu oponente), pero no cuenta como la reacción de ese agente amigo para este punto de inflexión.",
    orders: [],
  },
  frs: [
    {
      name: "Acechante",
      text: "En el paso de Preparación de cada fase de estrategia, puedes cambiar la orden de hasta tres agentes BANDAESTIRPE ACECHANTE amigos que se encuentren en la zona de control de agentes enemigos. Cuando sea tu turno de reaccionar, en su lugar puedes cambiar el orden de un agente BANDAESTIRPE ACECHANTE amigo que no se encuentre en la zona de control de agentes enemigos. Esto sigue contando como tu reacción (de modo que tras ello la activación pasa a tu oponente), pero no cuenta como la reacción de ese agente amigo para este punto de inflexión.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Tomar como presa",
        t: "Siempre que un agente BANDAESTIRPE ACECHANTE amigo dispare durante una activación en la que no haya realizado una acción de Cargar, Retroceder o Reposicionarse, sus armas a distancia tienen las reglas de armas Equilibrada y Severa, salvo si el arma ya tenía la regla de armas Equilibrada, en cuyo caso tiene las reglas Incesante y Severa.",
      },
      {
        n: "Brincar",
        t: "Durante la activación de cada agente BANDAESTIRPE ACECHANTE amigo, puedes ignorar la primera distancia vertical de 2\" que recorra al trepar hacia arriba.",
      },
      {
        n: "Degolladores",
        t: "Suma 1 al atributo Ataques de las armas de combate de los agentes BANDAESTIRPE ACECHANTE amigos (hasta un máximo de 5).",
      },
      {
        n: "Pícaro",
        t: "Siempre que un agente dispare contra un agente BANDAESTIRPE ACECHANTE amigo:\n• Ignora la regla de armas Saturación.\n• Si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional o, en su lugar, puedes guardar una salvación por cobertura como éxito crítico. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
      },
    ],
    f: [
      {
        n: "Hurtar",
        t: "Usa este ardid de tiroteo durante la activación de un agente BANDAESTIRPE ACECHANTE amigo. Hasta el final de esa activación, no hará falta que dicho agente controle un marcador para realizar una acción de Recoger marcador o acciones de misión que normalmente lo requieran (lo cual tiene preferencia sobre las condiciones de esa acción; solo tiene que disputar el marcador).",
      },
      {
        n: "Vengar la bandaestirpe",
        t: "Usa este ardid de tiroteo cuando un agente BANDAESTIRPE ACECHANTE amigo resulte incapacitado por un agente enemigo. Hasta el final de la batalla, siempre que otro agente BANDAESTIRPE ACECHANTE amigo dispare, combata o contraataque contra ese agente enemigo, las armas de ese otro agente amigo tienen la regla de armas Implacable. No puedes usar este ardid otra vez durante la batalla hasta que ese agente enemigo resulte incapacitado.",
      },
      {
        n: "Emboscada salvaje",
        t: "Usa este ardid de tiroteo durante una acción de Combatir, cuando un agente BANDAESTIRPE ACECHANTE amigo apostado que tenga terreno Ligero o Pesado en su zona de control sea elegido para combatir contra él. En el paso de resolver dados de ataque de esa secuencia, tú resuelves el primer dado de ataque (es decir, el defensor antes que el atacante).",
      },
      {
        n: "Escabullirse",
        t: "Usa este ardid de tiroteo durante la activación de un agente BANDAESTIRPE ACECHANTE amigo, antes o después de que realice una acción. Durante esa activación, dicho agente puede realizar una acción de Retroceder por 1 PA menos.",
      },
    ],
  },
  eq: [
    {
      n: "Carne",
      t: "Una vez por punto de inflexión, cuando un agente BANDAESTIRPE ACECHANTE amigo (salvo MASTÍN DE GUERRA) sea activado, si no se encuentra en la zona de control de agentes enemigos, puedes usar esta regla. Si lo haces, ese agente amigo recupera hasta 1D3+1 heridas perdidas.",
    },
    {
      n: "Trofeo",
      t: "Una vez por batalla, durante la activación de un agente BANDAESTIRPE ACECHANTE amigo (salvo MASTÍN DE GUERRA), antes o después de que realice una acción, si no se encuentra en la zona de control de agentes enemigos, puedes usar esta regla. Si lo haces, suma 1 al atributo LPA de ese agente hasta el final de su activación.",
    },
    {
      n: "Bala perforante",
      t: "Una vez por punto de inflexión, cuando un agente BANDAESTIRPE ACECHANTE amigo realice una acción de Disparar y elijas un rifle Kroot, un trabuco Kroot o el perfil concentrado de unas pistolas Kroot dobles, puedes usar esta regla. Si lo haces, hasta el final de esa acción dicha arma tiene la regla de armas Penetración 1. No puedes usar la Bala perforante y la Bala de toxinas durante la misma acción.",
    },
    {
      n: "Bala de toxinas",
      t: "Una vez por punto de inflexión, cuando un agente BANDAESTIRPE ACECHANTE amigo realice una acción de Disparar y elijas un rifle Kroot, un trabuco Kroot o el perfil concentrado de unas pistolas Kroot dobles, puedes usar esta regla, puedes usar esta regla. Si lo haces, hasta el final de esa acción dicha arma tiene las reglas de armas Letal 5+ y Aturdidora, pero resta 1 a sus dos atributos de Daño. No puedes usar la Bala perforante y la Bala de toxinas durante la misma acción.",
    },
  ],
  er: [
    {
      v: "Cambios",
      ee: [
        {
          s: "Ardides de estrategia, degolladores",
          t: "Cambia a: \"Suma 1 al atributo Ataques de las armas de combate de los agentes BANDAESTIRPE ACECHANTE amigos (hasta un máximo de 5)\".",
        },
        {
          s: "Ardides de estrategia, tomar como presa",
          t: "Cambia la parte relevante de la primera frase por: “[…] sus armas a distancia tienen las reglas de arma Equilibrada y Severa; si el arma ya tenía la regla Equilibrada, tiene, en su lugar, las reglas de arma Incesante y Severa.”",
        },
        {
          s: "Ardides de estrategia, brincar",
          t: "Cambia a: “Durante la activación de cada agente BANDAESTIRPE ACECHANTE amigo, puedes ignorar la primera distancia vertical de 2\" que recorra en 1 acción de Trepar”.",
        },
        {
          s: "Ardides de tiroteo, escabullirse",
          t: "Cambia la primera frase a: \"Usa este ardid de tiroteo durante la activación de un agente BANDAESTIRPE ACECHANTE, antes o después de que realice una acción\".",
        },
        {
          s: "Agente pistolero, regla de arma salva",
          t: "Cambia la primera frase a: “Elige hasta 2 blancos válidos diferentes que no estén en la zona de control de agentes amigos.”",
        },
        {
          s: "Agente negociamuertes kroot, regla ordenar la muerte",
          t: "Cambia la primera frase a: “GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación.” Cambia la parte relevante de la tercera frase por: “[…] las armas de ese agente amigo tienen la regla de arma Equilibrada”.",
        },
        {
          s: "Agente negociamuertes kroot, regla chillido de victoria",
          t: "Cambia la segunda frase a: “Hasta el final de la batalla, las armas de ese agente tienen la regla de arma Equilibrada”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        { s: "Largavista, pistoleros, rastreador y combatiente, arma de filo", t: "Los atributos Dañ cambian a \"3/5\"" },
        { s: "Agente cortapieles, arma filos de cortapieles", t: "Los atributos Dañ cambian a \"3/5\"" },
        { s: "Agente pistolero, perfiles de arma pistolas kroot dobles (concentradas) y (salva)", t: "Los atributos Dañ cambian a \"3/5\"" },
        { s: "Agente acechador, arma filo de acechador", t: "Los atributos Dañ cambian a \"3/5\"" },
        {
          s: "Agente mastín de guerra kroot, regla malhumorado",
          t: "Cambia la parte relevante de la última frase por: “[...] ese otro agente amigo puede realizar inmediatamente una acción libre de Cargar (para ello, puedes cambiar su orden a Trabarse), […]”.",
        },
        {
          s: "Equipo de facción, bala perforante y bala de toxinas",
          t: "Añade este texto al final del primer párrafo: “No puedes usar la Bala perforante y la Bala de toxinas durante la misma acción.”",
        },
        {
          s: "Equipo de facción, trofeo",
          t: "“Una vez por batalla, durante la activación de un agente BANDAESTIRPE ACECHANTE amigo (salvo MASTÍN DE GUERRA), antes o después de que realice una acción, si no se encuentra en la zona de control de agentes enemigos, puedes usar esta regla”.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Reconocimiento"],
    required: [
      {
        type: "NEGOCIAMUERTES",
        count: 1,
        loadouts: [
          { label: "Rifle Kroot; filo ritual", w: [{ n: "Rifle Kroot" }, { n: "Filo ritual" }] },
          { label: "Arma de inducción; filo ritual", w: [{ n: "Arma de inducción" }, { n: "Filo ritual" }] },
        ],
      },
    ],
    pool: {
      slots: 11,
      note: "Salvo Mastines de guerra y Combatientes, cada agente solo una vez. Hasta dos Mastines de guerra.",
      entries: [
        { type: "CAZAARQUERO", max: 1 },
        { type: "SANGREFRÍA", max: 1 },
        { type: "CORTAPIELES", max: 1 },
        { type: "MASTÍN DE GUERRA", max: 2 },
        { type: "LARGAVISTA", max: 1 },
        { type: "PISTOLERO", max: 1 },
        { type: "ACECHADOR", max: 1 },
        { type: "RASTREADOR", max: 1 },
        {
          type: "TIRADOR PESADO",
          max: 1,
          loadouts: [
            { label: "Desollador dvorgita; arma de filo", w: [{ n: "Desollador dvorgita" }, { n: "Arma de filo" }] },
            { label: "Triballesta londaxi; arma de filo", w: [{ n: "Triballesta londaxi" }, { n: "Arma de filo" }] },
          ],
        },
        { type: "COMBATIENTE", max: null, key: "comb-rifle", label: "Combatiente · rifle Kroot" },
        { type: "COMBATIENTE", max: null, key: "comb-trabuco", label: "Combatiente · trabuco Kroot" },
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

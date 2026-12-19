// ============================================================
//  data/mantifex.js — Mántifex
//  Generado desde el PDF oficial: Raveners (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['mantifex'] = {
  id: "mantifex",
  name: "Mántifex",
  subfaction: "Tiránidos",
  icon: "🐛",
  img: "imagenes/mantifex.webp",
  desc: "Bioformas tiránidas que excavan bajo el campo de batalla y emergen para despedazar a sus presas.",
  tags: ["Tiránidos", "Infiltración", "Buscar y destruir"],
  version: "Octubre 2026",
  source: "Raveners (oct. 2026)",
  ops: [
    {
      id: "primus",
      name: "Mántifex Primus",
      type: "PRIMUS",
      img: "imagenes/mantifex-img/mantifex-primus.jpg",
      s: { lpa: 3, mov: "7\"", salv: "5+", h: 19 },
      kw: ["MÁNTIFEX", "GRAN DEVORADOR", "TIRÁNIDOS", "LÍDER", "PRIMUS"],
      w: [
        { n: "Hoja de cola", a: 4, i: "3+", d: "3/4", r: ["Alcance 3\"", "Desgarradora", "Silenciosa"] },
        { n: "Garras afiladas y garras aceradas", a: 5, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Cresta neurodepredadora",
          t: "Al determinar el control de un marcador, considera el atributo LPA total de los agentes enemigos que lo estén disputando como si fuera 1 menos si al menos uno de esos agentes enemigos se encuentra a 3\" o menos de este agente. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio es acumulable con esto. Siempre que un agente enemigo se encuentre a 3\" o menos de este agente:\n• Tu oponente debe gastar 1 PA adicional para que ese agente enemigo pueda realizar una acción de Recoger marcador y acciones de misión.\n• Tu oponente no puede repetir la tirada de sus dados de ataque o de defensa para ese agente.",
        },
        {
          n: "Enlace sináptico",
          t: "GAMBITO ESTRATÉGICO si este agente no está incapacitado. Tira 1D6 y compara el resultado con el número del punto de inflexión actual; si el resultado es:\n• El doble o más alto, ganas 1PM.\n• Menor, inflige tanto daño a este agente como el resultado\n• Cualquier otro resultado, no ocurre nada.",
        },
      ],
    },
    {
      id: "garravil",
      name: "Mántifex Garravil",
      type: "GARRAVIL",
      img: "imagenes/mantifex-img/mantifex-garravil.jpg",
      s: { lpa: 3, mov: "7\"", salv: "5+", h: 18 },
      kw: ["MÁNTIFEX", "GRAN DEVORADOR", "TIRÁNIDOS", "GARRAVIL"],
      w: [
        { n: "Pinza de cola", a: 4, i: "3+", d: "3/4", r: ["Alcance 3\"", "Silenciosa"] },
        { n: "Glándulas tóxicas", a: 4, i: "3+", d: "3/4", r: ["Alcance 6\"", "Silenciosa", "Veneno*"] },
        { n: "Guadañas tóxicas", a: 5, i: "3+", d: "4/5", r: ["Choque", "Letal 5+", "Veneno*"] },
      ],
      ru: [
        {
          n: "Veneno",
          t: "En el paso de Resolver dados de ataque, si infliges algún daño con éxito, el agente contra el que se usa esta arma obtiene una de tus fichas de Veneno (si no tiene una ya). Siempre que un agente que tenga una de tus fichas de Veneno sea activado, inflígele 1D3 daños. EMBESTIDA TÓXICA 1AP Elige 1 agente enemigo a 2” o menos de este agente y que sea visible para él. Si hay agentes enemigos en la zona de control de este agente, el agente enemigo elegido no puede estar fuera de ella. Como alternativa, si este agente se encuentra bajo tierra, elige un agente enemigo en tu TÚNEL. Inflígele a ese agente enemigo 1D3+2 daños y ese agente gana dos de tus fichas de Veneno (si no tenía ya una). Este agente puede realizar esta acción bajo tierra (esto tiene prioridad sobre las reglas de Excavar normales).",
        },
      ],
    },
    {
      id: "guadana-tremula",
      name: "Mántifex Guadaña Trémula",
      type: "GUADAÑA TRÉMULA",
      img: "imagenes/mantifex-img/mantifex-guadana-tremula.jpg",
      s: { lpa: 3, mov: "7\"", salv: "5+", h: 18 },
      kw: ["MÁNTIFEX", "GRAN DEVORADOR", "TIRÁNIDOS", "GUADAÑA TRÉMULA"],
      w: [
        { n: "Pinza de cola", a: 4, i: "3+", d: "3/4", r: ["Alcance 3\"", "Silenciosa"] },
        { n: "Espolones afilados y garras aceradas", a: 5, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Emboscada subterránea",
          t: "Una vez por punto de inflexión en la fase de tiroteo, después de que un agente enemigo realice una acción en la que se mueva más de 2\" y termine a 2\" o menos de tu TÚNEL, si este agente está bajo tierra y se encuentra apostado o no ha reaccionado durante este punto de inflexión, puedes interrumpir para usar esta regla. Si lo haces, activa o reacciona con este agente (lo que sea apropiado), pero durante su activación/ reacción debe combatir o disparar contra ese agente enemigo, y hasta que lo haga no podrá combatir ni disparar contra ningún otro agente enemigo (si no le es posible hacerlo, se cancelará la activación/reacción de este agente y esta regla se considerará no usada). Tras completar la activación/reacción de este agente, continúa con la activación/reacción de ese agente enemigo (de ser posible).",
        },
        {
          n: "Cazador hipersensorial",
          t: "Este agente puede realizar la acción Cargar mientras tenga una orden de ocultarse si ha realizado la acción Excavar durante la misma activación/reacción.",
        },
      ],
    },
    {
      id: "escupeveneno",
      name: "Mántifex Escupeveneno",
      type: "ESCUPEVENENO",
      img: "imagenes/mantifex-img/mantifex-escupeveneno.jpg",
      s: { lpa: 3, mov: "7\"", salv: "5+", h: 18 },
      kw: ["MÁNTIFEX", "GRAN DEVORADOR", "TIRÁNIDOS", "ESCUPEVENENO"],
      w: [
        { n: "Pinza de cola", a: 4, i: "3+", d: "3/4", r: ["Alcance 3\"", "Silenciosa"] },
        { n: "Proyectil venenoso (área)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Área 2\"", "Veneno*"] },
        { n: "Proyectil venenoso (concentrado)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Penetración 1", "Veneno*"] },
        { n: "Espolones afilados", a: 5, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Veneno",
          t: "En el paso de Resolver dados de ataque, si infliges algún daño con éxito, el agente contra el que se usa esta arma obtiene una de tus fichas de Veneno (si no tiene una ya). Siempre que un agente que tenga una de tus fichas de Veneno sea activado, inflígele 1D3 daños.",
        },
        {
          n: "Saco Dorsal Distendido (1PA)",
          t: "Hasta que este agente haya disparado con su proyectil venenoso, realice esta acción de nuevo o realice la acción Excavar (lo que ocurra antes), todos los perfiles de su proyectil venenoso tienen la regla de armas Letal 5+, suman 1 a su atributo Atq y se elimina la regla de armas Alcance 8\".",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Mántifex Combatiente",
      type: "COMBATIENTE",
      img: "imagenes/mantifex-img/mantifex-combatiente.jpg",
      s: { lpa: 3, mov: "7\"", salv: "5+", h: 18 },
      kw: ["MÁNTIFEX", "GRAN DEVORADOR", "TIRÁNIDOS", "COMBATIENTE"],
      w: [
        { n: "Pinza de cola", a: 4, i: "3+", d: "3/4", r: ["Alcance 3\"", "Silenciosa"] },
        { n: "Espolones afilados", a: 5, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Comportamiento instintivo",
          t: "Siempre que este agente dispare, combata o contraataque contra un agente enemigo herido, o un agente enemigo que haya realizado la acción Retroceder durante este punto de inflexión, sus armas tienen la regla de armas Letal 5+.",
        },
      ],
    },
    {
      id: "demoledor",
      name: "Mántifex Demoledor",
      type: "DEMOLEDOR",
      img: "imagenes/mantifex-img/mantifex-demoledor.jpg",
      s: { lpa: 3, mov: "7\"", salv: "4+", h: 18 },
      kw: ["MÁNTIFEX", "GRAN DEVORADOR", "TIRÁNIDO", "DEMOLEDOR"],
      w: [
        { n: "Mazahueso", a: 4, i: "3+", d: "3/4", r: ["Alcance 3\"", "Penetración 1", "Silenciosa"] },
        { n: "Espolones afilados y garras aplastadoras", a: 5, i: "3+", d: "4/5", r: ["Machacar*"] },
      ],
      ru: [
        { n: "Cascarón reforzado", t: "Los Daños normales y críticos de 4 o más infligen 1 daño menos a este agente." },
        {
          n: "Machacar",
          t: "Siempre que golpees, desempata con tu oponente y suma 1 al resultado si este agente contra el que se usa esta arma tiene un atributo Heridas de 9 o menos. Si ganas, inflige tanto daño adicional a ese agente como la diferencia entre los resultados (hasta un máximo de 3 daños adicionales).",
        },
      ],
    },
  ],
  fr: {
    name: "Túnel",
    type: "REGLA DE FACCIÓN",
    text: "Al final del paso de Desplegar agentes, coloca tu marcador de Túnel numerado con el “0” en el suelo de la zona de aniquilación, completamente dentro de tu zona de descenso y tocando tu borde de la zona de aniquilación. Como GAMBITO ESTRATÉ- GICO, en los primeros cuatro puntos de inflexión puedes colocar tu siguiente marcador de Túnel numerado en el suelo de la zona de aniquilación completamente a 5” o menos del marcador de Túnel que lo precede. Esto significa que, a medida que progresa la batalla, puedes tener una serie de marcadores de Túnel numerados en secuencia (0, 1, 2, 3 y 4). Una vez que hayas colocado cinco marcadores de Túnel, no coloques más (en caso de que la batalla dure más de cuatro puntos de inflexión).",
    orders: [
      {
        n: "Excavar",
        t: "Los agentes MÁNTIFEX amigos pueden realizar la siguiente acción única: 1PA Si este agente está bajo tierra, despliégalo en tu TÚNEL en una ubicación en la que pueda colocarse (ya no está bajo tierra y puede desplegarse dentro de la zona de control de agentes enemigos). Hasta el final de la activación/reacción, resta 2\" a su atributo Movimiento. Alternativamente, en lugar de resolver el efecto de arriba, si este agente se encuentra en la zona de aniquilación y en tu TÚNEL, retíralo de la zona de aniquilación; ahora está bajo tierra. Un agente no puede realizar esta acción mientras transporta un marcador, o si no está ni bajo tierra ni en tu TÚNEL.",
      },
      {
        n: "Excavar",
        t: "Al desplegar un comando MÁNTIFEX antes de la batalla, tus primeros dos agentes deben colocarse de manera normal. Cada otro agente MÁNTIFEX amigo posterior puede ser desplegado bajo tierra: colócalo a un lado en lugar de colocarlo en la zona de aniquilación. En la fase de tiroteo, los agentes MÁNTIFEX amigos desplegados bajo tierra se activan y pueden reaccionar de forma normal. Siempre que un agente MÁNTIFEX amigo esté bajo tierra, no puede realizar más acciones que Excavar. Al final de la batalla, todos los agentes MÁNTIFEX amigos bajo tierra quedan incapacitados. Tus marcadores de Túnel y el área entre los marcadores numerados en secuencia (es decir, entre el 0 y el 1, 1 y 2, etc.) crean tu TÚNEL. En una zona de aniquilación que usa las reglas de combate cerrado (p. ej., Zona de Aniquilación: Mundo Necrópolis), tu TÚNEL y la distancia entre tus marcadores de Túnel se pueden medir a través de terreno Muro. En una zona de aniquilación que use reglas de áreas peligrosas (p. ej., Zona de aniquilación: Bheta Decima), en relación a la regla Movimiento restringido, las partes de un marcador de Túnel que toquen un área peligrosa se consideran un área peligrosa. En este ejemplo, el agente A se encuentra en tu TÚNEL, dado que se encuentra en el área entre los marcadores 0 y 1. El agente B también se encuentra en tu TÚNEL dado que está en contacto con uno de tus marcadores de Túnel. El agente C no se encuentra en tu TÚNEL dado que los marcadores 1 y 3 no son secuenciales, de forma que el área entre esos marcadores no forma parte de tu TÚNEL.",
      },
      {
        n: "Instintos de depredador",
        t: "Durante la activación de cada agente MÁNTIFEX amigo, puede realizar dos acciones de Combatir. Cada agente MÁNTIFEX amigo puede reaccionar sin importar cuál sea su orden.\n• Puedes cambiar su orden primero o cambiar su orden en lugar de realizar una acción (en el segundo caso, se sigue considerando que ha reaccionado este punto de inflexión).\n• Durante la reacción, si no realiza una acción de misión puede realizar una acción libre de Excavar.",
      },
    ],
  },
  frs: [
    {
      name: "Túnel",
      text: "Al final del paso de Desplegar agentes, coloca tu marcador de Túnel numerado con el “0” en el suelo de la zona de aniquilación, completamente dentro de tu zona de descenso y tocando tu borde de la zona de aniquilación. Como GAMBITO ESTRATÉ- GICO, en los primeros cuatro puntos de inflexión puedes colocar tu siguiente marcador de Túnel numerado en el suelo de la zona de aniquilación completamente a 5” o menos del marcador de Túnel que lo precede. Esto significa que, a medida que progresa la batalla, puedes tener una serie de marcadores de Túnel numerados en secuencia (0, 1, 2, 3 y 4). Una vez que hayas colocado cinco marcadores de Túnel, no coloques más (en caso de que la batalla dure más de cuatro puntos de inflexión).",
      subs: [
        {
          n: "Excavar",
          t: "Los agentes MÁNTIFEX amigos pueden realizar la siguiente acción única: 1PA Si este agente está bajo tierra, despliégalo en tu TÚNEL en una ubicación en la que pueda colocarse (ya no está bajo tierra y puede desplegarse dentro de la zona de control de agentes enemigos). Hasta el final de la activación/reacción, resta 2\" a su atributo Movimiento. Alternativamente, en lugar de resolver el efecto de arriba, si este agente se encuentra en la zona de aniquilación y en tu TÚNEL, retíralo de la zona de aniquilación; ahora está bajo tierra. Un agente no puede realizar esta acción mientras transporta un marcador, o si no está ni bajo tierra ni en tu TÚNEL.",
        },
      ],
    },
    {
      name: "Excavar",
      text: "Al desplegar un comando MÁNTIFEX antes de la batalla, tus primeros dos agentes deben colocarse de manera normal. Cada otro agente MÁNTIFEX amigo posterior puede ser desplegado bajo tierra: colócalo a un lado en lugar de colocarlo en la zona de aniquilación. En la fase de tiroteo, los agentes MÁNTIFEX amigos desplegados bajo tierra se activan y pueden reaccionar de forma normal. Siempre que un agente MÁNTIFEX amigo esté bajo tierra, no puede realizar más acciones que Excavar. Al final de la batalla, todos los agentes MÁNTIFEX amigos bajo tierra quedan incapacitados. Tus marcadores de Túnel y el área entre los marcadores numerados en secuencia (es decir, entre el 0 y el 1, 1 y 2, etc.) crean tu TÚNEL. En una zona de aniquilación que usa las reglas de combate cerrado (p. ej., Zona de Aniquilación: Mundo Necrópolis), tu TÚNEL y la distancia entre tus marcadores de Túnel se pueden medir a través de terreno Muro. En una zona de aniquilación que use reglas de áreas peligrosas (p. ej., Zona de aniquilación: Bheta Decima), en relación a la regla Movimiento restringido, las partes de un marcador de Túnel que toquen un área peligrosa se consideran un área peligrosa. En este ejemplo, el agente A se encuentra en tu TÚNEL, dado que se encuentra en el área entre los marcadores 0 y 1. El agente B también se encuentra en tu TÚNEL dado que está en contacto con uno de tus marcadores de Túnel. El agente C no se encuentra en tu TÚNEL dado que los marcadores 1 y 3 no son secuenciales, de forma que el área entre esos marcadores no forma parte de tu TÚNEL.",
      subs: [],
    },
    {
      name: "Instintos de depredador",
      text: "Durante la activación de cada agente MÁNTIFEX amigo, puede realizar dos acciones de Combatir. Cada agente MÁNTIFEX amigo puede reaccionar sin importar cuál sea su orden.\n• Puedes cambiar su orden primero o cambiar su orden en lugar de realizar una acción (en el segundo caso, se sigue considerando que ha reaccionado este punto de inflexión).\n• Durante la reacción, si no realiza una acción de misión puede realizar una acción libre de Excavar.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Muerte desde abajo",
        t: "Siempre que un agente MÁNTIFEX amigo combata:\n• Si ha realizado la acción Excavar durante esa activación o reacción, sus armas de combate tienen la regla de armas Equilibrada.\n• Si está en tu TÚNEL, sus armas de combate tienen la regla de armas Incesante.",
      },
      {
        n: "Acechadores desde el túnel",
        t: "Siempre que un agente MÁNTIFEX amigo se encuentre en tu TÚNEL estará tras cobertura, a menos que se encuentre a 2\" o menos del agente activo. Considera esto como una cobertura brindada por terreno ligero (y a la que, por tanto, le afectan las reglas que evitan esto, como Buscadora (Ligero) y terreno Aventajado).",
      },
      {
        n: "Emergencia entrelazada",
        t: "Siempre que un agente dispare contra un agente MÁNTIFEX amigo:\n• Si ese agente amigo ha realizado la acción Excavar durante ese punto de inflexión, puedes repetir la tirada de uno de tus dados de defensa.\n• Si ese agente amigo está en tu TÚNEL, puedes volver a tirar cualquiera de tus dados de defensa que hayan sacado un mismo resultado específico (p. ej. todos los que hayan sacado un 2, o todos los que hayan sacado un 3, etc.",
      },
      {
        n: "Desaparición sibilina",
        t: "Elige un agente MÁNTIFEX amigo en la zona de aniquilación. Puedes realizar de inmediato una acción libre de Excavar con ese agente. Si se encuentra a 2\" o menos de tu TÚNEL, puedes realizar de inmediato una acción libre de Retroceder o Reposicionarse antes de que lo haga.",
      },
    ],
    f: [
      {
        n: "Evasión serpenteante",
        t: "Usa este ardid de tiroteo durante la activación o reacción de un agente MÁNTIFEX amigo. Durante esa activación o reacción, ese agente puede:\n• Realizar la acción Retroceder por 1 PA menos.\n• Realizar la acción Cargar aún estando en la zona de control de un agente enemigo. Además, al realizarla puede abandonar la zona de control de dicho agente (aunque por lo demás se seguirán aplicando los requisitos normales para ese movimiento).",
      },
      {
        n: "Frenesí de muerte",
        t: "Usa este ardid de tiroteo cuando un agente MÁNTIFEX amigo está incapacitado. Antes de que ese agente sea retirado de la zona de aniquilación, inflige 1D3 daños a cada agente enemigo en su zona de control (tira por separado para cada uno). Si ese agente amigo es un ESCUPEVENENO que actualmente se esté beneficiando de los efectos de su acción Saco dorsal distendido, en su lugar inflige 2D3 daños.",
      },
      {
        n: "Horror subterráneo",
        t: "Usa este ardid de tiroteo cuando un agente enemigo realice la acción Combatir y tome como blanco a un agente MÁNTIFEX amigo en tu TÚNEL. En el paso de Resolver dados de ataque de esa secuencia, tú resuelves el primer dado de ataque (es decir, el defensor en lugar del atacante).",
      },
      {
        n: "Golpe cavador",
        t: "Usa este ardid de tiroteo cuando un agente MÁNTIFEX amigo realice la acción Excavar. Antes de que ese agente sea retirado de la zona de aniquilación, o después de desplegarlo en tu TÚNEL, inflige 1D3+1 daños a cada agente enemigo dentro de su zona de control (tira por separado para cada uno). No puedes usar este ardid en la fase de estrategia, durante la activación o la reacción de un agente GARRAVIL si realiza la acción Embestida tóxica (y viceversa).",
      },
    ],
  },
  eq: [
    {
      n: "Camuflaje de cromatoesporas",
      t: "Siempre que un agente dispare contra un agente MÁNTIFEX amigo, si puedes guardar cualquier salvación por cobertura, puedes guardar una salvación por cobertura adicional. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno aventajado.",
    },
    {
      n: "Sentidos agudizados",
      t: "Una vez por batalla, después de desempatar para decidir la iniciativa, si un agente MÁNTIFEX amigo está bajo tierra y un agente enemigo se encuentra a 5\" o menos de tu TÚNEL, puedes repetir la tirada.",
    },
    {
      n: "Sangre ácida",
      t: "Siempre que un agente MÁNTIFEX amigo esté combatiendo o contraatacando, siempre que un dado de ataque le inflija daño, tira 1D6: con un 5+, inflige 1 daño al agente enemigo en esa secuencia.",
    },
    { n: "Carne metamórfica", t: "Siempre que un agente MÁNTIFEX amigo se active, recupera hasta 1D3 heridas perdidas." },
  ],
  er: [
    {
      v: "Comentarios de reglas · Octubre 2026",
      ee: [
        {
          s: "Reglas de facción, túnel",
          t: "Borra la parte relevante de la segunda frase del primer párrafo: “[…] puedes colocar tu siguiente marcador de Túnel numerado en el suelo de la zona de aniquilación completamente a 5\" o menos del marcador de Túnel que lo precede (en Zona de aniquilación: Horcasombría, esta distancia se puede medir a través de terreno Muro)”. Añade esta frase al inicio del tercer párrafo. “En una zona de aniquilación que usa las reglas de combate cerrado (p. ej., Zona de Aniquilación: Mundo Necrópolis), tu TÚNEL y la distancia entre tus marcadores de Túnel se pueden medir a través de terreno Muro”.",
        },
        {
          s: "Reglas de facción, excavar, acción de excavar",
          t: "Cambia la condición a: “Un agente no puede realizar esta acción mientras transporta un marcador, o si no está ni bajo tierra ni en tu TÚNEL”.",
        },
        { s: "Agente primus", t: "Cambia su atributo Heridas a “19”." },
        {
          s: "Agente primus, regla vínculo sináptico",
          t: "Cambia todos los puntos por: “• El doble o más alto, ganas 1PM. • Igual: no ocurre nada. • Menor: inflige tanto daño a este agente como el resultado. • Cualquier otro resultado, no ocurre nada.”",
        },
        {
          s: "Agente garravil, acción embestida tóxica",
          t: "Cambiar la parte relevante del efecto a: \"Elige 1 agente enemigo a 2\" o menos de este agente y que sea visible para él. Si ha agentes enemigos en la zona de control de este agente, el agente enemigo elegido no puede estar fuera de ella\".",
        },
        { s: "Agentes garravil, guadaña trémula, escupeveneno, combatiente y demoledor", t: "Cambia su atributo Heridas a “18”." },
        {
          s: "Agente guadaña trémula, arma espolones afilados",
          t: "Cambia el nombre a “Espolones afilados y garras aceradas”. Añade la regla de arma \"Desgarradora\".",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente guadaña trémula, regla emboscada subterránea",
          t: "Cambia el primer párrafo por: \"Una vez por punto de inflexión en la fase de tiroteo, después de que un agente enemigo realice una acción en la que mueva más de 2\" y termine a 2\" o menos de tu TÚNEL, si este agente está bajo tierra y se encuentra apostado o no ha reaccionado durante este punto de inflexión, puedes interrumpir la activación o reacción del agente enemigo en cuestión para usar esta regla\". Cambia la parte relevante de la última frase del segundo párrafo a: “[…] (si es posible y relevante)”.",
        },
        {
          s: "Agente escupeveneno, acción saco dorsal distendido",
          t: "Cambiar la parte relevante del efecto a: “Hasta que este agente haya disparado con su proyectil venenoso, realice esta acción de nuevo o realice la acción de Excavar […]”",
        },
        {
          s: "Ardides de tiroteo, evasión serpenteante",
          t: "Cambia la primera frase a: \"Usa este ardid de tiroteo durante la activación o reacción de un agente MÁNTIFEX amigo, antes o después de que realice una acción\".",
        },
        {
          s: "Ardides de estrategia, emergencia entrelazada",
          t: "Cambia el segundo punto a: \"Si ese agente amigo está en tu TÚNEL, puedes volver a tirar cualquiera de tus dados de defensa que hayan sacado un mismo resultado específico (p. ej. todos los que hayan sacado un 2, o todos los que hayan sacado un 3, etc\".",
        },
        {
          s: "Ardides estratégicos, desaparición sibilina",
          t: "Cambia la primera frase a: \"Elige 1 agente MÁNTIFEX amigo en la zona de aniquilación\". P: Si mi agente GUADAÑA TRÉMULA interrumpe la activación de mi oponente y el agente enemigo queda incapacitado (y por tanto no puede seguir con su activación), ¿quién activa a continuación? Asimismo, si no queda incapacitado y termina su activación, ¿quién activa a continuación? R: Tu oponente en ambos casos, ya que el agente GUADAÑA TRÉMULA ha usado tu activación. P: ¿Los agentes MÁNTIFEX que estén bajo tierra se considera que están “en la zona de aniquilación” para el segundo párrafo de puntos de victoria de la operación táctica Implante? R: Sí. Ten en cuenta que otras operaciones tácticas (p. ej. Vigilancia) siguen requiriendo que esos agentes estén en la zona de aniquilación. P: ¿Puede un agente GUADAÑA TRÉMULA amigo usado reaccionar para interrumpir la activación de un agente enemigo con la regla Emboscada subterránea si aún hay agentes MÁNTIFEX amigos apostados ? R: Sí.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Buscar y destruir"],
    required: [{ type: "PRIMUS", count: 1 }],
    pool: {
      slots: 4,
      note: "Salvo Combatientes, cada agente solo una vez.",
      entries: [
        { type: "GARRAVIL", max: 1 },
        { type: "GUADAÑA TRÉMULA", max: 1 },
        { type: "ESCUPEVENENO", max: 1 },
        { type: "COMBATIENTE", max: null },
        { type: "DEMOLEDOR", max: 1 },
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

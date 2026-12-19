// ============================================================
//  data/marines-plaga.js — Marines de Plaga
//  Generado desde el PDF oficial: Plague Marines (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['marines-plaga'] = {
  id: "marines-plaga",
  name: "Marines de Plaga",
  subfaction: "Death Guard",
  icon: "☣️",
  img: "imagenes/marines-plaga.webp",
  desc: "Guerreros de la Guardia de la Muerte bendecidos por Nurgle: lentos, putrefactos y casi imposibles de abatir.",
  tags: ["Caos", "Seguridad", "Buscar y destruir"],
  version: "Octubre 2026",
  source: "Plague Marines (oct. 2026)",
  ops: [
    {
      id: "campeon",
      name: "Campeón Marine de Plaga",
      type: "CAMPEÓN",
      img: "imagenes/marines-plaga-img/campeon-marine-de-plaga.jpg",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 15 },
      kw: ["MARINE DE PLAGA", "CAOS", "ASTARTES HEREJES", "LÍDER", "CAMPEÓN"],
      w: [
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Espada de plaga", a: 5, i: "3+", d: "4/5", r: ["Severa", "Tóxica*", "Veneno*"] },
      ],
      ru: [
        {
          n: "Bendición del Abuelo",
          t: "Siempre que un agente enemigo que tenga 1 de tus fichas de veneno pierda alguna herida a 7\" o menos de este agente, este agente recupera tantas heridas como las perdidas por ese agente (hasta un máximo de 3 heridas perdidas por punto de inflexión, y solo si este agente no está incapacitado).",
        },
        {
          n: "Tóxica",
          t: "Siempre que este agente usa esta arma contra un agente enemigo que tenía una de tus fichas de Veneno, al inicio de esa acción, suma 1 a ambos atributos de Daño de esta arma.",
        },
      ],
    },
    {
      id: "bombardero",
      name: "Bombardero Marine de Plaga",
      type: "BOMBARDERO",
      img: "imagenes/marines-plaga-img/bombardero-marine-de-plaga.jpg",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 14 },
      kw: ["MARINE DE PLAGA", "CAOS", "ASTARTES HEREJES", "BOMBARDERO"],
      w: [{ n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Granadero",
          t: "Este agente puede usar granadas de plaga y perforantes (ver equipo de facción y universal). Hacer esto no cuenta de cara a los usos limitados que tengas (es decir, si también seleccionas esas granadas como equipo para otros agentes). Cuando hace tal cosa, mejora en 1 el atributo Impactar de esa arma y las granadas de plaga tienen la regla de arma Tóxica (ver debajo).",
        },
        {
          n: "Tóxica",
          t: "Siempre que este agente usa esta arma contra un agente enemigo que tenía una de tus fichas de Veneno, al inicio de esa acción, suma 1 a ambos atributos de Daño de esta arma.",
        },
      ],
    },
    {
      id: "luchador",
      name: "Luchador Marine de Plaga",
      type: "LUCHADOR",
      img: "imagenes/marines-plaga-img/luchador-marine-de-plaga.jpg",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 14 },
      kw: ["MARINE DE PLAGA", "CAOS", "ASTARTES HEREJES", "LUCHADOR"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8”"] },
        { n: "Mayal de corrupción", a: 5, i: "3+", d: "4/5", r: ["Brutal", "Choque", "Severa", "Veneno*"] },
      ],
      ru: [
        {
          n: "Mayal Giratorio (1PA)",
          t: "Inflige 1D3+2 daños a cada otro agente que esté a 2\" o menos de este agente y sea visible para él. Tira por separado por cada uno: si se trata de un agente enemigo y el resultado del D3 es 3, ese agente enemigo obtiene además una de tus fichas de Veneno (si no tiene una ya). A efectos de las restricciones de acciones y la regla de facción Astartes, esta acción se trata como una acción de Combatir. Este agente no puede realizar esta acción mientras tenga una orden de ocultarse.",
          isAct: true,
        },
      ],
    },
    {
      id: "tirador-pesado",
      name: "Tirador Pesado Marine de Plaga",
      type: "TIRADOR PESADO",
      img: "imagenes/marines-plaga-img/tirador-pesado-marine-de-plaga.jpg",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 14 },
      kw: ["MARINE DE PLAGA", "CAOS", "ASTARTES HEREJES", "TIRADOR PESADO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8”"] },
        { n: "Regurgitador de plaga", a: 5, i: "2+", d: "3/3", r: ["Alcance 7\"", "Ráfaga 2\"", "Saturación", "Severa", "Veneno*"] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "portaicono",
      name: "Portaicono Marine de Plaga",
      type: "PORTAICONO",
      img: "imagenes/marines-plaga-img/portaicono-marine-de-plaga.jpg",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 14 },
      kw: ["MARINE DE PLAGA", "CAOS", "ASTARTES HEREJES", "PORTAICONO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Cuchillo de plaga", a: 5, i: "3+", d: "3/4", r: ["Severa", "Veneno*"] },
      ],
      ru: [
        {
          n: "Portador del icono",
          t: "Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuese 1 mayor de lo que es. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto.",
        },
        { n: "Icono del contagio", t: "Si este agente está en el territorio del oponente, el ardid de estrategia Contagio te cuesta 0PM." },
      ],
    },
    {
      id: "conjuraplagas-maligno",
      name: "Conjuraplagas Maligno",
      type: "CONJURAPLAGAS MALIGNO",
      img: "imagenes/marines-plaga-img/conjuraplagas-maligno.jpg",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 14 },
      kw: ["MARINE DE PLAGA", "CAOS", "ASTARTES HEREJES", "PSÍQUICO", "CONJURAPLAGAS MALIGNO"],
      w: [
        { n: "Entropía", a: 4, i: "3+", d: "3/7", r: ["PSÍQUICA", "Alcance 7\"", "Saturación", "Severa", "Veneno*"] },
        { n: "Viento de plaga", a: 6, i: "3+", d: "2/3", r: ["PSÍQUICA", "Ráfaga 1\"", "Saturación", "Severa", "Veneno*"] },
        { n: "Báculo corrompido", a: 4, i: "3+", d: "3/4", r: ["PSÍQUICA", "Aturdidora", "Choque", "Severa", "Veneno*"] },
      ],
      ru: [
        {
          n: "Miasma Venenoso (1PA)",
          t: "PSÍQUICA. Elige un agente enemigo a 7\" o menos de este agente y visible para él, o un agente enemigo que sea un blanco válido para este agente. Ese agente enemigo obtiene una de tus fichas de Veneno (si no tiene una ya). Si ya tiene una, en su lugar inflige 3 daños a ese agente enemigo. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Vitalidad Pútrida (1PA)",
          t: "PSÍQUICA. Elige un agente amigo a 3\" o menos de este agente y visible para él, y luego tira 2D6: si el resultado es 7, el agente elegido recupera 7 heridas perdidas; en caso contrario, el agente elegido recupera tantas heridas perdidas como el resultado más elevado entre ambos D6. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, ni más de una vez por punto de inflexión.",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Combatiente Marine de Plaga",
      type: "COMBATIENTE",
      img: "imagenes/marines-plaga-img/combatiente-marine-de-plaga.jpg",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 14 },
      kw: ["MARINE DE PLAGA", "CAOS", "ASTARTES HEREJES", "COMBATIENTE"],
      w: [{ n: "Bólter", a: 4, i: "3+", d: "3/4", r: ["Tóxica*"] }, { n: "Cuchillo de plaga", a: 4, i: "3+", d: "3/4", r: ["Severa", "Veneno*"] }],
      ru: [
        {
          n: "Fortaleza repugnante",
          t: "Siempre que un agente dispara contra este agente, los resultados de 5+ en los dados de defensa son éxitos críticos.",
        },
        {
          n: "Tóxica",
          t: "Siempre que este agente usa esta arma contra un agente enemigo que tenía una de tus fichas de Veneno, al inicio de esa acción, suma 1 a ambos atributos de Daño de esta arma.",
        },
      ],
    },
  ],
  fr: {
    name: "Veneno",
    type: "REGLA DE FACCIÓN",
    text: "Algunas armas que aparecen en las reglas de este comando tienen la regla de armas Veneno. *Veneno: En el paso Resolver dados de ataque, si infliges algún daño con éxito, el agente contra el que se usa esta arma (salvo agentes MARINE DE PLAGA amigos) recibe 1 de tus fichas de veneno (si no tiene una ya). Siempre que un agente que tenga una de tus fichas de Veneno sea activado, inflígele 1 daño.",
    orders: [
      {
        n: "Asquerosamente resistentes",
        t: "Siempre que un dado de ataque inflija un daño de 3 o más a un agente MARINE DE PLAGA amigo, tira 1D6: con 4+, resta 1 al daño infligido.",
      },
      {
        n: "Astartes",
        t: "Durante la activación de cada agente MARINE DE PLAGA amigo, este puede realizar o bien dos acciones de Combatir, o bien dos acciones de Disparar. Si son dos acciones de Disparar, debe seleccionarse una pistola bólter, un bólter o un arma PSÍQUICA para al menos una de ellas. No puedes elegir la misma arma a distancia PSÍQUICA más de una vez por activación. Cada agente MARINE DE PLAGA amigo puede reaccionar sin importar cuál sea su orden.",
      },
    ],
  },
  frs: [
    {
      name: "Veneno",
      text: "Algunas armas que aparecen en las reglas de este comando tienen la regla de armas Veneno. *Veneno: En el paso Resolver dados de ataque, si infliges algún daño con éxito, el agente contra el que se usa esta arma (salvo agentes MARINE DE PLAGA amigos) recibe 1 de tus fichas de veneno (si no tiene una ya). Siempre que un agente que tenga una de tus fichas de Veneno sea activado, inflígele 1 daño.",
      subs: [],
    },
    {
      name: "Asquerosamente resistentes",
      text: "Siempre que un dado de ataque inflija un daño de 3 o más a un agente MARINE DE PLAGA amigo, tira 1D6: con 4+, resta 1 al daño infligido.",
      subs: [],
    },
    {
      name: "Astartes",
      text: "Durante la activación de cada agente MARINE DE PLAGA amigo, este puede realizar o bien dos acciones de Combatir, o bien dos acciones de Disparar. Si son dos acciones de Disparar, debe seleccionarse una pistola bólter, un bólter o un arma PSÍQUICA para al menos una de ellas. No puedes elegir la misma arma a distancia PSÍQUICA más de una vez por activación. Cada agente MARINE DE PLAGA amigo puede reaccionar sin importar cuál sea su orden.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Nube de moscas",
        t: "Coloca uno de tus marcadores de Nube de moscas en la zona de aniquilación. Siempre que un agente dispara contra un agente MARINE DE PLAGA amigo que esté a más de 3\" de él, ese agente amigo está ofuscado si está completamente a 1\" o menos de dicho marcador. En el paso de preparación de la siguiente fase de estrategia, retira ese marcador.",
      },
      {
        n: "Nurgletes",
        t: "Elige un agente enemigo a 3\" o menos de un agente MARINE DE PLAGA amigo, o un agente enemigo que tenga una de tus fichas de Veneno y esté a 7\" o menos de un agente MARINE DE PLAGA amigo. Hasta el final de la siguiente activación del agente elegido, resta 1 a su atributo LPA.",
      },
      {
        n: "Contagio",
        t: "Resta 2\" del atributo Movimiento de un agente enemigo y empeora el atributo Impactar de sus armas en 1 (este efecto no se puede compaginar con estar herido) cuando se cumpla una de las siguientes condiciones:\n• Tiene una de tus fichas de Veneno y está a 3\" o menos de un agente MARINE DE PLAGA amigo y es visible para él (o viceversa).\n• Está a 3\" o menos de un agente PORTAICONO MARINE DE PLAGA amigo y es visible para él (o viceversa).",
      },
      {
        n: "Lentos y mortíferos",
        t: "Siempre que un agente MARINE DE PLAGA amigo dispara o combate durante una activación en la que no ha movido más de 3\", o siempre que contraataca, sus armas tienen la regla de arma Incesante.",
      },
    ],
    f: [
      {
        n: "Robustez enfermiza",
        t: "Usa este ardid de tiroteo cuando un dado de ataque inflige daño a un agente MARINE DE PLAGA amigo. Hasta el final de la activación o reacción, a efectos de la regla Asquerosamente resistentes de ese agente, resta siempre 1 al daño infligido (hasta un mínimo de 2); no hace falta que tires.",
      },
      {
        n: "Maldición de la podredumbre",
        t: "Usa este ardid de tiroteo cuando un agente MARINE DE PLAGA amigo combate o dispara contra un agente enemigo a 3\" o menos de él (o a 7\" o menos de él si ese agente enemigo tiene una de tus fichas de Veneno), después de que tu oponente tire sus dados de ataque o defensa. Por cada resultado de 3 que saque, inflige 1 daño a ese agente enemigo, ese resultado no se puede guardar como un éxito y no lo puede repetir.",
      },
      {
        n: "Veneno virulento",
        t: "Usa este ardid de tiroteo durante la activación o reacción de un agente MARINE DE PLAGA amigo, antes o después de que realice una acción. Un agente enemigo a 3\" o menos de ese agente, o a 7\" o menos de ese agente y visible para él, recibe una de tus fichas de Veneno (si no tiene ya una).",
      },
      {
        n: "Final ponzoñoso",
        t: "Usa este ardid de tiroteo cuando un agente MARINE DE PLAGA amigo resulte incapacitado, antes de retirarlo de la zona de aniquilación. Cada agente enemigo a 3\" o menos de ese agente y visible para él obtiene una de tus fichas de Veneno (si no tiene una ya); inflige 1 daño en su lugar a cada uno de esos agentes enemigos que tuviera ya una de tus fichas de Veneno (incluyendo si han la obtenido durante esa misma acción).",
      },
    ],
  },
  eq: [
    {
      n: "Munición de plaga",
      t: "Los bólteres y pistolas bólter de los agentes MARINE DE PLAGA amigos tienen las reglas de armas Severa y Veneno.",
    },
    {
      n: "Ventilación de veneno",
      t: "Siempre que un agente enemigo se active a 3\" o menos de algún agente MARINE DE PLAGA amigo:\n• Si ese agente enemigo no tiene ninguna de tus fichas de venenos, tira 1D3. Con un 3, recibe una.\n• Si ese agente enemigo tiene alguna de tus fichas de veneno, inglígele 1D3 daños (en lugar de 1).",
    },
    {
      n: "Campanas de la plaga",
      t: "Puedes ignorar cualquier cambio a los atributos de agentes MARINE DE PLAGA amigos por estar lesionados (incluyendo los atributos de sus armas).",
    },
    {
      n: "Granadas de plaga",
      t: "Los agentes MARINE DE PLAGA amigos tienen la siguiente arma a distancia (no puedes elegirla para su uso más de dos veces durante la batalla):\nREGLAS DE ARMAS\nAlcance 6\", Área 2\", Saturación, Severa, Veneno*\n▸ Granada de plaga — ATQ 4 · IMP 4+ · DAÑO 2/4",
    },
  ],
  er: [
    {
      v: "Comentarios de reglas · Octubre 2026",
      ee: [
        {
          s: "Agentes campeón, bombardero y combatiente, regla de arma *tóxica",
          t: "Cambiar la parte relevante a: \"[…] contra un agente enemigo que tenía 1 de tus fichas de Veneno al inicio de esa acción, suma 1 a los dos atributos Dañ de esta arma\".",
        },
        {
          s: "Agente campeón, regla bendición del abuelo",
          t: "Cambia a: “Siempre que un agente enemigo que tenga 1 de tus fichas de veneno pierda alguna herida a 7\" o menos de este agente, este agente recupera hasta tantas heridas como las perdidas por ese agente (hasta un máximo de 3 heridas perdidas por punto de inflexión, y solo si este agente no está incapacitado)”.",
        },
        {
          s: "Agente conjuraplagas maligno, acción vitalidad pútrida",
          t: "Cambia la condición a: “Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo, ni más de una vez por punto de inflexión”.",
        },
        { s: "Agentes tirador pesado y luchador, lista de armas", t: "Añadida el arma “pistola bólter”." },
        {
          s: "Agente luchador, acción mayal giratorio",
          t: "Cambia la segunda frase del efecto a: “Tira por separado por cada uno: si se trata de un agente enemigo y el resultado del D3 es 3, ese agente enemigo obtiene además 1 de tus fichas de Veneno (si no tiene una ya).”",
        },
        {
          s: "Agente portaicono, icono del contagio",
          t: "Cambia a: “Siempre que este agente esté en el territorio del oponente, el ardid de estrategia Contagio te cuesta 0PM”.",
        },
        {
          s: "Reglas de facción, Astartes",
          t: "Cambia la tercera frase del primer párrafo por: “No puedes elegir la misma arma a distancia PSÍQUICA más de una vez por activación”.",
        },
        {
          s: "Reglas de facción, veneno",
          t: "Cambia la parte relevante de la primera frase de la regla de arma por: “[…] el agente contra el que se usa esta arma (salvo agentes MA- RINE DE PLAGA amigos) recibe 1 de tus fichas de veneno […]”",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Equipo de facción, ventilación de veneno",
          t: "Cambia a: “Siempre que un agente enemigo se active a 3\" o menos de algún agente MARINE DE PLAGA amigo: • \u0007Si ese agente enemigo no tiene ninguna de tus fichas de Veneno, tira 1D3. Con un 3, recibe 1. • \u0007Si ese agente amigo tiene 1 de tus fichas de Veneno, inflígele 1D3 daños (en lugar de 1)”.",
        },
        {
          s: "Ardides de tiroteo, final ponzoñoso",
          t: "Añade este texto al final de la primera frase: \"Usa este ardid de tiroteo cuando un agente MARINE DE PLAGA resulte incapacitado, antes de retirarlo de la zona de aniquilación\".",
        },
        {
          s: "Ardides de tiroteo, maldición de la pobredumbre",
          t: "Cambia la segunda frase a: “Por cada resultado de 3 que saque, inflige 1 daño a ese agente enemigo, ese resultado no se puede guardar como un éxito y no lo puede repetir.”",
        },
        {
          s: "Ardides de tiroteo, veneno virulento",
          t: "Cambia a: \"Usa este ardid de tiroteo durante la activación o reacción de un agente MARINE DE PLAGA, antes o después de que realice una acción\". Elige una de las siguientes opciones: \u0007• \u0007Un agente enemigo a 3\" o menos de ese agente, o visible para este agente y a 7\" o menos de él, obtiene una de tus fichas de Veneno (si no tiene una ya). •\u0007 Tira 2D6: si el resultado es 7+, un agente enemigo a 7\" o menos de ese agente obtiene una de tus fichas de Veneno (si no tiene una ya)”.",
        },
        {
          s: "Ardides de estrategia, nube de moscas",
          t: "Cambia la parte relevante de la segunda frase por: “[…]ese agente amigo está ofuscado si está completamente a 1\" o menos de dicho marcador.”",
        },
        {
          s: "Ardides de estrategia, contagio",
          t: "Elimina el primer punto: \"Está en la zona de control de algún agente MARINE DE PLAGA amigo\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [{ type: "CAMPEÓN", count: 1 }],
    pool: {
      slots: 5,
      note: "Cada agente solo una vez.",
      entries: [
        { type: "BOMBARDERO", max: 1 },
        { type: "LUCHADOR", max: 1 },
        { type: "TIRADOR PESADO", max: 1 },
        { type: "PORTAICONO", max: 1 },
        { type: "CONJURAPLAGAS MALIGNO", max: 1 },
        { type: "COMBATIENTE", max: 1 },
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

// ============================================================
//  data/vigias-muerte.js — Vigías de la Muerte
//  Generado desde el PDF oficial: Deathwatch (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['vigias-muerte'] = {
  id: "vigias-muerte",
  name: "Vigías de la Muerte",
  subfaction: "Adeptus Astartes",
  icon: "💀",
  img: "imagenes/vigias-muerte.webp",
  desc: "Veteranos de élite de muchos Capítulos, armados con munición especial para cazar xenos.",
  tags: ["Imperium", "Seguridad", "Buscar y destruir"],
  version: "Noviembre 2026",
  source: "Deathwatch (dic. 2026)",
  ops: [
    {
      id: "sargento-vigia",
      name: "Sargento Vigía de los Vigías de la Muerte",
      type: "SARGENTO VIGÍA",
      img: "imagenes/vigias-muerte-img/sargento-vigia-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "LÍDER", "SARGENTO VIGÍA"],
      w: [
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Arma de energía", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        { n: "Armería adaptable", t: "Puedes elegir una opción de equipo adicional." },
        {
          n: "Mando estratégico",
          t: "Puedes hacer cada una de las siguientes cosas una vez por batalla si este agente se encuentra en la zona de aniquilación:\n• Usar un ardid de estrategia VIGÍAS DE LA MUERTE por 0 PM.\n• Usar un ardid de tiroteo VIGÍAS DE LA MUERTE por 0 PM.",
        },
      ],
    },
    {
      id: "egida",
      name: "Veterano Égida de los Vigías de la Muerte",
      type: "ÉGIDA",
      img: "imagenes/vigias-muerte-img/veterano-egida-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "6\"", salv: "2+", h: 15 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "ÉGIDA"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Maza de energía y escudo de tormenta", a: 5, i: "3+", d: "4/6", r: ["Choque", "Escudo*"] },
      ],
      ru: [
        {
          n: "Escudo",
          t: "Cuando este agente combate o contraataca con esta arma, cada uno de tus bloqueos puede asignarse para bloquear dos éxitos sin resolver (en lugar de uno).",
        },
        {
          n: "Escudo de tormenta",
          t: "Siempre que un agente dispare contra este agente, empeora en 1 el x de la regla de armas Penetración (si procede). Eso significa que Penetración 1 se ignora.",
        },
      ],
    },
    {
      id: "espadero",
      name: "Veterano Espadero de los Vigías de la Muerte",
      type: "ESPADERO",
      img: "imagenes/vigias-muerte-img/veterano-espadero-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "ESPADERO"],
      w: [
        { n: "Pistola bólter especial", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Espada xenofase (duelo)", a: 5, i: "3+", d: "4/6", r: ["Brutal", "Letal 5+"] },
        { n: "Espada xenofase (barrido de fase)", a: 4, i: "3+", d: "4/6", r: ["Brutal", "Letal 5+", "Barrido de fase*"] },
      ],
      ru: [
        {
          n: "Esgrimista versátil",
          t: "Puedes ignorar cualquier cambio al atributo Impactar de la espada xenofase de este agente. Cuando este agente combata o contraataque, puedes resolver uno de tus impactos antes del orden normal. Si lo haces, ese impacto con éxito debe usarse para bloquear.",
        },
        {
          n: "Barrido de fase",
          t: "Siempre que este agente realice la acción de Combatir con este perfil de arma, si no resulta incapacitado puede realizar inmediatamente una acción libre de Combatir, pero debes elegir este perfil de arma, y además solo puede combatir contra cada agente enemigo en su zona de control una vez por activación o reacción usando este perfil de arma. Esto tiene preferencia sobre las restricciones de acciones, y puedes seguir realizando acciones libres de Combatir hasta que este agente resulte incapacitado o haya combatido contra cada agente enemigo en su zona de control.",
        },
      ],
    },
    {
      id: "bombardero",
      name: "Veterano Bombardero de los Vigías de la Muerte",
      type: "BOMBARDERO",
      img: "imagenes/vigias-muerte-img/veterano-bombardero-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 18 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "GRAVIS", "BOMBARDERO"],
      w: [
        { n: "Cañón frag (proyectil)", a: 4, i: "3+", d: "5/7", r: ["Penetración 1", "Desgarradora"] },
        { n: "Cañón frag (metralla)", a: 5, i: "3+", d: "4/5", r: ["Ráfaga 2\""] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8”"] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "irruptor",
      name: "Veterano Irruptor de los Vigías de la Muerte",
      type: "IRRUPTOR",
      img: "imagenes/vigias-muerte-img/veterano-irruptor-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 18 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "GRAVIS", "IRRUPTOR"],
      w: [
        { n: "Lanzagranadas auxiliar (frag)", a: 4, i: "3+", d: "2/4", r: ["Área 2\""] },
        { n: "Lanzagranadas auxiliar (perforante)", a: 4, i: "3+", d: "4/5", r: ["Penetración 1"] },
        { n: "Rifle bólter tormenta infernal", a: 4, i: "3+", d: "4/5", r: ["Ráfaga 1\""] },
        {
          n: "Bomba de fusión",
          a: 4,
          i: "3+",
          d: "5/3",
          r: ["Alcance 3\"", "Devastadora 3", "Pesada (solo Reposicionarse)", "Limitada 1", "Penetración 2"],
        },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "demoledor",
      name: "Veterano Demoledor de los Vigías de la Muerte",
      type: "DEMOLEDOR",
      img: "imagenes/vigias-muerte-img/veterano-demoledor-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "DEMOLEDOR"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Martillo de trueno pesado", a: 5, i: "4+", d: "6/7", r: ["Aturdidora", "Choque"] },
      ],
      ru: [
        {
          n: "Asalto brutal",
          t: "Siempre que este agente combate, su martillo de trueno pesado tiene la regla de armas Brutal. Siempre que este agente realiza la acción Cargar, su martillo de trueno pesado tiene la regla de armas Incesante hasta el final de la activación/ reacción.",
        },
        {
          n: "Fuerza agresiva",
          t: "Siempre que este agente combata o contraataque, todo daño normal o crítico de 3 o más le inflige 1 daño menos. Esto no es acumulable con el ardid estratégico El escudo que mata.",
        },
      ],
    },
    {
      id: "disruptor",
      name: "Veterano Disruptor de los Vigías de la Muerte",
      type: "DISRUPTOR",
      img: "imagenes/vigias-muerte-img/veterano-disruptor-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 13 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "DISRUPTOR"],
      w: [{ n: "Carabina bólter de tirador", a: 4, i: "3+", d: "3/4", r: ["Letal 5+"] }, { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Omniinterferidor avanzado",
          t: "GAMBITO ESTRATÉGICO. Elige un agente enemigo visible para este agente o a 6\" o menos de él, y a continuación tira 1D6. En la fase de tiroteo del punto de inflexión, dicho agente enemigo no puede ser activado ni realizar acciones hasta que se dé una de las siguientes circunstancias:\n• Tu oponente ha completado la activación de un número de agentes enemigos igual al resultado del 1D6.\n• Es el último agente enemigo en ser activado.",
        },
        {
          n: "Triangulación Auspex",
          t: "El ardid de tiroteo Lecturas de Auspex avanzadas te costará 0 PM cuando se den las dos siguientes circunstancias:\n• Este agente no está en la zona de control de agentes enemigos.\n• El blanco de esa acción de Disparar (el blanco principal, en caso de que proceda) es visible para este agente. Ten en cuenta que no es necesario que sea este agente quien realice la acción de Disparar, y que cualquier acción de Disparar subsiguiente durante esa activación/reacción debe cumplir los mismos requisitos (o ese ardid no tiene efecto en las acciones de Disparar subsiguientes).",
        },
      ],
    },
    {
      id: "tirador",
      name: "Veterano Tirador de los Vigías de la Muerte",
      type: "TIRADOR",
      img: "imagenes/vigias-muerte-img/veterano-tirador-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "TIRADOR"],
      w: [
        { n: "Incinerador de plasma pesado (normal)", a: 5, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Incinerador de plasma pesado (sobrecarga)", a: 5, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "cortacabezas",
      name: "Veterano Cortacabezas de los Vigías de la Muerte",
      type: "CORTACABEZAS",
      img: "imagenes/vigias-muerte-img/veterano-cortacabezas-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 13 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "CORTACABEZAS"],
      w: [
        { n: "Pistola bólter especial", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Filoarmas", a: 5, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Paracaídas gravitatorio y lanzagarfios",
          t: "Cuando este agente esté trepando, considera la distancia vertical como 2\" (sin importar lo lejos que se mueva verticalmente el agente en realidad). Cuando este agente se deje caer, ignora la distancia vertical.",
        },
        {
          n: "Cortacabezas clandestino",
          t: "Este agente puede realizar la acción de Cargar mientras tenga una orden de ocultarse. Cuando este agente combata contra un agente para el que no era visible al inicio de la activación/reacción, la primera vez que golpees durante esa secuencia puedes resolver de inmediato otro de tus éxitos como un golpe (antes que tu oponente).",
        },
      ],
    },
    {
      id: "matahordas",
      name: "Veterano Matahordas de los Vigías de la Muerte",
      type: "MATAHORDAS",
      img: "imagenes/vigias-muerte-img/veterano-matahordas-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "5\"", salv: "3+", h: 18 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "GRAVIS", "MATAHORDAS"],
      w: [
        { n: "Bólter pesado infernus (llamas)", a: 5, i: "2+", d: "3/3", r: ["Alcance 8\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Bólter pesado infernus (munición concentrada)", a: 5, i: "3+", d: "4/5", r: ["Críticos de penetración 1"] },
        { n: "Bólter pesado infernus (munición de barrido)", a: 4, i: "3+", d: "4/5", r: ["Críticos de penetración 1", "Ráfaga 1\""] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "ojo-preciso",
      name: "Veterano Ojo Preciso de los Vigías de la Muerte",
      type: "OJO PRECISO",
      img: "imagenes/vigias-muerte-img/veterano-ojo-preciso-de-los-vigias-de-la-muerte.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 15 },
      kw: ["VIGÍAS DE LA MUERTE", "IMPERIUM", "ADEPTUS ASTARTES", "OJO PRECISO"],
      w: [
        { n: "Rifle bólter silencio (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle bólter silencio (pesado)", a: 4, i: "2+", d: "3/5", r: ["Críticos de penetración 1", "Letal 5+", "Pesada (solo Correr)"] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Tirador vigilante",
          t: "Este agente puede realizar la acción Ponerse en guardia durante su activación independientemente de la zona de aniquilación (ver las reglas de combate cerrado, Kill Team: Mundo Necrópolis ). Al usar las reglas de combate cerrado, una vez por punto de inflexión después de que este agente realice una acción libre de Disparar estando en guardia, puede realizar de inmediato una acción libre de Ponerse en guardia. No obstante, si la hace no podrá reaccionar durante ese punto de inflexión (ni Ponerse en guardia dos veces si sufre una reacción).",
        },
      ],
    },
  ],
  fr: {
    name: "Munición especial",
    type: "REGLA DE FACCIÓN",
    text: "Una vez por punto de inflexión, cuando un agente VIGÍAS DE LA MUERTE amigo esté realizando una acción de Disparar, en el paso de Elegir arma, puedes usar esta regla. Si lo haces, elige una de las siguientes reglas de armas para que la tengan las armas a distancia de ese agente hasta el final de la acción. Esta regla no puede ser usada con granadas explosivas (ver equipo universal) ni con bombas de fusión.\n• Área 1\" (no puedes elegir esta munición si el perfil del arma que se está usando tiene la regla de armas Ráfaga)\n• Devastadora 1\n• Letal 5+\n• Críticos de penetración 1\n• Saturación\n• Severa",
    orders: [
      {
        n: "Astartes veteranos",
        t: "Durante la activación de cada agente VIGÍAS DE LA MUERTE amigo, este puede realizar o bien dos acciones de Disparar, o bien dos acciones de Combatir. Si son dos acciones de Disparar y ambas usan un lanzagranadas auxiliar, cañón frag, incinerador de plasma pesado, bólter pesado infernus, pistola de plasma o rifle bólter silencio, o alguna de las dos usa una bomba de fusión, debe gastarse 1 PA adicional para la segunda acción. Cada agente VIGÍAS DE LA MUERTE amigo puede reaccionar sin importar su orden. Al hacerlo, puede realizar una acción de 1PA adicional gratis durante esa reacción, pero ambas acciones deben ser distintas y no puedes realizar una acción de Combatir y una de Disparar durante la misma reacción.",
      },
    ],
  },
  frs: [
    {
      name: "Munición especial",
      text: "Una vez por punto de inflexión, cuando un agente VIGÍAS DE LA MUERTE amigo esté realizando una acción de Disparar, en el paso de Elegir arma, puedes usar esta regla. Si lo haces, elige una de las siguientes reglas de armas para que la tengan las armas a distancia de ese agente hasta el final de la acción. Esta regla no puede ser usada con granadas explosivas (ver equipo universal) ni con bombas de fusión.\n• Área 1\" (no puedes elegir esta munición si el perfil del arma que se está usando tiene la regla de armas Ráfaga)\n• Devastadora 1\n• Letal 5+\n• Críticos de penetración 1\n• Saturación\n• Severa",
      subs: [],
    },
    {
      name: "Astartes veteranos",
      text: "Durante la activación de cada agente VIGÍAS DE LA MUERTE amigo, este puede realizar o bien dos acciones de Disparar, o bien dos acciones de Combatir. Si son dos acciones de Disparar y ambas usan un lanzagranadas auxiliar, cañón frag, incinerador de plasma pesado, bólter pesado infernus, pistola de plasma o rifle bólter silencio, o alguna de las dos usa una bomba de fusión, debe gastarse 1 PA adicional para la segunda acción. Cada agente VIGÍAS DE LA MUERTE amigo puede reaccionar sin importar su orden. Al hacerlo, puede realizar una acción de 1PA adicional gratis durante esa reacción, pero ambas acciones deben ser distintas y no puedes realizar una acción de Combatir y una de Disparar durante la misma reacción.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "El escudo que mata",
        t: "Siempre que un agente VIGÍAS DE LA MUERTE amigo se encuentre completamente en el territorio de tu oponente, el Daño normal de 4 o más le inflige 1 daño menos.",
      },
      {
        n: "Y no conocerán el miedo",
        t: "Puedes ignorar algunos o todos los cambios a los atributos de los agentes VIGÍAS DE LA MUERTE amigos por estar lesionados (incluyendo los atributos de sus armas).",
      },
      {
        n: "Tácticas de misión",
        t: "Elige Ocultarse o Trabarse. Siempre que un agente VIGÍAS DE LA MUERTE amigo dispare, combata, o contraataque contra un agente enemigo que tenga la orden elegida, las armas de ese agente amigo tienen la regla de armas Equilibrada.",
      },
      {
        n: "La larga vigilia",
        t: "Siempre que un agente dispare contra un agente VIGÍAS DE LA MUERTE amigo que se encuentre completamente en tu territorio, puedes repetir uno de tus dados de defensa.",
      },
    ],
    f: [
      {
        n: "Lecturas de áuspex avanzadas",
        t: "Usa este ardid de tiroteo cuando un agente VIGÍAS DE LA MUERTE amigo realice una acción de Disparar. Hasta el final de la activación/ reacción, sus armas a distancia tienen la regla de armas Saturación y los agentes enemigos no pueden estar ofuscados.",
      },
      {
        n: "Fisiología transhumana",
        t: "Usa este ardid de tiroteo cuando un agente dispare contra un agente VIGÍAS DE LA MUERTE amigo, en el paso de tirar dados de defensa. Puedes guardar uno de tus éxitos normales como éxito crítico en su lugar.",
      },
      {
        n: "No toleres al alienígena",
        t: "Usa este ardid de tiroteo tras tirar tus dados de ataque por un agente VIGÍAS DE LA MUERTE amigo, si está disparando, combatiendo o contraatacando contra un agente enemigo contra un agente que no tiene la clave IMPERIUM. Hasta el final de esa secuencia, las armas de esa agente amiga tienen la regla de armas Incesante; si ese agente enemigo tampoco tiene la clave CAOS, hasta el final de esa secuencia, las armas de esa agente amiga tienen la regla de armas Implacable.",
      },
      {
        n: "Rastreo auspicator",
        t: "Usa este ardid de tiroteo cuando un agente VIGÍAS DE LA MUERTE amigo esté reaccionando, antes de que empiece a realizar acciones. Puedes cambiar su orden.",
      },
    ],
  },
  eq: [
    {
      n: "Brazaletes de bioescrutinio sanctus-v",
      t: "Una vez durante la activación de cada agente VIGÍAS DE LA MUERTE amigo, antes o después de que realice una acción, si no se encuentra en la zona de control de agentes enemigos puedes usar esta regla. Si lo haces, elige una de las siguientes opciones:\n• Ese agente amigo recupera hasta 1D3 heridas perdidas.\n• Retira cualesquiera cambios al atributo LPA de ese agente amigo.\n• Retira una de las siguientes fichas que tenga ese agente amigo (antes de que los efectos de activación de esa ficha se resuelvan, si ello es relevante): fragmento de neutrones, Veneno, Terrotoxinas.",
    },
    {
      n: "Reserva de munición",
      t: "Una vez por batalla, puedes usar la regla de facción Munición especial para hasta dos acciones de Disparar durante un punto de inflexión, pero debes elegir reglas de armas distintas para ambos usos. Esto tiene preferencia sobre las reglas normales de munición especial.",
    },
    {
      n: "Armas digitales",
      t: "Una vez por punto de inflexión, cuando un agente VIGÍAS DE LA MUERTE amigo realice una acción de Combatir, al inicio del paso de Tirar dados de ataque puedes usar esta regla. Si lo haces, inflige 1 daño al agente enemigo en esa secuencia.",
    },
    {
      n: "Servosiervo escrutavoro",
      t: "Una vez por punto de inflexión, durante la activación de un agente VIGÍAS DE LA MUERTE amigo, puedes usar esta regla. Si lo haces, durante dicha activación ese agente puede realizar una acción de misión por 1 PA menos. Tener a un agente enemigo en su zona de control no impide que ese agente amigo realice dicha acción de misión. En tal circunstancia, después de que lo haya hecho, tú y tu oponente debéis hacer una tirada de desempate. Si tu oponente la gana, no podrás usar esta pieza de equipo durante el resto de la batalla.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        { s: "Agente bombardero, perfil de arma cañón frag (proyectil)", t: "Añade la regla de arma \"Desgarradora\"." },
        {
          s: "Ardides de tiroteo, no toleres al alien",
          t: "Cambia a: \"Usa este ardid de tiroteo después de tirar tus dados de ataque para un agente VIGÍAS DE LA MUERTE amigo si está disparando, combatiendo o contraatacando contra un agente enemigo que no tenga la clave CAOS o IMPERIUM. Hasta el final de esa secuencia, las armas de esa agente amiga tienen la regla de armas Incesante; si ese agente enemigo tampoco tiene la clave CAOS, hasta el final de esa secuencia, las armas de esa agente amiga tienen la regla de armas Implacable\".",
        },
        {
          s: "Reglas de facción, Astartes veteranos",
          t: "Cambia la parte relevante de la segunda frase del primer párrafo a: \"[…] pistola de plasma o rifle bólter silencio se elige para ambas, o si se elige una bomba de fusión para cualquiera de ellas, debe gastarse 1PA adicional para la segunda acción\". Cambia la segunda frase del segundo párrafo por: \"Cuando lo haga, puede realizar una acción libre adicional de 1PA durante esa reacción, pero ambas acciones deben ser diferentes y no puedes realizar las acciones de Combatir y Disparar durante la misma reacción\".",
        },
        { s: "Reglas de facción, munición especial", t: "Cambia el cuarto y el quinto puntos a: \"• Críticos de penetración 1 • Desgarradora\"" },
        {
          s: "Ardides de estrategia, tácticas de misión",
          t: "Cambia la parte relevante de la segunda frase por: “Siempre que un agente VIGÍAS DE LA MUERTE amigo dispare, combata, o contraataque contra un agente enemigo que tenga esa orden, [...]”",
        },
        {
          s: "Ardides de estrategia, la larga vigilia",
          t: "Cambiar la parte relevante a: \"Siempre que un agente esté disparando contra un agente VIGÍAS DE LA MUERTE que está completamente en tu territorio, [...]\"",
        },
        {
          s: "Ardides de estrategia, el escudo que mata",
          t: "Cambia a: \"Siempre que un agente VIGÍAS DE LA MUERTE esté completamente en el territorio del oponente, todo daño normal o crítico de 4 o más le inflige 1 daño menos\".",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Ardides de tiroteo, no toleres al alien",
          t: "Cambia la parte relevante de la primera frase por: \"[...] si está disparando, combatiendo o contraatacando contra un agente enemigo que no tiene ni la clave CAOS ni la clave IMPERIUM\".",
        },
        {
          s: "Agente demoledor, regla fuerza agresiva",
          t: "Cambia a: “Siempre que este agente combata o contraataque, todo daño normal o crítico de 3 o más le inflige 1 daño menos. Esto no es acumulable con el ardid estratégico El escudo que mata”.",
        },
        {
          s: "Agente disruptor, regla triangulación auspex",
          t: "Añade este texto al final de la última frase: “Ten en cuenta que no es necesario que sea este agente quien realice la acción de Disparar, y que cualquier acción de Disparar subsiguiente durante esa activación/reacción debe cumplir los mismos requisitos (o ese ardid no tiene efecto en las acciones de Disparar subsiguientes)”.",
        },
        {
          s: "Agente disruptor, regla omniinterferidor avanzado",
          t: "Cambia el primer punto a: \"Tu oponente ha completado la activación de un número de agentes enemigos igual al resultado del 1D6\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [],
    pool: {
      slots: 5,
      note: "Cada agente solo una vez. Solo un agente GRAVIS (Bombardero, Irruptor o Matahordas).",
      entries: [
        { type: "SARGENTO VIGÍA", max: 1 },
        { type: "ÉGIDA", max: 1 },
        { type: "ESPADERO", max: 1 },
        { type: "BOMBARDERO", max: 1 },
        { type: "IRRUPTOR", max: 1 },
        { type: "DEMOLEDOR", max: 1 },
        { type: "DISRUPTOR", max: 1 },
        { type: "TIRADOR", max: 1 },
        { type: "CORTACABEZAS", max: 1 },
        { type: "MATAHORDAS", max: 1 },
        { type: "OJO PRECISO", max: 1 },
      ],
    },
    constraints: [
      {
        types: ["BOMBARDERO", "IRRUPTOR", "MATAHORDAS"],
        max: 1,
        label: "Máx. 1 GRAVIS",
        msg: "Solo puedes incluir un agente GRAVIS (Bombardero, Irruptor o Matahordas).",
      },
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

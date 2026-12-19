// ============================================================
//  data/ratidos.js — Rátidos
//  Generado desde el PDF oficial: Ratlings (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['ratidos'] = {
  id: "ratidos",
  name: "Rátidos",
  subfaction: "Astra Militarum",
  icon: "🐭",
  img: "imagenes/ratidos.webp",
  desc: "Francotiradores abhumanos escurridizos y ladrones consumados, con escolta de ogretes.",
  tags: ["Imperium", "Seguridad", "Infiltración"],
  version: "Noviembre 2026",
  source: "Ratlings (dic. 2026)",
  ops: [
    {
      id: "conseguidor",
      name: "Conseguidor Rátido",
      type: "CONSEGUIDOR",
      img: "imagenes/ratidos-img/conseguidor-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 7 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "LÍDER", "CONSEGUIDOR"],
      w: [
        { n: "Rifle de batalla", a: 4, i: "2+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        { n: "Contactos Munitorum", t: "Puedes seleccionar una opción de equipo adicional." },
        {
          n: "Designación de blanco",
          t: "GAMBITO ESTRATÉGICO. Selecciona un agente enemigo. Hasta el final del punto de inflexión, cuando un agente RÁTIDO amigo dispare a ese agente enemigo con un rifle, esa arma tiene la regla de arma Letal 5+.",
        },
      ],
    },
    {
      id: "chucho-de-batalla",
      name: "Chucho de Batalla Rátido",
      type: "CHUCHO DE BATALLA",
      img: "imagenes/ratidos-img/chucho-de-batalla-ratido.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 4 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "CHUCHO DE BATALLA"],
      w: [{ n: "Mordisco", a: 4, i: "3+", d: "2/4", r: [] }],
      ru: [
        {
          n: "Alerta temprana",
          t: "Una vez por punto de inflexión, después de que un agente enemigo realice una acción en la que se mueva o se despliegue, puedes interrumpir y usar esta regla. Si lo haces, cada agente RÁTIDO amigo (salvo OGRETE y TOROGRETE) a 6\" o menos de este agente y a 2\" o menos de ese agente enemigo puede realizar una acción libre de Correr o una acción libre de Retroceder, pero no puede moverse más de 3\". En cualquier caso, cada uno no puede terminar ese movimiento a 2\" o menos de un agente enemigo a menos que no sea visible para ninguno de los agentes enemigos cuando termine ese movimiento (si esto no es posible para un agente, no puede moverse).",
        },
        {
          n: "Bestia",
          t: "Este agente no puede realizar ninguna acción que no sea Carga, Correr, Retroceder, Combatir y Reposicionarse. No puede usar armas que no figuren en su tarjeta de datos.",
        },
      ],
    },
    {
      id: "torogrete",
      name: "Torogrete",
      type: "TOROGRETE",
      img: "imagenes/ratidos-img/torogrete.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 16 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "TOROGRETE"],
      w: [
        { n: "Guantelete granadero", a: 4, i: "4+", d: "3/5", r: ["Área 2\""] },
        { n: "Maza de energía", a: 4, i: "3+", d: "4/6", r: ["Choque"] },
        { n: "Escudo burdo", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Pavés blindado", a: 4, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Escudo",
          t: "Si este agente tiene un pavés blindado, su atributo Salvación es 3+; si tiene un escudo burdo, siempre que combata o contraataque, puedes destinar cada uno de tus bloqueos a bloquear dos éxitos no resueltos (en vez de uno).",
        },
        {
          n: "Lento de entendederas",
          t: "Debes gastar 1 PA adicional para que este agente realice las acciones Recoger marcador y de misión (salvo Abrir brecha y Operar portillo).",
        },
        {
          n: "Bruto",
          t: "Cuando tu oponente elija un blanco válido, si este agente tiene una orden de Ocultarse, no puede usar terreno Ligero como cobertura. Si bien esto puede permitir que este agente se convierta en blanco (suponiendo que sea visible), no elimina su salvación de cobertura (si la tiene).",
        },
      ],
    },
    {
      id: "ogrete",
      name: "Ogrete",
      type: "OGRETE",
      img: "imagenes/ratidos-img/ogrete.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 16 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "OGRETE"],
      w: [
        { n: "Guantelete granadero", a: 4, i: "4+", d: "3/5", r: ["Área 2\""] },
        { n: "Maza de energía", a: 4, i: "3+", d: "4/6", r: ["Choque"] },
        { n: "Escudo burdo", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Pavés blindado", a: 4, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Carga de bayoneta",
          t: "Cuando este agente termine de moverse durante la acción de Carga, puedes infligir 1D3+1 de daño a un agente enemigo situado en su zona de control.",
        },
        {
          n: "Bruto",
          t: "Cuando tu oponente elija un blanco válido, si este agente tiene una orden de Ocultarse, no puede usar terreno Ligero como cobertura. Si bien esto puede permitir que este agente se convierta en blanco (suponiendo que sea visible), no elimina su salvación de cobertura (si la tiene).",
        },
        {
          n: "Lento de entendederas",
          t: "Debes gastar 1 PA adicional para que este agente realice las acciones Recoger marcador y de misión (salvo Abrir brecha y Operar portillo).",
        },
      ],
    },
    {
      id: "pez-gordo",
      name: "Pez Gordo Rátido",
      type: "PEZ GORDO",
      img: "imagenes/ratidos-img/pez-gordo-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "PEZ GORDO"],
      w: [
        { n: "Rifle frenatanques (móvil)", a: 4, i: "3+", d: "4/4", r: ["Devastadora 1", "Pesada (solo Correr)", "Penetración 1"] },
        { n: "Rifle frenatanques (inmóvil)", a: 4, i: "2+", d: "4/2", r: ["Devastadora 4", "Pesada", "Penetración 1", "Severa"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [],
    },
    {
      id: "dinamitero",
      name: "Dinamitero Rátido",
      type: "DINAMITERO",
      img: "imagenes/ratidos-img/dinamitero-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "DINAMITERO"],
      w: [
        {
          n: "Arsenal explosivo",
          a: 5,
          i: "3+",
          d: "4/5",
          r: ["Alcance 3\"", "Área 1\"", "Pesada (solo Reposicionarse)", "Limitada 1", "Penetración 1", "Saturación"],
        },
        { n: "Rifle de francotirador (móvil)", a: 4, i: "4+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "3+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Brazo biónico", a: 3, i: "5+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Cable trampa",
          t: "Al desplegar el equipo antes de la batalla, puedes desplegar hasta dos de tus marcadores de cable trampa completamente dentro de tu territorio y a más de 2\" de otros marcadores, puntos de acceso y terreno Accesible. La primera vez que ese marcador esté en la zona de control de un agente enemigo, la acción (si la hubiera) de ese agente termina, retira ese marcador y resta 1 a su atributo LPA hasta el final de su siguiente activación.",
        },
        {
          n: "Mina",
          t: "Las minas que selecciones del equipo universal infligen 2D3+3 de daño en su lugar, y los agentes RÁTIDO amigos (salvo OGRETE y TOROGRETE) se ignoran a todos sus efectos (es decir, no pueden activarlas ni recibir daño por ellas). Esto tiene prioridad sobre las reglas normales de las minas.",
        },
      ],
    },
    {
      id: "pellejoduro",
      name: "Pellejoduro Rátido",
      type: "PELLEJODURO",
      img: "imagenes/ratidos-img/pellejoduro-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "PELLEJODURO"],
      w: [{ n: "Rifle de batalla", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Filoarma", a: 3, i: "3+", d: "3/5", r: ["Equilibrada"] }],
      ru: [
        {
          n: "Cazador",
          t: "Este agente puede realizar la acción de Carga mientras tenga una orden de Ocultarse. Si lo hace durante su activación, hasta el final de esa activación suma 1 al atributo Ataq. de su filoarma y esa arma de combate tiene la regla de arma Brutal.",
        },
        {
          n: "A la espera",
          t: "Siempre que este agente contraataque mientras haya terreno Ligero o Pesado en su zona de control, resuelve el primer dado de ataque (es decir, defensor en vez de atacante).",
        },
      ],
    },
    {
      id: "incursor",
      name: "Incursor Rátido",
      type: "INCURSOR",
      img: "imagenes/ratidos-img/incursor-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "INCURSOR"],
      w: [
        { n: "Rifle de francotirador (móvil)", a: 4, i: "4+", d: "3/4", r: ["Silenciosa"] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "3+", d: "3/3", r: ["Devastadora 2", "Pesada", "Silenciosa"] },
        { n: "Daga", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Hondazo (1PA)",
          t: "Selecciona un punto en un elemento de terreno visible para este agente, y a 6” o menos de él. Retira a este agente de la zona de aniquilación y devuélvelo en una ubicación donde pueda colocarse, completamente a 6” o menos horizontalmente de ese punto, pero no en la zona de control de un agente enemigo, y con ese punto visible para él. Esta acción se considera de Reposicionarse. Este agente no puede realizar esta acción mientras esté en la zona de control de un agente enemigo, o durante una activación en la que haya realizado la acción de Carga, Retroceder o Disparar (o viceversa). HONDAZO",
          isAct: true,
        },
        {
          n: "Gancho",
          t: "Siempre que este agente trepe, puedes tratar la distancia vertical como 2\" (independientemente de lo lejos que el agente se mueva realmente en el eje vertical). A 6\" O MENOS A 6\" O MENOS",
        },
      ],
    },
    {
      id: "sigiloso",
      name: "Sigiloso Rátido",
      type: "SIGILOSO",
      img: "imagenes/ratidos-img/sigiloso-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "SIGILOSO"],
      w: [
        { n: "Rifle de francotirador con silenciador (móvil)", a: 4, i: "4+", d: "3/4", r: ["Silenciosa"] },
        { n: "Rifle de francotirador con silenciador (inmóvil)", a: 4, i: "3+", d: "3/3", r: ["Devastadora 2", "Pesada", "Silenciosa"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        {
          n: "Óptica (1PA)",
          t: "Cuando este agente dispare, los agentes enemigos no pueden estar ofuscados y el perfil inmóvil del rifle de francotirador de este agente tiene la regla de arma Letal 5+. Este agente no puede realizar esta acción mientras esté en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Escapar",
          t: "Una vez por punto de inflexión, después de que un agente enemigo realice una acción, puedes interrumpir esa activación (o reacción) y realizar una acción libre de Correr con este agente. Ten en cuenta que este agente no puede usar la regla de facción Escabullirse (en su lugar tiene esta regla).",
        },
      ],
    },
    {
      id: "francotirador",
      name: "Francotirador Rátido",
      type: "FRANCOTIRADOR",
      img: "imagenes/ratidos-img/francotirador-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "FRANCOTIRADOR"],
      w: [
        { n: "Rifle de francotirador (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [],
    },
    {
      id: "ojeador",
      name: "Ojeador Rátido",
      type: "OJEADOR",
      img: "imagenes/ratidos-img/ojeador-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "OJEADOR"],
      w: [
        { n: "Rifle de francotirador (móvil)", a: 4, i: "4+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "3+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        {
          n: "Avistar (1PA)",
          t: "APOYO. Selecciona un agente enemigo visible para este agente. Hasta el final del punto de inflexión, siempre que un agente RÁTIDO amigo a 3\" o menos de este agente dispare a ese agente enemigo, puedes usar este efecto.",
          isAct: true,
        },
        {
          n: "Si lo haces",
          t: "• Las armas a distancia de ese agente amigo tienen la regla de arma Buscadora (Ligero).\n• Ese agente enemigo no está ofuscado. Este agente no puede realizar esta acción mientras esté en la zona de control de un agente enemigo.",
        },
      ],
    },
    {
      id: "furriel",
      name: "Furriel Rátido",
      type: "FURRIEL",
      img: "imagenes/ratidos-img/furriel-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "FURRIEL"],
      w: [
        { n: "Rifle de francotirador (móvil)", a: 4, i: "4+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "3+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        {
          n: "Dedos largos",
          t: "Una vez durante cada una de sus activaciones, este agente puede realizar la acción de Colocar marcador, Recoger marcador o una acción de misión por 1 PA menos.",
        },
        {
          n: "Bien abastecido",
          t: "Si seleccionas Depósito de munición del equipo universal, puedes situar una ficha de Depósito de munición adicional.",
        },
      ],
    },
    {
      id: "vocoladron",
      name: "Vocoladrón Rátido",
      type: "VOCOLADRÓN",
      img: "imagenes/ratidos-img/vocoladron-ratido.jpg",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 6 },
      kw: ["RÁTIDO", "IMPERIUM", "ASTRA MILITARUM", "VOCOLADRÓN"],
      w: [
        { n: "Rifle de francotirador (móvil)", a: 4, i: "4+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "3+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        {
          n: "Interceptar Comunicaciones (1PA)",
          t: "APOYO. Selecciona otro agente RÁTIDO amigo visible y a 6\" o menos de este agente. Hasta el final de su próxima activación, suma 1 al atributo LPA de ese agente. Este agente no puede realizar esta acción mientras esté en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Escabullirse",
    type: "REGLA DE FACCIÓN",
    text: "Tras la activación de cada agente enemigo, antes de que se active el siguiente agente, un agente RÁTIDO amigo (salvo OGRETE, SIGILOSO y TOROGRETE) realizar una acción libre de Correr, pero no puede terminar ese movimiento a 3\" o menos de un agente enemigo a menos que no sea visible para ningún agente enemigo cuando termine ese movimiento. Cada agente amigo solo puede hacer esto una vez por punto de inflexión, y no puede hacerlo tras la activación final del punto de inflexión. No puedes usar esta regla después de activaciones enemigas consecutivas durante el mismo punto de inflexión (es decir, después de usar esta regla sáltate la siguiente oportunidad durante ese punto de inflexión antes de poder usarla de nuevo).",
    orders: [],
  },
  frs: [
    {
      name: "Escabullirse",
      text: "Tras la activación de cada agente enemigo, antes de que se active el siguiente agente, un agente RÁTIDO amigo (salvo OGRETE, SIGILOSO y TOROGRETE) realizar una acción libre de Correr, pero no puede terminar ese movimiento a 3\" o menos de un agente enemigo a menos que no sea visible para ningún agente enemigo cuando termine ese movimiento. Cada agente amigo solo puede hacer esto una vez por punto de inflexión, y no puede hacerlo tras la activación final del punto de inflexión. No puedes usar esta regla después de activaciones enemigas consecutivas durante el mismo punto de inflexión (es decir, después de usar esta regla sáltate la siguiente oportunidad durante ese punto de inflexión antes de poder usarla de nuevo).",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Artero",
        t: "Cuando un agente RÁTIDO amigo (salvo OGRETE o TOROGRETE) tenga una orden de Ocultarse y esté a cubierto, no se le podrá seleccionar como blanco válido, lo que tiene preferencia ante todas las demás reglas (p. ej. terreno ventajoso).",
      },
      {
        n: "Asalto de vanguardia",
        t: "Cuando un agente TOROGRETE RÁTIDO amigo u OGRETE RÁTIDO amigo dispare, combata o contraataque dentro del territorio de tu oponente o a 3\" o menos de un marcador de objetivo, sus armas tienen la regla de arma Equilibrada.",
      },
      {
        n: "Posiciones de francotirador",
        t: "Cuando un agente RÁTIDO amigo esté a más de 6\" de agentes enemigos y esté a 1\" o menos de terreno Pesado, el perfil inmóvil de su rifle (si lo tiene) tiene la regla de arma Silenciosa.",
      },
      {
        n: "Tiradores expertos",
        t: "Cuando un agente RÁTIDO amigo dispare a un agente enemigo a más de 6\" de él, si ese agente amigo no ha realizado la acción de Carga, Retroceder o Reposicionarse durante la activación, o es una reacción, su rifle (si lo tiene) tiene la regla de arma Equilibrada.",
      },
    ],
    f: [
      {
        n: "Latrocinio",
        t: "Usa este ardid de tiroteo durante la activación de un agente RÁTIDO amigo (salvo OGRETE o TOROGRETE). Hasta el final de esa activación, ese agente no debe controlar un marcador para realizar las acciones de Recoger marcador o de misión que suelen requerir esta condición (tiene prioridad sobre las condiciones de esa acción, ya que solo necesita disputar el marcador), y tener un agente enemigo en su zona de control no le impide hacerlo.",
      },
      {
        n: "Disparar y esconderse",
        t: "Usa este ardid de tiroteo después de que un agente RÁTIDO amigo que tenga una orden de Trabarse realice la acción de Disparar con un rifle. Si está a más de 3\" de los agentes enemigos, o no es visible para ningún agente enemigo, puedes cambiar su orden por Ocultarse. Alternativamente, usa este ardid de tiroteo cuando un agente RÁTIDO amigo esté en terreno Aventajado y disparando. Durante esa acción, puedes ignorar murallas de menos de 2” de alto dentro de su zona de control al determinar al visibilidad.",
      },
      {
        n: "Instinto de supervivencia",
        t: "Usa este ardid de tiroteo cuando un agente enemigo dispare o combata contra un agente RÁTIDO amigo (salvo OGRETE o TOROGRETE) y estés asignando un dado para bloquear. Si es un éxito normal, puede bloquear un éxito crítico no resuelto; si es un éxito crítico, puede bloquear dos éxitos no resueltos (normales o críticos).",
      },
      {
        n: "Tirador de primera",
        t: "Usa este ardid de tiroteo cuando un agente RÁTIDO amigo realice la acción Disparar con un rifle y selecciones un blanco válido. Tener otros agentes RÁTIDO amigos en la zona de control de un agente enemigo no impide que se pueda seleccionar a ese agente enemigo.",
      },
    ],
  },
  eq: [
    {
      n: "Artículos robados",
      t: "Al final del paso de elegir agentes, tira 1D3. Si el resultado es:\n• 1, pierdes 1PM.\n• 2, ganas 1PM.\n• 3, tu oponente pierde 1PM.",
    },
    {
      n: "Armadura improvisada",
      t: "Siempre que un agente dispare a un TOROGRETE RÁTIDO amigo o agente OGRETE RÁTIDO amigo, los resultados de los dados de defensa de 5+ son éxitos críticos.",
    },
    {
      n: "Raciones afanadas",
      t: "Puedes usar esta regla una vez por punto de inflexión, cuando se active un agente RÁTIDO amigo (salvo CHUCHO DE BATALLA, TOROGRETE y OGRETE). Si lo haces, hasta el final de esa activación, mejora en 1 el atributo Impactar de su rifle (si lo tiene). Esto te permite aplicar el cambio al atributo Impactar durante una acción (que tiene prioridad por encima de las reglas básicas).",
    },
    {
      n: "Bala de la suerte",
      t: "Una vez por punto de inflexión, cuando un agente RÁTIDO amigo dispare con un rifle y hayas tirado tus dados de ataque, puedes usar esta regla. Si lo haces, esa arma tiene la regla de arma Severa para esa secuencia.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Ardides de tiroteo, disparar y esconderse",
          t: "Párrafo adicional añadido: \"Alternativamente, usa este ardid de tiroteo cuando un agente RÁTIDO amigo esté en terreno Aventajado y disparando. Durante esa acción, puedes ignorar murallas de menos de 2\" de alto dentro de su zona de control al determinar al visibilidad\".",
        },
        {
          s: "Agente chucho de batalla, regla alerta temprana",
          t: "Cambia la primera frase a: \"Una vez por punto de inflexión, después de que un agente enemigo realice una acción en la que se mueva o sea situado, puedes interrumpir dicha activación o reacción para usar esta regla\". Cambia la parte relevante de la última frase por: “En cualquier caso, cada uno no puede terminar ese movimiento a 2\" o menos de un agente enemigo […]”",
        },
        {
          s: "Agente dinamitero, regla cable trampa",
          t: "Añade este texto al final de la primera frase: “Al desplegar el equipo antes de la batalla, puedes desplegar hasta dos de tus marcadores de cable trampa completamente dentro de tu territorio y a más de 2\" de otros marcadores, puntos de acceso y terreno Accesible\".",
        },
        { s: "Agentes dinamitero, ojeador y vocoladrón, perfil de arma rifle de francotirador (móvil)", t: "Cambia su atributo Impactar a “3+”." },
        {
          s: "Agentes torogrete y ogrete, regla lento de entendederas",
          t: "Cambia a: \"Debes gastar 1 PA adicional para que este agente realice la acción de Recoger marcador o acciones de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        {
          s: "Agente conseguidor, regla designación de blanco",
          t: "Cambia la segunda frase a: “Elige un agente enemigo visible para este agente”.",
        },
        {
          s: "Agentes incursor y sigiloso, perfil de arma rifle de francotirador silenciado (inmóvil)",
          t: "Regla de arma “Devastadora 1” cambiada a “Devastadora 2”.",
        },
        {
          s: "Agente incursor, regla gancho",
          t: "Cambiar la parte relevante a: “Siempre que este agente trepe, puedes tratar la distancia vertical como […]”",
        },
        {
          s: "Agente incursor, acción hondazo",
          t: "Cambia el efecto a: Selecciona un punto en un elemento de terreno visible para este agente, y a 6\" o menos de él. Retira a este agente de la zona de aniquilación y devuélvelo completamente a 6\" o menos horizontalmente de ese punto, pero no en la zona de control de un agente enemigo, y con ese punto visible para él. X es la altura de ese punto, redondeada a la pulgada entera más cercana (hasta un máximo de 5\")”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        { s: "Agentes incursor y sigiloso, perfil de arma rifle de francotirador silenciado (inmóvil)", t: "Cambia su atributo Impactar a “3+”." },
        {
          s: "Agente sigiloso, acción óptica",
          t: "Cambiar la parte relevante del efecto a: “[...] los agentes enemigos no pueden estar ofuscados y el perfil inmóvil del rifle de francotirador de este agente tiene la regla de arma Letal 5+”.",
        },
        {
          s: "Agente sigiloso, regla escapar",
          t: "Cambia la primera y segunda frase a: “Una vez por punto de inflexión, después de que un agente enemigo realice una acción, puedes interrumpir esa activación o reacción para usar esta regla. En tal caso, este agente puede inmediatamente realizar una acción libre de Correr con este agente”.",
        },
        {
          s: "Agente ojeador, acción ojear",
          t: "Cambiar la parte relevante de la tercera frase del efecto a: “Hasta el final del Punto de inflexión, siempre que un agente RÁTIDO amigo que esté a 3” o menos de este agente dispare contra ese agente enemigo, […]\"",
        },
        {
          s: "Ardides de estrategia, posiciones de francotirador",
          t: "Cambia a: \"Siempre que un agente RÁTIDO amigo esté a más de 6\" de agentes enemigos y esté a 1\" o menos de terreno Pesado, el perfil inmóvil de su rifle (si lo tiene) tiene la regla de arma Silenciosa\".",
        },
        {
          s: "Reglas de facción, escabullirse",
          t: "Elimina la última frase del segundo párrafo: “No puedes usar esta regla después de activaciones enemigas consecutivas durante el mismo punto de inflexión (es decir, después de usar esta regla sáltate la siguiente oportunidad durante ese punto de inflexión antes de poder usarla de nuevo)”.",
        },
        {
          s: "Equipo de facción, bala de la suerte",
          t: "Se elimina la parte relevante de la primera frase: “[…] puedes usar esta regla si no has usado el equipo Raciones afanadas durante esta activación”.",
        },
        {
          s: "Equipo de facción, raciones afanadas",
          t: "Cambia a: \"Una vez por punto de inflexión, cuando un agente RÁTIDO amigo esté disparando con un rifle y tú hayas tirado tus dados de ataque, puedes usar esta regla si no has usado el equipo Bala de la suerte durante esta activación. Si lo haces, mejora el atributo Impactar de su rifle en 1 hasta el final de la secuencia”.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Infiltración"],
    required: [
      {
        type: "CONSEGUIDOR",
        count: 1,
        loadouts: [
          { label: "Rifle de batalla; puños", w: [{ n: "Rifle de batalla" }, { n: "Puños" }] },
          { label: "Rifle de francotirador; puños", w: [{ n: "Rifle de francotirador" }, { n: "Puños" }] },
        ],
      },
    ],
    pool: {
      slots: 10,
      note: "Salvo Francotiradores, Ogretes y Torogretes, cada agente solo una vez. Máximo tres de esos tres en total. Hasta tres veces puedes cambiar un agente por un ardid a 0PM.",
      entries: [
        { type: "CHUCHO DE BATALLA", max: 1 },
        { type: "DINAMITERO", max: 1 },
        { type: "FRANCOTIRADOR", max: null },
        { type: "FURRIEL", max: 1 },
        { type: "INCURSOR", max: 1 },
        { type: "OGRETE", max: null },
        { type: "OJEADOR", max: 1 },
        { type: "PELLEJODURO", max: 1 },
        { type: "PEZ GORDO", max: 1 },
        { type: "VOCOLADRÓN", max: 1 },
        { type: "SIGILOSO", max: 1 },
        {
          type: "TOROGRETE",
          max: null,
          loadouts: [
            { label: "Guantelete granadero; escudo burdo", w: [{ n: "Guantelete granadero" }, { n: "Escudo burdo" }] },
            { label: "Guantelete granadero; pavés blindado", w: [{ n: "Guantelete granadero" }, { n: "Pavés blindado" }] },
            { label: "Maza de energía; escudo burdo", w: [{ n: "Maza de energía" }, { n: "Escudo burdo" }] },
            { label: "Maza de energía; pavés blindado", w: [{ n: "Maza de energía" }, { n: "Pavés blindado" }] },
          ],
        },
        { type: "ARDID_0PM", max: 3, note: "Sustituye a un agente. Elige qué ardid pasa a costar 0PM." },
      ],
    },
    constraints: [
      {
        types: ["FRANCOTIRADOR", "OGRETE", "TOROGRETE"],
        max: 3,
        label: "Máx. 3 Francotiradores/Ogretes",
        msg: "No puedes elegir más de tres Francotiradores, Ogretes y Torogretes en total.",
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

// ============================================================
//  data/pena-noblez.js — Peña de Noblez
//  Generado desde el PDF oficial: Nobz Mob (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['pena-noblez'] = {
  id: "pena-noblez",
  name: "Peña de Noblez",
  subfaction: "Orkos",
  icon: "👑",
  img: "imagenes/pena-noblez.webp",
  desc: "Los orkos más grandes y brutos de la tribu, con sus kanijos sirvientes cargando con todo lo demás.",
  tags: ["Orkos", "Seguridad", "Buscar y destruir"],
  version: "Diciembre 2026",
  source: "Nobz Mob (dic. 2026)",
  ops: [
    {
      id: "jefe-kazike",
      name: "Jefe Kazike",
      type: "JEFE KAZIKE",
      img: "imagenes/pena-noblez-img/jefe-kazike.jpg",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 16 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "LÍDER", "JEFE KAZIKE"],
      w: [
        { n: "Akribillador ezpezial", a: 5, i: "5+", d: "3/4", r: ["Incesante"] },
        { n: "Akribillador pezado ezpezial (barrido)", a: 4, i: "4+", d: "4/5", r: ["Incesante", "Ráfaga 1\""] },
        { n: "Akribillador pezado ezpezial (concentrado)", a: 5, i: "4+", d: "4/5", r: ["Incesante"] },
        { n: "Kombikobete (akribillador)", a: 5, i: "5+", d: "3/4", r: ["Equilibrada"] },
        { n: "Kombikobete (kobete)", a: 6, i: "5+", d: "4/5", r: ["Alcance 8”", "Área 1\"", "Limitada 1"] },
        { n: "Garra d’energía", a: 4, i: "3+", d: "5/7", r: ["Brutal", "Choque"] },
        { n: "Pinchapeña", a: 4, i: "3+", d: "4/5", r: [] },
        { n: "Rebanadora ezpezial", a: 5, i: "3+", d: "4/5", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "¡Bazta d’azer el kateto!",
          t: "APOYO. GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación. Elige 1 agente PEÑA DE NOBLEZ amigo, que no sea GROT, visible para este agente, y que esté a 6\" o menos de él: si no tiene ninguna, ese agente obtiene 1 de tus fichas de Cabreado.",
        },
        {
          n: "Amenaza verde",
          t: "Puedes elegir una de las siguientes opciones una vez por batalla:\n• Cuando este agente combata, tras resolver tu primer dado de ataque de esa secuencia, puedes resolver otro inmediatamente (antes que tu oponente). No puedes retirar la ficha de Cabreado de este agente (si tiene) para ninguno de esos dados.\n• Cuando este agente dispare con un arma akribillador, en el paso de tirar dados de ataque, después de tirar tus dados de ataque pero antes de repetir las tiradas, por cada éxito que guardes de tu primera tirada, puedes reunir y tirar un dado de ataque adicional; tus dados de ataque no pueden repetirse ni guardarse como éxitos si no lo son durante esa secuencia (p. ej. debido a la regla de arma Castigadora).",
        },
      ],
    },
    {
      id: "jefe-noble",
      name: "Jefe Noble",
      type: "JEFE NOBLE",
      img: "imagenes/pena-noblez-img/jefe-noble.jpg",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 15 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "JEFE NOBLE"],
      w: [
        { n: "Akribillador ezpezial", a: 5, i: "5+", d: "3/4", r: ["Incesante"] },
        { n: "Kombikobete (akribillador)", a: 5, i: "5+", d: "3/4", r: ["Equilibrada"] },
        { n: "Kombikobete (kobete)", a: 6, i: "5+", d: "4/5", r: ["Alcance 8”", "Área 1”", "Limitada 1"] },
        { n: "Garra d’energía", a: 4, i: "3+", d: "5/7", r: ["Brutal", "Choque"] },
        { n: "Rebanadora ezpezial", a: 5, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Perzonalizá",
          t: "Al final del paso de elegir agentes, si se elige alguno de estos agentes para el despliegue, elige una de las siguientes reglas de armas para que la tengan sus rebanadoraz ezpezialez (si hay alguna) durante la batalla: Brutal, Desgarradora, Letal 5+. Ten en cuenta que se elige una misma opción para todos los agentes JEFE NOBLE PEÑA DE NOBLEZ amigos.",
        },
      ],
    },
    {
      id: "jefe-dakka",
      name: "Jefe Dakka",
      type: "JEFE DAKKA",
      img: "imagenes/pena-noblez-img/jefe-dakka.jpg",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 15 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "JEFE DAKKA"],
      w: [
        { n: "Akribilladorez ezpezialez (concentrado)", a: 5, i: "4+", d: "3/4", r: ["Implacable"] },
        { n: "Akribilladorez ezpezialez (rociar)", a: 5, i: "5+", d: "3/4", r: ["Pesada (solo Reposicionarse)", "Rociar*"] },
        { n: "Akribilladorez ezpezialez (salva)", a: 5, i: "4+", d: "3/4", r: ["Salva*"] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Salva",
          t: "Elige hasta dos blancos válidos distintos que no estén en la zona de control de agentes amigos. Dispara con esta arma contra ambos, en el orden que elijas (tira por cada secuencia por separado). * Rociar: Elige cualquier cantidad de blancos válidos distintos que no estén en la zona de control de agentes amigos. Dispara con esta arma contra todos ellos, en el orden que elijas (tira por cada secuencia por separado).",
        },
      ],
    },
    {
      id: "jefe-korta",
      name: "Jefe Korta",
      type: "JEFE KORTA",
      img: "imagenes/pena-noblez-img/jefe-korta.jpg",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 15 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "JEFE KORTA"],
      w: [{ n: "Piztola", a: 4, i: "5+", d: "3/4", r: ["Alcance 8\""] }, { n: "Kacho rebanadora", a: 5, i: "4+", d: "6/7", r: [] }],
      ru: [
        {
          n: "Akorazado",
          t: "Siempre que un agente enemigo dispare contra este agente, o este agente combata o contraataque, tu oponente no puede guardar dados de ataque con un resultado menor que 6 como éxitos críticos (p.ej. debido a reglas de arma como Desgarradora, Letal o Severa).",
        },
        {
          n: "Kortar (1PA)",
          t: "Inflige 2D3 daños a cada otro agente visible para este agente y a 2\" o menos de él en el orden que elijas (tira por separado para cada uno). A efectos de restricciones de acciones y de realizar dos acciones de Combatir en la regla de facción Loz fuertez mandan, esta acción se considera una acción de Combatir. Este agente no puede realizar esta acción si tiene una orden de ocultarse.",
          isAct: true,
        },
      ],
    },
    {
      id: "jefe-garra",
      name: "Jefe Garra",
      type: "JEFE GARRA",
      img: "imagenes/pena-noblez-img/jefe-garra.jpg",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 15 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "JEFE GARRA"],
      w: [{ n: "Garraz d'energía", a: 4, i: "3+", d: "5/7", r: ["Brutal", "Choque", "Incesante", "Estrujar*"] }],
      ru: [
        {
          n: "Estrujar",
          t: "Al final del paso de resolver dados de ataque, si ninguno de los agentes implicados en esta secuencia queda incapacitado, puedes usar esta regla. Si lo haces, tu oponente y tú desempatáis, pero tú tiras tantos D6 como el número de veces que has golpeado con un éxito crítico durante esta secuencia, y eliges el resultado más alto. Si ganas, inflige al agente enemigo tantos daños como la diferencia entre los resultados de los dados (hasta un máximo de 6 daños totales por secuencia); si empatáis (no repitáis empates) o pierdes, no ocurre nada. Repite este proceso hasta que hayas infligido 6 daños totales, hasta que saques igual o menos que tu oponente, o hasta que el agente enemigo quede incapacitado (lo que ocurra antes).",
        },
        {
          n: "Trínkaloz",
          t: "Siempre que un agente enemigo vaya a realizar una acción de Retroceder estando en la zona de control de este agente, puedes usar esta regla. Si lo haces, tira 1D6, y suma 1 al resultado por cada condición de las siguientes que se cumpla:\n• Ese agente enemigo tiene un atributo Heridas de 8 o menos.\n• Este agente ha infligido daño a ese agente enemigo durante la batalla con sus garraz d’energía. Con 4+, ese agente enemigo no puede realizar esa acción durante esa activación/reacción (y no se recuperan los PA gastados).",
        },
        {
          n: "Manoz de garraz",
          t: "Este agente no puede realizar ninguna acción que no sea Abrir brecha (Zona de aniquilación: Mundo Necrópolis), Cargar, Combatir, Correr, Operar portillo, Reposicionarse y Retroceder, y no puede usar armas que no figuren en su tarjeta de datos.",
        },
      ],
    },
    {
      id: "jefe-machaka",
      name: "Jefe Machaka",
      type: "JEFE MACHAKA",
      img: "imagenes/pena-noblez-img/jefe-machaka.jpg",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 15 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "JEFE MACHAKA"],
      w: [
        { n: "Akribillador ezpezial", a: 5, i: "5+", d: "3/4", r: ["Incesante"] },
        { n: "Kombikobete (akribillador)", a: 5, i: "5+", d: "3/4", r: ["Equilibrada"] },
        { n: "Kombikobete (kobete)", a: 6, i: "5+", d: "4/5", r: ["Alcance 8\"", "Área 1”", "Limitada 1"] },
        { n: "Partebokaz", a: 5, i: "3+", d: "4/5", r: ["Choque"] },
      ],
      ru: [
        { n: "Tiparrako duro", t: "Cuando este agente combata o contraataque, el Daño Normal y Crítico de 3 o más le inflige 1 daño menos." },
        {
          n: "Machakar (1PA)",
          t: "Elige 1 agente enemigo en la zona de control de este agente. Inflígele 1D3 daños y, hasta el final de su siguiente activación, resta 1 a su atributo LPA y queda machakado. Mientras un agente enemigo esté machakado, los agentes amigos pueden moverse a y salir de su zona de control. Tener solo agentes enemigos machakados en su zona de control, no impide a un agente amigo realizar las acciones de Cargar, Correr y Reposicionarse. A efectos de restricciones de acciones y de realizar dos acciones de Combatir en la regla de facción Loz fuertez mandan, esta acción se considera una acción de Combatir. Este agente no puede realizar esta acción si tiene una orden de ocultarse.",
          isAct: true,
        },
      ],
    },
    {
      id: "jefe-kema",
      name: "Jefe Kema",
      type: "JEFE KEMA",
      img: "imagenes/pena-noblez-img/jefe-kema.jpg",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 15 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "JEFE KEMA"],
      w: [
        { n: "Bidón de combustible", a: 4, i: "3+", d: "4/5", r: ["Área 2”", "Saturación", "¡Boom!*"] },
        {
          n: "Kemakema pezado (concentrado)",
          a: 5,
          i: "2+",
          d: "4/4",
          r: ["Alcance 8\"", "Pesada (solo Reposicionarse)", "Ráfaga 0\"", "Saturación"],
        },
        { n: "Kemakema pezado (quemar)", a: 5, i: "3+", d: "3/3", r: ["Alcance 6”", "Pesada (solo Correr)", "Ráfaga 0”", "Saturación", "Quemar*"] },
        { n: "Kemakema pezado (ráfaga)", a: 5, i: "2+", d: "3/3", r: ["Alcance 12”", "Pesada (solo Reposicionarse)", "Ráfaga 2”", "Saturación"] },
        { n: "Piztola", a: 4, i: "5+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Pinchapeña", a: 4, i: "3+", d: "4/5", r: [] },
      ],
      ru: [],
    },
    {
      id: "kanijo-bombaz",
      name: "Kanijo Bombaz",
      type: "KANIJO BOMBAZ",
      img: "imagenes/pena-noblez-img/kanijo-bombaz.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 5 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "GROT", "BOMBAZ"],
      w: [
        { n: "Bolsa de bombas", a: 6, i: "4+", d: "4/5", r: ["Alcance 2\"", "Área 2\"", "Limitada 1", "Saturación"] },
        { n: "Piztola", a: 4, i: "4+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        {
          n: "Bombaz palo",
          t: "Este agente puede usar granadas frag y perforantes (ver equipo universal, y ten en cuenta que el atributo Impactar no mejora debido a esta regla, a diferencia de Granadero y reglas similares de otros agentes). Hacer esto no cuenta de cara a los usos limitados que tengas (es decir, si también seleccionas esas granadas como equipo para otros agentes). Si este agente realiza una acción de Disparar y elige su arma a distancia Bolsa de bombas, pierde esta regla durante el resto de la batalla. * ¡Boom!: Si este agente resulta incapacitado durante una batalla en la que no ha usado su bolsa de bombas, tira 1D6 o 2D6, lo que prefieras. Si algún dado saca 4+, este agente realiza una acción libre de Disparar con esta arma antes de ser retirado de la zona de aniquilación (para ello, cambia su orden si es necesario). Este agente puede realizar la acción de Disparar con esta arma estando en la zona de control de un agente enemigo. No elijas un blanco válido; en su lugar, este agente es siempre el blanco principal y no puede estar a cubierto u ofuscado.",
        },
      ],
    },
    {
      id: "kanijo-kuchilloz",
      name: "Kanijo Kuchilloz",
      type: "KANIJO KUCHILLOZ",
      img: "imagenes/pena-noblez-img/kanijo-kuchilloz.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 5 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "GROT", "KUCHILLOZ"],
      w: [{ n: "Cuchillo (clavar)", a: 1, i: "2+", d: "2/4", r: ["Letal 4+"] }, { n: "Cuchillo (rajar)", a: 3, i: "5+", d: "1/4", r: [] }],
      ru: [
        {
          n: "Furtivo",
          t: "Este agente puede mover a través de agentes enemigos y por sus zonas de control. Puede realizar acciones de Cargar aún teniendo una orden de ocultarse, y durante la acción de Cargar puede abandonar zonas de control de agentes enemigos. Ten en cuenta que aun así debe terminar el movimiento cumpliendo todos los requisitos del mismo.",
        },
        {
          n: "Luchador taimado",
          t: "Siempre que este agente combata o contraataque, después de que golpees puedes usar esta regla (antes de que se resuelva el siguiente dado, si lo hay). Si lo haces, termina esa secuencia (los dados de ataque restantes se descartan) y realiza inmediatamente una acción libre de Correr o Retroceder de hasta 3\" con este agente (y entonces la acción de Combatir termina). Este agente puede hacer tal cosa aunque haya realizado una acción que le impida realizar acciones de Correr o Retroceder.",
        },
      ],
    },
    {
      id: "kanijo-piztolaz",
      name: "Kanijo Piztolaz",
      type: "KANIJO PIZTOLAZ",
      img: "imagenes/pena-noblez-img/kanijo-piztolaz.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 5 },
      kw: ["PEÑA DE NOBLEZ", "ORKO", "GROT", "PIZTOLAZ"],
      w: [
        { n: "Kombikobete (akribillador)", a: 5, i: "4+", d: "3/4", r: [] },
        { n: "Kombikobete (kobete)", a: 6, i: "4+", d: "4/5", r: ["Alcance 8”", "Área 1”", "Limitada 1"] },
        { n: "Puños", a: 3, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        {
          n: "¡Eh, ezo ez mío!",
          t: "Siempre que este agente realice una acción de Disparar siendo visible para un agente PEÑA DE NOBLEZ amigo que no sea GROT, y estando a 6\" o menos de él, si eliges usar un arma de la tarjeta de datos de este agente, inflige 2D3 daños a este agente al final de esa acción.",
        },
        {
          n: "¡Déjame probar ezo!",
          t: "Una vez por punto de inflexión, después de que un agente PEÑA DE NOBLEZ amigo que no sea GROT, que sea visible para este agente, y esté a 3\" o menos de él, realice una acción de Disparar, pero no inflija daño a agentes enemigos en esa acción, puedes usar esta regla. Si lo haces, repite esa secuencia de disparo con un kombikobete (akribillador) de la tarjeta de datos del agente JEFE NOBLE PEÑA DE NOBLEZ (aplicando las reglas relevantes, p. ej. si el agente que dispara está lesionado). Repetir la secuencia no cuenta como una acción de Disparar adicional.",
        },
      ],
    },
  ],
  fr: {
    name: "Loz fuertez mandan",
    type: "REGLA DE FACCIÓN",
    text: "Cada agente PEÑA DE NOBLEZ amigo que no sea GROT puede realizar dos acciones de Combatir durante cada una de sus activaciones. Siempre que se inflija daño a un agente PEÑA DE NOBLEZ amigo (que no sea GROT), o al reunir tus dados de ataque o defensa, puedes hacer cada una de las siguientes cosas:\n• Si tiene una orden de ocultarse, puedes cambiarla por trabarse.\n• Puede obtener una de tus fichas de Cabreado (si no tiene ya una). Cada vez que se inflijan daños a un agente PEÑA DE NOBLEZ amigo que tenga una orden de trabarse (salvo debido a la regla de arma Devastadora o por daño Crítico de un dado de ataque), puedes retirar su ficha de Cabreado para ignorar 1D6 de esos daños. Siempre que un agente PEÑA DE NOBLEZ amigo que tenga una orden de trabarse combata o contraataque y golpees, puedes retirar su ficha de Cabreado para infligir 1D3 daños adicionales. Un agente no puede obtener fichas de Cabreado y que le sean retiradas durante la misma acción (o viceversa).",
    orders: [
      {
        n: "Kanijo furriel",
        t: "Siempre que un agente GROT PEÑA DE NOBLEZ amigo tenga una orden de ocultarse y esté a cubierto, no puede elegirse como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos. Siempre que un agente PEÑA DE NOBLEZ amigo que no sea GROT sea visible para un agente GROT PEÑA DE NOBLEZ amigo y esté a 3\" o menos del mismo, ese primer agente amigo puede realizar dos acciones de Disparar durante cada una de sus activaciones, pero debe elegirse un arma akribillador para al menos una de ellas. Un arma akribillador es cualquier arma a distancia (o perfil de arma) que incluya “akribillador” en su nombre, p. ej. akribillador ezpezial, kombikobete (akribillador), etc. Ten en cuenta que el perfil kombikobete (kobete) no es un arma akribillador.",
      },
    ],
  },
  frs: [
    {
      name: "Loz fuertez mandan",
      text: "Cada agente PEÑA DE NOBLEZ amigo que no sea GROT puede realizar dos acciones de Combatir durante cada una de sus activaciones. Siempre que se inflija daño a un agente PEÑA DE NOBLEZ amigo (que no sea GROT), o al reunir tus dados de ataque o defensa, puedes hacer cada una de las siguientes cosas:\n• Si tiene una orden de ocultarse, puedes cambiarla por trabarse.\n• Puede obtener una de tus fichas de Cabreado (si no tiene ya una). Cada vez que se inflijan daños a un agente PEÑA DE NOBLEZ amigo que tenga una orden de trabarse (salvo debido a la regla de arma Devastadora o por daño Crítico de un dado de ataque), puedes retirar su ficha de Cabreado para ignorar 1D6 de esos daños. Siempre que un agente PEÑA DE NOBLEZ amigo que tenga una orden de trabarse combata o contraataque y golpees, puedes retirar su ficha de Cabreado para infligir 1D3 daños adicionales. Un agente no puede obtener fichas de Cabreado y que le sean retiradas durante la misma acción (o viceversa).",
      subs: [],
    },
    {
      name: "Kanijo furriel",
      text: "Siempre que un agente GROT PEÑA DE NOBLEZ amigo tenga una orden de ocultarse y esté a cubierto, no puede elegirse como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos. Siempre que un agente PEÑA DE NOBLEZ amigo que no sea GROT sea visible para un agente GROT PEÑA DE NOBLEZ amigo y esté a 3\" o menos del mismo, ese primer agente amigo puede realizar dos acciones de Disparar durante cada una de sus activaciones, pero debe elegirse un arma akribillador para al menos una de ellas. Un arma akribillador es cualquier arma a distancia (o perfil de arma) que incluya “akribillador” en su nombre, p. ej. akribillador ezpezial, kombikobete (akribillador), etc. Ten en cuenta que el perfil kombikobete (kobete) no es un arma akribillador.",
      subs: [],
    },
  ],
  pl: {
    s: [
      { n: "¡Dakka! ¡dakka! ¡dakka!", t: "Las armas a distancia de los agentes PEÑA DE NOBLEZ amigos tienen la regla de armas Castigadora." },
      { n: "¡Waaagh!", t: "Las armas de combate de los agentes PEÑA DE NOBLEZ amigos tienen la regla de armas Equilibrada." },
      {
        n: "¡Al lío, chikoz!",
        t: "1 agente PEÑA DE NOBLEZ amigo que no sea GROT y que tenga una orden de trabarse puede realizar de inmediato las siguientes acciones libres:\n• Combatir.\n• Kortar (solo JEFE KORTA).\n• Machakar (solo JEFE MACHAKA).",
      },
      {
        n: "Loz orkoz nunka pierden",
        t: "Siempre que un agente dispare contra un agente PEÑA DE NOBLEZ amigo que no sea GROT:\n• Por cada dado de ataque que se guarde sin tirarlo durante esa secuencia, puedes guardar 1 de tus dados de defensa sin tirarlo como el mismo tipo de éxito (es decir, normal o crítico). Incluye las salvaciones por cobertura guardadas en este recuento, y no puedes guardar más dados de los que forman la tirada.\n• Por cada dado de ataque que se repita durante esa secuencia, puedes repetir 1 de tus dados de defensa.\n• Por cada dado de ataque fallido que se guarde como éxito durante esa secuencia (p. ej. debido a la regla de arma Castigadora), puedes guardar 1 de tus fallos como el mismo tipo de éxito (es decir, normal o crítico).",
      },
    ],
    f: [
      {
        n: "Kon ganaz de bronka",
        t: "Usa este ardid de tiroteo al final de una acción de Combatir o Disparar de un agente enemigo en la que se haya infligido daño a un agente PEÑA DE NOBLEZ amigo que no sea GROT sin incapacitarlo. Si ese agente amigo tiene una orden de Trabarse, es visible para ese agente enemigo, y está a 2\" o menos del mismo, inflige 1D3+1 daños a ese agente enemigo.",
      },
      {
        n: "Kanijo zuertudo",
        t: "Usa este ardid de tiroteo tras tirar tus dados de ataque o defensa por un agente GROT PEÑA DE NOBLEZ amigo, antes de repetir ninguno. Puedes cambiar el resultado de 1 de esos dados por el de otro en esa secuencia (incluidos los de tu oponente), y luego debes descartar todos tus fallos (no pueden repetirse ni guardarse como éxitos si no lo son, p. ej. debido a la regla de arma Castigadora).",
      },
      {
        n: "Apalizar",
        t: "Usa este ardid de tiroteo cuando un agente PEÑA DE NOBLEZ amigo que no sea GROT combata, al final del paso de tirar dados de ataque. Los jugadores no pueden bloquear durante esa secuencia.",
      },
      {
        n: "¡Allá vamoz!",
        t: "Usa este ardid de tiroteo durante la activación de un agente PEÑA DE NOBLEZ amigo que no sea GROT, después de que haya realizado una acción de Cargar, haya incapacitado a algún agente enemigo durante la acción de Combatir, y no esté ya en la zona de control de agentes enemigos. Ese agente amigo puede realizar inmediatamente una acción libre de Cargar usando la distancia de movimiento que le quedase de esa primera acción de Cargar. Ese agente puede realizar dos acciones de Cargar durante su activación para ello. El agente no puede haber realizado ninguna otra acción durante su activación (pero puede hacerlo tras resolver la acción libre de Cargar).",
      },
    ],
  },
  eq: [
    {
      n: "Paloz de jefe",
      t: "Puedes ignorar cualquier cambio al atributo LPA de los agentes PEÑA DE NOBLEZ amigos, y el atributo Impactar de sus armas no puede ser peor que 5+. Esto no incluye a los agentes GROT.",
    },
    {
      n: "Garrapato pikón",
      t: "Siempre que un agente enemigo se active siendo visible para algún agente PEÑA DE NOBLEZ amigo que no sea GROT a 6\" o menos de él, puedes usar esta regla. Si lo haces, tira 1D6. Si el resultado es mayor que el atributo LPA del agente enemigo, resta 1 a su atributo LPA hasta el final de esa activación y no puedes usar esta regla durante el resto de la batalla.",
    },
    {
      n: "Ezpezial del mekániko",
      t: "Una vez por punto de inflexión, cuando un agente PEÑA DE NOBLEZ amigo realice una acción de Disparar para la que elijas un arma akribillador (salvo akribillador pezado ezpezial) o una piztola, puedes usar esta regla. Si lo haces:\n• Hasta el final de esa acción, suma 1 a ambos atributos Daño de esa arma.\n• Por cada dado de ataque que descartes como fallo, inflige 1 daño a ese agente al final de esa acción. No puedes usar esta regla al repetir una secuencia de disparo usando la regla ¡Déjame probar ezo! del agente KANIJO PIZTOLAZ.",
    },
    {
      n: "Armadura pezada",
      t: "Resta 1\" al atributo Movimiento de los agentes PEÑA DE NOBLEZ amigos y mejora en 1 su atributo Salvación. Esto no incluye a los agentes GROT.",
    },
  ],
  er: [],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [
      {
        type: "JEFE KAZIKE",
        count: 1,
        loadouts: [
          { label: "Garra d’energía; akribillador ezpezial", w: [{ n: "Garra d’energía" }, { n: "Akribillador ezpezial" }] },
          { label: "Garra d’energía; kombikobete", w: [{ n: "Garra d’energía" }, { n: "Kombikobete" }] },
          { label: "Rebanadora ezpezial; akribillador ezpezial", w: [{ n: "Rebanadora ezpezial" }, { n: "Akribillador ezpezial" }] },
          { label: "Rebanadora ezpezial; kombikobete", w: [{ n: "Rebanadora ezpezial" }, { n: "Kombikobete" }] },
          { label: "Akribillador pezado ezpezial; pinchapeña", w: [{ n: "Akribillador pezado ezpezial" }, { n: "Pinchapeña" }] },
        ],
      },
      { type: "KANIJO BOMBAZ", count: 1 },
      { type: "KANIJO PIZTOLAZ", count: 1 },
      { type: "KANIJO KUCHILLOZ", count: 1 },
    ],
    pool: {
      slots: 4,
      note: "Salvo Jefes nobles, cada agente solo una vez.",
      entries: [
        {
          type: "JEFE NOBLE",
          max: null,
          loadouts: [
            { label: "Garra d’energía; akribillador ezpezial", w: [{ n: "Garra d’energía" }, { n: "Akribillador ezpezial" }] },
            { label: "Garra d’energía; kombikobete", w: [{ n: "Garra d’energía" }, { n: "Kombikobete" }] },
            { label: "Rebanadora ezpezial; akribillador ezpezial", w: [{ n: "Rebanadora ezpezial" }, { n: "Akribillador ezpezial" }] },
            { label: "Rebanadora ezpezial; kombikobete", w: [{ n: "Rebanadora ezpezial" }, { n: "Kombikobete" }] },
          ],
        },
        { type: "JEFE DAKKA", max: 1 },
        { type: "JEFE KORTA", max: 1 },
        { type: "JEFE GARRA", max: 1 },
        {
          type: "JEFE MACHAKA",
          max: 1,
          loadouts: [
            { label: "Kombikobete; partebokaz", w: [{ n: "Kombikobete" }, { n: "Partebokaz" }] },
            { label: "Akribillador ezpezial; partebokaz", w: [{ n: "Akribillador ezpezial" }, { n: "Partebokaz" }] },
          ],
        },
        { type: "JEFE KEMA", max: 1 },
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

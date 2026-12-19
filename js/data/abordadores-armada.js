// ============================================================
//  data/abordadores-armada.js — Abordadores de la Armada Imperial
//  Generado desde el PDF oficial: Imperial Navy Breachers (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['abordadores-armada'] = {
  id: "abordadores-armada",
  name: "Abordadores de la Armada Imperial",
  subfaction: "Astra Militarum",
  icon: "⚓",
  img: "imagenes/abordadores-armada.webp",
  desc: "Infantes de la Armada Imperial especializados en abordajes y combate en pasillos.",
  tags: ["Imperium", "Seguridad", "Buscar y destruir"],
  version: "Noviembre 2026",
  source: "Imperial Navy Breachers (dic. 2026)",
  ops: [
    {
      id: "sargento",
      name: "Sargento de la Armada",
      type: "SARGENTO",
      img: "imagenes/abordadores-armada-img/sargento-de-la-armada.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 9 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "LÍDER", "SARGENTO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "4+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Pistola automática heredada", a: 4, i: "3+", d: "2/4", r: ["Alcance 8\"", "Letal 5+"] },
        { n: "Escopeta de la Armada (corto alcance)", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Escopeta de la Armada (largo alcance)", a: 4, i: "5+", d: "1/2", r: [] },
        { n: "Espada sierra", a: 4, i: "3+", d: "4/5", r: [] },
        { n: "Hacha de la Armada", a: 3, i: "4+", d: "3/4", r: [] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Liderar abordaje",
          t: "Siempre que vayas a usar los ardides de estrategia Orden de ataque u Orden de defensa, si este agente está en la zona de aniquilación, dicho ardid te cuesta 0PM. Una vez durante cada una de las activaciones de este agente, antes o después de que realice una acción, si tu marcador de Orden de ataque u Orden de defensa se encuentra en la zona de aniquilación (ver los ardides de estrategia relevantes), puedes elegir una de las siguientes opciones (únicamente una):\n• Retira ese marcador y colócalo de nuevo.\n• Cambia el ardid elegido al otro (es decir, Orden de ataque a Orden de defensa o viceversa). Este cambio no cuesta PM.",
        },
      ],
    },
    {
      id: "infante",
      name: "Infante de la Armada",
      type: "INFANTE",
      img: "imagenes/abordadores-armada-img/infante-de-la-armada.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "INFANTE"],
      w: [
        { n: "Escopeta de la Armada (corto alcance)", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Escopeta de la Armada (largo alcance)", a: 4, i: "5+", d: "1/2", r: [] },
        { n: "Hacha de la Armada", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Activación de grupo",
          t: "Siempre que este agente quede usado, a continuación debes activar otro agente INFANTE ABORDADOR DE LA ARMADA IMPERIAL amigo apostado (si puedes) antes de que tu oponente se active. Una vez que ese otro oponente quede usado, tu oponente se activa de manera normal (en otras palabras, no puedes activar a más de dos agentes seguidos mediante esta regla). Ignora esta regla cuando estés usando la regla de facción Penetrar y limpiar.",
        },
      ],
    },
    {
      id: "hachero",
      name: "Hachero de la Armada",
      type: "HACHERO",
      img: "imagenes/abordadores-armada-img/hachero-de-la-armada.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "HACHERO"],
      w: [{ n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] }],
      ru: [
        {
          n: "Envalentonado",
          t: "Siempre que un dado de ataque inflija un daño de 3 o más a este agente durante un punto de inflexión en el que haya realizado una acción de Cargar, tira 1D6: con 5+, resta 1 a ese daño infligido.",
        },
      ],
    },
    {
      id: "unidad-g-a-t-o",
      name: "Unidad G.a.t.o. de la Armada",
      type: "UNIDAD G.A.T.O.",
      img: "imagenes/abordadores-armada-img/unidad-g-a-t-o-de-la-armada.webp",
      s: { lpa: 2, mov: "8\"", salv: "5+", h: 5 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "UNIDAD G.A.T.O."],
      w: [],
      ru: [
        {
          n: "Máquina",
          t: "• Este agente no puede ser activado o realizar acciones si se encuentra en la zona de control de un agente enemigo, o si un agente PROSPECTOR ABORDADOR DE LA ARMADA IMPERIAL amigo ha sido incapacitado. El punto de inflexión puede terminar aunque este agente se encuentre aún apostado.\n• Este agente solo puede realizar acciones de Cargar, Correr, Retroceder, Reposicionarse y Avistar.\n• No puede contraatacar, asistir en un combate, trepar ni saltar.\n• Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuera 1 inferior. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio será acumulable con esto. ABORDADOR DE LA ARMADA IMPERIAL, IMPERIUM, UNIDAD G.A.T.O.\n• Si este agente tiene una orden de ocultarse y está tras cobertura, no puede ser tomado como blanco válido, y esto tiene prioridad sobre todas las demás reglas (p. ej., Buscadora, terreno Aventajado), salvo estar a 2\" o menos.\n• Al determinar qué es visible para este agente, traza la línea desde cualquier parte de la miniatura.",
        },
        {
          n: "Prescindible",
          t: "Este agente se ignora para las operaciones de asesinato/ eliminación de tu oponente (al quedar incapacitado, y al determinar tu número inicial de agentes). También se ignora para condiciones de victoria y puntuar PV si esto requiere que agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos (si escapa/sobrevive/ queda incapacitado, al determinar cuántos agentes deben escapar/ sobrevivir/quedar incapacitados, etc.).",
        },
        {
          n: "Avistar (1PA)",
          t: "Elige un agente enemigo visible para este agente. Hasta el final del punto de inflexión, hasta que ese agente enemigo deje de ser visible para este agente o hasta que este agente realice esta acción de nuevo (lo que ocurra antes), siempre que un agente ABORDADOR DE LA ARMADA IMPERIAL amigo dispare contra ese agente enemigo, puedes usar este efecto.",
          isAct: true,
        },
        {
          n: "Si lo haces",
          t: "• Las armas a distancia de ese agente amigo tienen la regla de armas Buscadora (Ligero).\n• Ese agente enemigo no puede estar ofuscado. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
        },
      ],
    },
    {
      id: "defensor",
      name: "Defensor de la Armada",
      type: "DEFENSOR",
      img: "imagenes/abordadores-armada-img/defensor-de-la-armada.webp",
      s: { lpa: 2, mov: "4\"", salv: "2+", h: 11 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "DEFENSOR"],
      w: [
        { n: "Escopeta pesada de la Armada (corto alcance)", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\"", "Implacable"] },
        { n: "Escopeta pesada de la Armada (largo alcance)", a: 4, i: "5+", d: "1/2", r: ["Implacable"] },
        { n: "Golpe con escudo", a: 3, i: "4+", d: "1/2", r: ["Brutal", "Escudo*"] },
      ],
      ru: [
        {
          n: "Cubrebrechas",
          t: "Cuando tu oponente elija un blanco válido, nunca puede elegir otro agente ABORDADOR DE LA ARMADA IMPERIAL amigo cuya peana toque la de este agente si este agente tiene una orden de trabarse y se encuentra interpuesto. Esta regla no tiene efecto si hay más de un agente amigo cuyas peanas toquen las de este agente.",
        },
        {
          n: "Escudo",
          t: "Cuando este agente combata o contraataque con esta arma, cada uno de tus bloqueos puede asignarse para bloquear dos éxitos sin resolver (en lugar de uno).",
        },
        { n: "Destrabarse", t: "Este agente puede realizar la acción de Retroceder por 1 PA menos." },
      ],
    },
    {
      id: "espectrocraneo",
      name: "Espectrocráneo de la Armada",
      type: "ESPECTROCRÁNEO",
      img: "imagenes/abordadores-armada-img/espectrocraneo-de-la-armada.webp",
      s: { lpa: 2, mov: "8\"", salv: "5+", h: 5 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "ESPECTROCRÁNEO"],
      w: [],
      ru: [
        {
          n: "Máquina",
          t: "• Las únicas acciones que puede realizar este agente son Acelerón, Cargar, Correr, Retroceder y Reposicionarse.\n• No puede contraatacar ni asistir en un combate.\n• Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuera 1 inferior. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio será acumulable con esto.\n• Si este agente tiene una orden de ocultarse y está tras cobertura, no puede ser tomado como blanco válido, y esto tiene prioridad sobre todas las demás reglas (p. ej., Buscadora, terreno Aventajado), salvo estar a 2\" o menos.",
        },
        {
          n: "Prescindible",
          t: "Este agente se ignora para las operaciones de asesinato/ eliminación de tu oponente (al quedar incapacitado, y al determinar tu número inicial de agentes). También se ignora para condiciones de victoria y puntuar PV si esto requiere que agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos (si escapa/sobrevive/queda incapacitado, al determinar cuántos agentes deben escapar/sobrevivir/quedar incapacitados, etc.).",
        },
        {
          n: "Acelerón (1PA)",
          t: "La próxima vez que este agente realice una acción de Cargar durante su activación, suma 4” a la distancia que puede mover (en lugar de 2\"). Este agente solo puede realizar esta acción una vez por batalla, y no puede realizarla durante el primer punto de inflexión.",
          isAct: true,
        },
      ],
    },
    {
      id: "granadero",
      name: "Granadero de la Armada",
      type: "GRANADERO",
      img: "imagenes/abordadores-armada-img/granadero-de-la-armada.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "GRANADERO"],
      w: [
        {
          n: "Carga de demolición",
          a: 4,
          i: "3+",
          d: "4/6",
          r: ["Alcance 3\"", "Área 2\"", "Limitada 1", "Penetración 1", "Pesada (solo Reposicionarse)", "Saturación"],
        },
        { n: "Escopeta de la Armada (corto alcance)", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Escopeta de la Armada (largo alcance)", a: 4, i: "5+", d: "1/2", r: [] },
        { n: "Hacha de la Armada", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Granadero",
          t: "Este agente puede usar granadas frag, perforantes y aturdidoras (ver equipo universal). Hacer esto no cuenta de cara a los usos limitados que tengas (es decir, si también seleccionas esas granadas como equipo para otros agentes). Cuando este agente usa una granada frag o perforante, mejora en 1 el atributo Impactar de esa arma.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador de la Armada",
      type: "TIRADOR",
      img: "imagenes/abordadores-armada-img/tirador-de-la-armada.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 9 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "TIRADOR"],
      w: [
        { n: "Repetidor láser de la Armada (concentrado)", a: 5, i: "4+", d: "4/5", r: ["Desgarradora", "Pesada (solo Correr)"] },
        { n: "Repetidor láser de la Armada (barrido)", a: 4, i: "4+", d: "4/5", r: ["Desgarradora", "Pesada (solo Correr)", "Ráfaga 1\""] },
        { n: "Rifle de fusión", a: 4, i: "4+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "4+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "4+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "cortahierros",
      name: "Cortahierros de la Armada",
      type: "CORTAHIERROS",
      img: "imagenes/abordadores-armada-img/cortahierros-de-la-armada.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "CORTAHIERROS"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Puño sierra", a: 4, i: "4+", d: "5/6", r: ["Brutal", "Desgarradora"] },
      ],
      ru: [
        {
          n: "Soldar (1PA)",
          t: "Elige una escotilla cerrada (p. ej. Zona de aniquilación: Mundo Necrópolis) en la zona de control de este agente. Los demás agentes deben gastar 1 PA adicional para realizar una acción de Operar portillo para abrir esa escotilla. Este efecto termina cuando se abre dicha escotilla. Este agente no se ve afectado por este efecto. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o si no se encuentra a 1\" o menos de una escotilla cerrada.",
          isAct: true,
        },
        {
          n: "Punto de Brecha (1PA)",
          t: "Elige un elemento de terreno en la zona de control de este agente. Coloca uno de tus marcadores de Brecha dentro de la zona de control de este agente y tan cerca como sea posible de ese elemento de terreno. Cuando un agente se encuentre a 1\" o menos de ese marcador, las partes de ese elemento de terreno que no tengan más de 1\" de grosor se considerarán terreno Accesible para él. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o si no hay un elemento de terreno en su zona de control.",
          isAct: true,
        },
      ],
    },
    {
      id: "prospector",
      name: "Prospector de la Armada",
      type: "PROSPECTOR",
      img: "imagenes/abordadores-armada-img/prospector-de-la-armada.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "PROSPECTOR"],
      w: [
        { n: "Escopeta de la Armada (corto alcance)", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Escopeta de la Armada (largo alcance)", a: 4, i: "5+", d: "1/2", r: [] },
        { n: "Hacha de la Armada", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Orientar (1PA)",
          t: "APOYO. Elige otro agente ABORDADOR DE LA ARMADA IMPERIAL amigo (que no sea UNIDAD G.A.T.O. ni ESPECTROCRÁNEO) a 6\" o menos de este agente y visible para él, o a 6\" o menos de un agente UNIDAD G.A.T.O. ABORDADOR DE LA ARMADA IMPERIAL amigo y visible para el mismo. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. A efectos de la pieza de equipo universal Aparato de comunicaciones, el agente desde el que se está determinando la distancia debe controlar dicho marcador. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Control Remoto (1PA)",
          t: "Elige un agente UNIDAD G.A.T.O. ABORDADOR DE LA ARMADA IMPERIAL amigo. Ese agente puede realizar inmediatamente una acción libre, pero no puede mover más de 3\" durante esa acción. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o si no hay un agente UNIDAD G.A.T.O. amigo en la zona de aniquilación.",
          isAct: true,
        },
      ],
    },
    {
      id: "interferidor",
      name: "Interferidor de la Armada",
      type: "INTERFERIDOR",
      img: "imagenes/abordadores-armada-img/interferidor-de-la-armada.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["ABORDADOR DE LA ARMADA IMPERIAL", "IMPERIUM", "INTERFERIDOR"],
      w: [
        {
          n: "Detonador de Espectrocráneo",
          a: 4,
          i: "3+",
          d: "3/4",
          r: ["Área 1\"", "Aturdidora", "Limitada 1", "Letal 4+", "Silenciosa", "Detonar*"],
        },
        { n: "Escopeta de la Armada (corto alcance)", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Escopeta de la Armada (largo alcance)", a: 4, i: "5+", d: "1/2", r: [] },
        { n: "Hacha de la Armada", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Detonar",
          t: "No elijas un blanco válido. En lugar de eso, el blanco principal es siempre un agente ESPECTROCRÁNEO ABORDADOR DE LA ARMADA IMPERIAL amigo, y no puede estar a cubierto u ofuscado. Si ese agente no se encuentra en la zona de aniquilación, no puedes elegir esta arma.",
        },
        {
          n: "Pulso de Interferencia (1PA)",
          t: "Elige un agente enemigo a 8\" o menos de un agente ESPECTROCRÁNEO amigo y visible para el mismo. Tira 1D6, sumando 1 al resultado si ese agente enemigo es un blanco válido para ese agente ESPECTROCRÁNEO amigo: con 3+, resta 1 al atributo LPA de ese agente enemigo hasta el final de su siguiente activación. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o si no hay un agente ESPECTROCRÁNEO amigo en la zona de aniquilación.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Armadura de vacío",
    type: "REGLA DE FACCIÓN",
    text: "Siempre que un agente dispare contra un agente ABORDADOR DE LA ARMADA IMPERIAL amigo, si el arma a distancia de esa secuencia tiene la regla de armas Área o Ráfaga (salvo armas que tengan un perfil de barrido), puedes repetir uno de tus dados de defensa, o hasta dos de tus dados de defensa si ese agente amigo es un GRANADERO. Los agentes ABORDADOR DE LA ARMADA IMPERIAL amigos no se ven afectados por la regla de armas x\" Devastadora x (es decir, Devastadora con una distancia) a menos que sea el blanco en esa secuencia.",
    orders: [
      {
        n: "Abrir y despejar",
        t: "Una vez por punto de inflexión, cuando un agente ABORDADOR DE LA ARMADA IMPERIAL amigo apostado es activado, puedes usar esta regla. Si lo haces, elige otro agente ABORDADOR DE LA ARMADA IMPERIAL amigo apostado que se encuentre a 3\" o menos de ese agente y sea visible para él. Cuando ese primer agente amigo quede usado, puedes activar al otro agente amigo antes de que active tu oponente.",
      },
    ],
  },
  frs: [
    {
      name: "Armadura de vacío",
      text: "Siempre que un agente dispare contra un agente ABORDADOR DE LA ARMADA IMPERIAL amigo, si el arma a distancia de esa secuencia tiene la regla de armas Área o Ráfaga (salvo armas que tengan un perfil de barrido), puedes repetir uno de tus dados de defensa, o hasta dos de tus dados de defensa si ese agente amigo es un GRANADERO. Los agentes ABORDADOR DE LA ARMADA IMPERIAL amigos no se ven afectados por la regla de armas x\" Devastadora x (es decir, Devastadora con una distancia) a menos que sea el blanco en esa secuencia.",
      subs: [],
    },
    {
      name: "Abrir y despejar",
      text: "Una vez por punto de inflexión, cuando un agente ABORDADOR DE LA ARMADA IMPERIAL amigo apostado es activado, puedes usar esta regla. Si lo haces, elige otro agente ABORDADOR DE LA ARMADA IMPERIAL amigo apostado que se encuentre a 3\" o menos de ese agente y sea visible para él. Cuando ese primer agente amigo quede usado, puedes activar al otro agente amigo antes de que active tu oponente.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Orden de defensa",
        t: "Coloca tu marcador de Orden de defensa en la zona de aniquilación. Siempre que un agente dispare contra un agente ABORDADOR DE LA ARMADA IMPERIAL amigo que se encuentre a 3\" o menos de ese marcador, puedes repetir cualquiera de tus dados de defensa con un mismo resultado (p. ej. resultados de 2). En el paso de Preparación de la siguiente fase de estrategia, retira ese marcador. No puedes usar este ardid y el ardid de estrategia Orden de ataque en la misma fase de estrategia.",
      },
      {
        n: "Asalto cercano",
        t: "Siempre que un agente ABORDADOR DE LA ARMADA IMPERIAL amigo combata o dispare contra un agente a 3\" o menos de él:\n• Suma 1 a ambos atributos Daño de todos los perfiles de su escopeta de la Armada o escopeta pesada de la Armada (si tiene).\n• Si sacas dos o más fallos, puedes descartar uno de ellos para guardar otro como éxito normal en su lugar.",
      },
      {
        n: "Orden de ataque",
        t: "Coloca tu marcador de Orden de ataque en la zona de aniquilación. Siempre que un agente ABORDADOR DE LA ARMADA IMPERIAL amigo a 3\" o menos de ese marcador dispare, combata o contraataque, sus armas tienen la regla de armas Incesante. En el paso de Preparación de la siguiente fase de estrategia, retira ese marcador. No puedes usar este ardid y el ardid de estrategia Orden de defensa en la misma fase de estrategia.",
      },
      {
        n: "Prever el contraataque",
        t: "Siempre que un agente dispare, combata o contraataque contra un agente ABORDADOR DE LA ARMADA IMPERIAL amigo que esté en tu territorio o que no haya realizado una acción de Cargar, Retroceder o Reposicionarse durante este punto de inflexión, el Daño normal y crítico de 3 o más inflige 1 daño menos a ese agente amigo.",
      },
    ],
    f: [
      {
        n: "Arremetida",
        t: "Usa este ardid detiroteo cuando un agente ABORDADOR DE LA ARMADA IMPERIAL amigo realiza una acción de Disparar o Combatir, y elijas un agente enemigo a 6\" o menos de él como blanco válido o para combatir contra él. Si es el primer agente amigo en realizar alguna de esas dos acciones durante este punto de inflexión, sus armas tienen la regla de armas Certera 1 durante dicha acción. Si es el primer agente amigo en ser activado durante este punto de inflexión, sus armas tienen además la regla de armas Severa durante dicha acción.",
      },
      {
        n: "Aseguradlo",
        t: "Usa este ardid de tiroteo cuando un agente ABORDADOR DE LA ARMADA IMPERIAL amigo es activado. Elige un marcador de objetivo. Hasta el final de la batalla o hasta que uses de nuevo este ardid (lo que ocurra antes), al determinar el control de ese marcador de objetivo, trata el LPA de ese agente amigo como si fuese 1 mayor de lo que es. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto.",
      },
      {
        n: "Abrumar al blanco",
        t: "Usa este ardid de tiroteo cuando actives alguno de los agentes ABORDADOR DE LA ARMADA IMPERIAL amigos que están usando la regla de facción Abrir y despejar. Hasta el final de la activación de ese agente, suma 1 a su atributo LPA.",
      },
      {
        n: "Marino de cubierta",
        t: "Usa este ardid de tiroteo durante la activación de un agente ABORDADOR DE LA ARMADA IMPERIAL amigo, antes o después de que realice una acción. Ese agente puede mover a través de un elemento de terreno Accesible sin que cuente como 1\" adicional y/o realizar una acción libre de Operar portillo durante su activación, y puede hacerlo durante una acción de Cargar o de Retroceder. No puedes usar este ardid si el punto de acceso ha sido soldado (ver agente CORTAHIERROS), a menos que sea la activación de un agente CORTAHIERROS amigo.",
      },
    ],
  },
  eq: [
    {
      n: "Postas",
      t: "Hasta tres veces por punto de inflexión, cuando un agente ABORDADOR DE LA ARMADA IMPERIAL amigo realice una acción de Disparar y elijas una escopeta de la Armada (largo alcance), puedes usar esta regla. Si lo haces, hasta el final de esa acción, mejora en 1 el atributo Impactar de esa arma y suma 1 a sus dos atributos Daño, y esa arma tiene la regla de arma Certera.",
    },
    {
      n: "Estimulantes de combate",
      t: "Puedes ignorar cualquier cambio al atributo Movimiento de los agentes ABORDADOR DE LA ARMADA IMPERIAL amigos por estar lesionados.",
    },
    {
      n: "Respiradores",
      t: "Puedes ignorar cualquier cambio al atributo LPA de los agentes ABORDADOR DE LA ARMADA IMPERIAL amigos, y además no se ven afectados por la regla de armas Choque de agentes enemigos.",
    },
    {
      n: "Dispositivo de intrusión",
      t: "Una vez por punto de inflexión, un agente ABORDADOR DE LA ARMADA IMPERIAL amigo puede realizar la acción de Abrir brecha u Operar portillo por 1 PA menos.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Equipo de facción, dispositivo de intrusión",
          t: "Cambia a: \"Una vez por punto de inflexión, un agente ABORDADOR DE LA ARMADA IMPERIAL amigo puede realizar la acción de Abrir brecha u Operar portillo por 1 PA menos\".",
        },
        {
          s: "Selección de comando",
          t: "Cambia el segundo punto de flecha a: “10 agentes ABORDADOR DE LA ARMADA IMPERIAL elegidos de la siguiente lista:” Cambia la parte relevante del primer párrafo por: “Salvo agentes INFANTE y TIRADOR, tu comando […]”",
        },
        {
          s: "Ardides de estrategia, prever el contraataque",
          t: "Cambia a: “Siempre que un agente dispare, combata, o reaccione contra un agente ABORDADORES DE LA ARMADA IMPERIAL amigo que esté en tu territorio o que no haya realizado la acción de Cargar, Retroceder o Reposicionamiento en este punto de inflexión, el daño Normal o Crítico de 3 o más inflige 1 daño menos a ese agente amigo”.",
        },
        {
          s: "Ardides de estrategia, asalto cercano",
          t: "Cambia a: \"Siempre que un agente ABORDADOR DE LA ARMADA IMPERIAL amigo dispare o combata contra un agente a 3\" o menos de él: • \u0007Suma 1 a ambos atributos Dañ de todos los perfiles de escopeta de la Armada o escopeta pesada de la Armada (si las hay). • \u0007Si sacas dos o más fallos en la tirada, puedes descartar uno de ellos para guardar otro como un éxito normal en su lugar\".",
        },
        {
          s: "Ardides de tiroteo, marino de cubierta",
          t: "Cambiar la parte relevante a: ”Usa este ardid de tiroteo durante la activación de un agente ABORDADORES DE LA ARMADA IMPERIAL amigo antes o después de que realice una acción si tiene un atributo LPA de 1 o 2. Ese agente puede mover a través de un elemento de terreno Accesible sin que cuente como 1\" adicional y/o realizar una acción libre de Operar portillo durante su activación […].”",
        },
        {
          s: "Ardides de tiroteo, abrumar al blanco",
          t: "Cambia a: \"Usa este ardid de tiroteo cuando actives cualquier agente ABORDADORES DE LA ARMADA IMPERIAL al usar la regla de facción Irrumpir y limpiar. Elige 1 de esos agentes ABORDADORES DE LA ARMADA IMPERIAL amigos \". Hasta el inicio de la siguiente activación de ese agente, suma 1 a su atributo LPA.",
        },
        {
          s: "Equipo de facción, postas",
          t: "Añade este texto al final de la última frase: \"[…] mejora en 1 el atributo Impactar de esa arma, suma 1 a sus dos atributos Dañ, y esa arma tiene la regla de arma Certera\".",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        { s: "Agente defensor", t: "Cambia su atributo Heridas a “11”." },
        { s: "Agentes infante, hachero, granadero, cortahierros, prospector e interferidor", t: "Cambia su atributo Heridas a “8”." },
        {
          s: "Agentes unidad g.a.t.o. y espectrocráneo, regla máquina",
          t: "Cambia los puntos quinto y cuarto (respectivamente) a: “Siempre que este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.”",
        },
        {
          s: "Agentes unidad g.a.t.o. y espectrocráneo, regla prescindible",
          t: "Cambia las partes relevantes de la segunda frase por: “También se ignora para condiciones de victoria y puntuar PV si esto requiere que agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos […]’",
        },
        {
          s: "Agente craneoespectral, acción impulso",
          t: "Cambia el efecto a: \"La próxima vez que este agente realice una acción de Cargar durante su activación, suma 4\" a la distancia que puede mover (en lugar de 2\").\"",
        },
        {
          s: "Agente sargento, liderar abordaje",
          t: "Cambia el texto de la regla por: “Siempre que uses los ardides de estrategia Orden de ataque u Orden de Defensa, si este agente está en la zona de aniquilación, te cuestan 0PM. Una vez durante cada activación de este agente, antes o después de que realice una acción, si tu marcador de Orden de ataque o de Orden de defensa está en la zona de aniquilación (ver ardid de estrategia correspondiente), puedes tomar una de estas dos opciones: • Retirar ese marcador y colocarlo de nuevo. • \u0007Cambia el ardid elegido al otro (p.ej. tu Orden de ataque se convierte en una Orden de defensa). No puedes tomar ambas opciones y no gastas PM para cambiar el ardid.”",
        },
        { s: "Agentes sargento y tirador", t: "Cambia su atributo Heridas a “9”." },
        { s: "Agente interferidor, arma detonador de espectrocráneo", t: "Regla de arma “Letal 5+” cambiada a “Letal 4+”." },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [
      {
        type: "SARGENTO",
        count: 1,
        loadouts: [
          { label: "Escopeta de la Armada; hacha de la Armada", w: [{ n: "Escopeta de la Armada" }, { n: "Hacha de la Armada" }] },
          { label: "Pistola bólter; espada sierra", w: [{ n: "Pistola bólter" }, { n: "Espada sierra" }] },
          { label: "Pistola bólter; arma de energía", w: [{ n: "Pistola bólter" }, { n: "Arma de energía" }] },
          { label: "Pistola automática heredada; espada sierra", w: [{ n: "Pistola automática heredada" }, { n: "Espada sierra" }] },
          { label: "Pistola automática heredada; arma de energía", w: [{ n: "Pistola automática heredada" }, { n: "Arma de energía" }] },
        ],
      },
    ],
    pool: {
      slots: 11,
      note: "Salvo Infantes, cada agente solo una vez. Hasta dos Tiradores. Espectrocráneo solo con Interferidor y Unidad G.A.T.O. solo con Prospector; esos dos cuentan como media opción cada uno.",
      entries: [
        { type: "INFANTE", max: null },
        { type: "HACHERO", max: 1 },
        { type: "UNIDAD G.A.T.O.", max: 1, half: true },
        { type: "DEFENSOR", max: 1 },
        { type: "ESPECTROCRÁNEO", max: 1, half: true },
        { type: "GRANADERO", max: 1 },
        { type: "TIRADOR", max: 1, key: "t-repetidor", label: "Tirador · repetidor láser de la Armada" },
        { type: "TIRADOR", max: 1, key: "t-fusion", label: "Tirador · rifle de fusión" },
        { type: "TIRADOR", max: 1, key: "t-plasma", label: "Tirador · rifle de plasma" },
        { type: "CORTAHIERROS", max: 1 },
        { type: "PROSPECTOR", max: 1 },
        { type: "INTERFERIDOR", max: 1 },
      ],
    },
    constraints: [{ types: ["TIRADOR"], max: 2, label: "Máx. 2 Tiradores", msg: "Solo puedes incluir hasta dos Tiradores." }],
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

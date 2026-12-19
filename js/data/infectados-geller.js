// ============================================================
//  data/infectados-geller.js — Infectados Geller
//  Generado desde el PDF oficial: Gellerpox Infected (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['infectados-geller'] = {
  id: "infectados-geller",
  name: "Infectados Geller",
  subfaction: "Caos (Nurgle)",
  icon: "🦠",
  img: "imagenes/infectados-geller.webp",
  desc: "Tripulantes mutados por una plaga de la disformidad, acompañados por ferronurgletes y alimañas mutantes.",
  tags: ["Caos", "Seguridad", "Buscar y destruir"],
  version: "Octubre 2026",
  source: "Gellerpox Infected (oct. 2026)",
  ops: [
    {
      id: "vulgrar-trimaldito",
      name: "Vulgrar Trimaldito",
      type: "VULGRAR TRIMALDITO",
      img: "imagenes/infectados-geller-img/vulgrar-trimaldito.webp",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 21 },
      kw: ["INFECTADO GELLER", "CAOS", "MOLE DE PESADILLA", "LÍDER", "VULGRAR TRIMALDITO"],
      w: [
        { n: "Pirovientre (normal)", a: 5, i: "2+", d: "3/3", r: ["Alcance 6\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Pirovientre (chorro)", a: 5, i: "2+", d: "3/3", r: ["Alcance 4\"", "Buscadora (Ligero)", "Saturación"] },
        { n: "Armas fusionadas", a: 5, i: "3+", d: "4/5", r: ["Mecanizada*"] },
      ],
      ru: [
        {
          n: "Esparcir los gloriosos dones",
          t: "GAMBITO ESTRATÉGICO de una vez por batalla. Elige un marcador de objetivo que este agente controle para que obtenga una de tus fichas de Tecnomaleficio. No puede ser un marcador de objetivo en la zona de control de algún agente enemigo. Mientras ese marcador de objetivo esté en la zona de control de un agente enemigo, ese agente enemigo es afectado por tu regla de TECNOMALEFICIO elegida y una regla adicional determinada por tu TECNOMALEFICIO, como se lista debajo. No puedes usar este GAMBITO ESTRATÉGICO si este agente está en la zona de control de un agente enemigo.\n• Tuercecañón: No hay efecto adicional.\n• Oxipúas aullantes: Este TECNOMALEFICIO inflige 2 daños a ese agente enemigo (en lugar de 1).\n• Vocoestática viral: Siempre que ese agente enemigo sea activado, resta 1 a su atributo LPA hasta el final de su activación.",
        },
        {
          n: "Mecanizada",
          t: "Al final del paso de elegir agentes, si este agente es elegido para el despliegue, elige hasta dos de las siguientes mejoras o reglas de armas para que las tenga esta arma durante la batalla: sumar 1 al atributo Daño normal, sumar 1 al atributo Daño crítico, Brutal, Desgarradora, Equilibrada, Letal 5+.",
        },
      ],
    },
    {
      id: "engendro-abotargado",
      name: "Engendro Abotargado",
      type: "ENGENDRO ABOTARGADO",
      img: "imagenes/infectados-geller-img/engendro-abotargado.webp",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 20 },
      kw: ["INFECTADO GELLER", "CAOS", "MOLE DE PESADILLA", "ENGENDRO ABOTARGADO"],
      w: [
        { n: "Tentáculos mutantes", a: 5, i: "4+", d: "3/4", r: ["Alcance 3\"", "Ráfaga 1\""] },
        { n: "Garra y tentáculos mutantes (corte)", a: 6, i: "4+", d: "3/4", r: [] },
        { n: "Garra y tentáculos mutantes (barrido)", a: 4, i: "4+", d: "3/4", r: ["Barrido*"] },
      ],
      ru: [
        {
          n: "Barrido",
          t: "Siempre que esta agente realiza una acción de Combatir y eliges este perfil de arma, si no resulta incapacitado, puede realizar inmediatamente a continuación una acción libre de Combatir, pero debes elegir este perfil de arma y solo puede combatir contra cada agente enemigo en su zona de control una vez por activación o reacción usando este perfil de arma. Esto tiene preferencia sobre las restricciones de acciones, y puedes seguir realizando acciones libres de Combatir hasta que este agente resulte incapacitado o haya combatido contra cada agente enemigo en su zona de control.",
        },
        {
          n: "Agarre con tentáculos",
          t: "Siempre que un agente enemigo vaya a realizar una acción de Retroceder estando en la zona de control de este agente, puedes usar esta regla. Si lo haces, tira 1D6, sumando 1 al resultado si ese agente enemigo tiene un atributo Heridas de 8 o menos: con 4+, ese agente enemigo no puede realizar esa acción durante esa activación/reacción (los PA gastados no se recuperan).",
        },
      ],
    },
    {
      id: "aullacarnes",
      name: "Aullacarnes",
      type: "AULLACARNES",
      img: "imagenes/infectados-geller-img/aullacarnes.webp",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 20 },
      kw: ["INFECTADO GELLER", "CAOS", "MOLE DE PESADILLA", "AULLACARNES"],
      w: [
        { n: "Puño mutante y cuchilla (golpe cercenador)", a: 1, i: "3+", d: "8/9", r: ["Letal 5+"] },
        { n: "Puño mutante y cuchilla (corte)", a: 5, i: "4+", d: "5/6", r: [] },
      ],
      ru: [
        {
          n: "Chillidos horripilantes",
          t: "Mientras un agente enemigo esté a 3\" o menos de este agente, tu oponente debe gastar 1 PA adicional para que ese agente enemigo realice la acción de Recoger marcador o acciones de misión. Al determinar el control de un marcador, considera el atributo LPA total de los agentes enemigos que lo estén disputando como si fuera 1 menos si al menos uno de esos agentes enemigos está a 3\" o menos de este agente. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio es acumulable con esto.",
        },
      ],
    },
    {
      id: "zancaterror",
      name: "Zancaterror",
      type: "ZANCATERROR",
      img: "imagenes/infectados-geller-img/zancaterror.webp",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 20 },
      kw: ["INFECTADO GELLER", "CAOS", "MOLE DE PESADILLA", "ZANCATERROR"],
      w: [{ n: "Garra mutante", a: 4, i: "4+", d: "6/7", r: ["Brutal"] }],
      ru: [
        {
          n: "Carga con púas",
          t: "Siempre que este agente termine de moverse durante una acción de Cargar, puedes infligir 1D3 daños a cada agente enemigo en su zona de control (tira por separado por cada uno).",
        },
      ],
    },
    {
      id: "mutante",
      name: "Mutante",
      type: "MUTANTE",
      img: "imagenes/infectados-geller-img/mutante.webp",
      s: { lpa: 2, mov: "5\"", salv: "5+", h: 7 },
      kw: ["INFECTADO GELLER", "CAOS", "MUTANTE"],
      w: [
        { n: "Granada frag", a: 4, i: "4+", d: "2/4", r: ["Alcance 6\"", "Área 2\"", "Limitada 1", "Saturación"] },
        { n: "Hacha pesada", a: 3, i: "4+", d: "4/5", r: ["Brutal"] },
        { n: "Arma improvisada", a: 4, i: "4+", d: "3/4", r: ["Incesante"] },
      ],
      ru: [
        {
          n: "Activación en grupo",
          t: "Cuando este agente quede usado, debes activar a continuación otro agente MUTANTE INFECTADO GELLER amigo apostado (si es posible) antes de que active tu oponente. En cuanto ese otro agente quede usado, tu oponente activa de manera normal (es decir, no puedes activar más de dos agentes sucesivos mediante esta regla).",
        },
        {
          n: "Máscaras de Gellercausto",
          t: "Siempre que un dado de ataque vaya a infligir Daño crítico a este agente, puedes decidir que ese dado inflija Daño normal en su lugar.",
        },
      ],
    },
    {
      id: "ferronurglete",
      name: "Ferronurglete",
      type: "FERRONURGLETE",
      img: "imagenes/infectados-geller-img/ferronurglete.webp",
      s: { lpa: 2, mov: "6\"", salv: "6+", h: 3 },
      kw: ["INFECTADO GELLER", "CAOS", "FERRONURGLETE"],
      w: [{ n: "Emanación infecta", a: 4, i: "4+", d: "2/2", r: ["Alcance 6\""] }, { n: "Pinzas infectas", a: 3, i: "4+", d: "1/2", r: [] }],
      ru: [
        { n: "Daemónico", t: "Cuando un agente dispare contra este agente, ignora la regla de arma Penetración." },
        {
          n: "Pequeño",
          t: "Este agente no puede usar armas que no figuren en su tarjeta de datos, ni realizar acciones únicas. Siempre que este agente tenga una orden de Ocultarse y esté en cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, Terreno aventajado) salvo estar a 2\" o menos.",
        },
        {
          n: "Activación en grupo",
          t: "Cuando este agente quede usado, debes activar a continuación otro agente FERRONURGLETE INFECTADO GELLER amigo apostado (si es posible) antes de que active tu oponente. En cuanto ese otro agente quede usado, tu oponente activa de manera normal (es decir, no puedes activar más de dos agentes sucesivos mediante esta regla).",
        },
      ],
    },
    {
      id: "maldipulgas",
      name: "Maldipulgas",
      type: "MALDIPULGAS",
      img: "imagenes/infectados-geller-img/maldipulgas.jpg",
      s: { lpa: 2, mov: "6\"", salv: "6+", h: 2 },
      kw: ["INFECTADO GELLER", "CAOS", "ALIMAÑA MUTANTE", "MALDIPULGA"],
      w: [{ n: "Probóscide chupasangres", a: 2, i: "4+", d: "2/3", r: ["Desgarradora", "Saciarse*"] }],
      ru: [
        {
          n: "Saciarse",
          t: "Siempre que este agente usa esta arma contra un agente herido, suma 1 al atributo Ataque de esta arma y tiene la regla de armas Letal 5+.",
        },
        {
          n: "Activación en grupo",
          t: "Cuando este agente quede usado, debes activar a continuación otro agente ALIMAÑA MUTANTE INFECTADO GELLER amigo apostado (si es posible) antes de que active tu oponente. En cuanto ese otro agente quede usado, tu oponente activa de manera normal (es decir, no puedes activar más de dos agentes sucesivos mediante esta regla).",
        },
      ],
    },
    {
      id: "enjambre-cegador",
      name: "Enjambre Cegador",
      type: "ENJAMBRE CEGADOR",
      img: "imagenes/infectados-geller-img/enjambre-cegador.webp",
      s: { lpa: 2, mov: "6\"", salv: "6+", h: 2 },
      kw: ["INFECTADO GELLER", "CAOS", "ALIMAÑA MUTANTE", "ENJAMBRE CEGADOR"],
      w: [{ n: "Revolotear", a: 5, i: "6+", d: "0/0", r: ["Alcance 6\"", "Aturdidora"] }, { n: "Aguijón", a: 5, i: "5+", d: "1/2", r: ["Choque"] }],
      ru: [
        {
          n: "Activación en grupo",
          t: "Cuando este agente quede usado, debes activar a continuación otro agente ALIMAÑA MUTANTE INFECTADO GELLER amigo apostado (si es posible) antes de que active tu oponente. En cuanto ese otro agente quede usado, tu oponente activa de manera normal (es decir, no puedes activar más de dos agentes sucesivos mediante esta regla).",
        },
      ],
    },
    {
      id: "plagusano",
      name: "Plagusano",
      type: "PLAGUSANO",
      img: "imagenes/infectados-geller-img/plagusano.webp",
      s: { lpa: 2, mov: "4\"", salv: "6+", h: 2 },
      kw: ["INFECTADO GELLER", "CAOS", "ALIMAÑA MUTANTE", "PLAGUSANO"],
      w: [
        { n: "Escupir ácido", a: 4, i: "4+", d: "2/2", r: ["Alcance 6\"", "1\" Devastadora 1", "Penetración 1"] },
        { n: "Fauces dentadas", a: 2, i: "4+", d: "1/3", r: [] },
      ],
      ru: [
        {
          n: "Activación en grupo",
          t: "Cuando este agente quede usado, debes activar a continuación otro agente ALIMAÑA MUTANTE INFECTADO GELLER amigo apostado (si es posible) antes de que active tu oponente. En cuanto ese otro agente quede usado, tu oponente activa de manera normal (es decir, no puedes activar más de dos agentes sucesivos mediante esta regla).",
        },
        {
          n: "Defunción cáustica",
          t: "Cuando este agente queda incapacitado, antes de retirarlo de la zona de aniquilación, tira 1D6 por separado por cada agente enemigo a 2\" o menos del mismo y visible para él: con 4+, inflige 1 daño a ese agente.",
        },
      ],
    },
  ],
  fr: {
    name: "Tecnomaleficio",
    type: "REGLA DE FACCIÓN",
    text: "Al final del paso de elegir agentes, elige un TECNOMALEFICIO que obtendrán los agentes INFECTADO GELLER amigos durante esta batalla. Mientras un agente enemigo esté en el alcance de infección del TECNOMALEFICIO que elegiste, ese agente enemigo está afectado por el síntoma del TECNOMALEFICIO que elegiste. A continuación tienes cada TECNOMALEFICIO, su alcance de infección y su síntoma: Tuercecañón Alcance de infección: A 2\" o menos de un agente INFECTADO GELLER amigo (salvo ALIMAÑA MUTANTE), o a 3\" o menos de un agente FERRONURGLETE INFECTADO GELLER amigo. Síntoma: Resta 1 al atributo Ataque de las armas a distancia de ese agente enemigo. Vocoestática viral Alcance de infección: A 3” o menos de un agente INFECTADO GELLERamigo (salvo ALIMAÑA MUTANTE), o a 4” o menos de un agente FERRONURGLETE INFECTADO GELLER amigo. Síntoma: No se puede sumar nada al atributo LPA de ese agente enemigo (retira todos los cambios positivos que tenga su atributo LPA).",
    orders: [
      {
        n: "Moles de pesadilla",
        t: "Cuando tu oponente elige un blanco válido, los agentes MOLE DE PESADILLA INFECTADO GELLER amigos no pueden usar terreno ligero como cobertura. Esto puede permitir que un agente sea tomado como blanco (suponiendo que sea visible), pero no le niega la salvación por cobertura de la que disponga. Los agentes MOLE DE PESADILLA INFECTADO GELLER amigos no pueden realizar acciones únicas. Debes gastar 1 PA adicional para que los agentes MOLE DE PESADILLA INFECTADO GELLER amigos (salvo VULGRAR TRIMALDITO) realicen acciones de Recoger marcador y de misión (salvo Abrir brecha y Operar portillo).",
      },
      {
        n: "Repulsivamente resistentes",
        t: "Siempre que un dado de ataque inflige un daño de 3 o más a un agente MOLE DE PESADILLA INFECTADO GELLER o MUTANTE INFECTADO GELLER amigo, tira 1D6: con 4+, resta 1 a ese daño infligido.",
      },
      {
        n: "Alimañas mutantes",
        t: "Los agentes ALIMAÑA MUTANTE no pueden realizar acciones que no sean Cargar, Combatir, Correr, Disparar, Reposicionarse o Retroceder, ni usar armas que no figuren en su tarjeta de datos. Pueden realizar la acción de Retroceder por 1 PA menos. Los agentes ALIMAÑA MUTANTE no pueden disputar marcadores o áreas de la zona de aniquilación y se ignoran para las operaciones de asesinato/eliminación de tu oponente (al quedar incapacitados, y al determinar tu número inicial de agentes). También se ignoran para condiciones de victoria que requieran que agentes \"escapen\", \"sobrevivan\" o queden incapacitados (si escapan/sobreviven/quedan incapacitados, al determinar cuántos agentes deben escapar/ sobrevivir/quedar incapacitados, etc.). Los agentes pueden mover a través de agentes ALIMAÑA MUTANTE, y los agentes enemigos pueden moverse por su zona de control. Si solo hay agentes ALIMAÑA MUTANTE en su zona de control, los agentes enemigos pueden realizar acciones de Cargar, Correr y Reposicionarse sin impedimento, y al realizar una acción de Cargar, los agentes enemigos pueden abandonar la zona de control de agentes ALIMAÑA MUTANTE.",
      },
    ],
  },
  frs: [
    {
      name: "Tecnomaleficio",
      text: "Al final del paso de elegir agentes, elige un TECNOMALEFICIO que obtendrán los agentes INFECTADO GELLER amigos durante esta batalla. Mientras un agente enemigo esté en el alcance de infección del TECNOMALEFICIO que elegiste, ese agente enemigo está afectado por el síntoma del TECNOMALEFICIO que elegiste. A continuación tienes cada TECNOMALEFICIO, su alcance de infección y su síntoma: Tuercecañón Alcance de infección: A 2\" o menos de un agente INFECTADO GELLER amigo (salvo ALIMAÑA MUTANTE), o a 3\" o menos de un agente FERRONURGLETE INFECTADO GELLER amigo. Síntoma: Resta 1 al atributo Ataque de las armas a distancia de ese agente enemigo. Vocoestática viral Alcance de infección: A 3” o menos de un agente INFECTADO GELLERamigo (salvo ALIMAÑA MUTANTE), o a 4” o menos de un agente FERRONURGLETE INFECTADO GELLER amigo. Síntoma: No se puede sumar nada al atributo LPA de ese agente enemigo (retira todos los cambios positivos que tenga su atributo LPA).",
      subs: [],
    },
    {
      name: "Moles de pesadilla",
      text: "Cuando tu oponente elige un blanco válido, los agentes MOLE DE PESADILLA INFECTADO GELLER amigos no pueden usar terreno ligero como cobertura. Esto puede permitir que un agente sea tomado como blanco (suponiendo que sea visible), pero no le niega la salvación por cobertura de la que disponga. Los agentes MOLE DE PESADILLA INFECTADO GELLER amigos no pueden realizar acciones únicas. Debes gastar 1 PA adicional para que los agentes MOLE DE PESADILLA INFECTADO GELLER amigos (salvo VULGRAR TRIMALDITO) realicen acciones de Recoger marcador y de misión (salvo Abrir brecha y Operar portillo).",
      subs: [],
    },
    {
      name: "Repulsivamente resistentes",
      text: "Siempre que un dado de ataque inflige un daño de 3 o más a un agente MOLE DE PESADILLA INFECTADO GELLER o MUTANTE INFECTADO GELLER amigo, tira 1D6: con 4+, resta 1 a ese daño infligido.",
      subs: [],
    },
    {
      name: "Alimañas mutantes",
      text: "Los agentes ALIMAÑA MUTANTE no pueden realizar acciones que no sean Cargar, Combatir, Correr, Disparar, Reposicionarse o Retroceder, ni usar armas que no figuren en su tarjeta de datos. Pueden realizar la acción de Retroceder por 1 PA menos. Los agentes ALIMAÑA MUTANTE no pueden disputar marcadores o áreas de la zona de aniquilación y se ignoran para las operaciones de asesinato/eliminación de tu oponente (al quedar incapacitados, y al determinar tu número inicial de agentes). También se ignoran para condiciones de victoria que requieran que agentes \"escapen\", \"sobrevivan\" o queden incapacitados (si escapan/sobreviven/quedan incapacitados, al determinar cuántos agentes deben escapar/ sobrevivir/quedar incapacitados, etc.). Los agentes pueden mover a través de agentes ALIMAÑA MUTANTE, y los agentes enemigos pueden moverse por su zona de control. Si solo hay agentes ALIMAÑA MUTANTE en su zona de control, los agentes enemigos pueden realizar acciones de Cargar, Correr y Reposicionarse sin impedimento, y al realizar una acción de Cargar, los agentes enemigos pueden abandonar la zona de control de agentes ALIMAÑA MUTANTE.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Atraídos por el zumbido",
        t: "Elige un marcador de objetivo. Siempre que un agente INFECTADO GELLER amigo realiza una acción de Reposicionarse o Cargar durante su activación, puedes usar esta regla. Si lo haces, suma 1\" a su atributo Movimiento hasta el final de esa activación, pero debe terminar dicho movimiento a 2\" o menos de ese marcador de objetivo.",
      },
      {
        n: "Emanaciones de óxido",
        t: "Siempre que un agente INFECTADO GELLER amigo (salvo ALIMAÑA MUTANTE) esté combatiendo o reaccionando, tu oponente no puede guardar los resultados de 3 como éxitos.",
      },
      {
        n: "Determinación infecta",
        t: "Siempre que un agente dispare contra un agente INFECTADO GELLER amigo (salvo ALIMAÑA MUTANTE) que tenga una orden de trabarse, puedes repetir uno de tus dados de defensa.",
      },
      {
        n: "Bendición de infección",
        t: "Siempre que un agente INFECTADO GELLER amigo combata o contraataque, puedes hacer una de las siguientes cosas:\n• Si sacas tres o más fallos, puedes descartar uno de ellos para guardar otro como un éxito normal en su lugar.\n• Si sacas tres o más éxitos, puedes descartar uno de tus fallos para guardar uno de tus éxitos normales como un éxito crítico en su lugar.",
      },
    ],
    f: [
      {
        n: "Defunción pútrida",
        t: "Usa este ardid de tiroteo cuando un agente INFECTADO GELLER amigo (salvo ALIMAÑA MUTANTE) resulte incapacitado, antes de retirarlo de la zona de aniquilación. Inflige 1 daño (o en su lugar, 1D3 daños si ese agente amigo es una MOLE DE PESADILLA) a cada agente enemigo a 2\" o menos de ese agente amigo y visible para él.",
      },
      {
        n: "Acometida terrorífica",
        t: "Usa este ardid de tiroteo después de que un agente MOLE DE PESADILLA INFECTADO GELLER amigo realiza una acción de Combatir, si no resulta incapacitado. Puede realizar inmediatamente una acción libre de Combatir (y no hace falta que elijas al mismo agente enemigo para combatir contra él). Esto tiene preferencia sobre las restricciones de acción.",
      },
      {
        n: "Tecnología repulsiva",
        t: "Usa este ardid de tiroteo cuando un agente enemigo dispare contra un agente INFECTADO GELLER amigo. Las armas a distancia de ese agente tienen la regla de armas Sobrecalentamiento hasta el final de esa secuencia; si el arma tiene ya esa regla de armas, cuando tu oponente tira 1D6 por dicha regla, puedes sumar o restar 1 al resultado. Ten en cuenta que en ese segundo caso, puedes esperar a ver el resultado de la tirada de Sobrecalentamiento de tu oponente antes de decidir si usar este ardid.",
      },
      {
        n: "Irrumpir",
        t: "Usa este ardid de tiroteo durante la activación o reacción de un agente MOLE DE PESADILLA INFECTADO GELLER amigo, antes o después de que realice una acción. Durante esa activación/ reacción:\n• Puede mover a través de agentes enemigos y de su zona de control.\n• Puede realizar acciones de Cargar y Reposicionarse aún estando en la zona de control de un agente enemigo, y al hacerlo puede abandonar la zona de control de dicho agente (pero luego se siguen aplicando los requisitos normales para ese movimiento).",
      },
    ],
  },
  eq: [
    {
      n: "Síntomas mutados",
      t: "Una vez por batalla, cuando activas un agente INFECTADO GELLER amigo, puedes elegir un TECNOMALEFICIO para que ese agente lo obtenga hasta el final del punto de inflexión (debe ser distinto de tu TECNOMALEFICIO ya existente). Ten en cuenta que si una regla menciona que un agente enemigo se ve afectado por la regla TECNOMALEFICIO que has elegido (p. ej., la regla Esparcir los gloriosos dones del agente VULGRAR trimaldito), también se verá afectado por tu regla TECNOMALEFICIO adicional.",
    },
    {
      n: "Fuelles de plaga",
      t: "Siempre que un agente dispare contra un agente MOLE DE PESADILLA INFECTADO GELLER amigo que esté a más de 6\" de él, puedes guardar 1 de tus dados de defensa con un resultado de 3 como éxito normal en lugar de descartarlo.",
    },
    {
      n: "Alimañas mutantes",
      t: "Tras revelar esta opción de equipo, añade 4 agentes ALIMAÑA MUTANTE INFECTADO GELLER a tu comando para esta batalla.",
    },
    {
      n: "Reservas contaminadas",
      t: "Tras revelar esta opción de equipo, tira 2D6: con 7+, retira una de las opciones de equipo elegidas de tu oponente; en caso contrario, ese jugador retira una de sus propias opciones de equipo elegidas. No puede volver a elegir ese equipo durante la secuencia de juego (p. ej. en el paso de explorar de las Operaciones aprobadas). No puedes elegir esta opción de equipo tras el paso de elegir agentes.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Octubre 2026",
      ee: [
        {
          s: "Reglas de facción, moles de pesadilla",
          t: "Cambia la última frase del segundo párrafo por: \"Debes gastar 1 PA adicional para los agentes MOLE DE PESADILLA INFECTADOS GELLER (excepto VULGRAR TRIMALDITO) realice la acción de Recoger marcador o acciones de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        {
          s: "Regla de facción, tecnomaleficio",
          t: "Cambia a: “Al final del paso de elegir agentes, elige un TECNOMALEFICIO que obtendrán los agentes INFECTADO GELLER amigos durante esta batalla. Mientras un agente enemigo esté dentro del alcance de infección del TECNOMALEFICIO elegido, ese agente enemigo está afectado por el síntoma del TECNOMALEFICIO elegido. Cada TECNOMALEFICIO, su alcance de infección, y su síntoma, se listan a continuación: Tuercecañón Alcance de infección: A 2\" o menos de algún agente INFECTADOS GELLER amigo (salvo ALIMAÑA MUTANTES), o a 3\" o menos de algún agente INFECTADOS GELLER FERRONURGLETE. Síntoma: Resta 1 al atributo Ataque de las armas a distancia de ese agente enemigo. Oxipúas aullantes: Alcance de infección: En la zona de control de algún agente INFECTADOS GELLER amigo (salvo ALIMAÑA MUTANTE). Síntoma: Siempre que un agente enemigo combata o contraataque contra un agente INFECTADOS GELLER amigo, si tu oponente descarta algún dado de ataque como fallo, inflige 1 daño a ese agente enemigo. Vocoestática viral Alcance de infección: A 2\" o menos de algún agente INFECTADOS GELLER amigo (salvo ALIMAÑA MUTANTE), o a 4\" o menos de algún agente INFECTADOS GELLER FERRONURGLETE operative. Síntoma: No se puede sumar nada al atributo LPA de ese agente enemigo (retira todos los cambios positivos que tenga su atributo LPA)”.",
        },
        {
          s: "Reglas de facción, alimañas mutantes",
          t: "Cambia la segunda frase del segundo párrafo por: “También se ignora para condiciones de victoria y puntuar PV si esto requiere que agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos […]\"",
        },
        {
          s: "Regla de facción, repulsivamente resistentes",
          t: "Cambiar la parte relevante a: “[…] tira 1D6: con 4+, resta 1 a ese daño infligido\".",
        },
        {
          s: "Agente ferronurglete, regla pequeño",
          t: "Cambia la segunda frase a: “Siempre que este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.”",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        { s: "Agente maldipulga", t: "Se añade la regla adicionar “Activación en grupo”." },
        {
          s: "Equipo de facción, síntomas mutados",
          t: "Cambia la frase final por: ”Ten en cuenta que si una regla menciona que un agente enemigo se ve afectado por la regla del TECNOMALEFICIO que elegiste (p.ej., Esparcir los gloriosos dones del agente VULGRAR TRIMALDITO), también se verá afectado por tu regla adicional de TECNOMALEFICIO\".",
        },
        {
          s: "Equipo de facción, fuelles de plaga",
          t: "Cambia a: \"Siempre que un agente dispare contra un agente INFECTADOS GELLER MOLE DE PESADILLA amigo que está a más de 6\" de él, puedes guardar como éxito normal 1 de tus dados de defensa que haya obtenido un 3 en lugar de descartarlo\".",
        },
        {
          s: "Equipo de facción, alimañas mutantes",
          t: "Cambia a: “Tras revelar esta opción de equipo, añade 4 agentes ALIMAÑA MUTANTE INFECTADO GELLER a tu comando para esta batalla. Puedes elegir este equipo hasta dos veces por batalla”.",
        },
        {
          s: "Ardides de tiroteo, defunción pútrida",
          t: "Añade este texto al final de la primera frase: \"Usa este ardid de tiroteo cuando un agente INFECTADOS GELLER amigo (salvo ALIMAÑA MUTANTE) resulte incapacitado, antes de retirarlo de la zona de aniquilación\".",
        },
        {
          s: "Ardides de estrategia, atraídos por el zumbido",
          t: "Cambia la parte relevante de la última frase por: “[...] pero debe acabar ese movimiento a 2\" o menos de ese marcador de objetivo”.",
        },
        {
          s: "Ardides de estrategia, bendición de infección",
          t: "Cambia a: “Siempre que un agente INFECTADOS GELLER amigo combata o contraataque, puedes hacer 1 de las siguientes opciones: • \u0007Si sacas 3 o más fallos en la tirada, puedes descartar 1 de ellos para guardar otro como un éxito normal en su lugar. • \u0007Si sacas 3 o más éxitos, puedes descartar 1 de tus fallos para guardar 1 de tus éxitos normales como éxito crítico en su lugar”.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [
      { type: "VULGRAR TRIMALDITO", count: 1 },
      { type: "ENGENDRO ABOTARGADO", count: 1 },
      { type: "AULLACARNES", count: 1 },
      { type: "ZANCATERROR", count: 1 },
      { type: "FERRONURGLETE", count: 4 },
      { type: "MUTANTE", count: 1, loadouts: [{ label: "Granada frag; hacha pesada", w: [{ n: "Granada frag" }, { n: "Hacha pesada" }] }] },
      { type: "MUTANTE", count: 2, loadouts: [{ label: "Granada frag; arma improvisada", w: [{ n: "Granada frag" }, { n: "Arma improvisada" }] }] },
    ],
    pool: {
      slots: 0,
      note: "Composición fija. Si eliges el equipo de facción Alimañas mutantes, añade el número de alimañas que indica.",
      entries: [
        { type: "MALDIPULGAS", max: 3, cost: 0, section: "Alimañas mutantes (con su equipo)" },
        { type: "ENJAMBRE CEGADOR", max: 3, cost: 0, section: "Alimañas mutantes (con su equipo)" },
        { type: "PLAGUSANO", max: 3, cost: 0, section: "Alimañas mutantes (con su equipo)" },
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

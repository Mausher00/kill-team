// ============================================================
//  data/expoliagores.js — Expoliagores Impíos
//  Generado desde el PDF oficial: Fellgor Ravagers (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['expoliagores'] = {
  id: "expoliagores",
  name: "Expoliagores Impíos",
  subfaction: "Caos (hombres bestia)",
  icon: "🐐",
  img: "imagenes/expoliagores.webp",
  desc: "Hombres bestia del Caos que acechan a sus presas en manada y se enfurecen al oler la sangre.",
  tags: ["Caos", "Reconocimiento", "Buscar y destruir"],
  version: "Octubre 2026",
  source: "Fellgor Ravagers (oct. 2026)",
  ops: [
    {
      id: "cuernoferreo",
      name: "Expoliagor Cuernoférreo",
      type: "CUERNOFÉRREO",
      img: "imagenes/expoliagores-img/expoliagor-cuernoferreo.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 11 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "LÍDER", "CUERNOFÉRREO"],
      w: [
        { n: "Pistola corrompida", a: 4, i: "4+", d: "3/5", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Pistola de plasma (normal)", a: 4, i: "4+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "4+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Maza bestial", a: 4, i: "3+", d: "4/4", r: ["Brutal"] },
        { n: "Espada sierra corrompida", a: 4, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "¡Al ataque!",
          t: "GAMBITO ESTRATÉGICO si este agente no tiene ninguna de tus fichas de furia asesina. Elige un agente EXPOLIAGOR IMPÍO amigo a 6” o menos de este agente y visible para él. Ese agente elegido y cada otro agente EXPOLIAGOR IMPÍO amigo a 2” o menos de este agente y visible para él pueden realizar, inmediatamente, una acción libre de Correr en el orden que elijas.",
        },
      ],
    },
    {
      id: "pena-de-muerte",
      name: "Expoliagor Pena de Muerte",
      type: "PENA DE MUERTE",
      img: "imagenes/expoliagores-img/expoliagor-pena-de-muerte.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "PENA DE MUERTE"],
      w: [{ n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Maza bestial", a: 4, i: "3+", d: "4/4", r: ["Brutal"] }],
      ru: [
        {
          n: "Portaicono",
          t: "Este agente no se ve afectado por el punto sobre control de marcadores de la regla de facción Furia asesina. Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuera 1 mayor. Esto no es un cambio a su atributo LPA, de modo que cualquier cambio será acumulable con esto.",
        },
        {
          n: "Gong de guerra",
          t: "Siempre que un dado de ataque vaya a infligir Daño crítico a un agente EXPOLIAGOR IMPÍO amigo a 3\" o menos de este agente, si este agente no tiene una de tus fichas de Furia asesina, puedes decidir que ese dado de ataque inflija Daño normal en su lugar.",
        },
        {
          n: "Tañido de Gong (1PA)",
          t: "Hasta el inicio de la siguiente activación de este agente o hasta que este agente sea incapacitado (lo que ocurra antes), siempre que un agente dispare contra este agente, mejora en 1 el atributo Salvación de este agente.",
          isAct: true,
        },
      ],
    },
    {
      id: "flujogrey",
      name: "Expoliagor Flujogrey",
      type: "FLUJOGREY",
      img: "imagenes/expoliagores-img/expoliagor-flujogrey.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "FLUJOGREY"],
      w: [{ n: "Cuchillas triples", a: 4, i: "3+", d: "4/5", r: ["Incesante"] }],
      ru: [
        {
          n: "Filos giratorios",
          t: "Cuando este agente combata o contraataque, si no tiene una de tus fichas de Furia asesina, puedes resolver uno de tus éxitos antes del orden normal. Si lo haces, ese éxito debe usarse para bloquear.",
        },
        {
          n: "Torbellino de Cuchillas (2PA)",
          t: "Realiza una acción libre de Reposicionarse con este agente. Durante esa acción, puede moverse 2\" adicionales, y puede mover a través de la zona de control de agentes enemigos (pero no puede empezar ni terminar el movimiento en ella). Inflige 1D3+1 daños a cada agente enemigo por cuya zona de control haya movido (tira por separado por cada uno tras mover, en el orden en que haya movido por su zona de control). Este agente no puede realizar esta acción si tiene una orden de ocultarse.",
          isAct: true,
        },
      ],
    },
    {
      id: "portalacras",
      name: "Expoliagor Portalacras",
      type: "PORTALACRAS",
      img: "imagenes/expoliagores-img/expoliagor-portalacras.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "PORTALACRAS"],
      w: [{ n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Puño biónico", a: 4, i: "3+", d: "4/5", r: ["Brutal"] }],
      ru: [
        { n: "Astuto", t: "Al final de la activación de este agente, puedes cambiar su orden." },
        {
          n: "Ataque Contundente (1PA)",
          t: "Realiza una acción libre de Combatir con este agente, y a continuación realiza una acción libre de Disparar con este agente (o viceversa). Este agente puede realizar dicha acción de Disparar aún estando en la zona de control de un agente enemigo, pero si lo hace, puede y debe tomar como blanco a un agente enemigo en su zona de control (aunque haya otros agentes amigos en la zona de control de ese agente enemigo). Solo puedes elegir una pistola automática para esa acción de Disparar.",
          isAct: true,
        },
      ],
    },
    {
      id: "cuernoentranas",
      name: "Expoliagor Cuernoentrañas",
      type: "CUERNOENTRAÑAS",
      img: "imagenes/expoliagores-img/expoliagor-cuernoentranas.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "CUERNOENTRAÑAS"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Cortacráneos", a: 4, i: "3+", d: "4/5", r: ["Letal 5+", "Cazacabezas*"] },
      ],
      ru: [
        { n: "Campeón", t: "Este agente puede realizar dos acciones de Combatir durante su activación." },
        {
          n: "Cazacabezas",
          t: "Siempre que este agente incapacite a un agente con esta arma, tira 1D3:\n• Este agente recupera un número de heridas perdidas igual al resultado (a menos que tenga una ficha de Furia asesina).\n• Hasta el final de la batalla, suma el resultado al atributo Daño crítico del cortacráneos de este agente (hasta un máximo de 8).",
        },
      ],
    },
    {
      id: "domador",
      name: "Expoliagor Domador",
      type: "DOMADOR",
      img: "imagenes/expoliagores-img/expoliagor-domador.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "DOMADOR"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Látigo de púas (disparo)", a: 4, i: "2+", d: "2/3", r: ["Alcance 3\"", "Aturdidora", "Letal 4+"] },
        { n: "Látigo de púas (combate)", a: 4, i: "3+", d: "2/3", r: ["Choque", "Letal 4+"] },
      ],
      ru: [
        {
          n: "A latigazos",
          t: "Siempre que un agente enemigo se encuentre a 3\" o menos de este agente y sea visible para él, si este agente no se encuentra en la zona de control de ningún otro agente enemigo:\n• Resta 1 al atributo Ataque de las armas de combate de ese agente enemigo (hasta un mínimo de 1).\n• Tu oponente debe gastar 1 PA adicional para que ese agente enemigo pueda realizar una acción de Retroceder.",
        },
        {
          n: "Incitar Furia (1PA)",
          t: "Elige otro agente EXPOLIAGOR IMPÍO amigo distinto (salvo CHAMÁN o CUERNOFÉRREO) a 3\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "triturador",
      name: "Expoliagor Triturador",
      type: "TRITURADOR",
      img: "imagenes/expoliagores-img/expoliagor-triturador.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "TRITURADOR"],
      w: [{ n: "Garras letales", a: 4, i: "4+", d: "4/6", r: ["Incesante", "Cazador sensorial*"] }],
      ru: [
        {
          n: "Cazador sensorial",
          t: "Siempre que este agente combata con esta arma contra un agente usado, la primera vez que golpees con un éxito crítico durante esa secuencia, puedes resolver inmediatamente otro de tus éxitos como un golpe (antes que tu oponente).",
        },
        {
          n: "Bersérker",
          t: "Este agente no puede realizar acciones de Disparar (salvo Ponerse en guardia, pero en tal caso no puede luego realizar una acción libre de Disparar durante la interrupción). Debes gastar 1 PA adicional para que este agente realice acciones de Recoger marcador y acciones de misión (salvo Abrir brecha y Operar portillo).",
        },
        {
          n: "Salvaje",
          t: "La primera vez que este agente realice una acción de Combatir durante cada una de sus activaciones, si no resulta incapacitado, puede realizar inmediatamente una acción libre de Combatir a continuación (y no hace falta que elijas al mismo agente enemigo para combatir contra él). Esto tiene preferencia sobre las restricciones de acción, y no puedes usar el ardid de tiroteo Asalto despiadado entre esas dos acciones de Combatir.",
        },
      ],
    },
    {
      id: "chaman",
      name: "Expoliagor Chamán",
      type: "CHAMÁN",
      img: "imagenes/expoliagores-img/expoliagor-chaman.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "PSÍQUICO", "CHAMÁN"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Maldición tecnológica", a: 4, i: "3+", d: "1/3", r: ["Buscadora (ligero)", "Desgarradora", "Saturación", "PSÍQUICA"] },
        { n: "Báculo de la grey", a: 4, i: "3+", d: "3/5", r: ["Choque"] },
      ],
      ru: [
        {
          n: "Rejuvenecimiento Apopléjico (1PA)",
          t: "Elige un agente EXPOLIAGOR IMPÍO amigo a 6\" o menos de este agente y visible para él que no tenga una de tus fichas de Furia asesina. Ese agente amigo recupera hasta 2D3 heridas perdidas; si ese agente ha incapacitado a un agente enemigo mientras combate o contraataca durante la batalla, en su lugar recupera 6 heridas perdidas. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Capa de Oscuridad (1PA)",
          t: "PSÍQUICA. Hasta el inicio de la siguiente activación de este agente o hasta que resulte incapacitado (lo que ocurra antes), siempre que un agente EXPOLIAGOR IMPÍO amigo sea visible para este agente, esté a 3\" o menos de él, tenga una orden de ocultarse y esté a cubierto, ese agente amigo no puede ser elegido como blanco válido, y eso tiene preferencia sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "putrecuerno",
      name: "Expoliagor Putrecuerno",
      type: "PUTRECUERNO",
      img: "imagenes/expoliagores-img/expoliagor-putrecuerno.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "PUTRECUERNO"],
      w: [{ n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Cuchilla", a: 4, i: "3+", d: "4/5", r: [] }],
      ru: [
        {
          n: "Dones tóxicos",
          t: "Puedes ignorar cualquier cambio al atributo LPA de este agente, y además no se ve afectado por la regla de armas Choque de los agentes enemigos. Siempre que un dado de ataque inflija Daño normal de 3 o más a este agente, tira 1D6: con 5+, resta 1 a ese daño infligido.",
        },
        {
          n: "Bomba de viruelas",
          t: "Este agente puede usar granadas aturdidoras (ver equipo universal). Hacer esto no cuenta de cara a los usos limitados que tengas (es decir, si también seleccionas esas granadas como equipo para otros agentes). Siempre que un agente enemigo hace un chequeo de aturdimiento como resultado de que este agente realice una acción de Granada aturdidora, si el resultado es 3+, inflige también tanto daño a ese agente enemigo como la mitad del resultado del D6 (redondeando al alza).",
        },
      ],
    },
    {
      id: "vandalo",
      name: "Expoliagor Vándalo",
      type: "VÁNDALO",
      img: "imagenes/expoliagores-img/expoliagor-vandalo.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "VÁNDALO"],
      w: [{ n: "Aplastacuerpos", a: 4, i: "4+", d: "5/5", r: ["Brutal", "Golpes demoledores*"] }],
      ru: [
        { n: "Golpes demoledores", t: "Cuando este agente combate, esta arma tiene la regla de armas Incesante." },
        {
          n: "Golpe Circular (1PA)",
          t: "Inflige 1D3+1 daños a cada otro agente a 2\" o menos de este agente y visible para él. Este agente no puede realizar esta acción si tiene una orden de ocultarse.",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Expoliagor Combatiente",
      type: "COMBATIENTE",
      img: "imagenes/expoliagores-img/expoliagor-combatiente.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["EXPOLIAGOR IMPÍO", "CAOS", "COMBATIENTE"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Maza bestial", a: 4, i: "3+", d: "4/4", r: ["Brutal"] },
        { n: "Cuchilla", a: 4, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Furia del guerrero",
          t: "Mientras este agente tenga una de tus fichas de Furia asesina, no puede estar lesionado. Esto tiene preferencia sobre las reglas normales de Furia asesina.",
        },
      ],
    },
  ],
  fr: {
    name: "Furia asesina",
    type: "REGLA DE FACCIÓN",
    text: "Siempre que un agente EXPOLIAGOR IMPÍO amigo que no tenga una de tus fichas de Furia asesina vaya a quedar incapacitado durante la batalla, no queda incapacitado y gana una de tus fichas de Furia asesina. Todos los dados de ataque restantes se descartan (incluyendo los tuyos si este agente está combatiendo o contraatacando). Si tiene una orden de ocultarse, cámbiala por trabarse. Siempre que un agente EXPOLIAGOR IMPÍO amigo tenga una de tus fichas de Furia asesina:\n• Solo queda incapacitado tal como se describe en el reverso.\n• No puede tener una orden de ocultarse.\n• Está lesionado.\n• No puede realizar la acción de Recoger marcador, acciones únicas (salvo Golpe de barrido, ver VÁNDALO) ni acciones de misión (salvo Abrir brecha y Operar portillo).\n• A efectos de determinar el control de marcadores y las áreas de la zona de aniquilación, su atributo LPA se considera 1. Esto tiene preferencia sobre cualquier cambio al atributo.",
    orders: [],
  },
  frs: [
    {
      name: "Furia asesina",
      text: "Siempre que un agente EXPOLIAGOR IMPÍO amigo que no tenga una de tus fichas de Furia asesina vaya a quedar incapacitado durante la batalla, no queda incapacitado y gana una de tus fichas de Furia asesina. Todos los dados de ataque restantes se descartan (incluyendo los tuyos si este agente está combatiendo o contraatacando). Si tiene una orden de ocultarse, cámbiala por trabarse. Siempre que un agente EXPOLIAGOR IMPÍO amigo tenga una de tus fichas de Furia asesina:\n• Solo queda incapacitado tal como se describe en el reverso.\n• No puede tener una orden de ocultarse.\n• Está lesionado.\n• No puede realizar la acción de Recoger marcador, acciones únicas (salvo Golpe de barrido, ver VÁNDALO) ni acciones de misión (salvo Abrir brecha y Operar portillo).\n• A efectos de determinar el control de marcadores y las áreas de la zona de aniquilación, su atributo LPA se considera 1. Esto tiene preferencia sobre cualquier cambio al atributo.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Disparos desgarradores",
        t: "Siempre que un agente EXPOLIAGOR IMPÍO amigo dispare contra un agente enemigo que ha sido disparado por un agente EXPOLIAGOR IMPÍO amigo distinto durante este punto de inflexión, las armas a distancia de ese primer agente amigo tienen la regla de armas Incesante; si más de un agente EXPOLIAGOR IMPÍO amigo distinto ha disparado contra el agente enemigo durante este punto de inflexión, las armas a distancia de ese primer agente amigo tienen la regla de armas Implacable en su lugar.",
      },
      {
        n: "Determinación temeraria",
        t: "Siempre que un agente enemigo dispare a un agente EXPOLIAGOR IMPÍO amigo usado, si no puedes guardar ninguna salvación por cobertura, puedes guardar uno de tus dados de defensa como éxito normal sin tirarlo.",
      },
      {
        n: "Temperamento violento",
        t: "Cuando un agente EXPOLIAGOR IMPÍO amigo combata o contraataque, tras tirar tus dados de ataque, puedes usar esta regla. Si lo haces, debes repetir todos tus dados de ataque (no puedes repetir solo algunos).",
      },
      {
        n: "Emboscada",
        t: "Siempre que un agente EXPOLIAGOR IMPÍO amigo sea activado, si su orden se cambia de ocultarse a trabarse, está emboscado durante esa activación. Siempre que un agente EXPOLIAGOR IMPÍO amigo emboscado combata, puedes guardar uno de tus éxitos normales como éxito crítico en su lugar. Ten en cuenta que un agente que tenga una de tus fichas de Furia asesina no puede emboscar.",
      },
    ],
    f: [
      {
        n: "Furia animal",
        t: "Usa este ardid de tiroteo cuando un agente EXPOLIAGOR IMPÍO amigo combate o contraataca y golpeas con un éxito crítico. Inflige 1 daño adicional con ese golpe.",
      },
      {
        n: "Impulso sangriento",
        t: "Usa este ardid de tiroteo durante la activación de un agente EXPOLIAGOR IMPÍO amigo, cuando incapacite a un agente enemigo en su zona de control. Elige otro agente EXPOLIAGOR IMPÍO amigo apostado a 3\" o menos del agente enemigo incapacitado y visible para él. Cuando ese primer agente amigo quede usado, puedes activar ese otro agente amigo antes que active tu oponente, cuando este segundo agente amigo quede usado, tu oponente puede activar normalmente.",
      },
      {
        n: "Asalto despiadado",
        t: "Usa este ardid de tiroteo después de que un agente EXPOLIAGOR IMPÍO amigo realice una acción de Combatir, si ya no se encuentra en la zona de control de agentes enemigos. Ese agente amigo puede realizar inmediatamente una acción libre de Cargar (incluso aunque ya haya realizado una acción de Cargar durante esa activación), pero no puede moverse más de 3\" durante esa acción.",
      },
      {
        n: "Rabia salvaje",
        t: "Usa este ardid de tiroteo cuando un agente EXPOLIAGOR IMPÍO amigo sea activado. Hasta el final de la activación de ese agente, suma 1\" a su atributo Movimiento.",
      },
    ],
  },
  eq: [
    {
      n: "Sello del caos",
      t: "Una vez por punto de inflexión, cuando un agente dispare contra un agente EXPOLIAGOR IMPÍO amigo, al inicio del paso de Tirar dados de defensa, puedes usar esta regla. Si lo haces, empeora en 1 la x de la regla de armas Penetración (si la hay) hasta el final de esa secuencia. Eso significa que Penetración 1 se ignoraría.",
    },
    {
      n: "Pintura de guerra",
      t: "Puedes ignorar cualquier cambio al atributo Movimiento de agentes EXPOLIAGOR IMPÍO amigos debido a estar lesionados.",
    },
    { n: "Adornos de bronce", t: "Una vez por batalla, puedes usar los ardides de tiroteo Furia animal y Rabia salvaje por 0PM cada uno." },
    {
      n: "Marcas sangrantes",
      t: "Una vez por punto de inflexión, cuando un agente EXPOLIAGOR IMPÍO amigo combata o contraataque, puedes usar esta regla. Si lo haces, inflige 1 daño a ese agente amigo y repite uno de tus dados de ataque. Si el resultado es un fallo, inflige 1 año adicional a ese agente amigo.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Octubre 2026",
      ee: [
        {
          s: "Reglas de facción, furia asesina",
          t: "Cambia el cuarto punto del primer grupo de puntos por: “• \u0007No puede realizar la acción Recoger marcador, acciones únicas (salvo Golpe de barrido, ver VÁNDALO) ni acciones de misión (salvo Abrir brecha y Operar portillo)”.",
        },
        {
          s: "Agente triturador, regla bersérker",
          t: "Cambia la última frase a: \"Debes gastar 1 PA adicional para que este agente realice la acción de Recoger marcador o acciones de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        {
          s: "Agente pena de muerte, acción tañido de gong",
          t: "Eliminada parte del efecto: \"[...] siempre que un agente dispare contra este agente, mejora en 1 el atributo Salvación de este agente e ignora la regla de arma Penetración\".",
        },
        { s: "Agentes portalacras y triturador", t: "Cambia su atributo Heridas a “10”." },
        { s: "Agente domador, acción incitar furia", t: "Elimina la clave: \"APOYO.\"" },
        {
          s: "Agente cuernoférreo, regla ¡al ataque!",
          t: "Cambia la primera frase a: “GAMBITO ESTRATÉGICO si este agente no tiene ninguna de tus fichas de Furia asesina”.",
        },
        { s: "Agente triturador, perfil de arma garras letales", t: "Cambia su atributo Impactar a “4+”." },
        {
          s: "Agente chamán, acción capa de oscuridad",
          t: "Cambia las partes relevantes de la segunda frase del efecto por: “[...] siempre que un agente amigo EXPOLIAGOR IMPÍO esté a 3\" o menos de este agente, sea visible para él, tenga una orden de Ocultarse, y esté a cubierto, ese agente amigo no puede elegirse como blanco válido, teniendo esto preferencia sobre todas las demás reglas (p. ej., Buscadora, Terreno aventajado) salvo estar a 2\" o menos”.",
        },
        { s: "Agente chamán, arma maldición tecnológica", t: "“Regla de arma “Buscadora” cambiada a “Buscadora (Ligero)\"." },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Reglas de facción, furia asesina",
          t: "Cambia el cuarto punto del primer grupo de puntos por: “No puede realizar la acción Recoger marcador, acciones únicas (salvo Golpe de barrido, ver VÁNDALO) ni acciones de misión (salvo Operar portillo)”. Cambia el quinto punto del primer grupo de puntos por: \"A efectos de determinar el control de marcadores y áreas de la zona de aniquilación, su atributo LPA se considera 1. Esto tiene preferencia sobre cualquier cambio al atributo\". Cambia el primer punto del segundo grupo de puntos por: “Su activación o reacción termina”. Añadido un nuevo punto al segundo grupo de puntos: \"• \u0007Un agente enemigo que está disparando le inflige daño normal de 2 o más dados de ataque.\"",
        },
        {
          s: "Ardides de estrategia, emboscada",
          t: "Cambia la segunda frase a: “Siempre que un agente EXPOLIAGOR IMPÍO amigo que esté emboscando combata, puedes guardar 1 de tus fallos como éxito normal en lugar de descartarlo, o puedes guardar 1 de tus éxitos normales como éxito crítico”.",
        },
        {
          s: "Ardides de estrategia, determinación temeraria",
          t: "Cambia a: \"Siempre que un agente enemigo dispare contra un agente EXPOLIAGOR IMPÍO amigo usado, si no puedes guardar salvaciones por cobertura, puedes guardar 1 de tus dados de defensa como un éxito normal sin necesidad de lanzarlo (además de la salvación por cobertura, si la hubiera)\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Buscar y destruir"],
    required: [
      {
        type: "CUERNOFÉRREO",
        count: 1,
        loadouts: [
          { label: "Pistola corrompida; espada sierra corrompida", w: [{ n: "Pistola corrompida" }, { n: "Espada sierra corrompida" }] },
          { label: "Pistola de plasma; maza bestial", w: [{ n: "Pistola de plasma" }, { n: "Maza bestial" }] },
        ],
      },
    ],
    pool: {
      slots: 9,
      note: "Salvo Combatientes, cada agente solo una vez.",
      entries: [
        { type: "PENA DE MUERTE", max: 1 },
        { type: "FLUJOGREY", max: 1 },
        { type: "PORTALACRAS", max: 1 },
        { type: "CUERNOENTRAÑAS", max: 1 },
        { type: "DOMADOR", max: 1 },
        { type: "TRITURADOR", max: 1 },
        { type: "CHAMÁN", max: 1 },
        { type: "PUTRECUERNO", max: 1 },
        { type: "VÁNDALO", max: 1 },
        { type: "COMBATIENTE", max: null, key: "comb-maza", label: "Combatiente · maza bestial" },
        { type: "COMBATIENTE", max: null, key: "comb-cuchilla", label: "Combatiente · cuchilla" },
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

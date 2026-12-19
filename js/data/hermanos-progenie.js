// ============================================================
//  data/hermanos-progenie.js — Hermanos de Progenie
//  Generado desde el PDF oficial: Brood Brothers (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['hermanos-progenie'] = {
  id: "hermanos-progenie",
  name: "Hermanos de Progenie",
  subfaction: "Culto Genestealer",
  icon: "🧬",
  img: "imagenes/hermanos-progenie.webp",
  desc: "Guardias Imperiales corrompidos por el Culto Genestealer, apoyados por su conciliábulo.",
  tags: ["Culto Genestealer", "Infiltración", "Seguridad"],
  version: "Noviembre 2026",
  source: "Brood Brothers (dic. 2026)",
  ops: [
    {
      id: "comandante",
      name: "Comandante Hermano de Progenie",
      type: "COMANDANTE",
      img: "imagenes/hermanos-progenie-img/comandante-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "LÍDER", "COMANDANTE"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Rifle automático de tambor", a: 4, i: "3+", d: "2/3", r: ["Incesante"] },
        { n: "Pistola láser", a: 4, i: "3+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Bayoneta", a: 3, i: "3+", d: "2/3", r: [] },
        { n: "Espada sierra y garra", a: 4, i: "3+", d: "4/5", r: ["Desgarradora", "Equilibrada"] },
        { n: "Arma de energía y garra", a: 4, i: "3+", d: "4/6", r: ["Equilibrada", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Coordinar",
          t: "GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación. Elige un agente enemigo para que gane una de tus fichas de Fuego cruzado.",
        },
      ],
    },
    {
      id: "agitador",
      name: "Agitador Hermano de Progenie",
      type: "AGITADOR",
      img: "imagenes/hermanos-progenie-img/agitador-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "AGITADOR"],
      w: [{ n: "Mazo de choque", a: 4, i: "4+", d: "4/4", r: ["Choque"] }],
      ru: [
        {
          n: "Devoto",
          t: "Una vez por punto de inflexión, cuando este agente combata o contraataque, en el pase de Resolver dados de ataque puedes ignorar el daño que le haya infligido un éxito normal.",
        },
        {
          n: "Emisor psirena",
          t: "Cuando un agente HERMANO DE PROGENIE amigo dispare, combata o contrataque contra un agente enemigo a 6\" o menos de este agente, puedes repetir uno de tus dados de ataque.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador Hermano de Progenie",
      type: "TIRADOR",
      img: "imagenes/hermanos-progenie-img/tirador-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "TIRADOR"],
      w: [
        { n: "Lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 8\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Lanzagranadas (frag)", a: 4, i: "4+", d: "2/4", r: ["Área 2\""] },
        { n: "Lanzagranadas (perforante)", a: 4, i: "4+", d: "4/5", r: ["Penetración 1"] },
        { n: "Rifle de fusión", a: 4, i: "4+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "4+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "4+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "portaicono",
      name: "Portaicono Hermano de Progenie",
      type: "PORTAICONO",
      img: "imagenes/hermanos-progenie-img/portaicono-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "PORTAICONO"],
      w: [{ n: "Cuchillo grande", a: 4, i: "4+", d: "3/5", r: [] }],
      ru: [
        {
          n: "Icono del culto",
          t: "Al determinar el control de un marcador a 4\" o menos de este agente, trata el atributo LPA total de los agentes HERMANO DE PROGENIE amigos que lo disputen como si fuera 1 punto mayor si al menos un agente HERMANO DE PROGENIE amigo disputa ese marcador. Ten en cuenta que esto no es un cambio al atributo LPA, de modo que cualquier cambio es acumulativo con esto.",
        },
        {
          n: "Devoción de la Mente progenie",
          t: "Una vez por punto de inflexión, cuando un agente GUARDIA DE PROGENIE HERMANO DE PROGENIE amigo apostado quede incapacitado siendo visible para este agente y a 6\" o menos de él, puedes usar esta regla. Si lo haces, antes de que ese agente sea retirado de la zona de aniquilación, puede realizar una acción de 1PA gratis (salvo Combatir y Explosivos), y puedes cambiar su orden para hacerlo. A continuación, es retirado de la zona de aniquilación de la manera normal. No puedes usar esta regla y la regla ¡Sanitario! (consulta la targeta de datos MÉDICO) en el mismo agente al mismo tiempo.",
        },
      ],
    },
    {
      id: "navajero",
      name: "Navajero Hermano de Progenie",
      type: "NAVAJERO",
      img: "imagenes/hermanos-progenie-img/navajero-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "NAVAJERO"],
      w: [{ n: "Cuchillos de combate envenenados", a: 4, i: "3+", d: "3/4", r: ["Incesante", "Letal 5+"] }],
      ru: [
        { n: "Asesino", t: "Este agente puede realizar una acción de Cargar aún teniendo una orden de ocultarse." },
        {
          n: "Contrataaque",
          t: "Cuando este agente combate o contraataca, siempre que tu oponente resuelva un éxito normal, inflige 1 daño al agente enemigo en esa secuencia.",
        },
      ],
    },
    {
      id: "medico",
      name: "Médico Hermano de Progenie",
      type: "MÉDICO",
      img: "imagenes/hermanos-progenie-img/medico-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "MÉDICO"],
      w: [
        { n: "Rifle láser", a: 4, i: "4+", d: "2/3", r: [] },
        { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] },
        { n: "Inyectagenes", a: 1, i: "4+", d: "5/7", r: ["Letal 5+", "Limitada 1"] },
      ],
      ru: [
        {
          n: "¡Sanitario!",
          t: "La primera vez durante cada punto de inflexión que otro agente HERMANO DE PROGENIE amigo (salvo PATRIARCA) vaya a resultar incapacitado mientras es visible para este agente y se encuentra a 3\" o menos de él, puedes usar esta regla, siempre y cuando ni este ni el otro agente se encuentren en la zona de control de un agente enemigo. Si lo haces, ese agente amigo no queda incapacitado y le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede realizar inmediatamente una acción libre de Correr, pero debe terminar el movimiento dentro de la zona de control de este agente. Resta 1 a los atributos LPA de este y ese agente hasta el final de sus respectivas siguientes activaciones, y si esta regla se usó durante la activación de ese agente amigo, dicha activación finaliza. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario.",
        },
        {
          n: "Botiquín (1PA)",
          t: "Elige un agente HERMANO DE PROGENIE amigo (salvo PATRIARCA) en la zona de control de este agente para que recupere hasta 2D3 heridas perdidas. No puede ser un agente en el que se haya usado la regla ¡Sanitario! durante este punto de inflexión. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "zapador",
      name: "Zapador Hermano de Progenie",
      type: "ZAPADOR",
      img: "imagenes/hermanos-progenie-img/zapador-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "ZAPADOR"],
      w: [
        {
          n: "Carga de demolición",
          a: 4,
          i: "3+",
          d: "4/6",
          r: ["Alcance 3\"", "Área 2\"", "Limitada 1", "Penetración 1", "Pesada (solo Reposicionarse)", "Saturación"],
        },
        { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Desafío final",
          t: "Si este agente queda incapacitado, puede realizar una acción única libre de Explosivos antes de ser retirado de la zona de aniquilación.",
        },
        {
          n: "Granadero",
          t: "Este agente puede usar granadas frag y perforantes (ver equipo universal). Hacer esto no cuenta de cara a los usos limitados que tengas (es decir, si también seleccionas esas granadas como equipo para otros agentes). Cuando hace tal cosa, mejora en 1 el atributo Impactar de esa arma.",
        },
        {
          n: "Explosivos (1PA)",
          t: "La primera vez que este agente realice esta acción durante la batalla, coloca tu marcador de Explosivos en su zona de control. La segunda vez que este agente realice esta acción durante la batalla, inflige 2D6 daños a cada agente a 2\" o menos de ese marcador (tira por separado para cada uno), a menos que haya terreno Pesado completamente interpuesto entre ese agente y ese marcador. Este agente no puede realizar esta acción más de dos veces por batalla, si está en la zona de control de un agente enemigo, o durante la misma activación en la que ha realizado una acción de Cargar, Correr o Retroceder (o viceversa).",
          isAct: true,
        },
      ],
    },
    {
      id: "francotirador",
      name: "Francotirador Hermano de Progenie",
      type: "FRANCOTIRADOR",
      img: "imagenes/hermanos-progenie-img/francotirador-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "FRANCOTIRADOR"],
      w: [
        { n: "Rifle de francotirador (oculto)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada", "Silenciosa", "Posición oculta*"] },
        { n: "Rifle de francotirador (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [{ n: "Posición oculta", t: "Este agente solo puede usar esta arma la primera vez que realiza una acción de Disparar durante la batalla." }],
    },
    {
      id: "soldado",
      name: "Soldado Hermano de Progenie",
      type: "SOLDADO",
      img: "imagenes/hermanos-progenie-img/soldado-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "SOLDADO"],
      w: [{ n: "Rifle láser", a: 4, i: "4+", d: "2/3", r: [] }, { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Activación en grupo",
          t: "Cuando este agente haya sido usado, a continuación debes activar a otro agente SOLDADO HERMANO DE PROGENIE amigo apostado (si puedes) antes de que tu oponente active. Una vez que ese otro agente sea usado, tu oponente activa de manera normal (en otras palabras, con esta regla no puedes activar más de dos agentes sucesivos).",
        },
      ],
    },
    {
      id: "veterano",
      name: "Veterano Hermano de Progenie",
      type: "VETERANO",
      img: "imagenes/hermanos-progenie-img/veterano-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "VETERANO"],
      w: [
        { n: "Escopeta de combate (corto alcance)", a: 4, i: "3+", d: "4/4", r: ["Alcance 6\""] },
        { n: "Escopeta de combate (largo alcance)", a: 4, i: "5+", d: "2/2", r: [] },
        { n: "Bayoneta y garra", a: 3, i: "4+", d: "2/3", r: ["Equilibrada"] },
      ],
      ru: [
        { n: "Resistente", t: "El Daño normal de 3 o más inflige 1 daño menos a este agente." },
        {
          n: "Escolta",
          t: "Puedes usar el ardid de tiroteo Lealtad incuestionable por 0PM si este agente es el agente GUARDIA DE PROGENIE amigo especificado.",
        },
      ],
    },
    {
      id: "vocooperador",
      name: "Vocooperador Hermano de Progenie",
      type: "VOCOOPERADOR",
      img: "imagenes/hermanos-progenie-img/vocooperador-hermano-de-progenie.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["HERMANO DE PROGENIE", "CULTO GENESTEALER", "GUARDIA DE PROGENIE", "VOCOOPERADOR"],
      w: [{ n: "Rifle láser", a: 4, i: "4+", d: "2/3", r: [] }, { n: "Bayoneta", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Señal (1PA)",
          t: "APOYO. Elige un agente GUARDIA DE PROGENIE HERMANO DE PROGENIE amigo distinto a 6\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo. INTERFERIR COMUNICACIONES 1/2PA Elige un agente enemigo apostado que sea un blanco válido para este agente, o bien que sea visible para este agente si gastas 1 PA adicional. Tira 1D6. Hasta el final del punto de inflexión, dicho agente enemigo no podrá ser activado ni realizar acciones hasta que sea el último agente enemigo en ser activado, o hasta que tu oponente haya la activación de tantos agentes enemigos después de esta acción como el resultado del D6 (lo que ocurra antes). Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, ni más de una vez por punto de inflexión.",
          isAct: true,
        },
      ],
    },
    {
      id: "magus",
      name: "Magus",
      type: "MAGUS",
      img: "imagenes/hermanos-progenie-img/magus.webp",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 9 },
      kw: ["HERMANO DE PROGENIE", "CULTO GENESTEALER", "CONCILIÁBULO", "PSÍQUICO", "LÍDER", "MAGUS"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Biodaga", a: 2, i: "4+", d: "3/6", r: ["Letal 4+"] },
        { n: "Bastón de psicofuerza", a: 4, i: "4+", d: "4/6", r: ["PSÍQUICA", "Choque"] },
      ],
      ru: [
        {
          n: "Líder espiritual",
          t: "GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación. Elige una de las siguientes para que los agentes HERMANO DE PROGENIE amigos la tengan hasta el final del punto de inflexión o hasta que este agente sea incapacitado (lo que ocurra antes):\n• Puedes ignorar algunos o todos los cambios a los atributos de los agentes HERMANO DE PROGENIE amigos por estar lesionados (incluyendo los atributos de sus armas).\n• Puedes ignorar algunos o todos los cambios a los atributos LPA de los agentes HERMANO DE PROGENIE amigos.",
        },
        {
          n: "Sobrecarga Telepática (1PA)",
          t: "PSÍQUICA. Elige 1 agente enemigo que sea un blanco válido para este agente. Hasta el final de la siguiente activación de ese agente, resta 1 a su atributo LPA. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Masacre Mental (1PA)",
          t: "PSÍQUICA. Elige un agente enemigo que sea un blanco válido para este agente. Inflígele 2 daños, o 4 daños en lugar de eso si se encuentra a 6\" o menos de este agente. A continuación tira 1D6: si el resultado es mayor que el atributo LPA de ese agente enemigo, inflígele 2 daños adicionales, o 4 daños en lugar de eso si se encuentra a 6\" o menos de este agente. Sigue tirando 1D6 de este modo hasta que saques un resultado igual o menor que el atributo LPA del agente enemigo, este quede incapacitado, o le inflijas 8 daños durante esta acción. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "patriarca",
      name: "Patriarca",
      type: "PATRIARCA",
      img: "imagenes/hermanos-progenie-img/patriarca.webp",
      s: { lpa: 4, mov: "6\"", salv: "4+", h: 21 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "CONCILIÁBULO", "PSÍQUICO", "LÍDER", "PATRIARCA"],
      w: [{ n: "Garras", a: 5, i: "3+", d: "5/6", r: ["Desgarradora", "Implacable"] }],
      ru: [
        {
          n: "Depredador Alfa",
          t: "Cuando un agente dispare contra este agente, ignora la regla de arma Penetración. Puedes activar a este agente dos veces durante el punto de inflexión siempre y cuando tenga PA para gastar (se mantiene apostado mientras siga pudiendo ser activado una segunda vez). En cada punto de inflexión, no puede mover más de 9\" y tú no puedes gastar más de 4PA en total por él.",
        },
        {
          n: "Monstruo",
          t: "Este agente no puede usar armas que no figuren en su tarjeta de datos ni realizar acciones únicas (salvo Fundirse en la sombra y Control mental). Cuando tu oponente elige un blanco válido, si este agente tiene una orden de ocultarse no se considera a cubierto debido a terreno Ligero. Esto puede permitir que sea tomado como blanco (si es visible), pero no le niega la salvación por cobertura de que disponga.",
        },
        {
          n: "Fundirse en la Sombra (1PA)",
          t: "Cambia la orden de este agente. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Control Mental (2PA)",
          t: "PSÍQUICA. Elige un agente enemigo a 2\" o menos de este agente y visible para él. Ambos jugadores tiran 1D6 y le suman al total el atributo LPA de sus respectivos agentes. Si tu total es mayor que el de tu oponente, puedes resolver el segundo efecto de esta acción. Hasta el final de la activación, ese agente enemigo es un agente amigo (y un agente enemigo para tu oponente). Puedes cambiar su orden y realizar inmediatamente una acción libre con él. No puede realizar una acción en la que se mueva que no sea Correr (en cuyo caso debes especificar a tu oponente la localización a la que debe mover al agente). Solo puedes resolver el segundo efecto de esta acción una vez por batalla. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, a menos que solo tenga a un agente enemigo en su zona de control y lo elija a él para esta acción.",
          isAct: true,
        },
      ],
    },
    {
      id: "familiar-psiquico",
      name: "Familiar Psíquico",
      type: "FAMILIAR PSÍQUICO",
      img: "imagenes/hermanos-progenie-img/familiar-psiquico.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 3 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "FAMILIAR PSÍQUICO"],
      w: [{ n: "Garras", a: 3, i: "4+", d: "2/3", r: ["Desgarradora"] }],
      ru: [
        {
          n: "Activación en grupo",
          t: "Cuando este agente haya sido usado, a continuación debes activar a otro agente FAMILIAR PSÍQUICO HERMANO DE PROGENIE amigo apostado (si puedes) antes de que tu oponente active. Una vez que ese otro agente sea usado, tu oponente activa de manera normal.",
        },
        {
          n: "Pequeño",
          t: "Este agente no puede usar armas que no figuren en su tarjeta de datos, ni realizar acciones únicas. Siempre que este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre toda otra regla (p. ej. Buscadora, Terreno aventajado) salvo estar a 2\" o menos. Este agente puede realizar la acción Retroceder por 1 PA menos.",
        },
        {
          n: "Elusivo",
          t: "Este agente puede realizar acciones de misión aún estando en la zona de control de un agente enemigo (con preferencia sobre las condiciones normales de esas acciones). Puede moverse a través de agentes enemigos, mover dentro de su zona de control, y durante la acción de Cargar puede salir de su zona de control (pero debe terminar el movimiento siguiendo todos los requisitos para dicho movimiento).",
        },
      ],
    },
    {
      id: "primus",
      name: "Primus",
      type: "PRIMUS",
      img: "imagenes/hermanos-progenie-img/primus.webp",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 9 },
      kw: ["HERMANO DE PROGENIE", "TIRÁNIDO", "CULTO GENESTEALER", "CONCILIÁBULO", "LÍDER", "PRIMUS"],
      w: [
        { n: "Pistola de agujas con mirilla (largo alcance)", a: 4, i: "3+", d: "2/4", r: ["Silenciosa"] },
        { n: "Pistola de agujas con mirilla (corto alcance)", a: 4, i: "3+", d: "2/4", r: ["Alcance 8\"", "Letal 5+", "Silenciosa"] },
        { n: "Espada ósea e inyector de toxinas", a: 5, i: "3+", d: "4/5", r: ["Desgarradora", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Puño del Patriarca",
          t: "Este agente puede realizar o bien dos acciones de Combatir o bien dos acciones de Disparar durante su activación.",
        },
        {
          n: "Cerebro",
          t: "Una vez por punto de inflexión, tras tirar para determinar la iniciativa, si este agente está en la zona de aniquilación puedes elegir una de las siguientes opciones (solo puedes elegir cada opción una vez por batalla):\n• Sumar 1 al resultado de tu tirada.\n• Si no tuviste la iniciativa en el punto de inflexión anterior, repetir tu tirada.",
        },
        {
          n: "Conspirar (1PA)",
          t: "Ganas 1PM. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, ni más de una vez por punto de inflexión.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Fuego cruzado",
    type: "REGLA DE FACCIÓN",
    text: "Cuando un agente HERMANO DE PROGENIE amigo dispara o combate contra un agente enemigo, tras resolver todos tus dados de ataque, si ese agente enemigo no está incapacitado gana una de tus fichas de Fuego cruzado. Cuando un agente HERMANO DE PROGENIE amigo dispara, combate o contraataca contra un agente enemigo que tenga alguna de tus fichas de Fuego cruzado, puedes retirar una o más de esas fichas. Por cada vez que lo hagas, puedes repetir uno de tus dados de ataque.",
    orders: [],
  },
  frs: [
    {
      name: "Fuego cruzado",
      text: "Cuando un agente HERMANO DE PROGENIE amigo dispara o combate contra un agente enemigo, tras resolver todos tus dados de ataque, si ese agente enemigo no está incapacitado gana una de tus fichas de Fuego cruzado. Cuando un agente HERMANO DE PROGENIE amigo dispara, combate o contraataca contra un agente enemigo que tenga alguna de tus fichas de Fuego cruzado, puedes retirar una o más de esas fichas. Por cada vez que lo hagas, puedes repetir uno de tus dados de ataque.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Empotrado",
        t: "Cuando un agente enemigo dispara contra un agente HERMANO DE PROGENIE amigo, si puedes guardar salvaciones por cobertura debido a terreno Pesado, puedes guardar una salvación por cobertura adicional.",
      },
      {
        n: "Devoción hacia el culto",
        t: "Cuando un agente HERMANO DE PROGENIE amigo (salvo PATRIARCA) quede incapacitado al combatir o contraatacar, si tienes algún éxito sin resolver, puedes tirar 1D6: si el resultado es un éxito como si fuera el paso de Tirar dados de ataque de esa secuencia (es decir, usando la misma arma, pero sin repeticiones), puedes golpear al agente enemigo en esa secuencia con uno de tus éxitos normales sin resolver, o con cualquiera de tus éxitos en lugar de eso si el resultado del D6 es un éxito crítico. En cualquier caso, tras eso el agente amigo en cuestión es retirado de la zona de aniquilación.",
      },
      {
        n: "Penetrante",
        t: "Durante la activación de cada agente HERMANO DE PROGENIE amigo, puedes ignorar la primera distancia vertical de 2\" que recorra trepando.",
      },
      {
        n: "Revuelta",
        t: "La primera vez que cada agente HERMANO DE PROGENIE amigo realice una acción de Disparar o Combatir durante cada una de sus activaciones, si su orden ha cambiado de ocultarse a trabarse al inicio de la activación, el agente enemigo elegido para combatir contra él o tomado como blanco válido gana una de tus fichas de Fuego cruzado al ser elegido (en lugar de después de resolver tus dados de ataque). Este ardid no tiene efecto si ese agente amigo ha sido activado estando en la zona de control de un agente enemigo. Ten en cuenta que este ardid no puede tener efecto más de una vez por activación (no puedes usarlo durante acciones de Disparar y de Combatir en la misma activación).",
      },
    ],
    f: [
      {
        n: "Lealtad incuestionable",
        t: "Usa este ardid de tiroteo cuando un agente LÍDER HERMANO DE PROGENIE amigo sea elegido como el blanco válido de una acción de Disparar o para combatir contra él durante una acción de Combatir. Elige otro agente GUARDIA DE PROGENIE HERMANO DE PROGENIE amigo (salvo LÍDER) a 3\" o menos de ese agente LÍDER y visible para él, para que sea el blanco válido o para combatir en su lugar (lo que sea apropiado), aunque normalmente no fuese un blanco válido para ello. Si se trata de una acción de Combatir, trata a ese otro agente como si estuviera en la zona de control del agente combatiente mientras dure esa acción. Si es la acción de Disparar, ese otro agente solo está en cobertura u ofuscado si el blanco original lo estaba. Este ardid no tiene efecto si es una acción de Disparar y el arma a distancia tiene las reglas de arma Área o Ráfaga.",
      },
      {
        n: "Idolatría",
        t: "Usa este ardid de tiroteo cuando un agente HERMANO DE PROGENIE amigo (salvo LÍDER) a 6\" o menos de un agente LÍDER HERMANO DE PROGENIE o PORTAICONO HERMANO DE PROGENIE amigo dispara, combate o contraataca, en el paso de tirar dados de ataque. Puedes guardar uno de tus fallos como un éxito normal en lugar de descartarlo, o en su lugar guardar uno de tus éxitos normales como un éxito crítico.",
      },
      {
        n: "Coordinación despiadada",
        t: "Usa este ardid de tiroteo al elegir un blanco válido para un agente HERMANO DE PROGENIE amigo. Hasta el final de la acción, determina la visibilidad de manera normal, pero en cambio puedes determinar el terreno interpuesto (a efectos de cobertura y ofuscamiento) desde otro agente HERMANO DE PROGENIE amigo que tenga visibles tanto al primer agente amigo como al posible blanco válido, pero que él mismo no esté en la zona de control de agentes enemigos. Ten en cuenta que el agente amigo no gana los beneficios adicionales del terreno Aventajado en el que se encuentre el otro agente amigo (p.ej., tomar como blanco a un agente enemigo que tenga una orden de ocultarse y esté a cubierto solo por terreno Ligero).\nEligiendo un blanco válido para el agente A Visible y sin terreno interpuesto Visible pero con terreno interpuesto",
      },
      {
        n: "Artero",
        t: "Usa este ardid de tiroteo después de una activación. Antes de la siguiente activación, un agente HERMANO DE PROGENIE amigo puede realizar una acción libre de Correr, siempre y cuando no sea un blanco válido para ningún agente enemigo cuando empiece y cuando termine esa acción. No puedes usar este ardid durante el primer punto de inflexión.",
      },
    ],
  },
  eq: [
    {
      n: "Disfraces",
      t: "Tras revelar esta opción de equipo, tira 1D3. Como GAMBITO ESTRATÉGICO en el primer punto de inflexión, un número de agentes GUARDIA DE PROGENIE HERMANO DE PROGENIE amigos igual al resultado de la tirada que estén completamente dentro de tu zona de descenso pueden realizar de inmediato una acción libre de Reposicionarse, pero deben terminar ese movimiento completamente a 3\" o menos de tu zona de descenso.",
    },
    {
      n: "Cuchillos del culto",
      t: "Los agentes GUARDIA DE PROGENIE HERMANO DE PROGENIE amigos tienen la siguiente arma de combate:\nATQ IMP DAÑO\n▸ Cuchillo de culto — ATQ 3 · IMP 4+ · DAÑO 3/4",
    },
    {
      n: "Talismán del culto",
      t: "Una vez por punto de inflexión, cuando un agente dispare contra un HERMANO DE PROGENIE amigo (que no sea PATRIARCA), en el paso de Tirar dados de defensa, puedes guardar uno de tus éxitos normales como un éxito crítico en su lugar.",
    },
    {
      n: "Vigía",
      t: "GAMBITO ESTRATÉGICO. Elige un agente enemigo visible para un agente HERMANO DE PROGENIE amigo para que gane una de tus fichas de Fuego cruzado.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Agente magus, regla líder espiritual",
          t: "Elimina el primer punto: ‘• \u0007Siempre que un agente dispare contra un agente HERMANO DE PROGENIE amigo, este agente ignora la regla de armas Penetración\".",
        },
        {
          s: "Ardides de estrategia, penetrante",
          t: "Cambia a: \"Durante la activación de cada agente HERMANO DE PROGENIE amigo, puedes ignorar la primera distancia vertical de 2\" que muevan al trepar\".",
        },
        {
          s: "Ardides de tiroteo, lealtad incuestionable",
          t: "Añade este texto al final del primer párrafo: “Si es la acción de Disparar, ese otro agente solo está a cubierto u ofuscado si el blanco original lo estaba.”",
        },
        {
          s: "Ardides de tiroteo, artero",
          t: "Añade este texto al final del párrafo: “No puedes usar este ardid durante el primer punto de inflexión.”",
        },
        { s: "Todos los agentes", t: "Añadida la clave “TIRÁNIDO”." },
        {
          s: "Agente comandante, regla coordinar",
          t: "Cambia la primera frase a: “GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación.”",
        },
        {
          s: "Agente portaicono, regla devoción de la mente de la progenie",
          t: "Cambia las dos primeras frases por: \"Una vez por punto de inflexión, cuando un agente GUAR- DIA DE PROGENIE HERMANO DE PROGENIE amigo quede incapacitado mientras es visible para este agente y está a 6\" o menos de él, puedes usar esta regla. Si lo haces, antes de retirar ese agente de la zona de aniquilación, puede realizar una acción de 1PA como acción libre (salvo Combatir, Explosivos y Control Mental), y puedes cambiar su orden para hacerlo”.",
        },
        {
          s: "Agente guardaicono, regla icono del culto",
          t: "Cambia la parte relevante de la primera frase por: “Al determinar el control de un marcador a 4\" de este agente, [...]”",
        },
        {
          s: "Agente magus, regla líder espiritual",
          t: "Cambia la primera frase a: “GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación.” Elige 1 de las siguientes para que la tengan los agentes HERMANO DE PROGENIE amigos hasta el final del punto de inflexión o hasta que este agente resulte incapacitado (lo que ocurra antes):\"",
        },
        {
          s: "Agente magus, acción sobrecarga telepática",
          t: "Cambiar la parte relevante del efecto a: \"PSÍQUICA. Elige 1 agente enemigo que sea un blanco válido",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente médico, ¡sanitario! regla",
          t: "Cambia a: “La primera vez durante cada punto de inflexión que otro agente HERMANO DE PROGENIE amigo (salvo PATRIARCA) vaya a resultar incapacitado mientras es visible para este agente y está a 3\" o menos de él, puedes usar esta regla siempre que ni este ni ese agente estén en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede entonces realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Resta 1 a los atributos LPA de este y de ese agente hasta el final de sus próximas activaciones respectivamente, y si esta regla fue usada durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente está incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario”.",
        },
        {
          s: "Agente primus, regla cerebro",
          t: "Cambia la parte relevante de la primera frase por: ”, puedes elegir una de las siguientes opciones (solo puedes elegir cada opción 1 vez por batalla):”",
        },
        {
          s: "Agente familiar psíquico, regla pequeño",
          t: "Cambia la segunda frase a: “Siempre que este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos\".",
        },
        {
          s: "Agente vocooperador, acción interferir comunicaciones",
          t: "Cambiar la parte relevante de la tercera frase del efecto a: \"[…], o tu oponente haya completado la activación de tantos agentes enemigos después de esta acción como el resultado del D6 (lo que ocurra antes)\". Cambia la condición a: “Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo, ni más de una vez por punto de inflexión”. Esta sección aclara interacciones complejas o ambiguas entre reglas. P: ¿Cómo interactúa el ardid de tiroteo Coordinación despiadada con un agente EXPLORADO LOBO enemigo que está ofuscado debido a la acción Llamar a la tormenta del agente SACERDOTE RÚNICO ESCALDO, cuando el otro agente HERMANO DE PROGENIE amigo desde el que se está determinando si está interpuesto o no está a 3\" o menos de ese agente enemigo? R: Ese agente EXPLORADOR LOBO no está ofuscado por Llamar a la tormenta en esta situación. P: Si mi agente no está lesionado al inicio de la acción y entonces resulta incapacitado, al tirar los D6 para el ardid de estrategia Devoción hacia el culto, ¿debo empeorar en 1 el atributo Impactar del arma por estar lesionado? R: No, ya que los atributos de un agente no cambian durante una acción.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Seguridad"],
    required: [
      {
        type: "COMANDANTE",
        count: 1,
        loadouts: [
          { label: "Pistola bólter; espada sierra y garra", w: [{ n: "Pistola bólter" }, { n: "Espada sierra y garra" }] },
          { label: "Rifle automático de tambor; bayoneta", w: [{ n: "Rifle automático de tambor" }, { n: "Bayoneta" }] },
          { label: "Pistola láser; arma de energía y garra", w: [{ n: "Pistola láser" }, { n: "Arma de energía y garra" }] },
        ],
      },
    ],
    pool: {
      slots: 12,
      note: "9 agentes de la primera lista y 3 selecciones de la segunda. Salvo Soldados, cada agente solo una vez. Máx. 3 Tiradores/Francotirador. Solo un agente del Conciliábulo (Magus, Patriarca, Primus): si lo incluyes, el Comandante pierde LÍDER. Hasta tres veces puedes cambiar una selección de la segunda lista por un ardid a 0PM.",
      entries: [
        { type: "AGITADOR", max: 1, section: "Hermanos (9)" },
        { type: "TIRADOR", max: 1, key: "t-llamas", label: "Tirador · lanzallamas", section: "Hermanos (9)" },
        { type: "TIRADOR", max: 1, key: "t-granadas", label: "Tirador · lanzagranadas", section: "Hermanos (9)" },
        { type: "TIRADOR", max: 1, key: "t-fusion", label: "Tirador · rifle de fusión", section: "Hermanos (9)" },
        { type: "TIRADOR", max: 1, key: "t-plasma", label: "Tirador · rifle de plasma", section: "Hermanos (9)" },
        { type: "PORTAICONO", max: 1, section: "Hermanos (9)" },
        { type: "NAVAJERO", max: 1, section: "Hermanos (9)" },
        { type: "MÉDICO", max: 1, section: "Hermanos (9)" },
        { type: "ZAPADOR", max: 1, section: "Hermanos (9)" },
        { type: "FRANCOTIRADOR", max: 1, section: "Hermanos (9)" },
        { type: "SOLDADO", max: null, section: "Hermanos (9)" },
        { type: "VETERANO", max: 1, section: "Hermanos (9)" },
        { type: "VOCOOPERADOR", max: 1, section: "Hermanos (9)" },
        {
          type: "FAMILIAR PSÍQUICO",
          max: 2,
          cost: 0.5,
          section: "Conciliábulo y apoyo (3)",
          label: "Familiar psíquico (van de dos en dos: los dos cuentan como una selección)",
        },
        { type: "MAGUS", max: 1, cost: 2, section: "Conciliábulo y apoyo (3)" },
        { type: "PATRIARCA", max: 1, cost: 3, section: "Conciliábulo y apoyo (3)" },
        { type: "PRIMUS", max: 1, cost: 2, section: "Conciliábulo y apoyo (3)" },
        { type: "SOLDADO", max: null, key: "soldado-2", label: "Soldado (segunda lista)", section: "Conciliábulo y apoyo (3)" },
        {
          type: "ARDID_0PM",
          max: 3,
          section: "Conciliábulo y apoyo (3)",
          note: "Sustituye a una selección de la segunda lista. Elige qué ardid pasa a costar 0PM.",
        },
      ],
    },
    constraints: [
      {
        types: ["TIRADOR", "FRANCOTIRADOR"],
        max: 3,
        label: "Máx. 3 Tiradores/Francotirador",
        msg: "No puedes elegir más de tres Tiradores y Francotirador en total.",
      },
      {
        types: ["MAGUS", "PATRIARCA", "PRIMUS"],
        max: 1,
        label: "Máx. 1 Conciliábulo",
        msg: "Solo puedes incluir un agente del Conciliábulo (Magus, Patriarca o Primus).",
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

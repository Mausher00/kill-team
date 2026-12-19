// ============================================================
//  data/filosierpe.js — Filosierpe
//  Generado desde el PDF oficial: Wyrmblade (dic. 2025)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['filosierpe'] = {
  id: "filosierpe",
  name: "Filosierpe",
  subfaction: "Culto Genestealer",
  icon: "🐍",
  img: "imagenes/filosierpe.webp",
  desc: "Neófitos híbridos y activos del culto genestealer que emergen de las sombras para sembrar el caos.",
  tags: ["Culto Genestealer", "Infiltración", "Buscar y destruir"],
  version: "Noviembre 2025",
  source: "Wyrmblade (dic. 2025)",
  ops: [
    {
      id: "lider-neofito",
      name: "Líder Neófito",
      type: "LÍDER NEÓFITO",
      img: "imagenes/filosierpe-img/lider-neofito.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "NEÓFITO", "LÍDER"],
      w: [
        { n: "Rifle automático", a: 4, i: "3+", d: "2/3", r: [] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Pistola automática artesanal", a: 4, i: "3+", d: "2/4", r: ["Alcance 8\"", "Letal 5+"] },
        { n: "Escopeta", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Pistola telaraña", a: 4, i: "3+", d: "3/4", r: ["Alcance 6\"", "Aturdidora", "Severa"] },
        { n: "Espada sierra", a: 4, i: "3+", d: "4/5", r: [] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
        { n: "Maza de energía", a: 4, i: "3+", d: "4/6", r: ["Choque"] },
        { n: "Pico de energía", a: 4, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Vector de sombra",
          t: "Una vez por punto de inflexión, puedes usar el ardid de tiroteo Serpiente enroscada o Desvanecerse en la oscuridad por 0PM si el agente FILOSIERPE amigo especificado es un NEÓFITO visible para este agente. LPA HERIDAS SAL. MOV.",
        },
      ],
    },
    {
      id: "kelermorfo",
      name: "Kelermorfo",
      type: "KELERMORFO",
      img: "imagenes/filosierpe-img/kelermorfo.jpg",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 9 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "ACTIVO DEL CULTO", "KELERMORFO"],
      w: [
        {
          n: "Revólveres libertador (hipersentido)",
          a: 5,
          i: "3+",
          d: "3/4",
          r: ["Alcance 6\"", "Buscadora (Ligero)", "Saturación", "Hipersentido*"],
        },
        { n: "Revólveres libertador (largo alcance)", a: 4, i: "4+", d: "3/4", r: ["Críticos de penetración 1", "Desgarradora"] },
        { n: "Revólveres libertador (corto alcance)", a: 5, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora", "Penetración 1"] },
        { n: "Cuchillo de Kelermorfo", a: 3, i: "4+", d: "3/4", r: ["Desgarradora"] },
      ],
      ru: [
        { n: "Hipersentido", t: "Cuando este agente dispara con este perfil de arma, los agentes enemigos no pueden estar ofuscados." },
        { n: "Pistolero experto", t: "Este agente puede realizar dos acciones de Disparar durante su activación." },
        {
          n: "Inspiración heroica",
          t: "Siempre que un agente NEÓFITO FILOSIERPE amigo a 3\" o menos de este agente y visible para él dispara, combate o contraataca, si este agente ha incapacitado a un agente enemigo durante este punto de inflexión, las armas de ese agente amigo tienen la regla de armas Severa. LPA HERIDAS SAL. MOV.",
        },
      ],
    },
    {
      id: "locus",
      name: "Locus",
      type: "LOCUS",
      img: "imagenes/filosierpe-img/locus.jpg",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 9 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "ACTIVO DEL CULTO", "LOCUS"],
      w: [
        { n: "Cola con púas", a: 4, i: "3+", d: "3/4", r: ["Alcance 3\"", "Silenciosa"] },
        { n: "Filos de Locus", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Espadachín experto",
          t: "Este agente puede realizar dos acciones de Combatir durante su activación. Cada vez que este agente termina una acción de Combatir, si ya no está en la zona de control de agentes enemigos, puede realizar inmediatamente una acción libre de Cargar (incluso si ya ha realizado una acción de Cargar durante esa activación), pero no puede mover más de 3\" durante esa acción. Hacer eso no le impide realizar la acción de Correr más tarde durante esa activación.",
        },
        {
          n: "Golpe veloz",
          t: "Una vez por punto de inflexión, después de que un agente enemigo realice una acción en la que se mueva o sea situado, puedes interrumpir para usar esta regla. Si lo haces, este agente puede realizar inmediatamente una acción libre de Cargar (puedes cambiar su orden para ello), pero no puede mover más de 3\", y debe terminar ese movimiento en la zona de control de ese agente enemigo. Si eso no es posible, la interrupción se cancela y esta regla no se ha usado.",
        },
        {
          n: "Postura de esgrima",
          t: "Cuando este agente combata o contraataque, puedes resolver un impacto con éxito antes del orden normal. Si lo haces, ese impacto con éxito debe usarse para bloquear. LPA HERIDAS SAL. MOV.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador Neófito",
      type: "TIRADOR",
      img: "imagenes/filosierpe-img/tirador-neofito.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "NEÓFITO", "TIRADOR"],
      w: [
        { n: "Lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 8\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Lanzagranadas (frag)", a: 4, i: "4+", d: "2/4", r: ["Área 2\""] },
        { n: "Lanzagranadas (perforante)", a: 4, i: "4+", d: "4/5", r: ["Penetración 1"] },
        { n: "Lanzarredes", a: 4, i: "3+", d: "3/4", r: ["Alcance 12\"", "Severa", "Aturdidora"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "tirador-pesado",
      name: "Tirador Pesado Neófito",
      type: "TIRADOR PESADO",
      img: "imagenes/filosierpe-img/tirador-pesado-neofito.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "NEÓFITO", "TIRADOR PESADO"],
      w: [
        { n: "Ametralladora pesada (concentrada)", a: 5, i: "4+", d: "4/5", r: ["Pesada (solo Correr)"] },
        { n: "Ametralladora pesada (barrido)", a: 4, i: "4+", d: "4/5", r: ["Pesada (solo Correr)", "Ráfaga 1\""] },
        { n: "Láser de minería", a: 5, i: "4+", d: "5/6", r: ["Penetración 1", "Pesada (soloCorrer)"] },
        { n: "Cañón sísmico (onda larga)", a: 6, i: "4+", d: "2/2", r: ["Área 1\"", "Aturdidora", "Pesada (solo Correr)"] },
        {
          n: "Cañón sísmico (onda corta)",
          a: 4,
          i: "3+",
          d: "4/4",
          r: ["Alcance 6\"", "Aturdidora", "Críticos de penetración 1", "Pesada (solo Correr)"],
        },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Bípode de arma pesada",
          t: "Cuando este agente dispara con un arma de su tarjeta de datos, si no se ha movido durante la activación o si es una reacción, esta arma tiene la regla de armas Incesante; si el arma ya tenía esa regla de armas (p. ej. debido a la regla de facción Emboscada del Culto), tiene la regla de armas Implacable. Ten en cuenta que este agente no tiene prohibido moverse tras disparar.",
        },
      ],
    },
    {
      id: "portador-del-icono",
      name: "Portador del Icono Neófito",
      type: "PORTADOR DEL ICONO",
      img: "imagenes/filosierpe-img/portador-del-icono-neofito.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "NEÓFITO", "PORTADOR DEL ICONO"],
      w: [
        { n: "Rifle automático", a: 4, i: "4+", d: "2/3", r: [] },
        { n: "Escopeta", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Portador del icono",
          t: "Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuese 1 mayor de lo que es. Ten en cuenta que esto no es un cambio al atributo LPA, por lo que cualquier cambio es acumulativo con esto.",
        },
        {
          n: "Derrocar a los opresores",
          t: "Una vez por punto de inflexión, cuando un agente NEÓFITO FILOSIERPE amigo apostado es incapacitado estando a 6\" o menos de este agente y visible para él, puedes usar esta regla. Si lo haces, antes de retirar ese agente de la zona de aniquilación, puede o bien realizar una acción libre de Disparar (puedes cambiar su orden para ello), o bien puedes usar el ardid de tiroteo Un plan gestado hace generaciones por 0PM si ese agente incapacitado es el agente NEÓFITO FILOSIERPE amigo especificado. A continuación es retirado de la zona de aniquilación de forma normal. LPA HERIDAS SAL. MOV.",
        },
      ],
    },
    {
      id: "francotirador-sanctus",
      name: "Francotirador Sanctus",
      type: "FRANCOTIRADOR SANCTUS",
      img: "imagenes/filosierpe-img/francotirador-sanctus.jpg",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 9 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "ACTIVO DEL CULTO", "SANCTUS", "FRANCOTIRADOR"],
      w: [
        { n: "Rifle francotirador Sanctus (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle francotirador Sanctus (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada (solo Correr)", "Silenciosa"] },
        { n: "Puños", a: 4, i: "3+", d: "2/4", r: [] },
      ],
      ru: [
        {
          n: "Apuntar a Punto Débil (1PA)",
          t: "Hasta el final de la activación de este agente, el perfil inmóvil de su rifle de francotirador de Sanctus tiene la regla de armas Letal 5+. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo. LPA HERIDAS SAL. MOV.",
          isAct: true,
        },
        {
          n: "Familiar Escrutaalmas (1PA)",
          t: "Elige un agente enemigo visible para este agente. Hasta el final de la batalla, o hasta que un agente amigo realice esta acción de nuevo (lo que ocurra antes), ese agente enemigo obtiene una de tus fichas de Escrutaalmas. Cuando este agente dispara contra un agente enemigo que tenga una de tus fichas de Escrutaalmas, todos los perfiles del rifle de francotirador de Sanctus de este agente tienen la regla de armas Saturación y ese agente enemigo no puede estar ofuscado. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo. LPA HERIDAS SAL. MOV.",
          isAct: true,
        },
      ],
    },
    {
      id: "zarpa-sanctus",
      name: "Zarpa Sanctus",
      type: "ZARPA SANCTUS",
      img: "imagenes/filosierpe-img/zarpa-sanctus.jpg",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 9 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "ACTIVO DEL CULTO", "SANCTUS", "ZARPA"],
      w: [{ n: "Biodaga de Sanctus", a: 4, i: "3+", d: "3/6", r: ["Choque", "Letal 4+"] }],
      ru: [
        {
          n: "Sombra reptante",
          t: "Este agente puede realizar una acción de Cargar aún teniendo una orden de ocultarse. Siempre que este agente realice la acción de Combatir, puede realizar inmediatamente después una acción libre de Correr o Retroceder (con la segunda, no puede mover más de 3\"), incluso si ha realizado una acción que le impide realizar esas acciones.",
        },
        {
          n: "Asesinar (2PA)",
          t: "Elige un agente enemigo para el que este agente no sea visible. Realiza una acción libre de Cargar con este agente, pero que no exceda su atributo Movimiento (es decir, no le sumes 2\"), y debe terminar esa acción en la zona de control de ese agente enemigo. A continuación, realiza inmediatamente una acción libre de Combatir con este agente contra ese agente enemigo. La primera vez que golpees durante esa acción, puedes resolver inmediatamente otro de tus éxitos como un golpe (antes que tu oponente). Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, o si tiene una orden de trabarse. s",
          isAct: true,
        },
        {
          n: "Familiar Escrutaalmas (1PA)",
          t: "Elige un agente enemigo visible para este agente. Hasta el final de la batalla, o hasta que un agente amigo realice esta acción de nuevo (lo que ocurra antes), ese agente enemigo obtiene una de tus fichas de Escrutaalmas. Cuando este agente combate o contraataca contra un agente enemigo que tenga una de tus fichas de Escrutaalmas, su biodaga de Sanctus tiene las reglas de armas Brutal y Equilibrada. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo. LPA HERIDAS SAL. MOV.",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Combatiente Neófito",
      type: "COMBATIENTE",
      img: "imagenes/filosierpe-img/combatiente-neofito.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["FILOSIERPE", "TIRÁNIDO", "CULTO GENESTEALER", "NEÓFITO", "COMBATIENTE"],
      w: [
        { n: "Rifle automático", a: 4, i: "4+", d: "2/3", r: [] },
        { n: "Escopeta", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Activación en grupo",
          t: "Cuando este agente quede usado, debes activar a continuación otro agente COMBATIENTE FILOSIERPE amigo apostado (si es posible) antes de que active tu oponente. En cuanto ese otro agente quede usado, tu oponente activa de manera normal (es decir, no puedes activar más de dos agentes sucesivos mediante esta regla).",
        },
      ],
    },
  ],
  fr: {
    name: "Territorio familiar",
    type: "REGLA DE FACCIÓN",
    text: "Al desplegar un comando FILOSIERPE antes de la batalla, un tercio de tu comando puede situarse ESCONDIDO: colócalos a un lado en lugar de en la zona de aniquilación. Los agentes ACTIVO DEL CULTO no pueden desplegarse ESCONDIDOS. En la fase de tiroteo, los agentes FILOSIERPE amigos situados ESCONDIDOS se activan de forma normal. Cuando lo hagas, puedes usar a ese agente o hacerlo emerger. Si emerge, sitúalo en la zona de aniquilación en una ubicción en que pueda ser colocado del siguiente modo (deja de estar ESCONDIDO):\n• Completamente a 6\" o menos de tu zona de descenso.\n• A más de 6\" de todo agente enemigo.\n• Con una orden de tu elección. Se considera que el agente realiza una acción de Reposicionarse (gasta los PA correspondientes), y luego continúa su activación de forma normal. Si el agente es un COMBATIENTE, ignora su regla de Activación en grupo. Los agentes amigos aún ESCONDIDOS al final del segundo punto de inflexión resultan incapacitados.",
    orders: [
      {
        n: "Activo del culto",
        t: "Siempre que un agente dispare contra un agente ACTIVO DEL CULTO FILOSIERPE amigo:\n• Ignora las reglas de armas Penetración y Saturación.\n• Si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional, o puedes guardar una salvación por cobertura como éxito crítico en su lugar. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
      },
      {
        n: "Emboscada del culto",
        t: "Siempre que un agente FILOSIERPE amigo dispare o combata durante su activación, si su orden cambió de ocultarse a trabarse al inicio de esa activación, o no era visible para los agentes enemigos al inicio de esa activación, las armas de ese agente amigo tienen la regla de armas Incesante.",
      },
    ],
  },
  frs: [
    {
      name: "Territorio familiar",
      text: "Al desplegar un comando FILOSIERPE antes de la batalla, un tercio de tu comando puede situarse ESCONDIDO: colócalos a un lado en lugar de en la zona de aniquilación. Los agentes ACTIVO DEL CULTO no pueden desplegarse ESCONDIDOS. En la fase de tiroteo, los agentes FILOSIERPE amigos situados ESCONDIDOS se activan de forma normal. Cuando lo hagas, puedes usar a ese agente o hacerlo emerger. Si emerge, sitúalo en la zona de aniquilación en una ubicción en que pueda ser colocado del siguiente modo (deja de estar ESCONDIDO):\n• Completamente a 6\" o menos de tu zona de descenso.\n• A más de 6\" de todo agente enemigo.\n• Con una orden de tu elección. Se considera que el agente realiza una acción de Reposicionarse (gasta los PA correspondientes), y luego continúa su activación de forma normal. Si el agente es un COMBATIENTE, ignora su regla de Activación en grupo. Los agentes amigos aún ESCONDIDOS al final del segundo punto de inflexión resultan incapacitados.",
      subs: [],
    },
    {
      name: "Activo del culto",
      text: "Siempre que un agente dispare contra un agente ACTIVO DEL CULTO FILOSIERPE amigo:\n• Ignora las reglas de armas Penetración y Saturación.\n• Si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional, o puedes guardar una salvación por cobertura como éxito crítico en su lugar. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
      subs: [],
    },
    {
      name: "Emboscada del culto",
      text: "Siempre que un agente FILOSIERPE amigo dispare o combata durante su activación, si su orden cambió de ocultarse a trabarse al inicio de esa activación, o no era visible para los agentes enemigos al inicio de esa activación, las armas de ese agente amigo tienen la regla de armas Incesante.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "El momento es inminente",
        t: "Siempre que un agente FILOSIERPE amigo sea activado, si su orden cambia de ocultarse a trabarse, hasta el final de dicha activación:\n• Sus armas a distancia tienen la regla de armas Desgarradora.\n• Suma 1 al atributo Ataque de sus armas de combate (hasta un máximo de 5).",
      },
      {
        n: "Fuego cruzado",
        t: "Cuando un agente FILOSIERPE amigo dispare contra un agente contra el que otro agente FILOSIERPE amigo ya haya disparado durante este punto de inflexión, las armas a distancia de ese primer agente amigo tienen la regla de armas Certera 1.",
      },
      {
        n: "Uno con las sombras",
        t: "Siempre que un agente dispare contra un agente FILOSIERPE amigo que tenga una orden de ocultarse, si hay terreno Ligero interpuesto, ese agente amigo está ofuscado (a menos que el terreno Ligero interpuesto esté a 1\" o menos de alguno de los dos agentes).",
      },
      {
        n: "Distraer y desvanecerse",
        t: "Hasta tres agentes FILOSIERPE amigos pueden realizar inmediatamente una acción libre de Correr o Cargar en el orden que elijas (elige por separado para cada uno, y en el segundo caso, no puede mover más de 3\"). Si un agente ACTIVO DEL CULTO FILOSIERPE es elegido para este ardid, cuenta como dos agentes, y puede realizar una acción libre de Retroceder en su lugar (pero no puede mover más de 3\"); si lo hace, resta 1 a su atributo LPA hasta el final de su siguiente activación.",
      },
    ],
    f: [
      {
        n: "Desvanecerse en la oscuridad",
        t: "Usa este ardid de tiroteo al final de la activación de un agente FILOSIERPE amigo. Si ese agente tiene una orden de trabarse, cámbiala a ocultarse. No puedes usar este ardid con cada agente amigo más de una vez por batalla.",
      },
      {
        n: "Serpiente enroscada",
        t: "Usa este ardid de tiroteo cuando un agente FILOSIERPE amigo dispare o combata, tras tirar tus dados de ataque. Si la orden de ese agente amigo ha cambiado de ocultarse a trabarse al inicio de esa activación y es la primera vez que realiza la acción de Disparar o Combatir durante esa activación, puedes guardar uno de tus éxitos normales como éxito crítico en su lugar. Ten en cuenta que este ardid no puede tener efecto más de una vez por activación (no puedes usarlo tanto en la acción de Disparar como en la de Combatir en la misma activación).",
      },
      {
        n: "Lealtad incuestionable",
        t: "Usa este ardid de tiroteo cuando un agente ACTIVO DEL CULTO FILOSIERPE o LÍDER FILOSIERPE sea tomado como blanco válido de una acción de Disparar, o sea elegido para combatir contra él durante una acción de Combatir. Elige un agente NEÓFITO FILOSIERPE amigo distinto (que no sea LÍDER), a 3\" o menos de ese primer agente amigo y visible para él, para ser tomado como blanco válido o para combatir en su lugar (según sea apropiado), incluso aunque normalmente no fuera válido para ello. Si la acción era de Combatir, se considerará que ese otro agente se encuentra en la zona de control del agente combatiente mientras dure esa acción. Si es la acción de Disparar, ese otro agente solo está en cobertura u ofuscado si el blanco original lo estaba. Este ardid no tiene efecto si es una acción de Disparar y el arma a distancia tiene las reglas de armas Área o Ráfaga.",
      },
      {
        n: "Un plan gestado hace generaciones",
        t: "Usa este ardid de tiroteo cuando un agente NEÓFITO FILOSIERPE amigo resulte incapacitado. Puede realizar una acción libre de misión antes de ser retirado de la zona de aniquilación.",
      },
    ],
  },
  eq: [
    {
      n: "Cargas explosivas",
      t: "Una vez por punto de inflexión, un agente NEÓFITO FILOSIERPE amigo puede usar la siguiente arma a distancia:\nREGLAS DE ARMAS\nAlcance 4\", Área 1\", Saturación\n▸ Carga explosiva — ATQ 4 · IMP 4+ · DAÑO 3/5",
    },
    {
      n: "Cuchillos del culto",
      t: "Los agentes NEÓFITO FILOSIERPE amigos tienen la siguiente arma de combate:\n▸ Cuchillo de culto — ATQ 3 · IMP 4+ · DAÑO 3/4",
    },
    {
      n: "Trampas explosivas",
      t: "Este equipo te permite elegir dos minas (ver equipo universal). No puedes elegir además ese equipo de forma normal (es decir, para tener tres), y los agentes FILOSIERPE amigos ignoran sus efectos (no pueden activarlas ni sufrir daño causado por estas). Esto tiene preferencia sobre las reglas normales de las minas.",
    },
    {
      n: "Reflectores",
      t: "Siempre que un agente FILOSIERPE amigo dispare, el blanco no puede estar ofuscado si está a 6\" o menos de un agente NEÓFITO FILOSIERPE amigo, es visible para él, y ese agente amigo no está en la zona de control de agentes enemigos.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2025",
      ee: [
        {
          s: "Agente locus, regla golpe veloz",
          t: "Se elimina la parte relevante de la primera frase: Golpe veloz: Una vez por punto de inflexión, después de que un agente enemigo realice una acción en la que se mueva o sea situado, puedes interrumpir dicha activación o reacción para usar esta regla.",
        },
      ],
    },
    {
      v: "Comentarios de reglas · Noviembre 2025",
      ee: [
        {
          s: "Ardides de tiroteo, lealtad incuestionable",
          t: "Añade este texto al final del primer párrafo: “Si es la acción de Disparar, ese otro agente solo está a cubierto u ofuscado si el blanco original lo estaba.”",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Buscar y destruir"],
    required: [
      {
        type: "LÍDER NEÓFITO",
        count: 1,
        loadouts: [
          { label: "Rifle automático; culata", w: [{ n: "Rifle automático" }, { n: "Culata" }] },
          { label: "Escopeta; culata", w: [{ n: "Escopeta" }, { n: "Culata" }] },
          { label: "Pistola automática artesanal; espada sierra", w: [{ n: "Pistola automática artesanal" }, { n: "Espada sierra" }] },
          { label: "Pistola automática artesanal; maza de energía", w: [{ n: "Pistola automática artesanal" }, { n: "Maza de energía" }] },
          { label: "Pistola automática artesanal; pico de energía", w: [{ n: "Pistola automática artesanal" }, { n: "Pico de energía" }] },
          { label: "Pistola bólter; espada sierra", w: [{ n: "Pistola bólter" }, { n: "Espada sierra" }] },
          { label: "Pistola bólter; maza de energía", w: [{ n: "Pistola bólter" }, { n: "Maza de energía" }] },
          { label: "Pistola bólter; pico de energía", w: [{ n: "Pistola bólter" }, { n: "Pico de energía" }] },
          { label: "Pistola telaraña; espada sierra", w: [{ n: "Pistola telaraña" }, { n: "Espada sierra" }] },
          { label: "Pistola telaraña; maza de energía", w: [{ n: "Pistola telaraña" }, { n: "Maza de energía" }] },
          { label: "Pistola telaraña; pico de energía", w: [{ n: "Pistola telaraña" }, { n: "Pico de energía" }] },
        ],
      },
    ],
    pool: {
      slots: 13,
      note: "Salvo Combatientes, cada agente solo una vez. Hasta dos Tiradores, dos Tiradores pesados y dos Activos del culto (Kelermorfo, Locus y Sanctus, que cuentan como dos selecciones).",
      entries: [
        { type: "KELERMORFO", max: 1, cost: 2 },
        { type: "LOCUS", max: 1, cost: 2 },
        { type: "FRANCOTIRADOR SANCTUS", max: 1, cost: 2 },
        { type: "ZARPA SANCTUS", max: 1, cost: 2 },
        { type: "TIRADOR", max: 1, key: "t-llamas", label: "Tirador · lanzallamas" },
        { type: "TIRADOR", max: 1, key: "t-granadas", label: "Tirador · lanzagranadas" },
        { type: "TIRADOR", max: 1, key: "t-redes", label: "Tirador · lanzarredes" },
        { type: "TIRADOR PESADO", max: 1, key: "tp-amp", label: "Tirador pesado · ametralladora pesada" },
        { type: "TIRADOR PESADO", max: 1, key: "tp-laser", label: "Tirador pesado · láser de minería" },
        { type: "TIRADOR PESADO", max: 1, key: "tp-sismico", label: "Tirador pesado · cañón sísmico" },
        {
          type: "PORTADOR DEL ICONO",
          max: 1,
          loadouts: [
            { label: "Rifle automático; culata", w: [{ n: "Rifle automático" }, { n: "Culata" }] },
            { label: "Escopeta; culata", w: [{ n: "Escopeta" }, { n: "Culata" }] },
          ],
        },
        { type: "COMBATIENTE", max: null, key: "comb-rifle", label: "Combatiente · rifle automático" },
        { type: "COMBATIENTE", max: null, key: "comb-escopeta", label: "Combatiente · escopeta" },
      ],
    },
    constraints: [
      { types: ["TIRADOR"], max: 2, label: "Máx. 2 Tiradores", msg: "Solo puedes incluir hasta dos Tiradores." },
      { types: ["TIRADOR PESADO"], max: 2, label: "Máx. 2 Tiradores pesados", msg: "Solo puedes incluir hasta dos Tiradores pesados." },
      {
        types: ["KELERMORFO", "LOCUS", "FRANCOTIRADOR SANCTUS", "ZARPA SANCTUS"],
        max: 2,
        label: "Máx. 2 Activos del culto",
        msg: "Solo puedes incluir hasta dos Activos del culto.",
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

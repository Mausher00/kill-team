// ============================================================
//  data/xv26-sigilo.js — Exoarmaduras XV26 Sigilo
//  Generado desde el PDF oficial: XV26 Stealth Battlesuits (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['xv26-sigilo'] = {
  id: "xv26-sigilo",
  name: "Exoarmaduras XV26 Sigilo",
  subfaction: "Imperio T'au",
  icon: "🛡️",
  img: "imagenes/xv26-sigilo.webp",
  desc: "Guerreros del fuego t'au en exoarmaduras con camuflaje activo, apoyados por drones.",
  tags: ["T'au", "Infiltración", "Reconocimiento"],
  version: "Octubre 2026",
  source: "XV26 Stealth Battlesuits (oct. 2026)",
  ops: [
    {
      id: "shasvre",
      name: "Shas’vre XV26",
      type: "SHAS’VRE",
      img: "imagenes/xv26-sigilo-img/shasvre-xv26.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 13 },
      kw: ["EXOARMADURA XV26 SIGILO", "IMPERIO T'AU", "LÍDER", "SHAS’VRE"],
      w: [
        { n: "Bláster fundidor (corto alcance)", a: 4, i: "4+", d: "6/3", r: ["Alcance 6”", "Devastadora 4", "Penetración 2"] },
        { n: "Bláster fundidor (largo alcance)", a: 4, i: "4+", d: "4/5", r: ["Alcance 12”", "Penetración 1"] },
        { n: "Cañón rotativo (concentrado)", a: 5, i: "4+", d: "3/4", r: ["Incesante"] },
        { n: "Cañón rotativo (barrido)", a: 4, i: "4+", d: "3/4", r: ["Incesante", "Ráfaga 1\""] },
        { n: "Pistola de inducción (a distancia)", a: 4, i: "4+", d: "4/5", r: ["Alcance 8\""] },
        { n: "Pistola de inducción (a bocajarro)", a: 3, i: "4+", d: "4/5", r: ["Certera 1"] },
      ],
      ru: [
        {
          n: "Controlador de Dron XV26",
          t: "GAMBITO ESTRATÉGICO siempre que este agente se encuentre en la zona de aniquilación. Elige 1 agente EXOARMADURA XV26 SIGILO DRON amigo en la zona de aniquilación. Hasta el final de la siguiente activación de ese agente, ignora los dos primeros puntos de su regla de Dron (esto tiene prioridad frente a esa regla).",
        },
        {
          n: "Por el Bien Supremo",
          t: "Al determinar el valor de Certera X de la regla de facción Kauyon, si este agente se encuentra en la zona de aniquilación, suma 1 al resultado si al menos 2 agentes EXOARMADURA XV26 SIGILO amigos (salvo DRON) están incapacitados (hasta un máximo de Certera 3). Recuerda que debes tener un mínimo de Certera 1 para usar esta regla.",
        },
      ],
    },
    {
      id: "designador",
      name: "Designador XV26",
      type: "DESIGNADOR",
      img: "imagenes/xv26-sigilo-img/designador-xv26.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 12 },
      kw: ["EXOARMADURA XV26 SIGILO", "IMPERIO T’AU", "DESIGNADOR"],
      w: [
        { n: "Bláster fundidor (corto alcance)", a: 4, i: "4+", d: "6/3", r: ["Alcance 6”", "Devastadora 4", "Penetración 2"] },
        { n: "Bláster fundidor (largo alcance)", a: 4, i: "4+", d: "4/5", r: ["Alcance 12”", "Penetración 1"] },
        { n: "Cañón rotativo (barrido)", a: 4, i: "4+", d: "3/4", r: ["Incesante", "Ráfaga 1”"] },
        { n: "Cañón rotativo (concentrado)", a: 5, i: "4+", d: "3/4", r: ["Incesante"] },
        { n: "Puños", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Marcador telemétrico",
          t: "Siempre que un agente enemigo sea un blanco válido de este agente, o sea visible para este agente y se encuentre a 2\" o menos de tu marcador de Emboscada (ver ardid de estrategia Preparar emboscada), está marcado. Siempre que un agente EXOARMADURA XV26 SIGILO amigo dispare a un agente marcado, sus armas a distancia tienen la regla de armas Severa. Recuerda que un agente puede ser un blanco válido para este agente aunque este agente no sea el agente activo.",
        },
        {
          n: "Marcador Telemétrico Concentrado (1PA)",
          t: "Elige un agente enemigo visible para este agente. Una vez durante este punto de inflexión, cuando un agente EXOARMADURA XV26 SIGILO amigo esté disparando contra ese agente enemigo, puedes usar este efecto. Si lo haces, mejora en 1 el atributo Impactar de las armas a distancia en la tarjeta de datos de ese agente amigo hasta el final de esa acción. Este agente no puede realizar esta acción mientras esté dentro de la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "infiltrador",
      name: "Infiltrador XV26",
      type: "INFILTRADOR",
      img: "imagenes/xv26-sigilo-img/infiltrador-xv26.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 12 },
      kw: ["EXOARMADURA XV26 SIGILO", "IMPERIO T'AU", "INFILTRADOR"],
      w: [
        { n: "Bláster fundidor (corto alcance)", a: 4, i: "4+", d: "6/3", r: ["Alcance 6”", "Devastadora 4", "Penetración 2"] },
        { n: "Bláster fundidor (largo alcance)", a: 4, i: "4+", d: "4/5", r: ["Alcance 12”", "Penetración 1"] },
        { n: "Cañón rotativo (barrido)", a: 4, i: "4+", d: "3/4", r: ["Incesante", "Ráfaga 1”"] },
        { n: "Cañón rotativo (concentrado)", a: 5, i: "4+", d: "3/4", r: ["Incesante"] },
        { n: "Puños", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Protocolos de encubrimiento",
          t: "Este agente puede reaccionar independientemente de su orden, pero si tiene una orden de Ocultarse, durante esa reacción solo podrá realizar acciones de Recoger marcador, Colocar marcador o de misión.",
        },
      ],
    },
    {
      id: "liberador",
      name: "Liberador XV26",
      type: "LIBERADOR",
      img: "imagenes/xv26-sigilo-img/liberador-xv26.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 12 },
      kw: ["EXOARMADURA XV26 SIGILO", "IMPERIO T'AU", "LIBERADOR"],
      w: [
        { n: "Bláster fundidor (corto alcance)", a: 4, i: "4+", d: "6/3", r: ["Alcance 6”", "Devastadora 4", "Penetración 2"] },
        { n: "Bláster fundidor (largo alcance)", a: 4, i: "4+", d: "4/5", r: ["Alcance 12”", "Penetración 1"] },
        {
          n: "Bomba PEM",
          a: 5,
          i: "3+",
          d: "2/2",
          r: ["Alcance 4”", "Área 2”", "Devastadora 1", "Letal 4+", "Limi- tada 1", "Pesada (solo Reposicionarse)", "Saturación"],
        },
        { n: "Cañón rotativo (barrido)", a: 4, i: "4+", d: "3/4", r: ["Incesante", "Ráfaga 1”"] },
        { n: "Cañón rotativo (concentrado)", a: 5, i: "4+", d: "3/4", r: ["Incesante"] },
        { n: "Puños", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Granadero",
          t: "Este agente puede usar granadas frag, perforantes, de humo y aturdidoras (ver equipo universal). Hacer esto no cuenta de cara a los usos limitados que tengas (es decir, si también seleccionas esas granadas como equipo para otros agentes). Cuando este agente usa una granada frag o perforante, mejora en 1 el atributo Impactar de esa arma.",
        },
      ],
    },
    {
      id: "faro-celeste",
      name: "Faro Celeste XV26",
      type: "FARO CELESTE",
      img: "imagenes/xv26-sigilo-img/faro-celeste-xv26.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 12 },
      kw: ["EXOARMADURA XV26 SIGILO", "IMPERIO T'AU", "FARO CELESTE"],
      w: [
        { n: "Bláster fundidor (corto alcance)", a: 4, i: "4+", d: "6/3", r: ["Alcance 6”", "Devastadora 4", "Penetración 2"] },
        { n: "Bláster fundidor (largo alcance)", a: 4, i: "4+", d: "4/5", r: ["Alcance 12”", "Penetración 1"] },
        { n: "Cañón rotativo (barrido)", a: 4, i: "4+", d: "3/4", r: ["Incesante", "Ráfaga 1”"] },
        { n: "Cañón rotativo (concentrado)", a: 5, i: "4+", d: "3/4", r: ["Incesante"] },
        { n: "Puños", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Lanzador de electrobengalas",
          t: "Una vez por punto de inflexión, cuando un agente enemigo realice la acción Disparar y tu oponente elija un blanco válido (salvo DRON), puedes usar esta regla, siempre y cuando este agente no esté en la zona de control de agentes enemigos. Si lo haces, hasta el final de esa acción, siempre que un agente enemigo dispare a un agente EXOARMADURA XV26 SIGILO amigo que sea visible para este agente, se encuentre a 3\" o menos de él y a más de 2\" de ese agente enemigo:\n• Ignora la reglas de armas Penetración.\n• Ese agente amigo está ofuscado.",
        },
        {
          n: "Baliza",
          t: "Este agente porta tu marcador de baliza. Los agentes (salvo DRON) pueden realizar la acción Recoger marcador sobre ese marcador. La primera vez que un agente enemigo realice la acción Recoger marcador sobre tu marcador de baliza, descarta ese marcador (retíralo del juego). En el paso de Preparación de cada fase de estrategia, cuando ganes PM, si tu marcador de baliza está colocado en la zona de aniquilación tira 1D6, sumando +1 al resultado por cada marcador de objetivo a 6\" o menos de tu marcador de baliza. Si el resultado es 5+, ganas 1 PM.",
        },
      ],
    },
    {
      id: "neutralizador",
      name: "Neutralizador XV26",
      type: "NEUTRALIZADOR",
      img: "imagenes/xv26-sigilo-img/neutralizador-xv26.jpg",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 12 },
      kw: ["EXOARMADURA XV26 SIGILO", "IMPERIO T'AU", "NEUTRALIZADOR"],
      w: [
        { n: "Bláster fundidor (corto alcance)", a: 4, i: "4+", d: "6/3", r: ["Alcance 6”", "Devastadora 4", "Penetración 2"] },
        { n: "Bláster fundidor (largo alcance)", a: 4, i: "4+", d: "4/5", r: ["Alcance 12”", "Penetración 1"] },
        { n: "Cañón rotativo (barrido)", a: 4, i: "4+", d: "3/4", r: ["Incesante", "Ráfaga 1”"] },
        { n: "Cañón rotativo (concentrado)", a: 5, i: "4+", d: "3/4", r: ["Incesante"] },
        { n: "Puños", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Pack de sensores multiespectro",
          t: "APOYO. Una vez por punto de inflexión, tu oponente vaya a activar a un agente enemigo a 8” o menos de este agente se active. Si lo haces, cada agente EXOARMADURA XV26 SIGILO amigo a 3\" o menos de este agente puede hacer de inmediato una de las siguientes opciones:\n• Realizar una acción libre de Correr (en el orden que elijas).\n• Cambia su orden. Los agentes amigos que realicen la acción de Correr no pueden terminar ese movimiento a 3\" o menos de algún agente enemigo. Recuerda que el equipo universal Aparato de comunicaciones solo afecta a la segunda distancia de esta regla. INTERFERIR SISTEMAS 1/2PA Elige un agente enemigo visible para este agente. Hasta el final de la siguiente activación de ese agente, resta 1 a su atributo LPA. Mientras este agente tenga una orden de ocultarse, debes gastar 1PA adicional para realizar esta acción. Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo.",
        },
      ],
    },
    {
      id: "dron-de-combate-mv15",
      name: "Dron de Combate MV15",
      type: "DRON DE COMBATE MV15",
      img: "imagenes/xv26-sigilo-img/dron-de-combate-mv15.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["EXOARMADURA XV26 SIGILO", "IMPERIO T'AU", "DRON DE COMBATE MV15", "DRON"],
      w: [{ n: "Carabina de inducción doble", a: 4, i: "4+", d: "4/5", r: ["Incesante"] }, { n: "Topetazo", a: 3, i: "5+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Dron",
          t: "• Este agente solo puede realizar acciones de Cargar, Correr, Retroceder, Combatir, Lanzador de granada de fotones. Reposicionarse y Disparar.\n• Al determinar el control de un marcador de objetivo, trata el atributo LPA de este agente como si fuera 1 inferior. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio será acumulable con esto.\n• Este agente no puede usar armas que no aparezcan en su tarjeta de datos.\n• Al determinar qué es visible para este agente, el disco redondo en la parte superior de la miniatura es su cabeza.\n• Este agente se ignora para las operaciones de asesinato/eliminación de tu oponente (al quedar incapacitado, y al determinar tu número inicial de agentes). También se ignora para las condiciones de victoria y la obtención de PV si requieren que los agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos (si escapa/sobrevive/queda incapacitado, determinar cuántos agentes deben escapar/sobrevivir/quedar incapacitados, etc).",
        },
        {
          n: "Lanzador de Granada de Fotones (1PA)",
          t: "Elige 1 agente enemigo visible para este agente y tira 1D6. Con 3+, Hasta el final de la siguiente activación de ese agente, resta 2\" a su atributo Movimiento. Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "dron-telemetrico-mv75",
      name: "Dron Telemétrico MV75",
      type: "DRON TELEMÉTRICO MV75",
      img: "imagenes/xv26-sigilo-img/dron-telemetrico-mv75.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["EXOARMADURA XV26 SIGILO", "IMPERIO T'AU", "DRON TELEMÉTRICO MV75", "DRON"],
      w: [{ n: "Topetazo", a: 3, i: "5+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Dron",
          t: "• Este agente solo puede realizar acciones de Cargar, Correr, Retroceder, Combatir, Reposicionarse y Disparar.\n• Al determinar el control de un marcador de objetivo, trata el atributo LPA de este agente como si fuera 1 inferior. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio será acumulable con esto.\n• Este agente no puede usar armas que no aparezcan en su tarjeta de datos.\n• Al determinar qué es visible para este agente, el disco redondo en la parte superior de la miniatura es su cabeza.\n• Este agente se ignora para las operaciones de asesinato/ eliminación de tu oponente (al quedar incapacitado, y al determinar tu número inicial de agentes). También se ignora para las condiciones de victoria y la obtención de PV si requieren que los agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos (si escapa/sobrevive/ queda incapacitado, determinar cuántos agentes deben escapar/sobrevivir/quedar incapacitados, etc).",
        },
        {
          n: "Marcador telemétrico",
          t: "Siempre que un agente enemigo sea un blanco válido de este agente, o sea visible para este agente y esté a 2\" o menos de tu marcador de Emboscada (ver ardid de estrategia Preparar emboscada), está marcado. Siempre que un agente EXOARMADURA XV26 SIGILO amigo dispare a un agente marcado, sus armas a distancia tienen la regla de armas Severa. Recuerda que un agente puede ser un blanco válido para este agente aunque este agente no sea el agente activo.",
        },
      ],
    },
  ],
  fr: {
    name: "Campos de sigilo",
    type: "REGLA DE FACCIÓN",
    text: "Un agente EXOARMADURA XV26 SIGILO amigo no puede ser visible para los agentes enemigos a más de 3\" de él mientras tenga una orden de ocultarse (esto tiene preferencia sobre cualquier otra regla). Un agente EXOARMADURA XV26 SIGILO amigo puede realizar la acción Retroceder por 1PA menos mientras tenga una orden de ocultarse.",
    orders: [
      {
        n: "Kauyon",
        t: "Siempre que un agente EXOARMADURA XV26 SIGILO amigo dispare a un agente enemigo, sus armas a distancia tienen la regla de armas Certera X. X se determina según la posición de ese agente enemigo. POSICIÓN DEL AGENTE ENEMIGO CERTERA X A 3\" o menos de tu territorio Certera 1 En tu territorio Certera 2 A 3\" o menos de tu zona Certera 3 de descenso.",
      },
    ],
  },
  frs: [
    {
      name: "Campos de sigilo",
      text: "Un agente EXOARMADURA XV26 SIGILO amigo no puede ser visible para los agentes enemigos a más de 3\" de él mientras tenga una orden de ocultarse (esto tiene preferencia sobre cualquier otra regla). Un agente EXOARMADURA XV26 SIGILO amigo puede realizar la acción Retroceder por 1PA menos mientras tenga una orden de ocultarse.",
      subs: [],
    },
    {
      name: "Kauyon",
      text: "Siempre que un agente EXOARMADURA XV26 SIGILO amigo dispare a un agente enemigo, sus armas a distancia tienen la regla de armas Certera X. X se determina según la posición de ese agente enemigo. POSICIÓN DEL AGENTE ENEMIGO CERTERA X A 3\" o menos de tu territorio Certera 1 En tu territorio Certera 2 A 3\" o menos de tu zona Certera 3 de descenso.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Preparar emboscada",
        t: "Coloca 1 de tus marcadores de Emboscada completamente en tu territorio y a más de 2\" de todo agente enemigo. Puedes usar esta regla siempre que un agente EXOARMADURA XV26 SIGILO amigo dispare a un agente enemigo que esté a 2\" o menos de ese marcador. Si lo haces, las armas a distancia de ese agente amigo tienen la regla de armas Buscadora hasta el final de la acción. Elimina el marcador de Emboscada al final de esa acción en el paso de Preparación del siguiente punto de inflexión (lo que ocurra antes).",
      },
      {
        n: "Contramedidas de oleada holográfica",
        t: "Siempre que un agente dispare a un agente EXOARMADURA XV26 SIGILO amigo a más de 6\" de él, en el paso de Tirar dados de ataque, el atacante debe descartar 1 de sus éxitos normales sin resolver (o 1 de sus éxitos críticos si no hay normales). Esto no es acumulativo con estar ofuscado.",
      },
      {
        n: "Cazadores pacientes",
        t: "Siempre que un agente EXOARMADURA XV26 SIGILO amigo dispare o combata contra un agente enemigo usado, las armas de dicho agente amigo tienen la regla de armas Equilibrada y sus armas a distancia, además, tienen la regla de armas Saturación.",
      },
      {
        n: "Vínculos de unidad",
        t: "Siempre que un agente EXOARMADURA XV26 SIGILO amigo (salvo DRON) se active, si es visible para otro agente EXOARMADURA XV26 SIGILO amigo (salvo DRON) y está a 6\" o menos de él, puedes ignorar cualquier modificador al LPA de ese primer agente amigo y elegir una de las siguientes opciones:\n• Ignora cualquier cambio al atributo Movimiento de ese primer agente amigo por estar lesionado hasta el final de esa activación.\n• Ignora cualquier cambio al atributo Impactar de las armas de ese primer agente amigo por estar lesionado hasta el final de esa activación.",
      },
    ],
    f: [
      {
        n: "Propulsores al máximo",
        t: "Usa este ardid de tiroteo cuando un agente EXOARMADURA XV26 SIGILO amigo (salvo DRON) se active o reaccione. Hasta el final de esa activación/reacción, puedes ignorar la distancia vertical que mueve una de las veces que trepe o se deje caer.",
      },
      {
        n: "Protocolos de salvamento",
        t: "Usa este ardid de tiroteo cuando un agente EXOARMADURA XV26 SIGILO amigo (salvo DRON) sea elegido como blanco válido de una acción de Disparar. Elige un agente EXOARMADURA XV26 SIGILO DRON amigo, visible para ese agente amigo y a 3\" o menos de él, para que sea tomado como blanco válido en su lugar (aunque no fuera válido normalmente en este caso). Ese agente DRON amigo solo está en cobertura u ofuscado si el blanco original lo está. Este ardid no tiene efecto si el arma a distancia tiene las reglas de armas Área o Ráfaga.",
      },
      {
        n: "Retropropulsores vectorizados",
        t: "Usa este ardid de tiroteo cuando un agente enemigo termine una acción de Cargar dentro de la zona de control de un agente EXOARMADURA XV26 SIGILO amigo (salvo DRON). Interrumpe esa acción para usar esta regla. Si lo haces, ese agente amigo puede realizar de inmediato una acción de Retroceder libre, pero no puede mover más de 3\" durante esa acción. Las reglas del oponente no pueden impedir esta acción (esto tiene preferencia sobre esas reglas). A continuación, ese agente enemigo puede realizar inmediatamente una acción libre de Reposicionarse usando el movimiento que le quede de la primera acción de Cargar, y puede hacerlo aunque haya realizado una acción que prohíba realizar la acción de Reposicionarse.",
      },
      {
        n: "Camuflaje fantasmal",
        t: "Usa este ardid de tiroteo al final de la activación de un agente EXOARMADURA XV26 SIGILO amigo. Si ese agente tiene una orden de trabarse, cámbiala a ocultarse. Cada agente amigo solo puede usar este ardid una vez por batalla.",
      },
    ],
  },
  eq: [
    {
      n: "Filtros solnegro avanzados",
      t: "Siempre que un agente EXOARMADURA XV26 SIGILO amigo dispare a un agente ofuscado, no tienes que descartar un éxito por ello. Todos los demás efectos de ofuscado se siguen aplicando normalmente.",
    },
    {
      n: "Selectores de objetivo integrados",
      t: "Siempre que reacciones, puedes hacerlo con 1 AGENTE EXOARMADURA XV26 SIGILO amigo que tenga una orden de ocultarse y que esté a más de 3\" de todo agente enemigo, pero, antes de reaccionar, debes cambiar su orden a trabarse y solo puede realizar la acción Disparar durante esa reacción.",
    },
    {
      n: "Multiapuntadores xv26",
      t: "Una vez por punto de inflexión, cuando un agente EXOARMADURA XV26 SIGILO amigo realice la acción de Disparar y elijas un cañón rotativo (barrido), puedes usar esta regla. Si lo haces, elige 1 de las siguientes opciones:\n• Hasta el final de esa acción, esa arma tiene la regla de arma Ráfaga 2\".\n• Hasta el final de esa acción, esa arma tiene la regla de arma Ráfaga 3\", pero no puedes elegir más de 1 blanco secundario.",
    },
    {
      n: "Interferidores de redes",
      t: "GAMBITO ESTRATÉGICO. Selecciona un marcador de objetivo o de misión. Hasta el final del punto de inflexión, al determinar el control de un marcador, considera el atributo LPA total de los agentes agentes enemigos que lo estén disputando como si fuera 1 punto menor si al menos uno de dichos agentes enemigos está a 3\" o menos de un agente EXOARMADURAS XV26 SIGILO amigo. Ten en cuenta que esto no es un cambio al atributo LPA, así que cualquier cambio se acumula con esto.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Octubre 2026",
      ee: [
        {
          s: "Agente neutralizador, regla pack de sensores multiespectro",
          t: "Eliminada la parte relevante de la segunda frase: “Una vez por punto de inflexión, cuando tu oponente vaya a activar a un agente enemigo a 8\" o menos de este agente se active, […]”",
        },
      ],
    },
    {
      v: "Comentarios de reglas · Octubre 2026",
      ee: [
        { s: "Agente designador", t: "Añadida la acción única “Marcador telemétrico concentrado”." },
        {
          s: "Agente designador, acción marcador telemétrico concentrado",
          t: "Cambia la tercera frase del efecto a: \"Si lo haces, mejora en 1 el atributo Impactar de las armas a distancia en la tarjeta de datos de ese agente amigo hasta el final de esa acción\".",
        },
        {
          s: "Agente faro celeste, regla baliza",
          t: "Cambia a: \"En el paso de Preparación de cada fase de estrategia, cuando ganes PM, si tu marcador de baliza está colocado en la zona de aniquilación tira 1D6, sumando +1 al resultado por cada marcador de objetivo a 6\" o menos de tu marcador de baliza. Si el resultado es 5+, ganas 1 PM\".",
        },
        {
          s: "Agentes dron telemétrico mv75 y dron de combate mv15, regla dron",
          t: "Añade este texto al final del último punto: “También se ignora para las condiciones de victoria y la obtención de PV si requieren que los agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos (si escapa/sobrevive/queda incapacitado, determinar cuántos agentes deben escapar/sobrevivir/quedar incapacitados, etc)”.",
        },
        {
          s: "Agente neutralizador, regla pack de sensores multiespectro",
          t: "Eliminada la parte relevante de la segunda frase: “Una vez por punto de inflexión, cuando un agente enemigo a 8\" o menos de este agente y visible para él es activado, […]”",
        },
        {
          s: "Ardides de tiroteo, protocolos de salvamento",
          t: "Añade este texto entre la segunda y la tercera frase: “Ese agente DRON amigo solo está en cobertura u ofuscado si el blanco original lo está\". P: Si un agente está en guardia, ¿puede realizar un disparo a bocajarro antes de realizar una acción Retroceder con el ardid de tiroteo Retropropulsores vectorizados? R: Sí. P: Las reglas que tienen efecto cuando un agente \"termina un movimiento\" (p. ej. Hemos venido a por ti de GARRA NÉMESIS), ¿ocurren aún antes de que un agente realice una acción Retroceder con el ardid de tiroteo Retropropulsores vectorizados? R: Sí.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Ardides de tiroteo, retropropulsores vectorizados",
          t: "Cambiar la parte relevante a: \"Si lo haces, ese agente amigo puede realizar de inmediato una acción de Retroceder libre, pero no puede mover más de 3\" durante esa acción. Las reglas del oponente no pueden impedir esta acción (esto tiene preferencia sobre esas reglas). A continuación [...]\"",
        },
        {
          s: "Equipo de facción, interferidores de redes",
          t: "Cambia a: “GAMBITO ESTRATÉGICO. Selecciona un marcador de objetivo o de misión. Hasta el final del punto de inflexión, al determinar el control de un marcador, considera el atributo LPA total de los agentes agentes enemigos que lo estén disputando como si fuera 1 punto menor si al menos uno de dichos agentes enemigos está a 3” o menos de algún agente EXOARMADURAS XV26 SIGILO amigo. Ten en cuenta que esto no es un cambio al atributo LPA, así que cualquier cambio se acumula con esto”.",
        },
        {
          s: "Equipo de facción, multiapuntador xv26",
          t: "Cambiar la parte relevante a: \"[…] puedes usar esta regla. Si lo haces, elige 1 de las siguientes opciones: • \u0007Hasta el final de esa acción, esa arma tiene la regla de arma Ráfaga 2\". • \u0007Hasta el final de esa acción, esa arma tiene la regla de arma Ráfaga 3\", pero no puedes elegir más de 1 blanco secundario.\"",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Reconocimiento"],
    required: [
      {
        type: "SHAS’VRE",
        count: 1,
        loadouts: [
          { label: "Pistola de inducción; cañón rotativo", w: [{ n: "Pistola de inducción" }, { n: "Cañón rotativo" }] },
          { label: "Pistola de inducción; bláster fundidor", w: [{ n: "Pistola de inducción" }, { n: "Bláster fundidor" }] },
        ],
      },
      { type: "DRON TELEMÉTRICO MV75", count: 1 },
      { type: "DRON DE COMBATE MV15", count: 1 },
    ],
    pool: {
      slots: 4,
      note: "Salvo Infiltradores, cada agente solo una vez. Hasta dos blásteres fundidores en total.",
      entries: [
        {
          type: "DESIGNADOR",
          max: 1,
          loadouts: [
            { label: "Cañón rotativo; puños", w: [{ n: "Cañón rotativo" }, { n: "Puños" }] },
            { label: "Bláster fundidor; puños", w: [{ n: "Bláster fundidor" }, { n: "Puños" }] },
          ],
        },
        {
          type: "INFILTRADOR",
          max: null,
          loadouts: [
            { label: "Cañón rotativo; puños", w: [{ n: "Cañón rotativo" }, { n: "Puños" }] },
            { label: "Bláster fundidor; puños", w: [{ n: "Bláster fundidor" }, { n: "Puños" }] },
          ],
        },
        {
          type: "LIBERADOR",
          max: 1,
          loadouts: [
            { label: "Cañón rotativo; puños", w: [{ n: "Cañón rotativo" }, { n: "Puños" }] },
            { label: "Bláster fundidor; puños", w: [{ n: "Bláster fundidor" }, { n: "Puños" }] },
          ],
        },
        {
          type: "FARO CELESTE",
          max: 1,
          loadouts: [
            { label: "Cañón rotativo; puños", w: [{ n: "Cañón rotativo" }, { n: "Puños" }] },
            { label: "Bláster fundidor; puños", w: [{ n: "Bláster fundidor" }, { n: "Puños" }] },
          ],
        },
        {
          type: "NEUTRALIZADOR",
          max: 1,
          loadouts: [
            { label: "Cañón rotativo; puños", w: [{ n: "Cañón rotativo" }, { n: "Puños" }] },
            { label: "Bláster fundidor; puños", w: [{ n: "Bláster fundidor" }, { n: "Puños" }] },
          ],
        },
      ],
    },
    constraints: [{ match: "fundidor", max: 2, label: "Máx. 2 blásteres fundidores", msg: "Solo puedes incluir hasta dos blásteres fundidores." }],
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

// ============================================================
//  data/siembrasangres.js — Siembrasangres
//  Generado desde el PDF oficial: Goremongers (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['siembrasangres'] = {
  id: "siembrasangres",
  name: "Siembrasangres",
  subfaction: "Caos (Khorne)",
  icon: "🪓",
  img: "imagenes/siembrasangres.webp",
  desc: "Cultistas de Khorne que acechan a sus presas y se bañan en su sangre en nombre del Dios de la Sangre.",
  tags: ["Caos", "Reconocimiento", "Buscar y destruir"],
  version: "Agosto 2026",
  source: "Goremongers (oct. 2026)",
  ops: [
    {
      id: "heraldo-de-sangre",
      name: "Heraldo de Sangre Siembrasangre",
      type: "HERALDO DE SANGRE",
      img: "imagenes/siembrasangres-img/heraldo-de-sangre-siembrasangre.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 11 },
      kw: ["SIEMBRASANGRE", "CAOS", "LÍDER", "HERALDO DE SANGRE"],
      w: [
        { n: "Icono de Khorne", a: 4, i: "2+", d: "4/4", r: ["Alcance 8\"", "Saturación"] },
        { n: "Cuchilla sierra", a: 4, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Favor de Khorne",
          t: "Una vez durante cada una de las activaciones de este agente, antes o después de que realice una acción, si su DEPÓSITO SANGRIENTO está vacío, puedes incrementar su DEPÓSITO SANGRIENTO.",
        },
        {
          n: "Apoteosis inminente",
          t: "Una vez por batalla, cuando un dado de ataque inflija daño normal a este agente, puedes ignorar ese daño infligido.",
        },
      ],
    },
    {
      id: "aspirante",
      name: "Siembrasangre Aspirante",
      type: "ASPIRANTE",
      img: "imagenes/siembrasangres-img/siembrasangre-aspirante.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 10 },
      kw: ["SIEMBRASANGRE", "CAOS", "ASPIRANTE"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Archa sierra", a: 4, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Ansia de sangre obsesiva",
          t: "Una vez por punto de inflexión, cuando un agente con esta regla termina una acción de Combatir, si ya no tiene agentes enemigos en su zona de control, puedes usar esta regla. Si lo haces, si ya no se encuentra en la zona de control de agentes enemigos, puede realizar inmediatamente una acción libre de Cargar (incluso aunque ya haya realizado la acción de Cargar durante esa activación), pero no puede moverse más de 2\" durante esa acción. Hacerlo no le impide realizar una acción de Cargar, Correr o Reposicionarse más tarde durante esa activación.",
        },
      ],
    },
    {
      id: "cazasangre",
      name: "Siembrasangre Cazasangre",
      type: "CAZASANGRE",
      img: "imagenes/siembrasangres-img/siembrasangre-cazasangre.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 10 },
      kw: ["SIEMBRASANGRE", "CAOS", "CAZASANGRE"],
      w: [{ n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Filo ritual", a: 4, i: "3+", d: "3/5", r: ["Ritual*"] }],
      ru: [
        {
          n: "Ritual",
          t: "Cuando este agente utilice esta arma, la primera vez durante esa secuencia que inflijas daño a un agente en su zona de control, puedes incrementar el DEPÓSITO SANGRIENTO de este agente. Ten en cuenta que esto es acumulativo con las reglas normales para incrementar su DEPÓSITO SANGRIENTO (es decir, si incapacita a un agente en su zona de control).",
        },
        {
          n: "Ritual de Transfusión (1PA)",
          t: "Disminuye el DEPÓSITO SANGRIENTO de este agente. En lugar de usar una regla SANGUAVITAE, puedes incrementar el DEPÓSITO SANGRIENTO de otro agente SIEMBRASANGRE amigo distinto a 8\" o menos de este agente. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o si su DEPÓSITO SANGRIENTO está vacío.",
          isAct: true,
        },
      ],
    },
    {
      id: "empalador",
      name: "Siembrasangre Empalador",
      type: "EMPALADOR",
      img: "imagenes/siembrasangres-img/siembrasangre-empalador.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 10 },
      kw: ["SIEMBRASANGRE", "CAOS", "EMPALADOR"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Clavacarnes (disparo)", a: 4, i: "3+", d: "4/5", r: ["Críticos de penetración 1", "Alcance 8\"", "Aturdidora", "Atraer*"] },
        { n: "Clavacarnes (apuñalar)", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Atraer",
          t: "Cuando este agente dispare con esta arma, al inicio del paso de Resolver dados de ataque (antes de infligir daño), puedes mover al blanco hasta x\". X es tu número total de dados de ataque no bloqueados exitosos, multiplicado por 2. El blanco debe ser movido a una localización en la que pueda ser colocado tan cerca de este agente como sea posible, determinada por las x\" que decidas usar. El movimiento debe hacerse en uno o más incrementos en línea recta, y cada incremento se redondeará siempre al alza hasta la pulgada más cercana. Cuando el blanco se deje caer durante dicho movimiento, ignora la distancia vertical. A continuación puedes descartar cualquiera de tus dados de ataque exitosos no bloqueados (en otras palabras, puedes elegir no infligir daño con cualquier cantidad de ellos)",
        },
        {
          n: "Alimentado Por las Vísceras (1PA)",
          t: "Disminuye el DEPÓSITO SANGRIENTO de este agente. Hasta que use cualquier perfil de su clavacarnes, todos estos perfiles tienen la regla de arma Severa. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o si su DEPÓSITO SANGRIENTO está vacío.",
          isAct: true,
        },
      ],
    },
    {
      id: "incitador",
      name: "Siembrasangre Incitador",
      type: "INCITADOR",
      img: "imagenes/siembrasangres-img/siembrasangre-incitador.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 10 },
      kw: ["SIEMBRASANGRE", "CAOS", "INCITADOR"],
      w: [
        {
          n: "Pistolas automáticas dobles (concentradas)",
          a: 4,
          i: "3+",
          d: "2/2",
          r: ["Alcance 8\"", "Incesante", "Devastadora 1", "Desgarradora"],
        },
        { n: "Pistolas automáticas dobles (a bocajarro)", a: 4, i: "3+", d: "3/4", r: ["Desgarradora", "Incesante"] },
      ],
      ru: [
        {
          n: "Correr y Ametrallar (1PA)",
          t: "Realiza una acción libre de Correr y una acción libre de Disparar con este agente en cualquier orden. Solo puedes elegir unas pistolas automáticas dobles para esa acción de Disparar. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, o si tiene una orden de ocultarse.",
          isAct: true,
        },
        {
          n: "Incitar a la caza",
          t: "Cuando este agente incapacite a un agente enemigo desde más de 2\" de distancia, antes de que ese agente enemigo sea retirado de la zona de aniquilación, puedes incrementar el DEPÓSITO SANGRIENTO de un agente SIEMBRASANGRE amigo a 8\" o menos de ese agente enemigo. Cuando este agente inflija daño a un agente enemigo con cualquiera de los perfiles de sus pistolas automáticas dobles pero no lo incapacite, ese agente enemigo gana una de tus fichas de Ampollas (si no tiene ya una). Durante la activación o reacción de un agente SIEMBRASANGRE amigo, antes o después de que realice una acción, si se encuentra a 8\" o menos de un agente enemigo que tenga una de tus fichas de Ampollas puedes retirar esa ficha e incrementar el DEPÓSITO SANGRIENTO de ese agente amigo.",
        },
      ],
    },
    {
      id: "reclamacraneos",
      name: "Siembrasangre Reclamacráneos",
      type: "RECLAMACRÁNEOS",
      img: "imagenes/siembrasangres-img/siembrasangre-reclamacraneos.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 10 },
      kw: ["SIEMBRASANGRE", "CAOS", "RECLAMACRÁNEOS"],
      w: [{ n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Gran hacha sierra", a: 4, i: "3+", d: "5/6", r: ["Brutal"] }],
      ru: [
        {
          n: "Bruto",
          t: "Siempre que un dado de ataque vaya a infligir Daño crítico a este agente, puedes decidir que ese dado inflija Daño normal en su lugar.",
        },
        {
          n: "Reclamar cráneo",
          t: "Una vez por punto de inflexión, si este agente incapacita a un agente enemigo con su gran hacha sierra, ganas 1PM.",
        },
      ],
    },
    {
      id: "acechante",
      name: "Siembrasangre Acechante",
      type: "ACECHANTE",
      img: "imagenes/siembrasangres-img/siembrasangre-acechante.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 10 },
      kw: ["SIEMBRASANGRE", "CAOS", "ACECHANTE"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Picos destripadores", a: 4, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Garfios de escalada",
          t: "Siempre que este agente trepa hacia arriba, puedes considerar la distancia vertical como 2\" (sin importar la distancia real que mueva en vertical dicho agente).",
        },
        {
          n: "Acechar en tejados",
          t: "Cuando este agente combata durante una activación en la que se haya dejado caer desde terreno Aventajado al menos 2” por encima del suelo de la zona de aniquilación, o cuando este agente combate contra un agente enemigo que se encuentre en terreno Aventajado al menos 2” por encima del suelo de la zona de aniquilación, las armas de combate de este agente tienen la regla de armas Implacable.",
        },
      ],
    },
  ],
  fr: {
    name: "Depósitos sangrientos",
    type: "REGLA DE FACCIÓN",
    text: "Cada agente SIEMBRASANGRE amigo tiene un DEPÓSITO SANGRIENTO con tres niveles posibles de capacidad: lleno, medio lleno y vacío. Empieza la batalla como medio lleno. Cuando incrementas un DEPÓSITO SANGRIENTO, sube un nivel; cuando lo disminuyes, baja un nivel. No puedes incrementar un DEPÓSITO SANGRIENTO cuando ya está lleno, ni disminuirlo cuando ya está vacío (ver el diagrama en el reverso). Cuando un agente SIEMBRASANGRE amigo incapacita a un agente en su zona de control, o a 2\" o menos de él y visible para él, puedes incrementar su DEPÓSITO SANGRIENTO. Cuando un agente SIEMBRASANGRE amigo utiliza una regla SANGUAVITAE, debes disminuir su DEPÓSITO SANGRIENTO. LLENO DISMINUIR INCREMENTAR MEDIO LLENO DISMINUIR INCREMENTAR VACÍO (RETIRAR FICHA)",
    orders: [
      {
        n: "Runas de khorne",
        t: "Cada agente SIEMBRASANGRE amigo no puede perder más de 8 heridas por acción de Disparar. Cuando un agente SIEMBRASANGRE amigo incapacita a un agente en su zona de control, o a 2\" o menos de él y visible para él, puedes incrementar su DEPÓSITO SANGRIENTO. Cuando un agente SIEMBRASANGRE amigo utiliza una regla SANGUAVITAE, debes disminuir su DEPÓSITO SANGRIENTO. LLENO DISMINUIR INCREMENTAR MEDIO LLENO DISMINUIR INCREMENTAR VACÍO (RETIRAR FICHA)",
      },
      { n: "Sanguavitae", t: "" },
      {
        n: "Sanguavitae · Manía",
        t: "CUÁNDO Durante la activación de un agente SIEMBRASANGRE amigo, antes o después de que realice una acción. EFECTO Hasta el inicio de la siguiente activación de ese agente, suma 1 a su atributo LPA.",
      },
      {
        n: "Sanguavitae · Furia",
        t: "CUÁNDO Durante la activación de un agente SIEMBRASANGRE amigo, antes o después de que realice una acción. EFECTO Ese agente puede realizar dos acciones de Combatir durante esa activación, y la segunda es libre. Cada regla SANGUAVITAE especifica cuándo puede ser usada, y debes disminuir el DEPÓSITO SANGRIENTO del agente. No puedes usar la misma regla SANGUAVITAE más de una vez por activación o reacción, y no puedes usar más de dos reglas SANGUAVITAE por activación o reacción. No puedes usar Manía y Furia durante una misma activación.",
      },
      {
        n: "Sanguavitae · Rejuvenecer",
        t: "CUÁNDO Durante la activación o reacción de un agente SIEMBRASANGRE amigo, antes o después de que realice una acción. EFECTO Ese agente recupera hasta 1D3+1 heridas perdidas.",
      },
      {
        n: "Sanguavitae · Rabia",
        t: "CUÁNDO Cuando un agente SIEMBRASANGRE amigo realice una acción de Combatir. EFECTO Hasta el final de esa acción, suma 1 al atributo Ataque de las armas de combate de ese agente.",
      },
      {
        n: "Sanguavitae · Embestir",
        t: "CUÁNDO Cuando un agente SIEMBRASANGRE amigo realice la acción de Cargar durante su activación. EFECTO Cuando ese agente termine de moverse durante esa acción, puedes infligir 1D3 daños a un agente enemigo en su zona de control.",
      },
      {
        n: "Sanguavitae · Acelerar",
        t: "CUÁNDO Cuando un agente SIEMBRASANGRE amigo realice la acción de Cargar o de Reposicionarse. EFECTO Hasta el final de esa acción, suma 1\" al atributo Movimiento de ese agente.",
      },
    ],
  },
  frs: [
    {
      name: "Depósitos sangrientos",
      text: "Cada agente SIEMBRASANGRE amigo tiene un DEPÓSITO SANGRIENTO con tres niveles posibles de capacidad: lleno, medio lleno y vacío. Empieza la batalla como medio lleno. Cuando incrementas un DEPÓSITO SANGRIENTO, sube un nivel; cuando lo disminuyes, baja un nivel. No puedes incrementar un DEPÓSITO SANGRIENTO cuando ya está lleno, ni disminuirlo cuando ya está vacío (ver el diagrama en el reverso). Cuando un agente SIEMBRASANGRE amigo incapacita a un agente en su zona de control, o a 2\" o menos de él y visible para él, puedes incrementar su DEPÓSITO SANGRIENTO. Cuando un agente SIEMBRASANGRE amigo utiliza una regla SANGUAVITAE, debes disminuir su DEPÓSITO SANGRIENTO. LLENO DISMINUIR INCREMENTAR MEDIO LLENO DISMINUIR INCREMENTAR VACÍO (RETIRAR FICHA)",
      subs: [],
    },
    {
      name: "Runas de khorne",
      text: "Cada agente SIEMBRASANGRE amigo no puede perder más de 8 heridas por acción de Disparar. Cuando un agente SIEMBRASANGRE amigo incapacita a un agente en su zona de control, o a 2\" o menos de él y visible para él, puedes incrementar su DEPÓSITO SANGRIENTO. Cuando un agente SIEMBRASANGRE amigo utiliza una regla SANGUAVITAE, debes disminuir su DEPÓSITO SANGRIENTO. LLENO DISMINUIR INCREMENTAR MEDIO LLENO DISMINUIR INCREMENTAR VACÍO (RETIRAR FICHA)",
      subs: [],
    },
    {
      name: "Sanguavitae",
      text: "",
      subs: [
        {
          n: "Manía",
          t: "CUÁNDO Durante la activación de un agente SIEMBRASANGRE amigo, antes o después de que realice una acción. EFECTO Hasta el inicio de la siguiente activación de ese agente, suma 1 a su atributo LPA.",
        },
        {
          n: "Furia",
          t: "CUÁNDO Durante la activación de un agente SIEMBRASANGRE amigo, antes o después de que realice una acción. EFECTO Ese agente puede realizar dos acciones de Combatir durante esa activación, y la segunda es libre. Cada regla SANGUAVITAE especifica cuándo puede ser usada, y debes disminuir el DEPÓSITO SANGRIENTO del agente. No puedes usar la misma regla SANGUAVITAE más de una vez por activación o reacción, y no puedes usar más de dos reglas SANGUAVITAE por activación o reacción. No puedes usar Manía y Furia durante una misma activación.",
        },
        {
          n: "Rejuvenecer",
          t: "CUÁNDO Durante la activación o reacción de un agente SIEMBRASANGRE amigo, antes o después de que realice una acción. EFECTO Ese agente recupera hasta 1D3+1 heridas perdidas.",
        },
        {
          n: "Rabia",
          t: "CUÁNDO Cuando un agente SIEMBRASANGRE amigo realice una acción de Combatir. EFECTO Hasta el final de esa acción, suma 1 al atributo Ataque de las armas de combate de ese agente.",
        },
        {
          n: "Embestir",
          t: "CUÁNDO Cuando un agente SIEMBRASANGRE amigo realice la acción de Cargar durante su activación. EFECTO Cuando ese agente termine de moverse durante esa acción, puedes infligir 1D3 daños a un agente enemigo en su zona de control.",
        },
        {
          n: "Acelerar",
          t: "CUÁNDO Cuando un agente SIEMBRASANGRE amigo realice la acción de Cargar o de Reposicionarse. EFECTO Hasta el final de esa acción, suma 1\" al atributo Movimiento de ese agente.",
        },
      ],
    },
  ],
  pl: {
    s: [
      {
        n: "Tenacidad sangrienta",
        t: "Cuando un agente SIEMBRASANGRE amigo combata o contraataque, la primera vez que tu oponente golpee durante esa secuencia, reduce a la mitad el daño infligido (redondeando al alza y hasta un mínimo de 2).",
      },
      {
        n: "Cazar por la sangre",
        t: "Elige un agente SIEMBRASANGRE amigo. Si tiene una orden de Ocultarse, cámbiala a Trabarse. A continuación, puede realizar de inmediato una acción libre de Cargar, pero no puede moverse más de 3\" durante dicha acción.",
      },
      {
        n: "Violencia mejorada",
        t: "Cuando el DEPÓSITO SANGRIENTO de un agente SIEMBRASANGRE amigo esté:\n• Medio lleno, sus armas de combate tienen la regla de armas Equilibrada.\n• Lleno, sus armas de combate tienen la regla de armas Implacable.",
      },
      {
        n: "Resistencia aumentada",
        t: "Cuando un agente dispare contra un agente SIEMBRASANGRE amigo, si el DEPÓSITO SANGRIENTO de ese agente amigo está:\n• Medio lleno, puedes repetir uno de tus dados de defensa.\n• Lleno, puedes repetir cualesquiera de tus dados de defensa.",
      },
    ],
    f: [
      {
        n: "Morir matando",
        t: "Usa este ardid de tiroteo cuando un agente SIEMBRASANGRE amigo resulte incapacitado, antes de retirarlo de la zona de aniquilación. Inflige daño, determinado por el DEPÓSITO SANGRIENTO de ese agente amigo, a un agente enemigo en la zona de control de ese agente amigo. Inflígele:\n• 1D3 si está vacío.\n• 1D3+1 si está medio lleno.\n• 1D3+2 si está lleno.",
      },
      {
        n: "Lacerar carne",
        t: "Usa este ardid de tiroteo cuando un agente SIEMBRASANGRE amigo con un DEPÓSITO SANGRIENTO vacío sea activado o reaccione. Incrementa el DEPÓSITO SANGRIENTO de ese agente. Al final de esa activación o reacción, disminuye su DEPÓSITO SANGRIENTO (no puedes aprovechar esta disminución para usar una regla SANGUAVITAE); si no puedes disminuir el DEPÓSITO SANGRIENTO, inflígele 1D3 daños.",
      },
      {
        n: "Agresión desenfrenada",
        t: "Usa este ardid de tiroteo cuando un agente SIEMBRASANGRE amigo combata durante una activación en la que haya realizado una acción de Cargar, al final del paso de Tirar dados de ataque. Hasta el final de esa secuencia, las armas de combate de ese agente tienen la regla de armas Severa.",
      },
      {
        n: "Ansia de sangre",
        t: "Usa este ardid de tiroteo cuando vayas a reaccionar. Puedes hacerlo con un agente SIEMBRASANGRE amigo que tenga una orden de Ocultarse, pero antes de que reaccione debes cambiar su orden a Trabarse y durante esa reacción no podrá llevar a cabo acciones que no sean Cargar, Combatir o Disparar.",
      },
    ],
  },
  eq: [
    {
      n: "Sello del caos",
      t: "Una vez por punto de inflexión, cuando un agente enemigo dispare contra un agente SIEMBRASANGRE amigo, al inicio del paso de Tirar dados de defensa puedes usar esta regla. Si lo haces, hasta el final de esa secuencia empeora en 1 la x de la regla de armas Penetración (si la hay). Eso significa que Penetración 1 se ignoraría.",
    },
    {
      n: "Cadenas de muñeca",
      t: "Una vez por punto de inflexión, cuando un agente SIEMBRASANGRE amigo realice la acción de Disparar y selecciones un arma a distancia, puedes usar esta regla. Si lo haces, hasta el final de esa acción las siguientes armas de combate se tratan como armas a distancia con la regla de armas Alcance 2\": cuchilla sierra, archa sierra, gran hacha sierra (ignora su regla de armas Brutal), picos destripadores. Si esa arma de combate tienen las regla de armas Equilibrada o Implacable debido al ardid de estrategia Violencia mejorada, tiene esas reglas de armas mientras sea un arma a distancia.",
    },
    {
      n: "Tótem sanguinolento",
      t: "Antes de la batalla, puedes desplegar uno de tus marcadores de Tótem sanguinolento completamente dentro de tu territorio y a más de 2\" de otros marcadores (salvo tu marcador de Cadáver ensangrentado). Cuando un agente enemigo a 3\" o menos de tu marcador de Tótem sanguinolento dispare, combata o contraataque, tu oponente no podrá repetir sus dados de ataque.",
    },
    {
      n: "Cadáver ensangrentado",
      t: "Antes de la batalla, puedes desplegar hasta uno de tus marcadores de Cadáver ensagrentado completamente dentro de tu territorio y a más de 2\" de otros marcadores (salvo tu marcador de Tótem sanguinolento). Los agentes SIEMBRASANGRE amigos pueden realizar la acción Recoger marcador sobre ese marcador. En el paso de Preparación de cada fase de estrategia, puedes incrementar el DEPÓSITO SANGRIENTO de un agente SIEMBRASANGRE amigo que controle dicho marcador, a menos que ese agente amigo se encuentre en la zona de control de un agente enemigo.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Agosto 2026",
      ee: [
        {
          s: "Equipo de facción, cadenas de muñeca",
          t: "Añade este texto al final: \"Si esa arma de combate tienen las regla de armas Equilibrada o Implacable debido al ardid de estrategia Violencia mejorada, tiene esas reglas de armas mientras sea un arma a distancia.\"",
        },
        {
          s: "Agente aspirante, regla ansia de sangre obsesiva",
          t: "Cambia la parte relevante de la primera frase por: \"Una vez por punto de inflexión, cuando un agente con esta regla termina la acción de combatir, […]\"",
        },
        { s: "Agente empalador", t: "Añadida acción única “Alimentado por las vísceras\"." },
        {
          s: "Agente empalador, perfil de arma clavacarnes (a distancia)",
          t: "Añadida la regla de arma \"Críticos de penetración 1\" y eliminada la regla de arma \"Presa*\".",
        },
        {
          s: "Agente empalador, regla de arma *atraer",
          t: "Añade este texto al final: \"A continuación puedes descartar cualquiera de tus dados de ataque exitosos no bloqueados (en otras palabras, puedes elegir no infligir daño con cualquier cantidad de ellos)\".",
        },
        { s: "Reglas de facción, sanguavitae, rejuvenecer, efecto", t: "Cambia a: \"Ese agente recupera 1D3+1 heridas perdidas\"." },
        {
          s: "Reglas de facción, sanguavitae, embestir, cuándo",
          t: "Cambia a: \"Cuando un agente SIEMBRASANGRE amigo realiza la acción de Cargar durante su activación\".",
        },
        {
          s: "Ardides de estrategia, tenacidad sangrienta",
          t: "Cambiar la parte relevante a: “[...] (redondeando al alza y hasta un mínimo de 2)”.",
        },
        {
          s: "Agente acechante, regla garfios de escalada",
          t: "Cambiar la parte relevante a: “Siempre que este agente trepe, puedes tratar la distancia vertical como […]”",
        },
        {
          s: "Agente acechante, regla acechar en tejados",
          t: "Cambia a: \"Siempre que este agente combata durante una activación en la que se haya dejado caer desde terreno Aventajado al menos 2\" por encima del suelo de la zona de aniquilación, o siempre que este agente combata contra un agente enemigo que esté en terreno Aventajado al menos 2\" por encima del suelo de la zona de aniquilación, las armas de combate de este agente tienen la regla de armas Implacable\". Esta sección aclara interacciones complejas o ambiguas entre reglas. P: Al determinar si el DEPÓSITO SANGRIENTO de un agente amigo está lleno a efectos del ardid de estrategia Violencia mejorada, ¿debo comprobarlo antes o después de reducir su Depósito sangriento para cualquier Sanguavitae (p.ej. Furia) para esa acción? R: Después.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente heraldo de sangre, regla favor de khorne",
          t: "Cambiar la parte relevante a: “Una vez durante cada una de las activaciones de este agente, antes o después de que realice una acción,si su DEPÓSITO SANGRIENTO está vacío, […]”",
        },
        {
          s: "Agente heraldo de sangre, regla apoteosis inminente",
          t: "Cambiar la parte relevante a: ”Una vez por batalla, cuando un dado de ataque inflija Daño normal a este agente, […]”",
        },
        {
          s: "Agente aspirante, regla ansia de sangre obsesiva",
          t: "Cambia las partes relevantes de la primera frase por: “Una vez durante cada una de las activaciones de este agente, cuando este agente termine una acción de Combatir, si ya no tiene agentes enemigos en su zona de control, puedes usar esta regla. Si lo haces, puede realizar inmediatamente una acción libre de Cargar[...]”",
        },
        {
          s: "Agente incitador, incitar a la caza",
          t: "Cambia la parte relevante de la primera frase del segundo párrafo a: Cuando este agente inflija daño a un agente enemigo con cualquiera de los perfiles de sus pistolas automáticas dobles pero no lo incapacite, [...]”",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Buscar y destruir"],
    required: [{ type: "HERALDO DE SANGRE", count: 1 }],
    pool: {
      slots: 7,
      note: "Salvo Aspirantes, cada agente solo una vez.",
      entries: [
        { type: "ASPIRANTE", max: null },
        { type: "CAZASANGRE", max: 1 },
        { type: "EMPALADOR", max: 1 },
        { type: "INCITADOR", max: 1 },
        { type: "RECLAMACRÁNEOS", max: 1 },
        { type: "ACECHANTE", max: 1 },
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

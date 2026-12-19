// ============================================================
//  data/corsarios-vacio.js — Corsarios del Vacío
//  Generado desde el PDF oficial: Corsair Voidscarred (ene. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['corsarios-vacio'] = {
  id: "corsarios-vacio",
  name: "Corsarios del Vacío",
  subfaction: "Aeldari",
  icon: "🏴‍☠️",
  img: "imagenes/corsarios-vacio.webp",
  desc: "Piratas aeldari curtidos por el vacío, que mezclan audacia, tecnología robada y psíquicos errantes.",
  tags: ["Aeldari", "Infiltración", "Reconocimiento"],
  version: "Enero 2026",
  source: "Corsair Voidscarred (ene. 2026)",
  ops: [
    {
      id: "ferarca",
      name: "Ferarca del Vacío",
      type: "FERARCA",
      img: "imagenes/corsarios-vacio-img/ferarca-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 9 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "LÍDER", "FERARCA"],
      w: [
        { n: "Neurodisruptor", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Aturdidora", "Penetración 1"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Rifle shuriken", a: 4, i: "3+", d: "3/4", r: ["Desgarradora"] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Incursor veterano",
          t: "Este agente puede realizar una acción de 1PA como acción libre durante su activación gracias a la regla Incursores Aeldari (en lugar de solo la acción de Correr). Un paso por delante: Una vez por batalla, después de que un agente enemigo realice una acción, si este agente está apostado puedes usar esta regla. Si lo haces, tira 1D6: Si el resultado es mayor que el atributo LPA del agente enemigo, puedes interrumpir y realizar inmediatamente una acción libre de Disparar o de Combatir con este agente, pero no puedes tomar a otros agentes enemigos como blancos ni combatir contra ellos durante dicha acción (aunque se seguirán pudiendo elegir como blancos secundarios de la regla de arma Área). Tras realizar la acción, resta 1 al atributo LPA de este agente hasta el final de su siguiente activación.",
        },
      ],
    },
    {
      id: "repartedestinos",
      name: "Repartedestinos del Vacío",
      type: "REPARTEDESTINOS",
      img: "imagenes/corsarios-vacio-img/repartedestinos-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "REPARTEDESTINOS"],
      w: [
        { n: "Rifle de explorador (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle de explorador (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada", "Silenciosa"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Puños", a: 3, i: "3+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Capa de camuflaje",
          t: "Cuando un agente dispara contra este agente:\n• Ignora la regla de arma Saturación.\n• Si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional, o en su lugar puedes guardar una salvación por cobertura como éxito crítico. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador del Vacío",
      type: "TIRADOR",
      img: "imagenes/corsarios-vacio-img/tirador-del-vacio.jpg",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "TIRADOR"],
      w: [
        { n: "Bláster", a: 4, i: "3+", d: "4/5", r: ["Penetración 2"] },
        { n: "Desgarrador", a: 4, i: "3+", d: "4/5", r: ["Desgarradora", "Ráfaga 2\""] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Puños", a: 3, i: "3+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "tirador-pesado",
      name: "Tirador Pesado del Vacío",
      type: "TIRADOR PESADO",
      img: "imagenes/corsarios-vacio-img/tirador-pesado-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "TIRADOR PESADO"],
      w: [
        { n: "Cañón espectral", a: 4, i: "3+", d: "6/3", r: ["Devastadora 4", "Penetración 2", "Pesada (solo Correr)"] },
        { n: "Cañón shuriken (barrido)", a: 4, i: "3+", d: "4/5", r: ["Desgarradora", "Pesada (solo Correr)", "Ráfaga 1\""] },
        { n: "Cañón shuriken (concentrado)", a: 5, i: "3+", d: "4/5", r: ["Desgarradora", "Pesada (solo Correr)"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Puños", a: 3, i: "3+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "kurnathi",
      name: "Kurnathi del Vacío",
      type: "KURNATHI",
      img: "imagenes/corsarios-vacio-img/kurnathi-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "KURNATHI"],
      w: [
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Armas de energía dobles", a: 4, i: "3+", d: "4/6", r: ["Incesante", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Maestro espadachín",
          t: "Este agente puede realizar una acción de Correr durante una activación en la que haya realizado una acción de Cargar, pero solo puede usar la distancia de movimiento que le quedase de esa acción de Cargar (hasta un máximo de 3\").",
        },
        {
          n: "Postura de esgrima",
          t: "Cuando este agente combate o contraataca, puedes resolver uno de tus éxitos antes del orden normal. Si lo haces, ese éxito debe usarse para bloquear.",
        },
      ],
    },
    {
      id: "cazador-kurnita",
      name: "Cazador Kurnita del Vacío",
      type: "CAZADOR KURNITA",
      img: "imagenes/corsarios-vacio-img/cazador-kurnita-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "CAZADOR KURNITA"],
      w: [
        { n: "Faolchú", a: 4, i: "3+", d: "1/2", r: ["Buscadora (Ligero)", "Desgarradora", "Saturación", "Silenciosa"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Vínculo del Faolchú",
          t: "La primera vez durante cada punto de inflexión que este agente contraataque, si está apostado, en el paso de Resolver dados de ataque de esa secuencia eres tú quien resuelve el primer dado de ataque (es decir, el defensor en lugar del atacante). Cazador erudito: GAMBITO ESTRATÉGICO. Elige un agente enemigo a 9\" o menos de este agente. Una vez en este punto de inflexión, durante la activación de ese agente enemigo, después de que realice una acción en la que se mueva, puedes interrumpir dicha activación para usar esta regla. Si lo haces, este agente puede realizar de inmediato una acción libre de Reposicionarse (no puede terminarla estando más lejos de lo que estaba de ese agente enemigo), o una acción libre de Cargar (puedes cambiar su orden para hacer esto, y el movimiento de dicha acción debe terminar en la zona de control de ese agente enemigo). En una zona de aniquilación que usa reglas de combate cerrado (p. ej., Zona de aniquilación: Mundo Necrópolis), ignora el terreno Muro cuando determines distancias mayores.",
        },
      ],
    },
    {
      id: "corresombras",
      name: "Corresombras del Vacío",
      type: "CORRESOMBRAS",
      img: "imagenes/corsarios-vacio-img/corresombras-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "CORRESOMBRAS"],
      w: [
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Cuchillos arrojadizos", a: 4, i: "3+", d: "2/4", r: ["Alcance 6\"", "Silenciosa"] },
        { n: "Filos de Hekatarii", a: 4, i: "3+", d: "3/5", r: ["Incesante", "Letal 5+"] },
      ],
      ru: [
        {
          n: "Mochila de parpadeo",
          t: "Cuando este agente realice una acción de Cargar, Retroceder o Reposicionarse, puede saltar por la disformidad. Si lo hace, no lo muevas. En su lugar, retíralo de la zona de aniquilación y despliégalo de nuevo completamente a 7\" o menos en horizontal de su ubicación original (en una Zona de aniquilación que use la regla de combate cerrado, como Mundo Necrópolis, esta distancia puede medirse a través de terreno Muro). Debe desplegarse en una ubicación en la que pueda colocarse y, a menos que estuviese realizando una acción de Cargar, no puede desplegarse en la zona de control de un agente enemigo.",
        },
        {
          n: "Ataque tajante",
          t: "Cuando este agente realice una acción de Reposicionarse con un salto por la disformidad (ver reverso), puedes usar esta regla. Si lo haces, después de que este agente se mueva, traza una línea imaginaria de 1 mm de diámetro y hasta 7\" de longitud entre él y su anterior ubicación. No es necesario que sea una línea recta. Inflige 1D3+2 daños a un agente enemigo por el que pase esa línea. No puedes infligir daños a un agente enemigo que no fuera visible para este agente al inicio de esa acción. Se puede colocar temporalmente un marcador redondo de 28 mm bajo este agente antes de moverlo, para ayudar a determinar este efecto. Anterior ubicación del Corresombras Hasta 7\" Agente enemigo Corresombras",
        },
      ],
    },
    {
      id: "tejealmas",
      name: "Tejealmas del Vacío",
      type: "TEJEALMAS",
      img: "imagenes/corsarios-vacio-img/tejealmas-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "PSÍQUICO", "MÉDICO", "TEJEALMAS"],
      w: [
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Canalización de Almas (1PA)",
          t: "PSÍQUICA. Elige un agente CORSARIO DEL VACÍO amigo distinto, a 6\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Curación de Almas (1PA)",
          t: "PSÍQUICA. Elige a un agente CORSARIO DEL VACÍO amigo a 6\" o menos de este agente y visible para él. Dicho agente recupera 2D3 heridas perdidas. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "pistolero-tormentaestelar",
      name: "Pistolero Tormentaestelar del Vacío",
      type: "PISTOLERO TORMENTAESTELAR",
      img: "imagenes/corsarios-vacio-img/pistolero-tormentaestelar-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "PISTOLERO TORMENTAESTELAR"],
      w: [
        { n: "Pistola fundidora", a: 4, i: "3+", d: "5/3", r: ["Alcance 3\"", "Devastadora 3", "Penetración 2"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Puños", a: 3, i: "3+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Gatillo rápido",
          t: "Este agente puede realizar acciones de Disparar aunque se encuentre en la zona de control de un agente enemigo. Si lo hace, al elegir blanco válido solo puedes elegir a un agente enemigo en la zona de control de este agente, pero puedes elegirlo aunque haya otros agentes amigos en la zona de control de dicho agente enemigo.",
        },
        {
          n: "Ráfaga con Pistolas (1PA)",
          t: "Realiza dos acciones libres de Disparar con este agente (esto tiene preferencia sobre las restricciones a las acciones). Debes elegir su pistola fundidora para una acción y su pistola shuriken para la otra (en cualquier orden). Este agente no puede realizar esta acción si tiene una orden de ocultarse, o durante una activación en la que realizó la acción de Disparar (o viceversa).",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Combatiente del Vacío",
      type: "COMBATIENTE",
      img: "imagenes/corsarios-vacio-img/combatiente-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "COMBATIENTE"],
      w: [
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Rifle shuriken", a: 4, i: "3+", d: "3/4", r: ["Desgarradora"] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
        { n: "Puños", a: 3, i: "3+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Incursores al acecho",
          t: "Puedes usar los ardides de tiroteo Huida veleidosa y Dedos largos por 0PM cada uno si el agente CORSARIO DEL VACÍO especificado es un agente COMBATIENTE amigo.",
        },
      ],
    },
    {
      id: "trazacaminos-del-vacio",
      name: "Trazacaminos del Vacío",
      type: "TRAZACAMINOS DEL VACÍO",
      img: "imagenes/corsarios-vacio-img/trazacaminos-del-vacio.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 8 },
      kw: ["CORSARIO DEL VACÍO", "AELDARI", "ANHRATHE", "PSÍQUICO", "TRAZACAMINOS"],
      w: [
        { n: "Agarre congelante", a: 4, i: "3+", d: "1/2", r: ["PSÍQUICA", "Aturdidora", "Severa", "Silenciosa"] },
        { n: "Impacto de relámpago", a: 4, i: "3+", d: "4/3", r: ["PSÍQUICA", "2\" Devastadora 2"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Báculo brujo", a: 4, i: "3+", d: "3/5", r: ["PSÍQUICA", "Choque"] },
      ],
      ru: [
        {
          n: "Doblar la Disformidad (1PA)",
          t: "PSÍQUICA. Elige dos agentes CORSARIO DEL VACÍO amigos a 5\" o menos de este agente y visibles para él. Retíralos a ambos de la zona de aniquilación y despliégalos de nuevo a cada uno en la ubicación anterior del otro (o, dicho de otro modo, intercámbialos de lugar). Si uno de los agentes ha realizado una acción de Cargar, Retroceder o Reposicionarse durante este punto de inflexión y el otro agente está apostado, ese otro agente no podrá realizar ninguna de dichas acciones en su activación durante este punto de inflexión. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Escudo Protector (1PA)",
          t: "PSÍQUICA. Elige un agente CORSARIO DEL VACÍO amigo a 6\" o menos de este agente y visible para él. Hasta el inicio de la siguiente activación de este agente, hasta que resulte incapacitado o hasta que realice de nuevo esta acción (lo que ocurra antes), la primera vez que un dado de ataque inflija daño normal a ese agente amigo, ignora ese daño infligido. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Rifles",
    type: "REGLA DE FACCIÓN",
    text: "Siempre que un agente CORSARIO DEL VACÍO amigo dispara con un rifle shuriken o un rifle de explorador durante una activación en la que no haya realizado una acción de Cargar, Retroceder o Reposicionarse, esa arma tiene la regla de arma Certera 1. Ten en cuenta que el agente no se ve impedido de realizar esas acciones después de disparar.",
    orders: [{ n: "Incursores aeldari", t: "Cada agente CORSARIO DEL VACÍO amigo puede realizar una acción libre de Correr durante su activación." }],
  },
  frs: [
    {
      name: "Rifles",
      text: "Siempre que un agente CORSARIO DEL VACÍO amigo dispara con un rifle shuriken o un rifle de explorador durante una activación en la que no haya realizado una acción de Cargar, Retroceder o Reposicionarse, esa arma tiene la regla de arma Certera 1. Ten en cuenta que el agente no se ve impedido de realizar esas acciones después de disparar.",
      subs: [],
    },
    {
      name: "Incursores aeldari",
      text: "Cada agente CORSARIO DEL VACÍO amigo puede realizar una acción libre de Correr durante su activación.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Estraperlistas piratas",
        t: "Siempre que un agente CORSARIO DEL VACÍO amigo dispare, combata o contraataque, si él o el agente enemigo en esa secuencia disputan un marcador de objetivo o uno de tus marcadores de misión, las armas de ese agente amigo tienen la regla de arma Equilibrada.",
      },
      {
        n: "Enfrentamiento móvil",
        t: "Siempre que un agente dispare contra un agente CORSARIO DEL VACÍO amigo que haya realizado una acción en la que se haya movido durante este punto de inflexión, puedes repetir uno de tus dados de defensa.",
      },
      {
        n: "Rapiñadores",
        t: "Hasta 1D3 agentes CORSARIO DEL VACÍO amigos pueden realizar inmediatamente una acción libre de Correr en el orden que elijas. Durante este punto de inflexión, aquellos que hayan hecho tal cosa no podrán realizar una acción de Correr durante su activación. No puedes usar este ardid durante el primer punto de inflexión.",
      },
      {
        n: "Parias",
        t: "Siempre que un agente CORSARIO DEL VACÍO amigo se encuentre a más de 5\" de otros agentes amigos, sus armas tienen la regla de arma Castigadora.",
      },
    ],
    f: [
      {
        n: "Dedos largos",
        t: "Usa este ardid de tiroteo durante la activación de un agente CORSARIO DEL VACÍO amigo. Hasta el final de esa activación, tener a un agente enemigo en su zona de control no impedirá a ese agente realizar la acción Recoger marcador o acciones de misión.",
      },
      {
        n: "Huida veleidosa",
        t: "Usa este ardid de tiroteo durante la activación de un agente CORSARIO DEL VACÍO amigo, antes o después de que realice una acción. Durante esa activación, ese agente puede realizar una acción de Retroceder por 1 PA menos.",
      },
      {
        n: "Guerreros oportunistas",
        t: "Usa este ardid de tiroteo cuando un agente enemigo realice una acción de Retroceder. Antes de que se mueva, inflige 2D3 daños a ese agente por cada agente CORSARIO DEL VACÍO amigo en su zona de control.",
      },
      {
        n: "Aventurero desdeñoso",
        t: "Usa este ardid de tiroteo cuando actives tu primer agente CORSARIO DEL VACÍO amigo durante el punto de inflexión, si se encuentra a más de 5\" de todos los demás agentes amigos. La primera vez que ese agente realice una acción de Disparar o Combatir durante esa activación, sus armas tienen la regla de arma Implacable. Ten en cuenta que este ardid no puede entrar en efecto más de una vez por activación (no puedes usarlo durante ambas aciones de Disparar y de Combatir en la misma activación).",
      },
    ],
  },
  eq: [
    {
      n: "Campo brumoso",
      t: "Una vez por punto de inflexión, cuando un agente dispara contra un agente CORSARIO DEL VACÍO amigo a más de 3\" de él, al inicio del paso de Tirar dados de defensa, puedes usar esta regla. Si lo haces, empeora en 1 la x de la regla de arma Penetración (si la hay) hasta el final de esa secuencia. Esto significa que Penetración 1 se ignoraría.",
    },
    {
      n: "Runas de guía",
      t: "Una vez por punto de inflexión, cuando un agente TRAZACAMINOS CORSARIO DEL VACÍO o TEJEALMAS CORSARIO DEL VACÍO amigo realice una acción única PSÍQUICA (salvo Doblar la disformidad), puedes usar esta regla. Si lo haces, hasta el final de esa acción, suma 3\" a su requisito de distancia. Ten en cuenta que esto no tiene efecto en las armas PSÍQUICA (p.ej., el requisito de distancia de Devastadora del impacto de relámpago).",
    },
    {
      n: "Mantos diuturnos",
      t: "Cuando un agente dispara contra un agente CORSARIO DEL VACÍO amigo, si el arma a distancia en esa secuencia tiene las reglas de armas Área o Ráfaga, puedes repetir uno de tus dados de defensa. Además, los agentes CORSARIO DEL VACÍO amigos no se ven afectados por la regla de arma x\" Devastadora x (es decir, Devastadora con una distancia) a menos que sean el blanco en esa secuencia.",
    },
    {
      n: "Cartas estelares",
      t: "GAMBITO ESTRATÉGICO. Tira 1D3: si el resultado es mayor que el número del punto de inflexión actual, ganas 1PM y no puedes volver a usar este GAMBITO ESTRATÉGICO durante el resto de la batalla.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Enero 2026",
      ee: [
        {
          s: "Agente corresombras, regla mochila de parpadeo",
          t: "Borra la última frase: “Este agente no puede saltar a la disformidad en la misma activación en que realizó la acción de Correr (o viceversa).”",
        },
        {
          s: "Ardides de tiroteo, huida veleidosa",
          t: "Cambia la primera frase a: “Usa este ardid de tiroteo durante la activación de un agente CORSARIOS DEL VACÍO amigo, antes o después de que realice una acción.”",
        },
        {
          s: "Agente ferarca, regla un paso por delante",
          t: "Borra las partes relevantes de la primer y segunda frase: “Una vez por batalla, después de que un agente enemigo realice una acción durante su activación, si este agente está apostado puedes usar esta regla. En tal caso, tira 1D6: si el resultado es mayor que el atributo LPA del agente enemigo, puedes interrumpir esa activación e inmediatamente […]”",
        },
        {
          s: "Agente cazador kurnita, regla vínculo del faolchú",
          t: "Cambiar la parte relevante a: “La primera vez durante cada punto de inflexión en el que este agente esté contraatacando, si está apostado y no ha usado su arma a distancia Faolchú en este punto de inflexión, en el paso de Resolver dados de ataque de esa secuencia, [...]”",
        },
        {
          s: "Agente cazador kurnita, regla cazador erudito",
          t: "Borra las partes relevantes de la tercera frase: “Una vez durante este punto de inflexión, después de que ese agente enemigo realice una acción en la que se mueva durante su activación, puedes interrumpir esa activación para usar esta regla”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente pistolero tormentaestelar, acción ráfaga con pistolas",
          t: "Cambia la condición a: “Este agente no puede realizar esta acción mientras tenga una orden de Ocultarse, o durante una activación en la que realizó la acción de Disparar (o viceversa).”",
        },
        {
          s: "Agente corresombras, regla ataque tajante",
          t: "Añade este texto entre la cuarta y la quinta frase: “No puedes infligir daño a un agente enemigo que no era visible para este agente al inicio de esa acción”.",
        },
        {
          s: "Agente trazacaminos, acción escudo protector",
          t: "Cambia la parte relevante de la última frase del efecto por: “[...] la primera vez que un dado de ataque inflija Daño normal a ese agente amigo, ignora ese daño infligido.”",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Reconocimiento"],
    required: [
      {
        type: "FERARCA",
        count: 1,
        loadouts: [
          {
            label: "Rifle shuriken; pistola shuriken; arma de energía",
            w: [{ n: "Rifle shuriken" }, { n: "Pistola shuriken" }, { n: "Arma de energía" }],
          },
          { label: "Neurodisruptor; arma de energía", w: [{ n: "Neurodisruptor" }, { n: "Arma de energía" }] },
        ],
      },
    ],
    pool: {
      slots: 8,
      note: "Salvo Combatientes, cada agente solo una vez. No puedes incluir a la vez un bláster y un cañón espectral.",
      entries: [
        { type: "REPARTEDESTINOS", max: 1 },
        {
          type: "TIRADOR",
          max: 1,
          loadouts: [
            { label: "Bláster; pistola shuriken; puños", w: [{ n: "Bláster" }, { n: "Pistola shuriken" }, { n: "Puños" }] },
            { label: "Desgarrador; pistola shuriken; puños", w: [{ n: "Desgarrador" }, { n: "Pistola shuriken" }, { n: "Puños" }] },
          ],
        },
        {
          type: "TIRADOR PESADO",
          max: 1,
          loadouts: [
            { label: "Cañón shuriken; pistola shuriken; puños", w: [{ n: "Cañón shuriken" }, { n: "Pistola shuriken" }, { n: "Puños" }] },
            { label: "Cañón espectral; pistola shuriken; puños", w: [{ n: "Cañón espectral" }, { n: "Pistola shuriken" }, { n: "Puños" }] },
          ],
        },
        { type: "KURNATHI", max: 1 },
        { type: "CAZADOR KURNITA", max: 1 },
        { type: "CORRESOMBRAS", max: 1 },
        { type: "TEJEALMAS", max: 1 },
        { type: "PISTOLERO TORMENTAESTELAR", max: 1 },
        { type: "TRAZACAMINOS DEL VACÍO", max: 1 },
        { type: "COMBATIENTE", max: null, key: "comb-energia", label: "Combatiente · arma de energía" },
        { type: "COMBATIENTE", max: null, key: "comb-rifle", label: "Combatiente · rifle shuriken" },
      ],
    },
    constraints: [
      {
        match: "bláster|cañón espectral",
        max: 1,
        label: "Bláster o cañón espectral",
        msg: "No puedes incluir a la vez un bláster y un cañón espectral.",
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

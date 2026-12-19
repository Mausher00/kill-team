// ============================================================
//  data/exploradores.js — Escuadra de Exploradores
//  Generado desde el PDF oficial: Scout Squad (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['exploradores'] = {
  id: "exploradores",
  name: "Escuadra de Exploradores",
  subfaction: "Adeptus Astartes",
  icon: "🔭",
  img: "imagenes/exploradores.webp",
  desc: "Neófitos de los Marines Espaciales que se infiltran por delante del Capítulo para sabotear y vigilar.",
  tags: ["Imperium", "Infiltración", "Reconocimiento"],
  version: "Abril 2026",
  source: "Scout Squad (dic. 2026)",
  ops: [
    {
      id: "sargento",
      name: "Sargento Explorador",
      type: "SARGENTO",
      img: "imagenes/exploradores-img/sargento-explorador.jpg",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 11 },
      kw: ["ESCUADRA DE EXPLORADORES", "IMPERIUM", "ADEPTUS ASTARTES", "LÍDER", "SARGENTO"],
      w: [
        { n: "Escopeta Astartes", a: 4, i: "2+", d: "4/4", r: ["Alcance 6\""] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Espada sierra", a: 5, i: "3+", d: "4/5", r: [] },
        { n: "Puños", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Astartes",
          t: "Durante la activación de este agente, puede realizar o bien dos acciones de Disparar o bien dos acciones de Combatir. Si han sido dos acciones de Disparar, debe elegirse al menos para una de ellas una escopeta Astartes, una pistola bólter o un bólter. Este agente puede reaccionar sea cual sea su orden.",
        },
        {
          n: "Guía y experiencia",
          t: "Una vez durante cada una de las activaciones de este agente, puedes elegir un agente ESCUADRA DE EXPLORADORES amigo en la zona de aniquilación. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA.",
        },
      ],
    },
    {
      id: "tirador-pesado",
      name: "Tirador Pesado Explorador",
      type: "TIRADOR PESADO",
      img: "imagenes/exploradores-img/tirador-pesado-explorador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 10 },
      kw: ["ESCUADRA DE EXPLORADORES", "IMPERIUM", "ADEPTUS ASTARTES", "TIRADOR PESADO"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Bólter pesado (concentrado)", a: 5, i: "3+", d: "4/5", r: ["Críticos de penetración 1", "Pesada (solo Correr)"] },
        { n: "Bólter pesado (barrido)", a: 4, i: "3+", d: "4/5", r: ["Críticos de penetración 1", "Pesada (solo Correr)", "Ráfaga 1\""] },
        { n: "Lanzamisiles (frag)", a: 4, i: "3+", d: "3/5", r: ["Área 2\"", "Pesada (solo Correr)"] },
        { n: "Lanzamisiles (perforante)", a: 4, i: "3+", d: "5/7", r: ["Penetración 1", "Pesada (solo Correr)"] },
        { n: "Puños", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Bípode de armas pesadas",
          t: "Siempre que este agente dispare con un arma de su hoja de datos, si no ha movido durante la activación, o si es una reacción, esa arma tiene la regla de arma Incesante; si el arma ya la tiene (p. ej., por el ardid de estrategia Emboscada), pasa a tener la regla de arma Implacable. Ten en cuenta que este agente no tiene prohibido moverse tras disparar.",
        },
      ],
    },
    {
      id: "cazador",
      name: "Cazador Explorador",
      type: "CAZADOR",
      img: "imagenes/exploradores-img/cazador-explorador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 10 },
      kw: ["ESCUADRA DE EXPLORADORES", "IMPERIUM", "ADEPTUS ASTARTES", "CAZADOR"],
      w: [{ n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] }, { n: "Filopuñal", a: 4, i: "3+", d: "4/5", r: [] }],
      ru: [
        {
          n: "Lanzagarfios",
          t: "Siempre que este agente trepe, puedes tratar la distancia vertical como 2\" (sin importar la distancia real que mueva en vertical dicho agente).",
        },
        {
          n: "Asalto con lanzagarfios",
          t: "Siempre que este gente realice una acción de Cargar en su activación, si durante esa acción trepa, se deja caer, salta o su peana se mueve bajo terreno Aventajado, sus armas de combate tienen la regla de arma Letal 3+ hasta el final de dicha activación.",
        },
      ],
    },
    {
      id: "francotirador",
      name: "Francotirador Explorador",
      type: "FRANCOTIRADOR",
      img: "imagenes/exploradores-img/francotirador-explorador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 10 },
      kw: ["ESCUADRA DE EXPLORADORES", "IMPERIUM", "ADEPTUS ASTARTES", "FRANCOTIRADOR"],
      w: [
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Rifle de francotirador (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle de francotirador (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada (solo Correr)", "Silenciosa"] },
        { n: "Puños", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Capa de camuflaje",
          t: "Cuando un agente dispara contra este agente:\n• Ignora la regla de arma Saturación.\n• Si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional, o puedes guardar una salvación por cobertura como éxito crítico en su lugar. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
        },
        {
          n: "Óptica (1PA)",
          t: "Hasta el inicio de la siguiente activación de este agente, siempre que dispare, los agentes enemigos no pueden estar ofuscados. Esta agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "rastreador",
      name: "Rastreador Explorador",
      type: "RASTREADOR",
      img: "imagenes/exploradores-img/rastreador-explorador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 10 },
      kw: ["ESCUADRA DE EXPLORADORES", "IMPERIUM", "ADEPTUS ASTARTES", "RASTREADOR"],
      w: [{ n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Puños", a: 3, i: "3+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Rastrear Enemigo (1PA)",
          t: "Elige un agente enemigo a 8\" o menos de este agente. Hasta el final del punto de inflexión, siempre que un agente ESCUADRA DE EXPLORADORES amigo dispare a ese agente enemigo, las armas a distancia de ese agente amigo tienen la regla de arma Buscadora (Ligero). Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Escaneo Auspex (1PA)",
          t: "Hasta el inicio de la siguiente activación de este agente, o hasta que quede incapacitado (lo que ocurra antes), cuando un agente ESCUADRA DE EXPLORADORES amigo dispare a un agente enemigo a 8\" o menos de este agente, dicho agente enemigo no puede estar ofuscado; si ese agente amigo es un FRANCOTIRADOR bajo el efecto de su acción de Óptica, sus armas a distancia tienen además la regla de arma Buscadora (Ligero). Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Combatiente Explorador",
      type: "COMBATIENTE",
      img: "imagenes/exploradores-img/combatiente-explorador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 10 },
      kw: ["ESCUADRA DE EXPLORADORES", "IMPERIUM", "ADEPTUS ASTARTES", "COMBATIENTE"],
      w: [
        { n: "Escopeta Astartes", a: 4, i: "2+", d: "4/4", r: ["Alcance 6\""] },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Filopuñal", a: 4, i: "3+", d: "4/5", r: [] },
        { n: "Puños", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Equipo adaptable",
          t: "Puedes llevar a cabo cada una de las siguientes opciones una vez por punto de inflexión:\n• Un agente COMBATIENTE ESCUADRA DE EXPLORADORES amigo puede realizar la acción de Granada de humo.\n• Un agente COMBATIENTE ESCUADRA DE EXPLORADORES amigo puede realizar la acción de Granada aturdidora. Las reglas de esas acciones figuran en el equipo universal. Realizar esas acciones usando esta regla no cuenta para sus límites de acción (p.ej. si también has elegido esas granadas como equipo).",
        },
      ],
    },
  ],
  fr: {
    name: "Exploración adelantada",
    type: "REGLA DE FACCIÓN",
    text: "",
    orders: [
      { n: "Redesplegar (1)", t: "Cambia el despliegue de un tercio de tus agentes (redondeando al alza)." },
      {
        n: "Reposicionar (2)",
        t: "Realiza una acción libre de Reposicionarse con un agente amigo que se encuentre completamente en tu zona de descenso. Debe terminar dicho movimiento completamente a 3\" o menos de tu zona de descenso.",
      },
      {
        n: "Cable alarma (2)",
        t: "Coloca uno de tus marcadores de Cable alarma a más de 6\" de la zona de descenso de tu oponente. Durante el primer y segundo punto de inflexión, siempre que un agente ESCUADRA DE EXPLORADORES amigo dispare contra un agente enemigo que se encuentre a 2\" o menos de ese marcador, las armas a distancia de ese agente amigo tienen la regla de arma Buscadora. En el paso de preparación de la tercera fase de estrategia, retira ese marcador.",
      },
      {
        n: "Bomba de proximidad (1)",
        t: "Coloca 1 de tus marcadores de bomba de proximidad a más de 6\" de la zona de descenso de tu oponente y a más de 2\" de todo otro marcador, punto de acceso y terreno Accesible. La primera vez que un marcador de bomba de proximidad quede en la zona de control de un agente enemigo, retira dicho marcador e inflige 2D3 daños a dicho agente; si no queda incapacitado, su acción termina (si procede), incluso aunque los efectos de esa acción no se hayan cumplido. Si el marcador de bomba de proximidad no puede ser colocado, muévelo la distancia mínima para poder colocarlo.",
      },
      {
        n: "Maniobra táctica (1)",
        t: "GAMBITO ESTRATÉGICO dos veces vez por batalla. Elige 1 agente amigo. Hasta el final de la siguiente activación de este agente, suma 1 a su atributo LPA. Al final del paso de Desplegar agentes, puedes elegir y resolver hasta 6 opciones de Exploración adelantada. Cada opción tiene un número entre paréntesis, que es el máximo número de veces que puedes elegirla y resolverla en esa batalla. Por ejemplo, tus 6 elecciones podrían ser Reposicionar (2), Cable alarma (2), Bomba de proximidad (1) y Crear distracción (1). Si ambos jugadores tienen esta habilidad, turnaos para resolverla de elección en elección, empezando por el jugador que tiene la iniciativa.",
      },
      {
        n: "Crear distracción (1)",
        t: "GAMBITO ESTRATÉGICO una vez por batalla. Elige un agente enemigo a 6\" o menos de un borde de zona de aniquilación. Hasta el final de la siguiente activación de ese agente, resta 1 a su atributo LPA.",
      },
      { n: "Trazar plan (1)", t: "Ganas 1PM." },
      {
        n: "Designar blanco (1)",
        t: "Elige un agente enemigo para que obtenga una de tus fichas de Blanco. Siempre que un agente ESCUADRA DE EXPLORADORES amigo dispare, combate o contraataque contra un agente enemigo que tenga una de tus fichas de Blanco, puedes repetir uno de tus dados de ataque.",
      },
      { n: "Espiar (1)", t: "Solo Operaciones Aprobadas. Tu oponente debe revelar su operación táctica elegida." },
    ],
  },
  frs: [
    {
      name: "Exploración adelantada",
      text: "",
      subs: [
        { n: "Redesplegar (1)", t: "Cambia el despliegue de un tercio de tus agentes (redondeando al alza)." },
        {
          n: "Reposicionar (2)",
          t: "Realiza una acción libre de Reposicionarse con un agente amigo que se encuentre completamente en tu zona de descenso. Debe terminar dicho movimiento completamente a 3\" o menos de tu zona de descenso.",
        },
        {
          n: "Cable alarma (2)",
          t: "Coloca uno de tus marcadores de Cable alarma a más de 6\" de la zona de descenso de tu oponente. Durante el primer y segundo punto de inflexión, siempre que un agente ESCUADRA DE EXPLORADORES amigo dispare contra un agente enemigo que se encuentre a 2\" o menos de ese marcador, las armas a distancia de ese agente amigo tienen la regla de arma Buscadora. En el paso de preparación de la tercera fase de estrategia, retira ese marcador.",
        },
        {
          n: "Bomba de proximidad (1)",
          t: "Coloca 1 de tus marcadores de bomba de proximidad a más de 6\" de la zona de descenso de tu oponente y a más de 2\" de todo otro marcador, punto de acceso y terreno Accesible. La primera vez que un marcador de bomba de proximidad quede en la zona de control de un agente enemigo, retira dicho marcador e inflige 2D3 daños a dicho agente; si no queda incapacitado, su acción termina (si procede), incluso aunque los efectos de esa acción no se hayan cumplido. Si el marcador de bomba de proximidad no puede ser colocado, muévelo la distancia mínima para poder colocarlo.",
        },
        {
          n: "Maniobra táctica (1)",
          t: "GAMBITO ESTRATÉGICO dos veces vez por batalla. Elige 1 agente amigo. Hasta el final de la siguiente activación de este agente, suma 1 a su atributo LPA. Al final del paso de Desplegar agentes, puedes elegir y resolver hasta 6 opciones de Exploración adelantada. Cada opción tiene un número entre paréntesis, que es el máximo número de veces que puedes elegirla y resolverla en esa batalla. Por ejemplo, tus 6 elecciones podrían ser Reposicionar (2), Cable alarma (2), Bomba de proximidad (1) y Crear distracción (1). Si ambos jugadores tienen esta habilidad, turnaos para resolverla de elección en elección, empezando por el jugador que tiene la iniciativa.",
        },
        {
          n: "Crear distracción (1)",
          t: "GAMBITO ESTRATÉGICO una vez por batalla. Elige un agente enemigo a 6\" o menos de un borde de zona de aniquilación. Hasta el final de la siguiente activación de ese agente, resta 1 a su atributo LPA.",
        },
        { n: "Trazar plan (1)", t: "Ganas 1PM." },
        {
          n: "Designar blanco (1)",
          t: "Elige un agente enemigo para que obtenga una de tus fichas de Blanco. Siempre que un agente ESCUADRA DE EXPLORADORES amigo dispare, combate o contraataque contra un agente enemigo que tenga una de tus fichas de Blanco, puedes repetir uno de tus dados de ataque.",
        },
        { n: "Espiar (1)", t: "Solo Operaciones Aprobadas. Tu oponente debe revelar su operación táctica elegida." },
      ],
    },
  ],
  pl: {
    s: [
      {
        n: "Enfrentamiento de guerrilla",
        t: "Siempre que un agente enemigo dispare contra un agente ESCUADRA DE EXPLORADORES amigo que esté a cubierto y a más de 6\" de todo agente enemigo para el que sea visible, puedes repetir uno de tus dados de defensa.",
      },
      {
        n: "Entrenamiento adaptativo",
        t: "Puedes cambiar la orden de hasta 1D3 agentes ESCUADRA DE EXPLORADORES amigos que estén a más de 4\" de todo agente enemigo.",
      },
      {
        n: "Emboscada",
        t: "Siempre que un agente ESCUADRA DE EXPLORADORES amigo dispare o combata durante su activación, si su orden se ha cambiado de Ocultarse a Trabarse al inicio de esa activación, o si no era visible para los agentes enemigos al inicio de esa activación:\n• Las armas de ese agente amigo tienen la regla de arma Equilibrada.\n• Si el blanco está usado, las armas de ese agente amigo tienen, en su lugar, la regla de arma Incesante.",
      },
      {
        n: "Reubicación sigilosa",
        t: "Hasta 1D3 agentes ESCUADRA DE EXPLORADORES amigos que tengan una orden de Ocultarse y estén a más de 4\" de agentes enemigos pueden realizar inmediatamente una acción de Correr como acción libre. No puedes usar este ardid durante el primer punto de inflexión.",
      },
    ],
    f: [
      {
        n: "Entrenamiento Astartes",
        t: "Usa este ardid de tiroteo durante la activación de un agente ESCUADRA DE EXPLORADORES amigo. Hasta el final de dicha activación, ese agente puede elegir una de las siguientes opciones:\n• Realizar dos acciones de Combatir.\n• Realizar dos acciones de Disparar, si para realizar al menos una de ellas elige un bólter, una escopeta Astartes o una pistola bólter.\n• Realizar dos acciones de Disparar con un bólter pesado, un lanzamisiles o un rifle de francotirador, pero gastando 1 PA adicional por la segunda acción.",
      },
      {
        n: "Fisiología excepcional",
        t: "Usa este ardid de tiroteo durante la activación de un agente ESCUADRA DE EXPLORADORES amigo, antes o después de que realice una acción. Hasta el inicio de su siguiente activación, añade 1\" a su atributo Movimiento y puedes ignorar cualquier cambio a los atributos de este agente por estar lesionado (incluyendo a los atributos de sus armas).",
      },
      {
        n: "Aspirante envalentonado",
        t: "Usa este ardid de tiroteo cuando un agente ESCUADRA DE EXPLORADORES amigo realice una acción de Disparar o Combatir, después de repetir cualquier tirada. Si es el primer agente amigo en realizar alguna de esas dos acciones durante este punto de inflexión, o si el agente enemigo en esa acción (como blanco principal, si es relevante) tiene un atributo Heridas mayor que ese agente ESCUADRA DE EXPLORADORES amigo, puedes guardar uno de tus éxitos normales como un éxito crítico en su lugar.",
      },
      {
        n: "Posición encubierta",
        t: "Usa este ardid de tiroteo durante la activación de un agente ESCUADRA DE EXPLORADORES amigo. Hasta el inicio de su siguiente activación, mientras este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p.ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.",
      },
    ],
  },
  eq: [
    {
      n: "Capa de camuflaje",
      t: "Siempre que un agente dispare a un agente ESCUADRA DE EXPLORADORES amigo (salvo FRANCOTIRADOR), si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
    },
    {
      n: "Oculares trazablancos",
      t: "Hasta dos veces por punto de inflexión, cuando un agente ESCUADRA DE EXPLORADORES amigo realice una acción de Disparar y estés eligiendo un blanco válido, puedes usar esta regla. Si lo haces, hasta el final de esa acción las armas a distancia de ese agente amigo tienen las reglas de armas Letal 5+ y Saturación.",
    },
    {
      n: "Filopuñales",
      t: "Los agentes ESCUADRA DE EXPLORADORES amigos tienen la siguiente arma de combate. Ten en cuenta que algunos agentes ya tienen esta arma pero con mejores atributos; en esos casos, usa la mejor versión.\nATQ IMP DAÑO\n▸ Filopuñal — ATQ 3 · IMP 3+ · DAÑO 4/5",
    },
    {
      n: "Vocoenlace táctico",
      t: "Una vez por punto de inflexión, puedes usar el ardid de tiroteo Entrenamiento Astartes o Aspirante envalentonado por 0PM si un agente SARGENTO amigo está en la zona de aniquilación.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Abril 2026",
      ee: [
        { s: "Equipo de facción", t: "Equipo de facción “Bípode de armas pesadas” eliminado, y equipo de facción “Vocoenlace táctico” añadido." },
        {
          s: "Agente sargento, regla guía y experiencia",
          t: "Cambia la primera frase a: “Una vez durante cada una de las activaciones de este agente, puedes elegir un agente ESCUADRA DE EXPLORADORES amigo en la zona de aniquilación”.",
        },
        { s: "Agente tirador pesado", t: "Añadida regla adicional “Bípode de armas pesadas”." },
        {
          s: "Regla de facción exploración adelantada",
          t: "Cambia la primera frase del primer párrafo por: “Al final del paso de Desplegar agentes, puedes elegir y resolver hasta 6 opciones de Exploración adelantada”. Añadida opción Exploradores de avanzada “Maniobra táctica”. Bomba de proximidad Cambia la primera frase a: “Coloca 1 de tus marcadores de bomba de proximidad a más de 6\" de la zona de descenso de tu oponente y a más de 2\" de todo otro marcador, punto de acceso y terreno Accesible.” Maniobra táctica Cambia la primera frase a: “GAMBITO ESTRATÉGICO dos veces por batalla”.",
        },
        {
          s: "Ardides de tiroteo, entrenamiento Astartes",
          t: "Cambiar a: “Usa este ardid de tiroteo durante la activación de un agente ESCUADRA DE EXPLORADORES amigo. Hasta el fin de esa siguiente activación, ese agente puede elegir de las siguientes opciones: • Realizar dos acciones de Combatir. \u0007• Realizar dos acciones de Disparar si se ha seleccionado una escopeta Astartes, pistola bólter o bólter para al menos una de ellas. • Realizar dos acciones de Disparar con un bólter pesado, lanzamisiles o rifle de francotirador, pero hay que gastar 1 PA adicional para la segunda acción”.",
        },
        {
          s: "Ardides de tiroteo, posición encubierta",
          t: "Cambia la segunda frase a: “Hasta el inicio de su siguiente activación, mientras ese agente tenga una orden de Ocultarse y esté en cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, Terreno aventajado) salvo estar a 2\" o menos.”",
        },
        {
          s: "Ardides de tiroteo, aspirante envalentonado",
          t: "Cambiar a: “Usa este ardid de tiroteo cuando un agente ESCUADRA DE EXPLORADORES amigo realice una acción de Disparar o Combatir, al final del paso de tirar dados de ataque después de cualquier repetición. Si es el primer agente amigo en realizar alguna de esas dos acciones durante este punto de inflexión, o si el agente enemigo en esa acción (como blanco principal, si es relevante) tiene un atributo Heridas mayor que ese agente ESCUADRA DE EXPLORADORES amigo, puedes guardar uno de tus éxitos normales guardados como un éxito crítico en su lugar.”",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Ardides de tiroteo, fisiología excepcional",
          t: "Cambia la primera frase a: “Usa este ardid de tiroteo durante la activación de un agente ESCUADRA DE EXPLORADORES amigo, antes o después de que realice una acción.” Cambia la parte relevante de la segunda frase por “Hasta el inicio de su siguiente activación, suma 1” a su atributo Movimiento y puedes ignorar cualquier cambio a […]”.",
        },
        {
          s: "Ardides estratégicos, emboscada a disparos",
          t: "Cambia el nombre a “Emboscada”. Cambia la parte relevante de la primera frase por: “Siempre que un agente ESCUADRA DE EXPLORADORES amigo dispare o combata durante su activación [...]” Cambia todos los puntos por: “• \u0007Las armas a distancia de ese agente amigo tienen la regla de arma Equilibrada”. • \u0007Si el blanco está usado, las armas a distancia de ese agente amigo tienen, en su lugar, la regla de arma Incesante”.",
        },
        {
          s: "Ardides de estrategia, emboscada a cuchillo",
          t: "Eliminada. Las reglas se combinan con el ardid Emboscada a disparos para crear el ardid estratégico Emboscada.",
        },
        {
          s: "Ardides estratégicos, entrenamiento adaptativo",
          t: "Añade este nuevo ardid estratégico. Cambiar la parte relevante a: “[…] que estén a más de 4\" de todo agente enemigo”.",
        },
        {
          s: "Ardides estratégicos, reubicación sigilosa",
          t: "Cambia las dos primeras frases por: “Hasta 1D3 agentes ESCUADRA DE EXPLORADORES amigos que tengan una orden de Ocultarse y estén a más de 4\" de agentes enemigos pueden realizar inmediatamente una acción de Correr como acción libre y/o puedes cambiar su orden”.",
        },
        { s: "Agentes cazador y combatiente, arma filopuñal", t: "Cambia el atributo Daño a “4/5”" },
        {
          s: "Agente cazador, regla lanzagarfios",
          t: "Cambiar la parte relevante a: “Siempre que este agente trepe, puedes tratar la distancia vertical como […]”",
        },
        {
          s: "Agente rastreador, acción rastrear enemigo",
          t: "Cambia la primera frase del efecto a: “Selecciona un agente enemigo usado a 8” o menos de este agente”.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Reconocimiento"],
    required: [
      {
        type: "SARGENTO",
        count: 1,
        loadouts: [
          { label: "Escopeta Astartes; puños", w: [{ n: "Escopeta Astartes" }, { n: "Puños" }] },
          { label: "Bólter; puños", w: [{ n: "Bólter" }, { n: "Puños" }] },
          { label: "Pistola bólter; espada sierra", w: [{ n: "Pistola bólter" }, { n: "Espada sierra" }] },
        ],
      },
    ],
    pool: {
      slots: 8,
      note: "Salvo Combatientes, cada agente solo una vez.",
      entries: [
        { type: "TIRADOR PESADO", max: 1, key: "tp-bolter", label: "Tirador pesado · bólter pesado" },
        { type: "TIRADOR PESADO", max: 1, key: "tp-misiles", label: "Tirador pesado · lanzamisiles" },
        { type: "CAZADOR", max: 1 },
        { type: "FRANCOTIRADOR", max: 1 },
        { type: "RASTREADOR", max: 1 },
        { type: "COMBATIENTE", max: null, key: "comb-escopeta", label: "Combatiente · escopeta Astartes" },
        { type: "COMBATIENTE", max: null, key: "comb-bolter", label: "Combatiente · bólter" },
        { type: "COMBATIENTE", max: null, key: "comb-filo", label: "Combatiente · filopuñal" },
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

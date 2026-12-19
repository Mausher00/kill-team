// ============================================================
//  data/bailarines-vacio.js — Compañía de Bailarines del Vacío
//  Generado desde el PDF oficial: Void-Dancer Troupe (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['bailarines-vacio'] = {
  id: "bailarines-vacio",
  name: "Compañía de Bailarines del Vacío",
  subfaction: "Arlequines",
  icon: "🎭",
  img: "imagenes/bailarines-vacio.webp",
  desc: "Arlequines de Cegorach que convierten la batalla en una danza letal de acrobacias e ilusiones.",
  tags: ["Aeldari", "Infiltración", "Reconocimiento"],
  version: "Octubre 2026",
  source: "Void-Dancer Troupe (oct. 2026)",
  ops: [
    {
      id: "primadonna",
      name: "Primadonna",
      type: "PRIMADONNA",
      img: "imagenes/bailarines-vacio-img/primadonna.jpg",
      s: { lpa: 3, mov: "7\"", salv: "4+", h: 9 },
      kw: ["COMPAÑÍA DE BAILARINES DEL VACÍO", "AELDARI", "ARLEQUÍN", "LÍDER", "PRIMADONNA"],
      w: [
        { n: "Pistola fundidora", a: 4, i: "3+", d: "5/3", r: ["Alcance 3\"", "Devastadora 3", "Penetración 2"] },
        { n: "Neurodisruptor", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Aturdidora", "Penetración 1"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Arma de filo", a: 5, i: "3+", d: "4/6", r: [] },
        { n: "Caricia", a: 5, i: "3+", d: "4/5", r: ["Desgarradora"] },
        { n: "Abrazo", a: 5, i: "3+", d: "4/5", r: ["Brutal"] },
        { n: "Beso", a: 5, i: "3+", d: "3/7", r: [] },
        { n: "Arma de energía", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Liderar la actuación",
          t: "GAMBITO ESTRATÉGICO de una vez por batalla. Si este agente está en la zona de aniquilación, cambia la ALEGORÍA que elegiste para tu comando. Ten en cuenta que la regla de GALARDÓN que tengan los agentes amigos también cambiará.",
        },
      ],
    },
    {
      id: "bufon-de-muerte",
      name: "Bufón de Muerte",
      type: "BUFÓN DE MUERTE",
      img: "imagenes/bailarines-vacio-img/bufon-de-muerte.jpg",
      s: { lpa: 3, mov: "7\"", salv: "4+", h: 9 },
      kw: ["COMPAÑÍA DE BAILARINES DEL VACÍO", "AELDARI", "ARLEQUÍN", "BUFÓN DE MUERTE"],
      w: [
        { n: "Cañón aullador (concentrado)", a: 5, i: "3+", d: "4/5", r: ["Desgarradora", "Pesada (solo Reposicionarse)", "Crueldad humillante*"] },
        {
          n: "Cañón aullador (barrido)",
          a: 4,
          i: "3+",
          d: "4/5",
          r: ["Desgarradora", "Pesada (solo Correr)", "Ráfaga 2\"", "Crueldad humillante*"],
        },
        { n: "Filo aullador", a: 4, i: "3+", d: "3/4", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Crueldad humillante",
          t: "Si el blanco de esta arma no resulta incapacitado pero alguno de tus dados de ataque inflige daño, el blanco obtiene una de tus fichas de Crueldad humillante (si no tiene una ya). Mientras un enemigo tenga una de tus fichas de Crueldad humillante, empeora en 1 el atributo Impactar de sus armas y resta 2\" a su atributo Movimiento. Esto no se acumula con estar lesionado. Al final de la próxima activación de ese agente enemigo, retira su ficha de Crueldad humillante.",
        },
      ],
    },
    {
      id: "interprete",
      name: "Intérprete",
      type: "INTÉRPRETE",
      img: "imagenes/bailarines-vacio-img/interprete.jpg",
      s: { lpa: 3, mov: "7\"", salv: "4+", h: 8 },
      kw: ["COMPAÑÍA DE BAILARINES DEL VACÍO", "AELDARI", "ARLEQUÍN", "INTÉRPRETE"],
      w: [
        { n: "Pistola fundidora", a: 4, i: "3+", d: "5/3", r: ["Alcance 3\"", "Devastadora 3", "Penetración 2"] },
        { n: "Neurodisruptor", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Aturdidora", "Penetración 1"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Arma de filo", a: 5, i: "3+", d: "4/6", r: [] },
        { n: "Caricia", a: 5, i: "3+", d: "4/5", r: ["Desgarradora"] },
        { n: "Abrazo", a: 5, i: "3+", d: "4/5", r: ["Brutal"] },
        { n: "Beso", a: 5, i: "3+", d: "3/7", r: [] },
      ],
      ru: [
        {
          n: "Suerte del Dios que ríe",
          t: "Una vez por punto de inflexión, puedes usar esta regla. En tal caso, puedes usar un ardid de tiroteo por 0PM si este es el agente COMPAÑÍA DE BAILARINES DEL VACÍO especificado (incluyendo Repetición de mando si los dados de ataque o de defensa se tiraban para este agente). No puedes elegir el mismo ardid de tiroteo para esta regla más de una vez por batalla.",
        },
      ],
    },
    {
      id: "vidente-de-sombras",
      name: "Vidente de Sombras",
      type: "VIDENTE DE SOMBRAS",
      img: "imagenes/bailarines-vacio-img/vidente-de-sombras.jpg",
      s: { lpa: 3, mov: "7\"", salv: "4+", h: 9 },
      kw: ["COMPAÑÍA DE BAILARINES DEL VACÍO", "AELDARI", "ARLEQUÍN", "PSÍQUICO", "VIDENTE DE SOMBRAS"],
      w: [
        {
          n: "Granada alucinógena",
          a: 4,
          i: "3+",
          d: "1/1",
          r: ["Alcance 6\"", "Área 2\"", "Aturdidora", "Buscadora (Ligero)", "Silenciosa", "Letal 5+"],
        },
        { n: "Neurodisruptor", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Aturdidora", "Penetración 1"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Vara de bruma", a: 4, i: "3+", d: "4/4", r: ["Choque"] },
      ],
      ru: [
        {
          n: "Niebla de Sueños (1PA)",
          t: "PSÍQUICA. Elige un agente enemigo apostado visible para este agente y tira 1D6. Hasta el final del punto de inflexión, dicho agente enemigo no podrá ser activado ni realizar acciones hasta que sea el último agente enemigo en ser activado, o hasta que el oponente haya completado la activación de tantos agentes enemigos tras esta acción como el resultado del D6 (lo que ocurra antes). Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, ni más de una vez por punto de inflexión",
          isAct: true,
        },
        {
          n: "Espejo de Mentes (1PA)",
          t: "PSÍQUICA. Elige un agente enemigo que sea un blanco válido para este agente y que esté a 8\" o menos de él. Ambos jugadores tiran cinco dados. Empareja tus dados con los de tu oponente que hayan obtenido el mismo resultado. Por cada pareja, inflige 1D3 daños a ese agente enemigo (hasta un máximo de 8). Por ejemplo, si has sacado 6, 5, 5, 2, 1 y tu oponente ha sacado 6, 5, 4, 3, 1, infligirías 3D3 daños a ese agente enemigo. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Saedath",
    type: "REGLA DE FACCIÓN",
    text: "Como GAMBITO ESTRATÉGICO en el primer punto de inflexión, debes elegir una ALEGORÍA (Épica o Melodrama a continuación) para tu comando para esta batalla, y un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo para que tenga el PAPEL CENTRAL en esta batalla. Mientras un agente tenga el PAPEL CENTRAL, tiene la regla GALARDÓN de tu ALEGORÍA para esa batalla. Como GAMBITO ESTRATÉGICO en cada punto de inflexión subsiguiente, puedes elegir un agente COM- PAÑÍA DE BAILARINES DEL VACÍO amigo para que obtenga la regla GALARDÓN de tu ALEGORÍA para esta batalla. Una vez por punto de inflexión, cuando un agente amigo que tenga el PAPEL CENTRAL complete la interpretación de tu ALEGORÍA, puedes elegir un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo para que obtenga la regla GALARDÓN de tu ALEGORÍA durante la batalla. Épica Interpretación: El agente incapacita a un agente enemigo mientras combate. Galardón: Siempre que este agente esté combatiendo, sus armas de combate tienen la regla de arma Equilibrada. Melodrama Interpretación: El agente incapacita a un agente enemigo mientras dispara. Galardón: Las armas a distancia del agente tienen la regla de arma Equilibrada.",
    orders: [
      {
        n: "Panoplia de arlequín",
        t: "Siempre que un agente dispare contra un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo, si no se guardan dados de ataque como éxitos críticos, empeora en 1 la x de la regla de armas Penetración (si la hay). Eso significa que Penetración 1 se ignora. Siempre que un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo trepe, puedes tratar la distancia vertical como 1\" (sin importar la distancia real que mueva en vertical dicho agente). Los agentes COMPAÑÍA DE BAILARINES DEL VACÍO amigos pueden mover a través de la zona de control de agentes enemigos (pero deben empezar y terminar el movimiento siguiendo todos los requisitos del mismo).",
      },
    ],
  },
  frs: [
    {
      name: "Saedath",
      text: "Como GAMBITO ESTRATÉGICO en el primer punto de inflexión, debes elegir una ALEGORÍA (Épica o Melodrama a continuación) para tu comando para esta batalla, y un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo para que tenga el PAPEL CENTRAL en esta batalla. Mientras un agente tenga el PAPEL CENTRAL, tiene la regla GALARDÓN de tu ALEGORÍA para esa batalla. Como GAMBITO ESTRATÉGICO en cada punto de inflexión subsiguiente, puedes elegir un agente COM- PAÑÍA DE BAILARINES DEL VACÍO amigo para que obtenga la regla GALARDÓN de tu ALEGORÍA para esta batalla. Una vez por punto de inflexión, cuando un agente amigo que tenga el PAPEL CENTRAL complete la interpretación de tu ALEGORÍA, puedes elegir un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo para que obtenga la regla GALARDÓN de tu ALEGORÍA durante la batalla. Épica Interpretación: El agente incapacita a un agente enemigo mientras combate. Galardón: Siempre que este agente esté combatiendo, sus armas de combate tienen la regla de arma Equilibrada. Melodrama Interpretación: El agente incapacita a un agente enemigo mientras dispara. Galardón: Las armas a distancia del agente tienen la regla de arma Equilibrada.",
      subs: [],
    },
    {
      name: "Panoplia de arlequín",
      text: "Siempre que un agente dispare contra un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo, si no se guardan dados de ataque como éxitos críticos, empeora en 1 la x de la regla de armas Penetración (si la hay). Eso significa que Penetración 1 se ignora. Siempre que un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo trepe, puedes tratar la distancia vertical como 1\" (sin importar la distancia real que mueva en vertical dicho agente). Los agentes COMPAÑÍA DE BAILARINES DEL VACÍO amigos pueden mover a través de la zona de control de agentes enemigos (pero deben empezar y terminar el movimiento siguiendo todos los requisitos del mismo).",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Crescendo",
        t: "Los agentes COMPAÑÍA DE BAILARINES DEL VACÍO amigos pueden realizar una acción de Correr durante la misma activación en que hayan realizado una acción de Cargar, pero no en el orden opuesto (es decir, no pueden Correr y luego Cargar).",
      },
      {
        n: "Borrón prismático",
        t: "Siempre que un agente dispare contra un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo que haya realizado una acción en la que se haya movido durante ese punto de inflexión, puedes repetir uno de tus dados de defensa.",
      },
      {
        n: "Andanada fugaz",
        t: "Siempre que un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo realiza una acción de Reposicionarse durante su activación, puede realizar una acción de Disparar durante esa acción (debe hacer tal cosa en una ubicación en la que pueda ser colocado, y después de ello puede usar la distancia de movimiento que le quedase de esa acción de Reposicionarse).",
      },
      {
        n: "Broma de cegorach",
        t: "Siempre que un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo combate o contraataca y tu oponente golpea con un éxito normal, puedes tirar 1D6: si el resultado es menor que el atributo Impactar del arma elegida por tu oponente, ese golpe se asigna para bloquear unos de tus dados en su lugar (ignora la regla de arma Brutal, si se aplica) y no puedes usar esta regla durante el resto de la secuencia.",
      },
    ],
    f: [
      {
        n: "Cae el telón",
        t: "Usa este ardid de tiroteo cuando un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo combata, tras golpear con un éxito crítico, si el agente enemigo no resultó incapacitado. Termina esa secuencia (cualquier dado de ataque restante se descarta) y realiza inmediatamente una acción libre de Retroceder de hasta 3\" con ese agente (y entonces la acción de Combatir termina). Ese agente puede hacer tal cosa aunque haya realizado una acción que le impida realizar acciones de Retroceder.",
      },
      {
        n: "Blanco esquivo",
        t: "Usa este ardid de tiroteo durante la activación de un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo. Hasta el inicio de su siguiente activación, mientras este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p.ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.",
      },
      {
        n: "Entrada asesina",
        t: "Usa este ardid de tiroteo cuando un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo esté combatiendo durante una activación en la que haya realizado una acción de Cargar, después de que golpees. Puedes resolver inmediatamente otro de tus éxitos normales como golpe (antes que tu oponente) o uno de tus éxitos críticos si no hay normales.",
      },
      {
        n: "Campo antifaz",
        t: "Usa este ardid de tiroteo cuando un agente dispare contra un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo, durante el paso de resolver dados de defensa. Puedes asignar uno de tus dados con éxito para bloquear todos los dados de ataque de tu oponente que hayan sacado su mismo resultado (p.ej. puedes usar uno de tus dados de defensa con éxito con un resultado de 5 para bloquear todos los dados de ataque con un resultado de 5).",
      },
    ],
  },
  eq: [
    {
      n: "Proyectiles de toxinas aulladores",
      t: "Una vez por punto de inflexión, cuando un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo realice una acción de Disparar y elijas una pistola shuriken o un cañón aullador (concentrado), puedes usar esta regla. Si lo haces, hasta el final de esa acción el arma en cuestión tiene la regla de armas Devastadora 1.",
    },
    {
      n: "Máscara de la muerte",
      t: "Lleva un recuento de Tragedia. Siempre que un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo que tenga una regla de GALARDÓN sea incapacitado, suma 1 a tu recuento de Tragedia. Cuando tu recuento de Tragedia llega a 3, ganas 1PM y el recuento se detiene.",
    },
    {
      n: "Talismán de hueso espectral",
      t: "Una vez por punto de inflexión, cuando un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo dispare, combata o contraataque, si sacas dos o más fallos, puedes descartar uno de ellos para guardar otro como un éxito normal en su lugar.",
    },
    {
      n: "Máscara del suplente",
      t: "Una vez por batalla, cuando activas un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo, si el agente amigo tiene el PAPEL CENTRAL ha sido incapacitado, puedes usar esta regla. Si lo haces, puedes usar esta regla. Si lo haces, ese agente activado tiene el PAPEL CENTRAL durante esta batalla.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Octubre 2026",
      ee: [
        {
          s: "Agente vidente de sombras, acción niebla de sueños",
          t: "Cambiar la parte relevante de la tercera frase del efecto a: \"[…], o hasta que el oponente haya completado la activación de tantos agentes enemigos tras esta acción como el resultado del D6 (lo que ocurra antes)\". Cambia la condición a: “Este agente no puede realizar esta acción si si se encuentra en la zona de control de un agente enemigo, ni más de una vez por punto de inflexión”.",
        },
        {
          s: "Ardides de tiroteo, blanco esquivo",
          t: "Cambia la segunda frase a: “Hasta el inicio de su siguiente activación, mientras este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, Terreno aventajado) salvo estar a 2\" o menos.”",
        },
        {
          s: "Ardides de tiroteo, cae el telón",
          t: "Cambiar las partes relevantes a: “[…] tras golpear con un éxito crítico, si el agente enemigo no resultó incapacitado. Termina esa secuencia (cualquier dado de ataque restante se descarta) y realiza inmediatamente una acción libre de Correr o Retroceder de hasta 3\" con ese agente (y entonces la acción de Combatir termina). Ese agente puede hacer tal cosa aunque haya realizado una acción que le impida realizar acciones de Correr o Retroceder”.",
        },
        {
          s: "Agentes primadonna y agentes intérprete, arma arma de filo",
          t: "Los atributos Dañ cambian a \"4/6\" “Borra la regla de arma Severa”.",
        },
        {
          s: "Agente vidente de sombras, arma granada alucinógena",
          t: "“Regla de arma “Buscadora” cambiada a “Buscadora (Ligero)\". Esta sección aclara interacciones complejas o ambiguas entre reglas. P: Al usar el ardid de tiroteo Cae el telón, si algo impide la acción de Retroceder (p. ej. las MANDRÁGORAS con Cepo de cadena), ¿se recuperan los PM gastados? R: No. Si se usó Suerte del Dios que ríe, además, ese ardid de tiroteo cuenta como usado. P: La parte de \"Una vez por punto de inflexión\" de la regla Suerte del Dios que Ríe del agente INTÉRPRETE, ¿significa que solo puedo usar esta regla una vez en cada punto de inflexión, sin importar cuántos agentes aliados la tengan? R: Sí.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente vidente de sombras, acción espejo de mentes",
          t: "Cambia la segunda frase del efecto a: “Elige 1 agente enemigo que sea un blanco válido para este agente y que esté a 8\" o menos de él.”",
        },
        {
          s: "Reglas de facción, panopia de arlequín",
          t: "Cambia la primera frase a: \"Siempre que un agente esté disparando contra un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo, y no se guarden dados de ataque como éxitos críticos, empeora en 1 el x de la regla de armas Penetración (si lo hay). Eso significa que Penetración 1 se ignora\". Cambia la parte relevante del segundo párrafo por: Siempre que un agente COMPAÑÍA DE BAILARINES DEL VACÍO amigo trepe, puedes tratar la distancia vertical como 2\" […]”",
        },
        {
          s: "Reglas de facción, saedath, épica",
          t: "Borra la parte relevante de Melodrama: “El agente incapacita a un agente enemigo mientras combate o contraataca”. Cambia Galardón a: “Siempre que este agente combata, sus armas de combate tienen la regla Equilibrada.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Reconocimiento"],
    required: [
      {
        type: "PRIMADONNA",
        count: 1,
        loadouts: [
          { label: "Neurodisruptor; abrazo", w: [{ n: "Neurodisruptor" }, { n: "Abrazo" }] },
          { label: "Neurodisruptor; arma de filo", w: [{ n: "Neurodisruptor" }, { n: "Arma de filo" }] },
          { label: "Neurodisruptor; beso", w: [{ n: "Neurodisruptor" }, { n: "Beso" }] },
          { label: "Neurodisruptor; caricia", w: [{ n: "Neurodisruptor" }, { n: "Caricia" }] },
          { label: "Neurodisruptor; arma de energía", w: [{ n: "Neurodisruptor" }, { n: "Arma de energía" }] },
          { label: "Pistola fundidora; abrazo", w: [{ n: "Pistola fundidora" }, { n: "Abrazo" }] },
          { label: "Pistola fundidora; arma de filo", w: [{ n: "Pistola fundidora" }, { n: "Arma de filo" }] },
          { label: "Pistola fundidora; beso", w: [{ n: "Pistola fundidora" }, { n: "Beso" }] },
          { label: "Pistola fundidora; caricia", w: [{ n: "Pistola fundidora" }, { n: "Caricia" }] },
          { label: "Pistola fundidora; arma de energía", w: [{ n: "Pistola fundidora" }, { n: "Arma de energía" }] },
          { label: "Pistola shuriken; abrazo", w: [{ n: "Pistola shuriken" }, { n: "Abrazo" }] },
          { label: "Pistola shuriken; arma de filo", w: [{ n: "Pistola shuriken" }, { n: "Arma de filo" }] },
          { label: "Pistola shuriken; beso", w: [{ n: "Pistola shuriken" }, { n: "Beso" }] },
          { label: "Pistola shuriken; caricia", w: [{ n: "Pistola shuriken" }, { n: "Caricia" }] },
          { label: "Pistola shuriken; arma de energía", w: [{ n: "Pistola shuriken" }, { n: "Arma de energía" }] },
        ],
      },
    ],
    pool: {
      slots: 7,
      note: "Salvo Intérpretes, cada agente solo una vez. Hasta una pistola fundidora y un neurodisruptor en total.",
      entries: [
        { type: "BUFÓN DE MUERTE", max: 1 },
        {
          type: "INTÉRPRETE",
          max: null,
          loadouts: [
            { label: "Neurodisruptor; abrazo", w: [{ n: "Neurodisruptor" }, { n: "Abrazo" }] },
            { label: "Neurodisruptor; arma de filo", w: [{ n: "Neurodisruptor" }, { n: "Arma de filo" }] },
            { label: "Neurodisruptor; beso", w: [{ n: "Neurodisruptor" }, { n: "Beso" }] },
            { label: "Neurodisruptor; caricia", w: [{ n: "Neurodisruptor" }, { n: "Caricia" }] },
            { label: "Pistola fundidora; abrazo", w: [{ n: "Pistola fundidora" }, { n: "Abrazo" }] },
            { label: "Pistola fundidora; arma de filo", w: [{ n: "Pistola fundidora" }, { n: "Arma de filo" }] },
            { label: "Pistola fundidora; beso", w: [{ n: "Pistola fundidora" }, { n: "Beso" }] },
            { label: "Pistola fundidora; caricia", w: [{ n: "Pistola fundidora" }, { n: "Caricia" }] },
            { label: "Pistola shuriken; abrazo", w: [{ n: "Pistola shuriken" }, { n: "Abrazo" }] },
            { label: "Pistola shuriken; arma de filo", w: [{ n: "Pistola shuriken" }, { n: "Arma de filo" }] },
            { label: "Pistola shuriken; beso", w: [{ n: "Pistola shuriken" }, { n: "Beso" }] },
            { label: "Pistola shuriken; caricia", w: [{ n: "Pistola shuriken" }, { n: "Caricia" }] },
          ],
        },
        {
          type: "VIDENTE DE SOMBRAS",
          max: 1,
          loadouts: [
            {
              label: "Granada alucinógena; neurodisruptor; vara de bruma",
              w: [{ n: "Granada alucinógena" }, { n: "Neurodisruptor" }, { n: "Vara de bruma" }],
            },
            {
              label: "Granada alucinógena; pistola shuriken; vara de bruma",
              w: [{ n: "Granada alucinógena" }, { n: "Pistola shuriken" }, { n: "Vara de bruma" }],
            },
          ],
        },
      ],
    },
    constraints: [
      { match: "fundidora", max: 1, label: "Máx. 1 pistola fundidora", msg: "Solo puedes incluir una pistola fundidora." },
      { match: "neurodisruptor", max: 1, label: "Máx. 1 neurodisruptor", msg: "Solo puedes incluir un neurodisruptor." },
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

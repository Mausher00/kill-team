// ============================================================
//  data/filos-khaine.js — Filos de Khaine
//  Generado desde el PDF oficial: Blades of Khaine (abr. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['filos-khaine'] = {
  id: "filos-khaine",
  name: "Filos de Khaine",
  subfaction: "Aeldari",
  icon: "🗡️",
  img: "imagenes/filos-khaine.webp",
  desc: "Guerreros Aspecto de los templos Vengador Implacable, Espectro Aullante y Escorpión Asesino.",
  tags: ["Aeldari", "Buscar y destruir"],
  version: "Abril 2026",
  source: "Blades of Khaine (abr. 2026)",
  ops: [
    {
      id: "exarca-vengador-implacable",
      name: "Exarca Vengador Implacable",
      type: "EXARCA VENGADOR IMPLACABLE",
      img: "imagenes/filos-khaine-img/exarca-vengador-implacable.webp",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 9 },
      kw: ["FILOS DE KHAINE", "AELDARI", "ASURYANI", "LÍDER", "VENGADOR IMPLACABLE", "EXARCA"],
      w: [
        { n: "Catapulta shuriken", a: 4, i: "3+", d: "3/4", r: ["Desgarradora"] },
        { n: "Catapulta shuriken doble", a: 4, i: "3+", d: "3/4", r: ["Desgarradora", "Incesante"] },
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Arma de energía", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
        { n: "Culatas", a: 3, i: "4+", d: "2/3", r: [] },
        { n: "Espada implacable", a: 5, i: "3+", d: "4/5", r: ["Desgarradora", "Letal 5+"] },
        { n: "Puños", a: 4, i: "3+", d: "2/4", r: [] },
      ],
      ru: [
        {
          n: "Tácticas defensivas",
          t: "Siempre que este agente dispute un marcador de objetivo o uno de tus marcadores de misión, o siempre que dispare contra un agente enemigo que haga tal cosa, las armas de este agente tienen la regla de armas Equilibrada.",
        },
        { n: "Exarca", t: "Este agente puede realizar dos acciones de Combatir o dos acciones de Disparar durante su activación." },
        {
          n: "Escudo iridiscente",
          t: "Siempre que un agente dispare contra un agente FILOS DE KHAINE amigo que esté a 2\" o menos de este agente y sea visible para él, ignora la regla de armas Penetración. Este agente solo dispone de esta regla si eliges la opción de arma Escudo iridiscente.",
        },
      ],
    },
    {
      id: "combatiente-vengador-implacable",
      name: "Combatiente Vengador Implacable",
      type: "COMBATIENTE VENGADOR IMPLACABLE",
      img: "imagenes/filos-khaine-img/combatiente-vengador-implacable.webp",
      s: { lpa: 3, mov: "7\"", salv: "4+", h: 8 },
      kw: ["FILOS DE KHAINE", "AELDARI", "ASURYANI", "VENGADOR IMPLACABLE", "COMBATIENTE"],
      w: [{ n: "Catapulta shuriken", a: 4, i: "3+", d: "3/4", r: ["Desgarradora"] }, { n: "Puños", a: 4, i: "3+", d: "2/4", r: [] }],
      ru: [
        {
          n: "Tácticas defensivas",
          t: "Siempre que este agente dispute un marcador de objetivo o uno de tus marcadores de misión, o siempre que dispare contra un agente enemigo que haga tal cosa, las armas de este agente tienen la regla de armas Equilibrada.",
        },
      ],
    },
    {
      id: "exarca-espectro-aullante",
      name: "Exarca Espectro Aullante",
      type: "EXARCA ESPECTRO AULLANTE",
      img: "imagenes/filos-khaine-img/exarca-espectro-aullante.webp",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 9 },
      kw: ["FILOS DE KHAINE", "AELDARI", "ASURYANI", "LÍDER", "ESPECTRO AULLANTE", "EXARCA"],
      w: [
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Triskelión (arrojadizo)", a: 4, i: "3+", d: "2/3", r: ["Alcance 8\"", "Desgarradora", "Ráfaga 2\""] },
        { n: "Arma de energía", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
        { n: "Ejecutora", a: 5, i: "3+", d: "3/7", r: ["Letal 5+"] },
        { n: "Espadas gemelas", a: 5, i: "3+", d: "4/6", r: ["Incesante", "Letal 5+"] },
        { n: "Triskelión (rebanador)", a: 5, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Máscara de espectro",
          t: "Siempre que esta agente combata, empeora en 1 el atributo Impactar de las armas de combate del agente enemigo. Esto no se acumula con estar lesionado.",
        },
        { n: "Exarca", t: "Esta agente puede realizar dos acciones de Combatir o dos acciones de Disparar durante su activación." },
      ],
    },
    {
      id: "combatiente-espectro-aullante",
      name: "Combatiente Espectro Aullante",
      type: "COMBATIENTE ESPECTRO AULLANTE",
      img: "imagenes/filos-khaine-img/combatiente-espectro-aullante.webp",
      s: { lpa: 3, mov: "7\"", salv: "4+", h: 8 },
      kw: ["FILOS DE KHAINE", "AELDARI", "ASURYANI", "ESPECTRO AULLANTE", "COMBATIENTE"],
      w: [
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Arma de energía", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Máscara de espectro",
          t: "Siempre que esta agente combata, empeora en 1 el atributo Impactar de las armas de combate del agente enemigo. Esto no se acumula con estar lesionado.",
        },
      ],
    },
    {
      id: "exarca-escorpion-asesino",
      name: "Exarca Escorpión Asesino",
      type: "EXARCA ESCORPIÓN ASESINO",
      img: "imagenes/filos-khaine-img/exarca-escorpion-asesino.webp",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 9 },
      kw: ["FILOS DE KHAINE", "AELDARI", "ASURYANI", "LÍDER", "ESCORPIÓN ASESINO", "EXARCA"],
      w: [
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Pistolas shuriken dobles", a: 4, i: "4+", d: "3/4", r: ["Alcance 8\"", "Desgarradora", "Incesante"] },
        { n: "Espadas sierra dobles", a: 5, i: "3+", d: "4/5", r: ["Desgarradora", "Incesante"] },
        { n: "Pinza de escorpión y espada sierra", a: 5, i: "3+", d: "4/6", r: ["Brutal", "Letal 5+"] },
        { n: "Sable mordedor", a: 5, i: "3+", d: "5/6", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Mandiblásteres",
          t: "Siempre que este agente realice una acción de Combatir, al inicio del paso de Tirar dados de ataque, puedes usar esta regla. Si lo haces, inflige 2 daños al agente enemigo en esa secuencia.",
        },
        { n: "Exarca", t: "Este agente puede realizar dos acciones de Combatir o dos acciones de Disparar durante su activación." },
      ],
    },
    {
      id: "combatiente-escorpion-asesino",
      name: "Combatiente Escorpión Asesino",
      type: "COMBATIENTE ESCORPIÓN ASESINO",
      img: "imagenes/filos-khaine-img/combatiente-escorpion-asesino.webp",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 8 },
      kw: ["FILOS DE KHAINE", "AELDARI", "ASURYANI", "ESCORPIÓN ASESINO", "COMBATIENTE"],
      w: [
        { n: "Pistola shuriken", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\"", "Desgarradora"] },
        { n: "Espada sierra", a: 4, i: "3+", d: "4/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Mandiblásteres",
          t: "Siempre que este agente realice una acción de Combatir, al inicio del paso de Tirar dados de ataque, puedes usar esta regla. Si lo haces, inflige 2 daños al agente enemigo en esa secuencia.",
        },
      ],
    },
  ],
  fr: {
    name: "Técnicas de senda",
    type: "REGLA DE FACCIÓN",
    text: "Cada TÉCNICA DE SENDA pertenece a una categoría: Vengadores Implacables, Espectros Aullantes y Escorpiones Asesinos. Cada TÉCNICA DE SENDA solo puede usarse con un agente amigo con la clave de Senda correspondiente, y cada una especifica cuándo puede usarse y qué efectos tiene. Además:\n• No puedes usar más de una TÉCNICA DE SENDA por activación o reacción.\n• No puedes usar cada TÉCNICA DE SENDA más de una vez por punto de inflexión.\n• Si cada agente FILOS DE KHAINE amigo elegido para su despliegue tiene la misma clave de Senda (p. ej. ESCORPIÓN ASESINO), no puedes usar cada TÉCNICA DE SENDA más de dos veces por punto de inflexión (en lugar de una).",
    orders: [
      { n: "La aflicción", t: "" },
      {
        n: "La aflicción · Técnica de senda espectros aullantes",
        t: "Usa esta TÉCNICA DE SENDA durante la activación de una agente ESPECTRO AULLANTE amiga, después de que haya realizado una acción de Cargar y haya incapacitado a un agente enemigo durante la acción de Combatir, y no se encuentre ya en la zona de control de agentes enemigos. Esa agente amiga puede realizar inmediatamente una acción libre de Cargar usando la distancia de movimiento que le quedase de esa primera acción de Cargar. Esa agente puede realizar dos acciones de Cargar durante su activación para hacerlo. La agente no puede haber realizado ninguna otra ación durante esta activación (pero sí puede hacerlo tras resolver esta TÉCNICA DE SENDA).",
      },
      { n: "El grito ladrón", t: "" },
      {
        n: "El grito ladrón · Técnica de senda espectros aullantes",
        t: "Usa esta TÉCNICA DE SENDA cuando una agente ESPECTRO AULLANTE amiga combata o contraataque, al inicio del paso de Resolver dados de ataque. Puedes resolver uno de tus éxitos antes del orden normal. Si lo haces, ese éxito debe usarse para bloquear.",
      },
      { n: "Alarido mortífero", t: "\n▸ Alarido mortífero — ATQ 6 · IMP 3+ · DAÑO 1/2" },
      {
        n: "Alarido mortífero · Técnica de senda espectros aullantes",
        t: "Usa esta TÉCNICA DE SENDA cuando una agente ESPECTRO AULLANTE amiga realice una acción de Disparar. Hasta el final de esa acción, esa agente puede usar las siguientes armas a distancia: ATQ IMP DAÑO REGLAS DE ARMAS Alcance 6\", Aturdidora, Buscadora (ligera), Ráfaga 1\", Saturación",
      },
      { n: "Lluvia de lágrimas", t: "" },
      {
        n: "Lluvia de lágrimas · Técnica de senda espectros aullantes",
        t: "Usa esta TÉCNICA DE SENDA cuando una agente ESPECTRO AULLANTE amiga combate, después de que golpees con un éxito crítico. Termina esa secuencia (cualquier dado de ataque restante se descarta) y realiza inmediatamente una acción libre de Correr o Retroceder de hasta 3\" con esa agente (tras lo cual, la acción de Combatir termina). Esa agente puede hacer tal cosa aunque haya realizado una acción que le impide realizar acciones de Correr o Retroceder.",
      },
      { n: "Acróbatas", t: "" },
      {
        n: "Acróbatas · Técnica de senda espectros aullantes",
        t: "Usa esta TÉCNICA DE SENDA cuando una agente ESPECTRO AULLANTE amiga realice una acción en la que se mueva. Hasta el final de la acción, esa agente:\n• Puede ignorar cualquier distancia vertical cuando se deje caer o trepe.\n• Puede mover a través de agentes enemigos, mover por su zona de control, y durante una acción de Cargar puede abandonar su zona de control (aun así debe terminar el movimiento siguiendo todos los requisitos de ese movimiento).\n• No puede moverse más que su atributo Movimiento si es la acción de Cargar.",
      },
      { n: "Vigilancia del vengador", t: "" },
      {
        n: "Vigilancia del vengador · Técnica de senda vengadores implacables",
        t: "Usa esta TÉCNICA DE SENDA cuando un agente VENGADOR IMPLACABLE amigo realice una acción de Disparar y elijas una catapulta shuriken o catapulta shuriken doble. Hasta el final de esa acción, esa arma tiene la regla de armas Letal 5+.",
      },
      { n: "Insensible, inamovible", t: "" },
      {
        n: "Insensible, inamovible · Técnica de senda vengadores implacables",
        t: "Usa esta TÉCNICA DE SENDA cuando un agente dispare contra un agente VENGADOR IMPLACABLE amigo, y hayas sacado dos o más fallos. Puedes descartar uno de esos fallos para guardar el otro como éxito normal en su lugar.",
      },
      { n: "Huracán cortante", t: "" },
      {
        n: "Huracán cortante · Técnica de senda vengadores implacables",
        t: "Usa esta TÉCNICA DE SENDA cuando un agente VENGADOR IMPLACABLE amigo realice una acción de Reposicionarse. Ese agente puede realizar una acción de Disparar durante esa acción (debe hacer tal cosa en una locación en la que pueda ser colocado, y después de ello puede usar la distancia de movimiento que le quedase de esa acción de Reposicionarse). Debes seleccionar su catapulta shuriken, pistola shuriken o catapulta shuriken doble para esa acción de Disparar.",
      },
      { n: "Muerte por mil filos", t: "" },
      {
        n: "Muerte por mil filos · Técnica de senda vengadores implacables",
        t: "Usa esta TÉCNICA DE SENDA cuando un agente VENGADOR IMPLACABLE amigo realice una acción de Disparar y elijas una catapulta shuriken o catapulta shuriken doble. Hasta el final de esa acción, esa arma tiene la regla de armas Ráfaga 2\", pero no puedes elegir más de un blanco secundario.",
      },
      { n: "Golpear y desvanecerse", t: "" },
      {
        n: "Golpear y desvanecerse · Técnica de senda escorpiones asesinos",
        t: "Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo incapacite a un agente enemigo al combatir o contraatacar, si ya no se encuentra a 3\" o menos de agentes enemigos. Cambia la orden de ese agente amigo a ocultarse, y este puede realizar inmediatamente una acción libre de Correr, aunque haya realizado una acción que le impide realizar acciones de Correr.",
      },
      { n: "Ojo del escorpión", t: "" },
      {
        n: "Ojo del escorpión · Técnica de senda escorpiones asesinos",
        t: "Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo realice una acción de Disparar y elijas una pistola shuriken. Hasta el final de esa acción, esa arma tiene la regla de armas Buscadora (Ligero).",
      },
      { n: "Calor furioso de la llama", t: "" },
      {
        n: "Calor furioso de la llama · Técnica de senda vengadores implacables que se apaga",
        t: "Usa esta TÉCNICA DE SENDA durante la activación de un agente VENGADOR IMPLACABLE amigo. Hasta el inicio de la siguiente activación de ese agente, puedes ignorar cualquier cambio a sus atributos por estar lesionado (incluyendo los atributos de sus armas).",
      },
      { n: "Espera paciente, ataque súbito", t: "" },
      {
        n: "Espera paciente, ataque súbito · Técnica de senda escorpiones asesinos",
        t: "Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo que tenga una orden de ocultarse realice una acción de Reposicionarse. Durante dicha acción, ese agente puede mover a través de la zona de control de agentes enemigos (pero no terminar ahí el movimiento), y en cuanto haya terminado de mover, puedes infligir 1D3+2 daños a un agente enemigo a través de cuya zona de control se haya movido.",
      },
      { n: "Golpes despiadados", t: "" },
      {
        n: "Golpes despiadados · Técnica de senda escorpiones asesinos",
        t: "Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo combata, la primera vez que golpees con un éxito crítico durante esa secuencia. Hasta el final de dicha secuencia, el arma de combate de ese agente tiene la regla de armas Choque.",
      },
      { n: "Uno con la penumbra", t: "" },
      {
        n: "Uno con la penumbra · Técnica de senda escorpiones asesinos",
        t: "Usa esta TÉCNICA DE SENDA durante la activación de un agente ESCORPIÓN ASESINO amigo. Hasta el inicio de su siguiente activación, si ese agente tiene una orden de ocultarse y está a cubierto, no puede ser elegido como blanco válido, y esto tiene preferencia sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.",
      },
    ],
  },
  frs: [
    {
      name: "Técnicas de senda",
      text: "Cada TÉCNICA DE SENDA pertenece a una categoría: Vengadores Implacables, Espectros Aullantes y Escorpiones Asesinos. Cada TÉCNICA DE SENDA solo puede usarse con un agente amigo con la clave de Senda correspondiente, y cada una especifica cuándo puede usarse y qué efectos tiene. Además:\n• No puedes usar más de una TÉCNICA DE SENDA por activación o reacción.\n• No puedes usar cada TÉCNICA DE SENDA más de una vez por punto de inflexión.\n• Si cada agente FILOS DE KHAINE amigo elegido para su despliegue tiene la misma clave de Senda (p. ej. ESCORPIÓN ASESINO), no puedes usar cada TÉCNICA DE SENDA más de dos veces por punto de inflexión (en lugar de una).",
      subs: [],
    },
    {
      name: "La aflicción",
      text: "",
      subs: [
        {
          n: "Técnica de senda espectros aullantes",
          t: "Usa esta TÉCNICA DE SENDA durante la activación de una agente ESPECTRO AULLANTE amiga, después de que haya realizado una acción de Cargar y haya incapacitado a un agente enemigo durante la acción de Combatir, y no se encuentre ya en la zona de control de agentes enemigos. Esa agente amiga puede realizar inmediatamente una acción libre de Cargar usando la distancia de movimiento que le quedase de esa primera acción de Cargar. Esa agente puede realizar dos acciones de Cargar durante su activación para hacerlo. La agente no puede haber realizado ninguna otra ación durante esta activación (pero sí puede hacerlo tras resolver esta TÉCNICA DE SENDA).",
        },
      ],
    },
    {
      name: "El grito ladrón",
      text: "",
      subs: [
        {
          n: "Técnica de senda espectros aullantes",
          t: "Usa esta TÉCNICA DE SENDA cuando una agente ESPECTRO AULLANTE amiga combata o contraataque, al inicio del paso de Resolver dados de ataque. Puedes resolver uno de tus éxitos antes del orden normal. Si lo haces, ese éxito debe usarse para bloquear.",
        },
      ],
    },
    {
      name: "Alarido mortífero",
      text: "\n▸ Alarido mortífero — ATQ 6 · IMP 3+ · DAÑO 1/2",
      subs: [
        {
          n: "Técnica de senda espectros aullantes",
          t: "Usa esta TÉCNICA DE SENDA cuando una agente ESPECTRO AULLANTE amiga realice una acción de Disparar. Hasta el final de esa acción, esa agente puede usar las siguientes armas a distancia: ATQ IMP DAÑO REGLAS DE ARMAS Alcance 6\", Aturdidora, Buscadora (ligera), Ráfaga 1\", Saturación",
        },
      ],
    },
    {
      name: "Lluvia de lágrimas",
      text: "",
      subs: [
        {
          n: "Técnica de senda espectros aullantes",
          t: "Usa esta TÉCNICA DE SENDA cuando una agente ESPECTRO AULLANTE amiga combate, después de que golpees con un éxito crítico. Termina esa secuencia (cualquier dado de ataque restante se descarta) y realiza inmediatamente una acción libre de Correr o Retroceder de hasta 3\" con esa agente (tras lo cual, la acción de Combatir termina). Esa agente puede hacer tal cosa aunque haya realizado una acción que le impide realizar acciones de Correr o Retroceder.",
        },
      ],
    },
    {
      name: "Acróbatas",
      text: "",
      subs: [
        {
          n: "Técnica de senda espectros aullantes",
          t: "Usa esta TÉCNICA DE SENDA cuando una agente ESPECTRO AULLANTE amiga realice una acción en la que se mueva. Hasta el final de la acción, esa agente:\n• Puede ignorar cualquier distancia vertical cuando se deje caer o trepe.\n• Puede mover a través de agentes enemigos, mover por su zona de control, y durante una acción de Cargar puede abandonar su zona de control (aun así debe terminar el movimiento siguiendo todos los requisitos de ese movimiento).\n• No puede moverse más que su atributo Movimiento si es la acción de Cargar.",
        },
      ],
    },
    {
      name: "Vigilancia del vengador",
      text: "",
      subs: [
        {
          n: "Técnica de senda vengadores implacables",
          t: "Usa esta TÉCNICA DE SENDA cuando un agente VENGADOR IMPLACABLE amigo realice una acción de Disparar y elijas una catapulta shuriken o catapulta shuriken doble. Hasta el final de esa acción, esa arma tiene la regla de armas Letal 5+.",
        },
      ],
    },
    {
      name: "Insensible, inamovible",
      text: "",
      subs: [
        {
          n: "Técnica de senda vengadores implacables",
          t: "Usa esta TÉCNICA DE SENDA cuando un agente dispare contra un agente VENGADOR IMPLACABLE amigo, y hayas sacado dos o más fallos. Puedes descartar uno de esos fallos para guardar el otro como éxito normal en su lugar.",
        },
      ],
    },
    {
      name: "Huracán cortante",
      text: "",
      subs: [
        {
          n: "Técnica de senda vengadores implacables",
          t: "Usa esta TÉCNICA DE SENDA cuando un agente VENGADOR IMPLACABLE amigo realice una acción de Reposicionarse. Ese agente puede realizar una acción de Disparar durante esa acción (debe hacer tal cosa en una locación en la que pueda ser colocado, y después de ello puede usar la distancia de movimiento que le quedase de esa acción de Reposicionarse). Debes seleccionar su catapulta shuriken, pistola shuriken o catapulta shuriken doble para esa acción de Disparar.",
        },
      ],
    },
    {
      name: "Muerte por mil filos",
      text: "",
      subs: [
        {
          n: "Técnica de senda vengadores implacables",
          t: "Usa esta TÉCNICA DE SENDA cuando un agente VENGADOR IMPLACABLE amigo realice una acción de Disparar y elijas una catapulta shuriken o catapulta shuriken doble. Hasta el final de esa acción, esa arma tiene la regla de armas Ráfaga 2\", pero no puedes elegir más de un blanco secundario.",
        },
      ],
    },
    {
      name: "Golpear y desvanecerse",
      text: "",
      subs: [
        {
          n: "Técnica de senda escorpiones asesinos",
          t: "Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo incapacite a un agente enemigo al combatir o contraatacar, si ya no se encuentra a 3\" o menos de agentes enemigos. Cambia la orden de ese agente amigo a ocultarse, y este puede realizar inmediatamente una acción libre de Correr, aunque haya realizado una acción que le impide realizar acciones de Correr.",
        },
      ],
    },
    {
      name: "Ojo del escorpión",
      text: "",
      subs: [
        {
          n: "Técnica de senda escorpiones asesinos",
          t: "Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo realice una acción de Disparar y elijas una pistola shuriken. Hasta el final de esa acción, esa arma tiene la regla de armas Buscadora (Ligero).",
        },
      ],
    },
    {
      name: "Calor furioso de la llama",
      text: "",
      subs: [
        {
          n: "Técnica de senda vengadores implacables que se apaga",
          t: "Usa esta TÉCNICA DE SENDA durante la activación de un agente VENGADOR IMPLACABLE amigo. Hasta el inicio de la siguiente activación de ese agente, puedes ignorar cualquier cambio a sus atributos por estar lesionado (incluyendo los atributos de sus armas).",
        },
      ],
    },
    {
      name: "Espera paciente, ataque súbito",
      text: "",
      subs: [
        {
          n: "Técnica de senda escorpiones asesinos",
          t: "Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo que tenga una orden de ocultarse realice una acción de Reposicionarse. Durante dicha acción, ese agente puede mover a través de la zona de control de agentes enemigos (pero no terminar ahí el movimiento), y en cuanto haya terminado de mover, puedes infligir 1D3+2 daños a un agente enemigo a través de cuya zona de control se haya movido.",
        },
      ],
    },
    {
      name: "Golpes despiadados",
      text: "",
      subs: [
        {
          n: "Técnica de senda escorpiones asesinos",
          t: "Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo combata, la primera vez que golpees con un éxito crítico durante esa secuencia. Hasta el final de dicha secuencia, el arma de combate de ese agente tiene la regla de armas Choque.",
        },
      ],
    },
    {
      name: "Uno con la penumbra",
      text: "",
      subs: [
        {
          n: "Técnica de senda escorpiones asesinos",
          t: "Usa esta TÉCNICA DE SENDA durante la activación de un agente ESCORPIÓN ASESINO amigo. Hasta el inicio de su siguiente activación, si ese agente tiene una orden de ocultarse y está a cubierto, no puede ser elegido como blanco válido, y esto tiene preferencia sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.",
        },
      ],
    },
  ],
  pl: {
    s: [
      {
        n: "Advertidos",
        t: "Siempre que un agente dispare contra un agente FILOS DE KHAINE amigo apostado, puedes repetir cualesquiera de tus dados de defensa de un mismo resultado (p. ej., los resultados de 2).",
      },
      {
        n: "Danza de la muerte",
        t: "Elige dos agentes FILOS DE KHAINE amigos a 6\" o menos uno del otro y visibles entre sí. Retíralos a ambos de la zona de aniquilación y despliégalos de nuevo a cada uno en la ubicación anterior del otro (o, dicho de otro modo, intercámbialos de lugar).",
      },
      {
        n: "Aplomo implacable",
        t: "Siempre que un agente FILOS DE KHAINE amigo combata contra un agente enemigo apostado, las armas de combate de ese agente amigo tienen la regla de armas Incesante.",
      },
      {
        n: "Venganza de khaine",
        t: "Siempre que un agente FILOS DE KHAINE amigo dispare contra un agente enemigo usado, las armas a distancia de ese agente amigo tienen la regla de armas Incesante.",
      },
    ],
    f: [
      {
        n: "Viento afilado",
        t: "Usa este ardid de tiroteo durante la activación de un agente FILOS DE KHAINE amigo. Durante esa activación, ese agente puede realizar dos acciones de Combatir.",
      },
      {
        n: "Desprecio",
        t: "Usa este ardid de tiroteo cuando un agente FILOS DE KHAINE amigo contraataque o un agente enemigo dispara contra él, después de que tu oponente tire sus dados de ataque, pero antes de repetir tiradas. Hasta el final de la secuencia, tu oponente no puede repetir sus dados de ataque (si tu oponente ha declarado el uso de algún ardid de tiroteo durante esa secuencia que le permitiría repetir tiradas, ese ardid se cancela y los PM gastados en él se recuperan).",
      },
      {
        n: "Caída de estrella",
        t: "Usa este ardid de tiroteo durante la activación de un agente FILOS DE KHAINE amigo. Durante esa activación, ese agente puede realizar dos acciones de Disparar.",
      },
      {
        n: "Luz que se apaga",
        t: "Usa este ardid de tiroteo durante la activación de un agente FILOS DE KHAINE amigo, antes o después de que realice una acción. Durante esa activación, ese agente puede realizar una acción de Retroceder por 1 PA menos.",
      },
    ],
  },
  eq: [
    { n: "Runa de profecía", t: "Una vez por batalla, tras desempatar para determinar la iniciativa, puedes añadir o restar 1D3 a tu resultado." },
    {
      n: "Talismán de hueso espectral",
      t: "Una vez por punto de inflexión, cuando un agente FILOS DE KHAINE amigo dispare, combata o contraataque, si sacas dos o más fallos puedes descartar uno de ellos para guardar otro como un éxito normal en su lugar.",
    },
    {
      n: "Runa de escudo",
      t: "Una vez por batalla, cuando un dado de ataque inflige Daño normal a un agente FILOS DE KHAINE amigo, puedes ignorar ese daño infligido.",
    },
    {
      n: "Runa de adivinación",
      t: "Cuando se revele este equipo, tira 1D3. En la fase de estrategia del punto de inflexión cuyo número es igual al resultado, obtienes 1 PM adicional.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Abril 2026",
      ee: [
        { s: "Agente combatiente escorpión asesino", t: "Cambia su atributo Salvación a “3+”" },
        {
          s: "Técnica de senda espectros aullantes, lluvia de lágrimas",
          t: "Cambiar las partes relevantes a: “[…] tras golpear con un éxito crítico, si el agente enemigo no resultó incapacitado. Termina esa secuencia (cualquier dado de ataque restante se descarta) y realiza inmediatamente una acción libre de Correr o Retroceder de hasta 3\" con ese agente (y entonces la acción de Combatir termina). Ese agente puede hacer tal cosa aunque haya realizado una acción que le impida realizar acciones de Correr o Retroceder”.",
        },
        { s: "Técnicas de senda espectros aullantes, alarido mortífero, perfil de arma", t: "Cambia su atributo Atq a “5”." },
        {
          s: "Técnicas de senda de escorpiones asesinos, uno con la penumbra",
          t: "Cambia la segunda frase a: “Hasta el inicio de su siguiente activación, mientras ese agente tenga una orden de ocultarse y esté a cubierto, no puede ser elegido como blanco válido, y esto tiene preferencia sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Técnicas de senda escorpiones asesinos, golpear y desvanecerse",
          t: "Cambia la primera frase a: “Usa esta TÉCNICA DE SENDA cuando un agente ESCORPIÓN ASESINO amigo incapacite a un agente enemigo al combatir o contraatacar, si ya no se encuentra a 3\" o menos de agentes enemigos.”",
        },
        {
          s: "Agentes exarca vengador implacable y combatiente vengador implacable, regla tácticas defensivas",
          t: "Cambiar la parte relevante a: “[…] las armas de este agente tienen la regla de arma Equilibrada”.",
        },
        {
          s: "Ardides de tiroteo, luz que se apaga",
          t: "Cambia la primera frase a: “Usa este ardid de tiroteo durante la activación de un agente FILOS DE KHAINE amigo, antes o después de que realice una acción.”",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Buscar y destruir", "Seguridad", "Reconocimiento", "Infiltración"],
    required: [],
    pool: {
      slots: 8,
      note: "1 Exarca y 7 Combatientes. Arquetipo: Buscar y destruir o el de la Senda más común (Vengador Implacable: Seguridad; Espectro Aullante: Reconocimiento; Escorpión Asesino: Infiltración).",
      entries: [
        {
          type: "EXARCA VENGADOR IMPLACABLE",
          max: 1,
          section: "Exarca (elige 1)",
          loadouts: [
            { label: "Catapulta shuriken; puños", w: [{ n: "Catapulta shuriken" }, { n: "Puños" }] },
            { label: "Catapulta shuriken doble; culatas", w: [{ n: "Catapulta shuriken doble" }, { n: "Culatas" }] },
            { label: "Espada implacable; pistola shuriken", w: [{ n: "Espada implacable" }, { n: "Pistola shuriken" }] },
            { label: "Espada implacable; escudo iridiscente", w: [{ n: "Espada implacable" }, { n: "Escudo iridiscente" }] },
            { label: "Arma de energía; pistola shuriken", w: [{ n: "Arma de energía" }, { n: "Pistola shuriken" }] },
            { label: "Arma de energía; escudo iridiscente", w: [{ n: "Arma de energía" }, { n: "Escudo iridiscente" }] },
          ],
        },
        {
          type: "EXARCA ESPECTRO AULLANTE",
          max: 1,
          section: "Exarca (elige 1)",
          loadouts: [
            { label: "Espadas gemelas", w: [{ n: "Espadas gemelas" }] },
            { label: "Pistola shuriken; ejecutora", w: [{ n: "Pistola shuriken" }, { n: "Ejecutora" }] },
            { label: "Pistola shuriken; arma de energía", w: [{ n: "Pistola shuriken" }, { n: "Arma de energía" }] },
            { label: "Pistola shuriken; triskelión", w: [{ n: "Pistola shuriken" }, { n: "Triskelión" }] },
            { label: "Triskelión; arma de energía", w: [{ n: "Triskelión" }, { n: "Arma de energía" }] },
          ],
        },
        {
          type: "EXARCA ESCORPIÓN ASESINO",
          max: 1,
          section: "Exarca (elige 1)",
          loadouts: [
            { label: "Pistola shuriken; sable mordedor", w: [{ n: "Pistola shuriken" }, { n: "Sable mordedor" }] },
            {
              label: "Pistola shuriken; pinza de escorpión y espada sierra",
              w: [{ n: "Pistola shuriken" }, { n: "Pinza de escorpión y espada sierra" }],
            },
            { label: "Pistolas shuriken dobles; espadas sierra dobles", w: [{ n: "Pistolas shuriken dobles" }, { n: "Espadas sierra dobles" }] },
          ],
        },
        { type: "COMBATIENTE VENGADOR IMPLACABLE", max: null, section: "Combatientes" },
        { type: "COMBATIENTE ESPECTRO AULLANTE", max: null, section: "Combatientes" },
        { type: "COMBATIENTE ESCORPIÓN ASESINO", max: null, section: "Combatientes" },
      ],
    },
    constraints: [
      {
        types: ["EXARCA VENGADOR IMPLACABLE", "EXARCA ESPECTRO AULLANTE", "EXARCA ESCORPIÓN ASESINO"],
        min: 1,
        max: 1,
        label: "1 Exarca",
        msg: "Elige exactamente un Exarca.",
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

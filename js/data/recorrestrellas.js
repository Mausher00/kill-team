// ============================================================
//  data/recorrestrellas.js — Recorrestrellas Elucidianos
//  Generado desde el PDF oficial: Elucidian Starstriders (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['recorrestrellas'] = {
  id: "recorrestrellas",
  name: "Recorrestrellas Elucidianos",
  subfaction: "Agentes del Imperium",
  icon: "🌟",
  img: "imagenes/recorrestrellas.webp",
  desc: "La comitiva de la Comerciante Independiente Elucia Vhane: tripulantes, mercenarios y especialistas a sueldo.",
  tags: ["Imperium", "Reconocimiento", "Seguridad"],
  version: "Noviembre 2026",
  source: "Elucidian Starstriders (dic. 2026)",
  ops: [
    {
      id: "elucia-vhane",
      name: "Elucia Vhane",
      type: "ELUCIA VHANE",
      img: "imagenes/recorrestrellas-img/elucia-vhane.webp",
      s: { lpa: 3, mov: "6\"", salv: "4+", h: 8 },
      kw: ["RECORRESTRELLAS ELUCIDIANO", "IMPERIUM", "LÍDER", "ELUCIA VHANE"],
      w: [
        { n: "Pistola reliquia heredada", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Buscadora (Ligero)", "Críticos de penetración 1"] },
        { n: "Bastón estoque monomolecular", a: 4, i: "3+", d: "3/6", r: ["Letal 5+"] },
      ],
      ru: [
        { n: "Campo disruptor", t: "Cuando un agente dispare contra esta agente, ignora la regla de arma Penetración." },
        {
          n: "Láseres digitales",
          t: "Siempre que esta agente realiza una acción de Combatir, al inicio del paso de tirar dados de ataque, puedes usar esta regla. Si lo haces, inflige 1 daño al agente enemigo en esa secuencia.",
        },
        {
          n: "Despiadada",
          t: "Siempre que esta agente dispara, combate o contraataca contra un agente enemigo que ya estaba herido cuando empezó la acción, las armas de esta agente tienen la regla de armas Equilibrada; si el arma tiene ya esa regla de arma, tiene la regla de arma Incesante en lugar de Equilibrada.",
        },
        {
          n: "Reputación que mantener",
          t: "La primera vez que esta agente incapacita a un agente enemigo durante la batalla, puedes o bien obtener 1 PM adicional, o usar una regla PATENTE COMERCIAL adicional (hasta cuatro usos por batalla, en lugar de tres). Ten en cuenta que sigues sin poder usar una misma regla PATENTE COMERCIAL más de una vez por batalla.",
        },
      ],
    },
    {
      id: "canido",
      name: "Cánido",
      type: "CÁNIDO",
      img: "imagenes/recorrestrellas-img/canido.webp",
      s: { lpa: 2, mov: "8\"", salv: "5+", h: 7 },
      kw: ["RECORRESTRELLAS ELUCIDIANO", "IMPERIUM", "CÁNIDO"],
      w: [{ n: "Mordisco feroz", a: 4, i: "3+", d: "3/4", r: ["Desgarradora"] }],
      ru: [
        {
          n: "Bestia",
          t: "Este agente no puede realizar ninguna acción que no sea Cargar, Correr, Retroceder, Combatir, Traer, Ponerse en guardia, Reposicionarse, Recoger marcador y Colocar marcador. No puede usar ninguna arma que no figure en su tarjeta de datos. Compañero leal: Siempre que un agente enemigo realiza la acción de Combatir, si este agente es un agente válido contra el que combatir, puedes obligarle a elegir a este agente para combatir contra él. Siempre que un agente enemigo termina la acción de Cargar en la zona de control de otro agente RECORRESTRELLAS ELUCIDIANO amigo a 3\" o menos de este agente, si este agente no se encuentra en la zona de control de algún agente enemigo, este agente puede realizar inmediatamente una acción libre de Cargar, pero debe terminar dicho movimiento en la zona de control de ese agente enemigo.",
        },
        {
          n: "Traer (1PA)",
          t: "Realiza una acción libre de Correr o Reposicionarse con este agente. Durante ese movimiento, puedesrealizar una acción libre de Recoger marcador o Colocar marcador (puedes determinar el control durante esa acción para ello), y tras hacer tal cosa puede usar la distancia de movimiento que le quedase de la acción de Correr o Reposicionarse.",
          isAct: true,
        },
      ],
    },
    {
      id: "ejecutora-del-culto-de-la-muerte",
      name: "Ejecutora del Culto de la Muerte",
      type: "EJECUTORA DEL CULTO DE LA MUERTE",
      img: "imagenes/recorrestrellas-img/ejecutora-del-culto-de-la-muerte.webp",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 8 },
      kw: ["RECORRESTRELLAS ELUCIDIANO", "IMPERIUM", "EJECUTORA DEL CULTO DE LA MUERTE"],
      w: [
        { n: "Máscara de dardos", a: 4, i: "3+", d: "1/1", r: ["Alcance 6\"", "Aturdidora", "Letal 5+", "Silenciosa"] },
        { n: "Arma de energía", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        { n: "Reflejos rápidos", t: "Cuando un agente dispare contra esta agente, ignora la regla de arma Penetración." },
        {
          n: "Postura de esgrima",
          t: "Cuando este agente combata o contraataque, puedes resolver un impacto con éxito antes del orden normal. Si lo haces, ese impacto con éxito debe usarse para bloquear.",
        },
        {
          n: "Fanática",
          t: "Si esta agente queda incapacitada durante una acción de Combatir, puedes golpear al agente enemigo en esa secuencia con uno de tus éxitos sin resolver antes de que sea retirada de la zona de aniquilación.",
        },
        {
          n: "Asesina Entrenada (1PA)",
          t: "Cambia la orden de este agente. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "lectro-maestre",
      name: "Lectro-maestre",
      type: "LECTRO-MAESTRE",
      img: "imagenes/recorrestrellas-img/lectro-maestre.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["RECORRESTRELLAS ELUCIDIANO", "IMPERIUM", "LECTRO-MAESTRE"],
      w: [
        { n: "Pistola electrizante", a: 4, i: "3+", d: "4/4", r: ["Alcance 8\"", "Desgarradora", "1\" Devastadora 1"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Misionero del Credo de Marte",
          t: "Una vez por activación de esta agente, puede realizar una acción de Colocar marcador, Recoger marcador o una acción de misión por 1 PA menos.",
        },
        {
          n: "Sistema Voltagheist",
          t: "Siempre que un agente dispare contra un agente RECORRESTRELLAS ELUCIDIANO amigo que esté a 4\" o menos de este agente, puedes repetir uno de tus dados de defensa.",
        },
        {
          n: "Calibrar Voltagheist (0PA)",
          t: "Elige uno de los siguientes efectos para que esté activo hasta el inicio de la siguiente activación de este agente, hasta que quede incapacitado o hasta que realice de nuevo esta acción (lo que ocurra primero):\n• Carga: La pistola electrizante de este agente tiene la regla de armas Letal 4+.\n• Campo: Siempre que un agente enemigo termina una acción de Cargar, Correr, Reposicionarse o Retroceder a 4\" o menos de este agente y visible para él, inflige 1D6 daños a dicho agente enemigo. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "adepto-rejuvenat",
      name: "Adepto Rejuvenat",
      type: "ADEPTO REJUVENAT",
      img: "imagenes/recorrestrellas-img/adepto-rejuvenat.webp",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["RECORRESTRELLAS ELUCIDIANO", "IMPERIUM", "MÉDICO", "ADEPTO REJUVENAT"],
      w: [{ n: "Pistola láser", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Garra escalpelo", a: 3, i: "4+", d: "3/4", r: ["Desgarradora"] }],
      ru: [
        {
          n: "¡Sanitario!",
          t: "La primera vez durante cada punto de inflexión que otro agente RECORRESTRELLAS ELUCIDIANO amigo vaya a resultar incapacitado estando a 3” o menos de este agente y visible para él, puedes usar esta regla, siempre que ninguno de los dos agentes amigos implicados estén en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no resulta incapacitado, le quedan 3 heridas restantes y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Si esta regla se usó durante la activación del otro agente amigo, esa activación termina. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario.",
        },
        {
          n: "Yelmo normalizador",
          t: "Mientras un agente RECORRESTRELLAS ELUCIDIANO amigo esté a 6\" o menos de este agente, puedes ignorar cualquier cambio a sus atributos por estar lesionado (incluyendo a los atributos de sus armas).",
        },
        {
          n: "Suero Curativo (1PA)",
          t: "Elige un agente RECORRESTRELLAS ELUCIDIANO amigo en la zona de control de este agente para que recupere hasta 1D3+3 heridas perdidas. No puede ser un agente en el que se haya utilizado la regla ¡Sanitario! durante este punto de inflexión. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "contramaestre-del-vacio",
      name: "Contramaestre del Vacío",
      type: "CONTRAMAESTRE DEL VACÍO",
      img: "imagenes/recorrestrellas-img/contramaestre-del-vacio.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["RECORRESTRELLAS ELUCIDIANO", "IMPERIUM", "ARMADA", "CONTRAMAESTRE DEL VACÍO"],
      w: [
        { n: "Escopeta de artífice (corto alcance)", a: 4, i: "3+", d: "4/4", r: ["Alcance 6\""] },
        { n: "Escopeta de artífice (largo alcance)", a: 4, i: "5+", d: "2/2", r: [] },
        { n: "Pistola láser reliquia", a: 4, i: "3+", d: "2/4", r: ["Alcance 8\"", "Letal 5+"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Imponer disciplina",
          t: "APOYO. Mientras un agente ARMADA RECORRESTRELLAS ELUCIDIANO amigo distinto esté a 3\" o menos de este agente, las armas a distancia de ese agente amigo (salvo armas ACTIVO DE APOYO PRIVADO) tienen la regla de arma Equilibrada; si un arma ya tiene esa regla de arma, tiene la regla de arma Incesante en lugar de Equilibrada. Robusto: Una vez por batalla, cuando un dado de ataque inflija Daño normal a este agente, puedes ignorar ese daño infligido.",
        },
        {
          n: "Fuego Sin Cuartel (1PA)",
          t: "Realiza dos acciones libres de Disparar con este agente (esto tiene prioridad sobre restricciones de acción). Debes elegir su pistola láser reliquia para una acción y su escopeta de artífice (corto alcance) para la otra (en cualquier orden). Este agente no puede realizar esta acción mientras tenga una orden de Ocultarse, o durante una activación en la que realizó la acción de Disparar (o viceversa).",
          isAct: true,
        },
      ],
    },
    {
      id: "infante-del-vacio",
      name: "Infante del Vacío",
      type: "INFANTE DEL VACÍO",
      img: "imagenes/recorrestrellas-img/infante-del-vacio.webp",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["RECORRESTRELLAS ELUCIDIANO", "IMPERIUM", "ARMADA", "INFANTE DEL VACÍO"],
      w: [
        { n: "Rifle láser", a: 4, i: "4+", d: "2/3", r: [] },
        { n: "Cañón rotatorio (concentrado)", a: 5, i: "4+", d: "4/5", r: ["Desgarradora", "Pesada (solo Correr)"] },
        { n: "Cañón rotatorio (barrido)", a: 4, i: "4+", d: "4/5", r: ["Desgarradora", "Pesada (solo Correr)", "Ráfaga 1\""] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Tripulación",
          t: "Una vez por punto de inflexión, cuando fueras a reaccionar, si no has usado un ACTIVO DE APOYO PRIVADO durante este punto de inflexión, puedes usar esta regla. Si lo haces, puedes reaccionar con un agente INFANTE DEL VACÍO RECORRESTRELLAS ELUCIDIANO amigo que tenga una orden de ocultarse, pero durante esa reacción solo puedes realizar acciones de Disparar, y debes usar un ACTIVO DE APOYO PRIVADO para ello.",
        },
      ],
    },
  ],
  fr: {
    name: "Patente comercial",
    type: "REGLA DE FACCIÓN",
    text: "Hasta cuatro veces por partida puedes usar una regla PATENTE COMERCIAL (ver abajo). Cada una indica cuándo puede usarse, y no puedes usar la misma regla PATENTE COMERCIAL más de una vez por batalla. Consideración Cuándo: En el paso de elegir agentes, tras revelar tus opciones de equipo. Efecto: Selecciona una opción de equipo adicional. No puede ser una opción que ya hayas elegido. Sobornar Cuándo: Si es tu turno de activar un agente. Efecto: Puedes saltarte esa activación. Reclamar Cuándo: En la fase de iniciativa, tras desempatar para determinar la iniciativa. Efecto: Puedes repetir la tirada. Términos adaptables (solo Operaciones aprobadas) Cuándo: Al final del segundo punto de inflexión. Efecto: Elige una nueva operación táctica u operación primaria. Si seleccionas una nueva operación táctica, los puntos obtenidos por la anterior operación táctica se pierden.",
    orders: [
      {
        n: "Activos de apoyo privados",
        t: "Una vez por fase de tiroteo, cuando un agente AR- MADA RECORRESTRELLAS ELUCIDIANO o ELUCIA VHANE RECORRESTRELLAS ELUCIDIANO amigo realice una acción de Disparar, puedes elegir que use una de las siguientes armas a distancia ACTIVO DE APOYO PRIVADO. No puedes usar cada ACTIVO DE APOYO PRIVADO más de una vez por batalla. Siempre que un agente RECORRESTRELLAS ELUCI- DIANO amigo use un ACTIVO DE APOYO PRIVADO, determina las salvaciones por cobertura de forma distinta. En su lugar, el blanco dispone de salvación por cobertura si alguna parte de su peana está bajo terreno Aventajado. Ten en cuenta que aunque esto pueda afectar a la salvación por cobertura del blanco, debes elegir un blanco válido de forma normal. Es decir, el disparo viene guiado por un agente en la zona de aniquilación, pero cae desde arriba. REGLAS DE ARMAS Penetración 2, Pesada (solo Reposicionarse), Silenciosa REGLAS DE ARMAS Letal 5+, Penetración 1, Pesada (solo Reposicionarse), Silenciosa REGLAS DE ARMAS Críticos de penetración 1, Pesada (solo Reposi- cionarse), Ráfaga 2\", Saturación, Silenciosa REGLAS DE ARMAS Área 2\", Pesada (solo Reposicionarse), Silenciosa REGLAS DE ARMAS Área 3\", Pesada (solo Reposicionarse), Silenciosa\n▸ Rayo arqueotecnológico — ATQ 4 · IMP 3+ · DAÑO 6/7\n▸ Batería de plasma — ATQ 5 · IMP 4+ · DAÑO 5/6\n▸ Macrocañón — ATQ 5 · IMP 4+ · DAÑO 4/5\n▸ Obús guiado — ATQ 5 · IMP 4+ · DAÑO 3/4\n▸ Bomba de racimo — ATQ 5 · IMP 4+ · DAÑO 2/3",
      },
    ],
  },
  frs: [
    {
      name: "Patente comercial",
      text: "Hasta cuatro veces por partida puedes usar una regla PATENTE COMERCIAL (ver abajo). Cada una indica cuándo puede usarse, y no puedes usar la misma regla PATENTE COMERCIAL más de una vez por batalla. Consideración Cuándo: En el paso de elegir agentes, tras revelar tus opciones de equipo. Efecto: Selecciona una opción de equipo adicional. No puede ser una opción que ya hayas elegido. Sobornar Cuándo: Si es tu turno de activar un agente. Efecto: Puedes saltarte esa activación. Reclamar Cuándo: En la fase de iniciativa, tras desempatar para determinar la iniciativa. Efecto: Puedes repetir la tirada. Términos adaptables (solo Operaciones aprobadas) Cuándo: Al final del segundo punto de inflexión. Efecto: Elige una nueva operación táctica u operación primaria. Si seleccionas una nueva operación táctica, los puntos obtenidos por la anterior operación táctica se pierden.",
      subs: [],
    },
    {
      name: "Activos de apoyo privados",
      text: "Una vez por fase de tiroteo, cuando un agente AR- MADA RECORRESTRELLAS ELUCIDIANO o ELUCIA VHANE RECORRESTRELLAS ELUCIDIANO amigo realice una acción de Disparar, puedes elegir que use una de las siguientes armas a distancia ACTIVO DE APOYO PRIVADO. No puedes usar cada ACTIVO DE APOYO PRIVADO más de una vez por batalla. Siempre que un agente RECORRESTRELLAS ELUCI- DIANO amigo use un ACTIVO DE APOYO PRIVADO, determina las salvaciones por cobertura de forma distinta. En su lugar, el blanco dispone de salvación por cobertura si alguna parte de su peana está bajo terreno Aventajado. Ten en cuenta que aunque esto pueda afectar a la salvación por cobertura del blanco, debes elegir un blanco válido de forma normal. Es decir, el disparo viene guiado por un agente en la zona de aniquilación, pero cae desde arriba. REGLAS DE ARMAS Penetración 2, Pesada (solo Reposicionarse), Silenciosa REGLAS DE ARMAS Letal 5+, Penetración 1, Pesada (solo Reposicionarse), Silenciosa REGLAS DE ARMAS Críticos de penetración 1, Pesada (solo Reposi- cionarse), Ráfaga 2\", Saturación, Silenciosa REGLAS DE ARMAS Área 2\", Pesada (solo Reposicionarse), Silenciosa REGLAS DE ARMAS Área 3\", Pesada (solo Reposicionarse), Silenciosa\n▸ Rayo arqueotecnológico — ATQ 4 · IMP 3+ · DAÑO 6/7\n▸ Batería de plasma — ATQ 5 · IMP 4+ · DAÑO 5/6\n▸ Macrocañón — ATQ 5 · IMP 4+ · DAÑO 4/5\n▸ Obús guiado — ATQ 5 · IMP 4+ · DAÑO 3/4\n▸ Bomba de racimo — ATQ 5 · IMP 4+ · DAÑO 2/3",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Proximidad letal",
        t: "Siempre que un agente RECORRESTRELLAS ELUCIDIANO amigo dispare contra un agente a 6\" o menos de él, las armas a distancia de ese agente amigo (salvo armas ACTIVO DE APOYO PRIVADO) tienen la regla de armas Equilibrada.",
      },
      {
        n: "Reclamar propiedad",
        t: "Coloca tu marcador de Reclamación en la zona de aniquilación. Siempre que un agente RECORRESTRELLAS ELUCIDIANO amigo dispara, combate o contraataca contra un agente enemigo (excepto con armas ACTIVO DE APOYO PRIVADO) que esté a 3\" o menos de ese marcador, en el paso de tirar dados de ataque, puedes guardar uno de tus fallos como éxito normal en lugar de descartarlo, o guardar uno de tus éxitos normales como éxito crítico en su lugar. En el paso de preparación de la siguiente fase de estrategia, retira ese marcador. Al final del punto de inflexión, elimina tu marcador de Reclamación de la zona de aniquilación.",
      },
      {
        n: "Exploradores impávidos",
        t: "La primera vez que un dado de ataque inflija daño a cada agente RECORRESTRELLAS ELUCIDIANO amigo durante el punto de inflexión, en el paso de resolver dados de ataque, puedes dividir a la mitad el daño infligido (redondeando al alza, hasta un mínimo de 2).",
      },
      {
        n: "Marcha rápida",
        t: "Siempre que un agente RECORRESTRELLAS ELUCIDIANO amigo realiza una acción de Reposicionarse durante su activación, puedes usar esta regla. Si lo haces, suma 1\" a su atributo Movimiento hasta el final de esa activación, pero debe terminar ese mMovimiento más cerca de la zona de descenso de tu oponente y no puede usar un ACTIVO DE APOYO PRIVADO durante esa activación.",
      },
    ],
    f: [
      {
        n: "Disparos combinados",
        t: "Usa este ardid de tiroteo cuando un agente RECORRESTRELLAS ELUCIDIANO amigo dispare, tras tirar tus dados de ataque. Si ha disparado contra un agente enemigo contra el que ya ha disparado otro agente RECORRESTRELLAS ELUCIDIANO amigo durante este punto de inflexión, puedes repetir cualquiera de tus dados de ataque. No puedes usar este ardid al disparar con un ACTIVO DE APOYO PRIVADO.",
      },
      {
        n: "Preparacionista",
        t: "Usa este ardid de tiroteo cuando un agente RECORRESTRELLAS ELUCIDIANO amigo es activado. Ese agente amigo recupera un máximo de 1D3+2 heridas perdidas y durante esa activación puedes ignorar cualquier cambio a su atributo LPA.",
      },
      {
        n: "Gran resistencia",
        t: "Usa este ardid de tiroteo durante la activación de un agente ARMADA RECORRESTRELLAS ELUCIDIANO amigo. Hasta el final de la activación, suma 1 a su atributo LPA.",
      },
      {
        n: "Bien adiestrados",
        t: "Usa este ardid de tiroteo cuando un agente ARMADA RECORRESTRELLAS ELUCIDIANO amigo es activado. Elige otro agente ARMADA RECORRESTRELLAS ELUCIDIANO amigo apostado a 3\" o menos de ese agente y visible para él. Cuando ese primer agente amigo es usado, puedes activar el otro agente amigo antes de que active tu oponente. Tras usar a ese agente, tu oponente se activa como de normal",
      },
    ],
  },
  eq: [
    {
      n: "Mono blindado",
      t: "Siempre que un agente dispare contra un agente RECORRESTRELLAS ELUCIDIANO amigo que tenga un atributo Salvación de 5+ (salvo CÁNIDO), puedes guardar uno de tus dados de defensa con un resultado de 4 como un éxito normal.",
    },
    {
      n: "Baterías potenciadas",
      t: "Hasta dos veces por punto de inflexión, cuando un agente RECORRESTRELLAS ELUCIDIANO amigo realiza una acción de Disparar y seleccionas una pistola láser, pistola láser reliquia o rifle láser, puedes usar esta regla. Si lo haces, hasta el final del punto de inflexión, suma 1 a ambos atributos daño de esa arma y tiene las reglas de armas Sobrecalentamiento y Críticos de penetración 1.",
    },
    {
      n: "Enlace de coordenadas mejorado",
      t: "Siempre que un agente RECORRESTRELLAS ELUCIDIANO amigo realiza una acción de Disparar con un ACTIVO DE APOYO PRIVADO, si el blanco está a 6\" o menos de un agente ARMADA RECORRESTRELLAS ELUCIDIANO, el blanco no puede estar ofuscado y el arma tiene la regla de armas Saturación.",
    },
    {
      n: "Artillería rauda",
      t: "Una vez por batalla, al elegir un ACTIVO DE APOYO PRIVADO, puedes elegir uno que ya haya sido usado durante la batalla. Esto tiene preferencia sobre las reglas normales de ACTIVOS DE APOYO PRIVADOS.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Ardides de estrategia, reclamar propiedad",
          t: "Cambia la parte relevante de la segunda frase por: \"Siempre que un agente RECORRESTRELLAS ELUCIDIANO esté al contraataque, disparando, luchando contra un agente enemigo (excepto con armas ACTIVO DE APOYO PRIVADO) que esté a 3\" o menos de ese marcador, […]\".",
        },
        {
          s: "Agente cánido, regla compañero leal",
          t: "Cambia la parte relevante de la última frase por: “[...] ese otro agente amigo puede realizar inmediatamente una acción libre de Cargar (para ello, puedes cambiar su orden a Trabarse), […]”.",
        },
        {
          s: "Agente elucia vhane, regla reputación que mantener",
          t: "Cambia la parte relevante de la primera frase por: “[…] puedes o bien obtener 1 PM adicional, o usar una regla PATENTE COMERCIAL (hasta cinco usos por batalla, en lugar de cuatro)”.",
        },
        {
          s: "Agente adepto rejuvenat, regla ¡sanitario! regla",
          t: "Cambia a: “La primera vez durante cada punto de inflexión que otro agente RECORRESTRELLAS ELUCIDIANO amigo vaya a resultar incapacitado mientras es visible para este agente y está a 3\" o menos de él, puedes usar esta regla siempre que ni este ni ese agente estén en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le quedan 3 heridas y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede entonces realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Si esta regla fue usada durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente está incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario”.",
        },
        {
          s: "Agente contramaestre del vacío, acción fuego sin cuartel",
          t: "Cambia la condición a: “Este agente no puede realizar esta acción mientras tenga una orden de Ocultarse, o mientras esté en la zona de control de un agente enemigo, o durante una activación en la que realizó la acción de Disparar (o viceversa)\".",
        },
        {
          s: "Agentes contramaestre del vacío y elucia vhane, re- glas imponer disciplina y depiadada respectivamente",
          t: "Cambiar la parte relevante a: “[…] si el arma tiene ya esa regla de arma, tiene la regla de arma Incesante en lugar de Equilibrada\".",
        },
        {
          s: "Equipo de facción, baterías potenciadas",
          t: "Cambia la parte relevante de la primera frase por: “[…] y seleccionas una pistola láser, rifle láser o pistola láser reliquia, puedes usar esta regla\". Eliminada la última frase: “Ten en cuenta que esta regla no se aplica a pistolas láser reliquia”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Ardides de estrategia, reclamar propiedad",
          t: "Cambia la parte relevante de la segunda frase por: “[…] combate o contraataca contra un agente enemigo que esté a 3\" o menos de ese marcador, en el paso de tirar dados de ataque, puedes guardar uno de tus fallos como éxito normal en lugar de descartarlo, o guardar uno de tus éxitos normales como éxito crítico en su lugar”. Añade este texto al final: “Al final del punto de inflexión, elimina tu marcador de Reclamación de la zona de aniquilación”.",
        },
        {
          s: "Ardides de tiroteo, preparacionista",
          t: "Cambia a: \"Usa este ardid de tiroteo cuando un agente RECORRESTRELLAS ELUCIDIANO amigo es activado y no está en la zona de control de agentes enemigos. Ese agente amigo recupera un máximo de 1D3+2 heridas perdidas y durante esa activación puedes ignorar cualquier cambio a su atributo LPA. No puedes usar este ardid más de una vez por batalla para cada agente amigo”.",
        },
        {
          s: "Reglas de facción, patente comercial",
          t: "Cambia la parte relevante de la primera frase del primer párrafo a: “Hasta cuatro veces por batalla, […]” Coaccionar Cambia el efecto a: “Tu oponente debe situar todos sus agentes antes de que tú sitúes ninguno. Además, elige una de las siguientes opciones: • \u0007Tu oponente debe situar todo su equipo antes que tú sitúes ninguno. • \u0007Puedes situar todo tu equipo antes que tu oponente sitúe ninguno. • \u0007Tu oponente debe situar todos sus agentes antes que tú sitúes ninguno\". Explorar Cambia el efecto a: \"Haz una acción de Reposicionarse con 1D3 agentes RECORRESTRELLAS ELUCIDIANO amigos que estén completamente en tu zona de descenso. Cada uno debe terminar dicha acción completamente a 4\" o menos de tu zona de descenso”.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Seguridad"],
    required: [
      { type: "ELUCIA VHANE", count: 1 },
      { type: "CÁNIDO", count: 1 },
      { type: "EJECUTORA DEL CULTO DE LA MUERTE", count: 1 },
      { type: "LECTRO-MAESTRE", count: 1 },
      { type: "ADEPTO REJUVENAT", count: 1 },
      { type: "CONTRAMAESTRE DEL VACÍO", count: 1 },
      { type: "INFANTE DEL VACÍO", count: 3, loadouts: [{ label: "Rifle láser; culata", w: [{ n: "Rifle láser" }, { n: "Culata" }] }] },
      { type: "INFANTE DEL VACÍO", count: 1, loadouts: [{ label: "Cañón rotatorio; culata", w: [{ n: "Cañón rotatorio" }, { n: "Culata" }] }] },
    ],
    pool: { slots: 0, note: "Composición fija.", entries: [] },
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

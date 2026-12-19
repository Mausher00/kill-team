// ============================================================
//  data/santificadores.js — Santificadores
//  Generado desde el PDF oficial: Sanctifiers (feb. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['santificadores'] = {
  id: "santificadores",
  name: "Santificadores",
  subfaction: "Adeptus Ministorum",
  icon: "🕯️",
  img: "imagenes/santificadores.webp",
  desc: "Fanáticos del Culto Imperial guiados por un Confesor, que purgan la herejía con fuego y sermones.",
  tags: ["Imperium", "Seguridad", "Buscar y destruir"],
  version: "Febrero 2026",
  source: "Sanctifiers (feb. 2026)",
  ops: [
    {
      id: "confesor",
      name: "Santificador Confesor",
      type: "CONFESOR",
      img: "imagenes/santificadores-img/santificador-confesor.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 10 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "LÍDER", "CONFESOR"],
      w: [{ n: "Maza de censura", a: 4, i: "3+", d: "5/5", r: ["Brutal", "Choque"] }],
      ru: [
        {
          n: "Liderar la procesión",
          t: "En cada punto de inflexión tras el primero, cuando este agente sea un ORADOR y lleve a cabo una acción de Cargar, Retroceder o Reposicionarse durante su activación, puedes usar esta regla antes de que se mueva. En tal caso, determina cada otro agente SANTIFICADOR amigo que se esté beneficiando del SERMÓN y que sea visible para este agente. Después de que este agente termine su acción, cada uno de esos otros agentes SANTIFICADOR amigos puede realizar inmediatamente una acción libre de Cargar, Retroceder o Reposicionarse en el orden que prefieras (elige por separado para cada uno), pero cada uno no puede mover más de 3\" o retirarse y desplegarse de nuevo a más de 3” y debe terminar dicho movimiento en una ubicación en la que siga beneficiándose del SERMÓN. Si este agente queda incapacitado antes de que esta regla se resuelva completamente, por ejemplo debido a la interrupción de la acción de Ponerse en guardia (consulta las reglas de combate cerrado en el Libro básico de Kill Team), no lo retires de la zona de aniquilación hasta que esta regla haya sido resuelta completamente.",
        },
        {
          n: "Declamar una orden",
          t: "Cuando un agente enemigo vaya a realizar una acción durante una activación o reacción mientras se encuentre a 6\" o menos de este agente y sea visible para él, puedes usar esta regla. Si lo haces, tira 1D6: si el resultado es mayor que el atributo LPA de ese agente enemigo:\n• No puede realizar esa acción durante esa activación o reacción (los PA gastados en ella no se recuperan). Si era una reacción, dicha reacción termina.\n• No puedes usar esta regla de nuevo durante la batalla.",
        },
      ],
    },
    {
      id: "querubin",
      name: "Santificador Querubín",
      type: "QUERUBÍN",
      img: "imagenes/santificadores-img/santificador-querubin.jpg",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 5 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "QUERUBÍN"],
      w: [{ n: "Incentivador", a: 3, i: "5+", d: "1/3", r: ["Choque"] }],
      ru: [
        {
          n: "Querubín",
          t: "• Al determinar el control de un marcador de objetivo, trata el atributo LPA de este agente como si fuera 1 menos. Eso no es un cambio a su atributo LPA, por lo que se acumula con otros cambios.\n• Si este agente tiene una orden de ocultarse y se encuentra tras cobertura, no puede ser tomado como blanco válido, y esto tiene prioridad sobre todas las demás reglas (p.ej., Buscadora, terreno Aventajado) salvo estar a 2\" o menos.\n• Este agente no puede usar armas que no figuren en su tarjeta de datos, ni realizar acciones únicas salvo Incentivar.",
        },
        {
          n: "Volar",
          t: "Cuando este agente realice una acción de Cargar, Retroceder o Reposicionarse, puede VOLAR. Si lo hace, no lo muevas. En lugar de eso, retíralo de la zona de aniquilación y vuelve a colocarlo completamente a una distancia igual o menor a su atributo Movimiento de su localización original, midiendo solo la distancia horizontal (en una zona de aniquilación que utilice las reglas de combate cerrado, como por ejemplo Zona de aniquilación: Mundo Necrópolis, esta distancia no puede medirse por encima ni a través de terreno de Muro). Ten en cuenta que no gana distancia adicional al realizar la acción de Cargar. Debe ser desplegado en una ubicación en la que pueda ser colocado y, a menos que la acción sea de Cargar, no puede ser desplegado dentro de la zona de control de un agente enemigo.",
        },
        {
          n: "Incentivar (1PA)",
          t: "APOYO. Elige otro agente SANTIFICADOR amigo distinto (salvo CONFESOR, ASESINO DEL CULTO DE LA MUERTE, MILAGRERO y ORADOR) a 2\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "conflagrador",
      name: "Santificador Conflagrador",
      type: "CONFLAGRADOR",
      img: "imagenes/santificadores-img/santificador-conflagrador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "CONFLAGRADOR"],
      w: [
        { n: "Pistolas lanzallamas dobles (concentradas)", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\"", "Ráfaga 2\"", "Saturación", "Llamarada*"] },
        {
          n: "Pistolas lanzallamas dobles (ráfaga doble)",
          a: 4,
          i: "2+",
          d: "3/3",
          r: ["Alcance 6\"", "Ráfaga 0\"", "Saturación", "Ráfaga doble¹", "Llamarada*"],
        },
        { n: "Culatas", a: 4, i: "4+", d: "2/3", r: [] },
      ],
      ru: [{"n": "Ráfaga doble", "t": "Elige hasta dos blancos válidos diferentes que no estén en la zona de control de ningún agente enemigo. Dispara con esta arma contra ambos en el orden que elijas (tira cada secuencia por separado). Ráfaga 0\" significa que no puedes elegir blancos secundarios, pero esta arma sigue teniendo la regla de armas Ráfaga a todos los demás efectos de reglas, como la regla Fortaleza condensada (ver Zona de aniquilación: Volkus, Libro básico de Kill Team)."}, {"n": "Batería de santificación", "t": "Este agente puede realizar la acción Orbe de santificación (ver equipo de facción). Hacerlo de esta manera no cuenta para el límite de una vez por punto de inflexión (es decir, si también has seleccionado este equipo para otros agentes)."}],
    },
    {
      id: "asesino-del-culto-de-la-muerte",
      name: "Santificador Asesino del Culto de la Muerte",
      type: "ASESINO DEL CULTO DE LA MUERTE",
      img: "imagenes/santificadores-img/santificador-asesino-del-culto-de-la-muerte.jpg",
      s: { lpa: 3, mov: "6\"", salv: "5+", h: 8 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "ASESINO DEL CULTO DE LA MUERTE"],
      w: [
        { n: "Cuchillos arrojadizos", a: 4, i: "3+", d: "2/5", r: ["Alcance 6\"", "Silenciosa"] },
        { n: "Filos rituales", a: 4, i: "2+", d: "4/6", r: [] },
      ],
      ru: [
        {
          n: "Postura de esgrima",
          t: "Cuando este agente combata o contraataque, puedes resolver uno de tus éxitos antes del orden normal. Si lo haces, ese éxito debe usarse para bloquear.",
        },
        {
          n: "Asesino Entrenado (1PA)",
          t: "Cambia la orden de este agente. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "abad-instructor",
      name: "Santificador Abad Instructor",
      type: "ABAD INSTRUCTOR",
      img: "imagenes/santificadores-img/santificador-abad-instructor.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "ABAD INSTRUCTOR"],
      w: [{ n: "Gran martillo", a: 4, i: "4+", d: "4/4", r: ["Brutal", "Choque"] }],
      ru: [
        {
          n: "Disciplina de la Schola Progenium",
          t: "Mientras un agente SANTIFICADOR amigo se encuentre a 6\" o menos de este agente, puedes ignorar cualquier cambio a sus atributos por estar lesionado (incluyendo a los atributos de sus armas).",
        },
        {
          n: "Cráneo nulificador",
          t: "Cuando un agente enemigo se encuentre a 4\" o menos de este agente, no se puede sumar nada al atributo LPA de ese agente enemigo (retira todos los cambios positivos que tenga su atributo LPA). Si un agente enemigo a más de 4\" de este agente tiene un cambio de atributo LPA positivo y tu oponente gasta su último PA para mover a ese agente a 4\" o menos de este agente, esto puede causar que tu oponente haya gastado más PA que su atributo LPA; esto se permite en esta situación.",
        },
      ],
    },
    {
      id: "perseguidor",
      name: "Santificador Perseguidor",
      type: "PERSEGUIDOR",
      img: "imagenes/santificadores-img/santificador-perseguidor.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "PERSEGUIDOR"],
      w: [
        { n: "Pistola lanzallamas", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\"", "Ráfaga 1\"", "Saturación", "Llamarada*"] },
        { n: "Eviscerador", a: 4, i: "4+", d: "5/6", r: ["Brutal"] },
      ],
      ru: [
        {
          n: "Castigo inmisericorde",
          t: "La primera vez que este agente realice la acción Combatir durante cada una de sus activaciones, si ni él ni el agente enemigo resultan incapacitados, este agente puede realizar inmediatamente después una acción libre de Combatir, pero no puedes elegir otro agente enemigo para combatir contra él (y solo si sigue siendo válido combatir contra ese agente enemigo). Esto tiene preferencia sobre las restricciones de acciones.",
        },
        {
          n: "Represalia fanática",
          t: "Si este agente queda incapacitado durante una acción de Combatir, puedes golpear al agente enemigo en dicha secuencia con uno de tus éxitos sin resolver antes de que este agente sea retirado de la zona de aniquilación.",
        },
      ],
    },
    {
      id: "milagrero",
      name: "Santificador Milagrero",
      type: "MILAGRERO",
      img: "imagenes/santificadores-img/santificador-milagrero.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "MILAGRERO"],
      w: [
        {
          n: "Luz sagrada",
          a: 4,
          i: "2+",
          d: "4/3",
          r: ["Alcance 8\"", "Devastadora 3", "Limitada 1", "Penetración 1", "Saturación", "Llamarada*"],
        },
        { n: "Envolver en llamas", a: 4, i: "2+", d: "4/4", r: ["Área 1\"", "Limitada 1", "Envuelto¹", "Llamarada*"] },
        { n: "Manos ardientes", a: 1, i: "2+", d: "7/8", r: ["Brutal", "Limitada 1", "Llamarada*"] },
        { n: "Puños", a: 2, i: "5+", d: "1/2", r: [] },
      ],
      ru: [
        {
          n: "¹Envuelto",
          t: "Este agente puede realizar la acción de Disparar con esta arma aún estando en la zona de control de un agente enemigo. No selecciones un blanco válido. En lugar de eso, este agente es siempre el blanco principal, pero dispara solo contra los blancos secundarios y estos no pueden estar a cubierto ni ofuscados (en otras palabras, determina el Área desde este agente, pero este agente no se ve afectado).",
        },
        {
          n: "Milagro",
          t: "La primera vez que este agente vaya a resultar incapacitado durante la batalla, no resulta incapacitado, queda con 1 herida restante y no puede resultar incapacitado durante el resto de la acción. Todos los dados de ataque restantes son descartados (incluyendo los tuyos si este agente está combatiendo o contraatacando), entonces este agente puede realizar inmediatamente una acción libre de Correr o Retroceder (en el segundo caso, no puede moverse más de 3\"), incluso si ha realizado una acción que le impide realizar la acción de Correr o de Retroceder.",
        },
      ],
    },
    {
      id: "misionero",
      name: "Santificador Misionero",
      type: "MISIONERO",
      img: "imagenes/santificadores-img/santificador-misionero.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "MISIONERO"],
      w: [
        { n: "Brasero de fuego sagrado", a: 4, i: "2+", d: "4/4", r: ["Alcance 4\"", "Ráfaga 1\"", "Saturación", "Llamarada*"] },
        { n: "Rifle de fusión", a: 4, i: "4+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Lanzallamas del Ministorum", a: 4, i: "2+", d: "4/4", r: ["Alcance 8\"", "Ráfaga 2\"", "Saturación", "Llamarada*"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "4+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "4+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Brasero de fuego sagrado", a: 4, i: "4+", d: "4/4", r: ["Choque", "Llamarada*"] },
        { n: "Espada sierra", a: 4, i: "4+", d: "4/5", r: [] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        { n: "Reliquia sagrada", t: "Si este agente tiene una reliquia sagrada, siempre se beneficia del SERMÓN." },
        {
          n: "Extender la palabra del Dios Emperador",
          t: "Cuando este agente se encuentre a más de 6\" de otros agentes amigos, sus armas tienen la regla de armas Severa.",
        },
      ],
    },
    {
      id: "predicador",
      name: "Santificador Predicador",
      type: "PREDICADOR",
      img: "imagenes/santificadores-img/santificador-predicador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "PREDICADOR"],
      w: [
        { n: "Pistola lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\"", "Ráfaga 1\"", "Saturación", "Llamarada*"] },
        { n: "Espada sierra", a: 4, i: "4+", d: "4/5", r: [] },
      ],
      ru: [{ n: "Defender la fe", t: "Cuando este agente controle un marcador de objetivo, se beneficia del SERMÓN." }],
    },
    {
      id: "reliquiante",
      name: "Santificador Reliquiante",
      type: "RELIQUIANTE",
      img: "imagenes/santificadores-img/santificador-reliquiante.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "RELIQUIANTE"],
      w: [
        { n: "Pistola lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\"", "Ráfaga 1\"", "Saturación", "Llamarada*"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Icono del culto",
          t: "Al determinar el control de un marcador a 4\" o menos de este agente, trata el atributo LPA total de los agentes SANTIFICADOR amigos que lo disputen como si fuera 1 punto mayor si al menos un agente SANTIFICADOR amigo disputa ese marcador. Ten en cuenta que esto no es un cambio al atributo LPA, de modo que cualquier cambio es acumulativo con esto.",
        },
        {
          n: "Devoción del Culto Imperial",
          t: "Una vez por punto de inflexión, cuando un agente SANTIFICADOR amigo apostado resulte incapacitado mientras sea visible para este agente y esté a 6\" o menos de él, puedes usar esta regla. Si lo haces, antes de que ese agente sea retirado de la zona de aniquilación, puede realizar una acción libre (salvo Combatir), y puedes cambiar su orden para ello. A continuación, es retirado de la zona de aniquilación de manera normal.",
        },
      ],
    },
    {
      id: "salvacionista",
      name: "Santificador Salvacionista",
      type: "SALVACIONISTA",
      img: "imagenes/santificadores-img/santificador-salvacionista.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["SANTIFICADOR", "IMPERIUM", "ADEPTUS MINISTORUM", "MÉDICO", "SALVACIONISTA"],
      w: [{ n: "Báculo de almas", a: 3, i: "5+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Campo de conversión",
          t: "Siempre que un agente a más de 6\" de este agente dispare contra un agente SANTIFICADOR amigo a 6\" o menos de este agente, mejora en 1 el atributo Salvación de ese agente amigo.",
        },
        {
          n: "Botiquín (1PA)",
          t: "Elige un agente SANTIFICADOR amigo en la zona de control de este agente para que recupere hasta 2D3 heridas perdidas. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Llamarada",
    type: "REGLA DE FACCIÓN",
    text: "Algunas armas de las reglas de este comando tienen la regla de arma Llamarada, indicada abajo. *Llamarada: Si infliges daño con uno o más éxitos críticos, el agente contra el que se está usando esta arma gana una de tus fichas de Llamarada (si no tiene ya una). Cuando un agente con una de tus fichas de Llamarada sea activado, inflígele 1D3 daños. A continuación, el jugador controlador de ese agente elige una de las siguientes opciones:\n• Tira 1D6: con 3+, retira esa ficha.\n• Resta 1 al atributo LPA del agente hasta el final de esa activación para retirar esa ficha.",
    orders: [
      {
        n: "Sermón del ministorum",
        t: "GAMBITO ESTRATÉGICO. Elige un agente SANTIFICADOR amigo. Si un agente CONFESOR amigo no ha sido incapacitado, debes elegirle. Hasta que vuelvas a usar este GAMBITO ESTRATÉGICO durante esta batalla, ese agente tiene la clave ORADOR. Cuando un agente SANTIFICADOR amigo se encuentre a 3\" o menos de un agente ORADOR amigo (o a 6\" o menos si el ORADOR es un CONFESOR), ese agente SANTIFICADOR se beneficia del SERMÓN. Cuando un agente SANTIFICADOR amigo sea activado a 3\" o menos de un agente ORADOR amigo (o a 6\" o menos si el ORADOR sea un CONFESOR), ese agente SANTIFICADOR amigo se beneficiará del SERMÓN hasta el final de esa activación (es decir, incluso si a continuación se mueve más que el requisito de distancia del agente ORADOR). Cuando un agente SANTIFICADOR amigo se esté beneficiando del SERMÓN, el daño Normal y Crítico de 4 o más le inflige 1 menos de daño.",
      },
    ],
  },
  frs: [
    {
      name: "Llamarada",
      text: "Algunas armas de las reglas de este comando tienen la regla de arma Llamarada, indicada abajo. *Llamarada: Si infliges daño con uno o más éxitos críticos, el agente contra el que se está usando esta arma gana una de tus fichas de Llamarada (si no tiene ya una). Cuando un agente con una de tus fichas de Llamarada sea activado, inflígele 1D3 daños. A continuación, el jugador controlador de ese agente elige una de las siguientes opciones:\n• Tira 1D6: con 3+, retira esa ficha.\n• Resta 1 al atributo LPA del agente hasta el final de esa activación para retirar esa ficha.",
      subs: [],
    },
    {
      name: "Sermón del ministorum",
      text: "GAMBITO ESTRATÉGICO. Elige un agente SANTIFICADOR amigo. Si un agente CONFESOR amigo no ha sido incapacitado, debes elegirle. Hasta que vuelvas a usar este GAMBITO ESTRATÉGICO durante esta batalla, ese agente tiene la clave ORADOR. Cuando un agente SANTIFICADOR amigo se encuentre a 3\" o menos de un agente ORADOR amigo (o a 6\" o menos si el ORADOR es un CONFESOR), ese agente SANTIFICADOR se beneficia del SERMÓN. Cuando un agente SANTIFICADOR amigo sea activado a 3\" o menos de un agente ORADOR amigo (o a 6\" o menos si el ORADOR sea un CONFESOR), ese agente SANTIFICADOR amigo se beneficiará del SERMÓN hasta el final de esa activación (es decir, incluso si a continuación se mueve más que el requisito de distancia del agente ORADOR). Cuando un agente SANTIFICADOR amigo se esté beneficiando del SERMÓN, el daño Normal y Crítico de 4 o más le inflige 1 menos de daño.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "El Emperador protege",
        t: "Cuando un agente dispare contra un agente SANTIFICADOR amigo que se esté beneficiando del SERMÓN, puedes repetir cualesquiera de tus dados de defensa que hayan obtenido un mismo resultado (p.ej., los resultados de 2).",
      },
      {
        n: "Pelea ferviente",
        t: "Cuando un agente SANTIFICADOR amigo que se esté beneficiando del SERMÓN combata o contraataque, sus armas de combate tienen la regla de armas Incesante.",
      },
      {
        n: "Persecución fanática",
        t: "Cuando un agente SANTIFICADOR amigo combata durante una activación en la que haya realizado la acción de Cargar, sus armas de combate tiene la regla de armas Letal 5+.",
      },
      {
        n: "Arengar a los fieles",
        t: "Cada agente SANTIFICADOR amigo (salvo ORADOR) que se está beneficiando del SERMÓN puede realizar inmediatamente una acción libre de Correr o de Retroceder en el orden que elijas (elige por separado para cada uno y, en el segundo caso, no puede moverse más de 3\"). Cada agente que haga esto debe terminar ese movimiento más cerca de y visible para algún agente ORADOR amigo. No puedes usar este ardid durante el primer punto de inflexión.",
      },
    ],
    f: [
      {
        n: "Rosarius",
        t: "Usa este ardid de tiroteo cuando un dado de ataque inflige Daño normal a un agente SANTIFICADOR amigo. Ignora ese daño infligido.",
      },
      {
        n: "Erradicación ardiente",
        t: "Usa este ardid de tiroteo tras tirar tus dados de ataque por un agente SANTIFICADOR amigo, si está disparando o combatiendo contra un agente enemigo a 3\" o menos de un agente ORADOR amigo (o a 6\" o menos si el ORADOR es un CONFESOR). Puedes repetir cualesquiera de tus dados de ataque.",
      },
      {
        n: "Redimir mediante el fuego",
        t: "Usa este ardid de tiroteo cuando un agente SANTIFICADOR amigo que tenga un arma con la regla de armas Llamarada resulte incapacitado, antes de retirarlo de la zona de aniquilación. Cada agente enemigo a 2\" o menos de él y visible para él gana una de tus fichas de Llamarada (si no tiene ya una).",
      },
      {
        n: "Devoción inquebrantable",
        t: "Usa este ardid de tiroteo cuando un agente SANTIFICADOR ORADOR o SANTIFICADOR MILAGRERO amigo sea tomado como blanco válido de una acción de Disparar, o sea elegido para combatir contra él durante una acción de Combatir. Elige otro agente SANTIFICADOR amigo (salvo CONFESOR, MILAGRERO y ORADOR), a 3\" o menos de ese primer agente amigo y visible para él, para que se convierta en el blanco válido o para combatir contra él en su lugar, según sea apropiado (incluso aunque normalmente no fuera válido para ello). Si la acción era de Combatir, se considerará que ese otro agente se encuentra en la zona de control del agente combatiente mientras dure esa acción. Este ardid no tiene efecto si es una acción de Disparar y el arma a distancia tiene las reglas de arma Área o Ráfaga. Si es una acción de Disparar, ese otro agente solo está a cubierto u ofuscado si lo estaba el blanco original.\n▸ ORBE DE SANTIFICACIÓN 1PA: Elige un agente enemigo a 6\" o menos de este agente y visible para él. Dicho agente y cada otro agente enemigo a 1\" o menos de él hace un chequeo de empapado. Para ello, tira 1D6: con 3+, gana una de tus fichas de Empapado. Cuando un agente SANTIFICADOR amigo dispare contra un agente que tenga una de tus fichas de Empapado con un arma que tenga la regla de armas Llamarada, esa arma tiene también la regla de armas Buscadora. Después de que un agente SANTIFICADOR amigo utilice un arma con la regla de armas Llamarada contra un agente enemigo que tenga una de tus fichas de Empapado, retira esa ficha (incluso aunque la regla de armas Buscadora no haya sido usada). Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
      },
    ],
  },
  eq: [
    {
      n: "Orbes de santificación",
      t: "Una vez por punto de inflexión, un agente SANTIFICADOR amigo (salvo QUERUBÍN, ASESINO DEL CULTO DE LA MUERTE y MILAGRERO) puede realizar la siguiente acción única:\n▸ ORBE DE SANTIFICACIÓN 1PA\nElige un agente enemigo a 6\" o menos de este agente y visible para él. Dicho agente y cada otro agente enemigo a 1\" o menos de él hace un chequeo de empapado. Para ello, tira 1D6: con 3+, gana una de tus fichas de Empapado. Cuando un agente SANTIFICADOR amigo dispare contra un agente que tenga una de tus fichas de Empapado con un arma que tenga la regla de armas Llamarada, esa arma tiene también la regla de armas Buscadora. Después de que un agente SANTIFICADOR amigo utilice un arma con la regla de armas Llamarada contra un agente enemigo que tenga una de tus fichas de Empapado, retira esa ficha (incluso aunque la regla de armas Buscadora no haya sido usada). Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
    },
    {
      n: "Símbolos del culto imperial",
      t: "Una vez por punto de inflexión, cuando un agente dispare contra un agente SANTIFICADOR amigo que se esté beneficiando del SERMÓN, cuando reúnas tus dados de defensa, puedes usar esta regla. Si lo haces, cambia a éxito normal uno de los éxitos críticos guardados por el atacante (las reglas de armas que ya hayan sido resueltas no se ven afectadas, como por ejemplo Críticos de penetración).",
    },
    {
      n: "Sellos de pureza",
      t: "Una vez por punto de inflexión, cuando un agente SANTIFICADOR amigo dispare o combata, si sacas dos o más fallos, puedes descartar uno de ellos para guardar otro como un éxito normal en su lugar.",
    },
    {
      n: "Textos de la eclesiarquía",
      t: "En el paso de Preparación de cada fase de estrategia, tira 3D6: si el resultado es menor que las heridas restantes de un agente ORADOR amigo, ganas 1PM. Ten en cuenta que esto se hace antes del paso de Gambito, de modo que si no hay un agente ORADOR válido, no puedes usar esta regla durante ese punto de inflexión (por ejemplo, durante el primer punto de inflexión).",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Febrero 2026",
      ee: [
        {
          s: "Agente confesor, regla liderar la procesión",
          t: "Cambia la parte relevante de la tercera frase por: “[…] pero cada uno no puede mover más de 3\" o retirarse y desplegarse de nuevo a más de 3\" y debe terminar dicho movimiento en una ubicación en la que siga beneficiándose del SERMÓN”.",
        },
        {
          s: "Reglas de facción, llamarada, regla de arma llamarada",
          t: "Cambia la parte relevante de la primera frase por: “Si infliges daño con uno o más éxitos críticos, el agente contra el que se está usando esta arma gana una de tus fichas de Llamarada […]”",
        },
        {
          s: "Reglas de facción, sermón del ministorum",
          t: "Cambia la parte relevante del último párrafo por: “[...] el Daño normal y crítico de 4 o más le inflige 1 daño menos”.",
        },
        {
          s: "Ardides de tiroteo, devoción inquebrantable",
          t: "Añade este texto al final del primer párrafo: “Si es la acción de Disparar, ese otro agente solo está a cubierto u ofuscado si el blanco original lo estaba.”",
        },
        {
          s: "Ardides estratégicos, arengar a los fieles",
          t: "Cambia la segunda frase a: “Siempre que lo hagas, debes terminar ese movimiento más cerca de y visible para (o viceversa) algún agente ORADOR amigo”.",
        },
        {
          s: "Equipo de facción, textos de la eclesiarquía",
          t: "Cambia la parte relevante de la primera frase por: “En el paso de preparación de cada fase de estrategia, tira 3D6: […]”",
        },
        {
          s: "Agente conflagrador, regla de arma ráfaga doble",
          t: "Cambia la primera frase a: “Elige hasta 2 blancos válidos diferentes que no estén en la zona de control de agentes amigos.”",
        },
        { s: "Agente abad de entrenamiento, regla cráneo nulificador", t: "Cambia las tres distancias a “4\"”." },
        {
          s: "Agente predicador, reglas defender la fe",
          t: "Cambia la parte relevante a: “Siempre que esta agente controle un marcador de objetivo, [...]”",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente confesor, regla liderar la procesión",
          t: "Cambia la parte relevante de la primera frase por: “En cada punto de inflexión tras el primero, siempre que este agente sea un ORADOR […]” Cambia la segunda frase a: “Si lo haces, determina cada otro agente SANTIFICADOR amigo que se esté beneficiando del SERMÓN y que sea visible para este agente (o viceversa)”.",
        },
        {
          s: "Agente querubín, regla querubín",
          t: "Cambia el segundo punto a: “Siempre que este agente tenga una orden de Ocultarse y esté a cubierto, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.”",
        },
        {
          s: "Agente reliquiante, regla devoción del culto imperial",
          t: "Cambia la primera frase a: 1 vez por punto de inflexión, cuando un agente SANTIFICADOR amigo apostado resulte incapacitado mientras sea visible para este agente y esté a 6\" o menos de él, puedes usar esta regla.",
        },
        {
          s: "Agente reliquiante, regla icono del culto",
          t: "Cambia la parte relevante de la primera frase por: “Al determinar el control de un marcador a 4\" de este agente, [...]”",
        },
        {
          s: "Agente salvacionista, regla campo de conversión",
          t: "Elimina la parte relevante: “Siempre que un agente a más de 6\" de este agente dispare contra un agente SANTIFICADOR amigo a 6\" o menos de este agente, mejora en 1 el atributo Salvación de ese agente amigo y empeora en 1 la X de la regla de armas penetración (si la hay). Ten en cuenta que, por tanto, Penetración 1”. Esta sección aclara interacciones complejas o ambiguas entre reglas. P: Algunas reglas requieren que un agente dispare o combata contra un agente específico o su activación se cancela (p. ej. Persecución obsesiva del FAUCES FÚNEBRES MANDRÁGORA, Orden de ejecución de la ESCUADRA DE EXACCIÓN ). ¿Qué ocurre si mi oponente usa una regla de este tipo y yo cancelo esa acción de Disparar o Combatir con la regla Declamar una orden de mi agente CONFESOR SANTIFICADOR ? R: No canceles la activación de ese agente enemigo. Puede continuar realizando acciones normalmente, salvo la evitada. P: Si la regla Declamar una orden del agente CONFESOR impide a un agente enemigo en guardia realizar una acción de Disparar o Combatir, ¿ese agente enemigo sigue estando en guardia? R: Sí, suponiendo que sigue cumpliendo las demás condiciones para estar en guardia.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Buscar y destruir"],
    required: [{ type: "CONFESOR", count: 1 }, { type: "QUERUBÍN", count: 1 }],
    pool: {
      slots: 9,
      note: "Salvo Predicadores, cada agente solo una vez. Hasta cuatro Predicadores. Solo una opción con brasero de fuego sagrado.",
      entries: [
        { type: "CONFLAGRADOR", max: 1 },
        { type: "ASESINO DEL CULTO DE LA MUERTE", max: 1 },
        { type: "ABAD INSTRUCTOR", max: 1 },
        { type: "MILAGRERO", max: 1 },
        {
          type: "MISIONERO",
          max: 1,
          key: "mis-llamas",
          label: "Misionero · lanzallamas del Ministorum",
          loadouts: [
            {
              label: "Lanzallamas del Ministorum; brasero de fuego sagrado",
              w: [{ n: "Lanzallamas del Ministorum" }, { n: "Brasero de fuego sagrado" }],
            },
            { label: "Lanzallamas del Ministorum; culata", w: [{ n: "Lanzallamas del Ministorum" }, { n: "Culata" }] },
          ],
        },
        {
          type: "MISIONERO",
          max: 1,
          key: "mis-rifle",
          label: "Misionero · rifle",
          loadouts: [
            { label: "Rifle de fusión; espada sierra", w: [{ n: "Rifle de fusión" }, { n: "Espada sierra" }] },
            {
              label: "Rifle de plasma; espada sierra; brasero de fuego sagrado",
              w: [{ n: "Rifle de plasma" }, { n: "Espada sierra" }, { n: "Brasero de fuego sagrado" }],
            },
          ],
        },
        { type: "PERSEGUIDOR", max: 1 },
        { type: "PREDICADOR", max: 4 },
        { type: "RELIQUIANTE", max: 1 },
        { type: "SALVACIONISTA", max: 1 },
      ],
    },
    constraints: [{ match: "brasero", max: 1, label: "Máx. 1 brasero", msg: "Solo puedes elegir una opción con brasero de fuego sagrado." }],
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

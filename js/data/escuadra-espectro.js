// ============================================================
//  data/escuadra-espectro.js — Escuadra Espectro
//  Generado desde el PDF oficial: Spectre Squad (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['escuadra-espectro'] = {
  id: "escuadra-espectro",
  name: "Escuadra Espectro",
  subfaction: "Astra Militarum",
  icon: "👻",
  img: "imagenes/escuadra-espectro.webp",
  desc: "Exploradores veteranos de la Guardia Imperial expertos en camuflaje, emboscadas y fuego de supresión.",
  tags: ["Imperium", "Infiltración", "Reconocimiento"],
  version: "Agosto 2026",
  source: "Spectre Squad (oct. 2026)",
  ops: [
    {
      id: "sargento-veterano",
      name: "Espectro Sargento Veterano",
      type: "SARGENTO VETERANO",
      img: "imagenes/escuadra-espectro-img/espectro-sargento-veterano.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 9 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "LÍDER", "SARGENTO VETERANO"],
      w: [
        { n: "Carabina láser con mirilla", a: 4, i: "3+", d: "2/3", r: ["Desgarradora", "Letal 5+"] },
        { n: "Brazo biónico", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Asignar Misión (0PA)",
          t: "Elige un agente ESCUADRA ESPECTRO amigo usado (salvo VOCOBALIZA) visible para este agente que no haya interrumpido la activación de un agente enemigo con la regla de facción Habilidades de campo de élite en este punto de inflexión. Hasta el final del punto de inflexión, ese agente amigo puede hacerlo aunque esté usado (esto tiene preferencia sobre las reglas normales). Sin embargo, si lo hace, no puede reaccionar durante el punto de inflexión, ni realizar la acción de Reposicionarse si ya lo ha hecho este punto de inflexión. Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "medicae-de-campo",
      name: "Espectro Medicae de Campo",
      type: "MEDICAE DE CAMPO",
      img: "imagenes/escuadra-espectro-img/espectro-medicae-de-campo.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "MEDICAE DE CAMPO"],
      w: [
        { n: "Carabina láser", a: 4, i: "3+", d: "2/3", r: ["Desgarradora"] },
        { n: "Rifle láser pesado", a: 4, i: "3+", d: "2/3", r: ["Pesada (solo Reposicionarse)", "Letal 5+"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "¡Sanitario!",
          t: "La primera vez durante cada punto de inflexión que otro agente ESCUADRA ESPECTRO amigo (salvo VOCOBALIZA vaya a resultar incapacitado mientras sea visible para este agente y esté a 3\" o menos de él, puedes usar esta regla siempre que ni este ni ese agente estén en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Resta 1 a los atributos LPA de este y de ese agente hasta el final de sus próximas activaciones respectivamente, y si esta regla se ha usado durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente está incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario.",
        },
        {
          n: "Botiquín (0PA)",
          t: "Elige 1 agente ESCUADRA ESPECTRO amigo (salvo VOCOBALIZA) en la zona de control de este agente para que recupere hasta 2D3 heridas perdidas. No puede ser un agente con el que se haya usado la regla ¡Sanitario! durante este punto de inflexión. Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "granadero",
      name: "Espectro Granadero",
      type: "GRANADERO",
      img: "imagenes/escuadra-espectro-img/espectro-granadero.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "GRANADERO"],
      w: [
        { n: "Carabina láser", a: 4, i: "3+", d: "2/3", r: ["Desgarradora"] },
        { n: "Rifle láser pesado", a: 4, i: "3+", d: "2/3", r: ["Pesada (solo Reposicionarse)", "Letal 5+"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Granadero",
          t: "Este agente puede usar granadas frag, perforantes y de humo (ver equipo universal). Hacerlo no cuenta de cara a los usos limitados que tengas (es decir, si también eliges esas granadas como equipo para otros agentes). Cuando este agente usa una granada frag o perforante, mejora en 1 el atributo Impactar de esa arma.",
        },
        {
          n: "Mina de fusión",
          t: "Este agente lleva tu marcador de Mina de fusión. Puede realizar la acción de Recoger marcador con ese marcador, y cuando realiza la acción de Colocar marcador con ese marcador, puede realizar inmediatamente una acción libre de Correr. Ese marcador no puede colocarse en la zona de control de un agente enemigo (si este agente queda incapacitado mientras lleva ese marcador y el marcador no puede colocarse, se retira junto a este agente).",
        },
        {
          n: "Mina de proximidad",
          t: "La primera vez que tu marcador de Mina de fusión quede en la zona de control de otro agente, retira ese marcador e inflige 2D6+3 daños a ese agente; si no resulta incapacitado, termina su acción (si estaba realizando una), aunque los efectos de la misma no se hayan completado. Si no puede ser colocado, muévelo la distancia mínima hasta que se pueda. Ten en cuenta que este agente se ignora en lo que respecta a estos efectos (no puede activar el marcador ni sufrir daño debido a él).",
        },
      ],
    },
    {
      id: "guia",
      name: "Espectro Guía",
      type: "GUÍA",
      img: "imagenes/escuadra-espectro-img/espectro-guia.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "GUÍA"],
      w: [
        { n: "Carabina láser", a: 4, i: "3+", d: "2/3", r: ["Desgarradora"] },
        { n: "Rifle láser pesado", a: 4, i: "3+", d: "2/3", r: ["Pesada (solo Reposicionarse)", "Letal 5+"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Zona preparada",
          t: "Puedes elegir 1 opción de equipo adicional, pero debe ser Depósito de munición o una opción de equipo que sea elemento de terreno (ver terreno universal).",
        },
        {
          n: "Explorar terreno",
          t: "Los elementos de terreno en tu territorio o a 3\" o menos de este agente se consideran explorados por agentes ESCUADRA ESPECTRO amigos. Una vez en cada una de sus activaciones, los agentes ESCUADRA ESPECTRO amigos pueden hacer una de estas opciones:\n• Ignorar la primera distancia vertical de 2\" que mueva al trepar una vez si el elemento de terreno está explorado por agentes ESCUADRA ESPECTRO amigos.\n• Realizar la acción de Operar portillo por 1PA menos si el punto de acceso está explorado por agentes ESCUADRA ESPECTRO amigos.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Espectro Tirador",
      type: "TIRADOR",
      img: "imagenes/escuadra-espectro-img/espectro-tirador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "TIRADOR"],
      w: [
        { n: "Rifle de fusión", a: 4, i: "3+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "tirador-pesado",
      name: "Espectro Tirador Pesado",
      type: "TIRADOR PESADO",
      img: "imagenes/escuadra-espectro-img/espectro-tirador-pesado.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "TIRADOR PESADO"],
      w: [
        { n: "Lanzamisiles (frag)", a: 4, i: "3+", d: "3/5", r: ["Área 2\"", "Pesada"] },
        { n: "Lanzamisiles (perforante)", a: 4, i: "3+", d: "5/7", r: ["Pesada", "Penetración 1"] },
        { n: "Pistola láser", a: 4, i: "3+", d: "2/3", r: ["Alcance 8”"] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Equipo artillero",
          t: "Hasta el final de esa activación, siempre que se active este agente, si un agente CARGADOR amigo está en su zona de control, todos los perfiles de su lanzamisiles tienen la regla de armas Pesada (solo Correr) en lugar de simplemente Pesada.",
        },
      ],
    },
    {
      id: "cargador",
      name: "Espectro Cargador",
      type: "CARGADOR",
      img: "imagenes/escuadra-espectro-img/espectro-cargador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "CARGADOR"],
      w: [{ n: "Pistola láser", a: 4, i: "3+", d: "2/3", r: ["Alcance 8\""] }, { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Asistencia en combate",
          t: "Siempre que otro agente ESCUADRA ESPECTRO amigo en la zona de control de este agente dispare, puedes repetir 1 de tus dados de ataque.",
        },
        {
          n: "Cargar Arma (1PA)",
          t: "Elige 1 agente ESCUADRA ESPECTRO amigo en la zona de control de este agente que esté a más de 3\" de todo agente enemigo. Ese agente amigo puede realizar inmediatamente una acción libre de Disparar (salvo Ponerse en guardia), y puedes cambiar su orden para hacerlo. Este agente no puede realizar esta acción mientras esté en la zona de control de un agente enemigo, al reaccionar, o durante una activación en la que realizó la acción de Cargar, Correr, o Disparar (o viceversa).",
          isAct: true,
        },
      ],
    },
    {
      id: "francotirador",
      name: "Espectro Francotirador",
      type: "FRANCOTIRADOR",
      img: "imagenes/escuadra-espectro-img/espectro-francotirador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "FRANCOTIRADOR"],
      w: [
        { n: "Rifle láser telescópico (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada"] },
        { n: "Rifle láser telescópico (móvil)", a: 4, i: "3+", d: "3/4", r: [] },
        { n: "Rifle láser telescópico (oculto)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Pesada", "Silenciosa", "Posición oculta*"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [{ n: "Posición oculta", t: "Este agente solo puede usar esta arma la primera vez que realiza una acción de Disparar durante la batalla." }],
    },
    {
      id: "ametrallador",
      name: "Espectro Ametrallador",
      type: "AMETRALLADOR",
      img: "imagenes/escuadra-espectro-img/espectro-ametrallador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "AMETRALLADOR"],
      w: [
        { n: "Ametralladora (barrido)", a: 4, i: "3+", d: "3/4", r: ["Pesada (solo Correr)", "Ráfaga 1”"] },
        { n: "Ametralladora (concentrado)", a: 5, i: "3+", d: "3/4", r: ["Pesada (solo Correr)"] },
        { n: "Ametralladora (supresión)", a: 5, i: "5+", d: "0/0", r: ["Aturdir", "Buscadora (Ligero)", "Letal 5+", "Pesada", "Ráfaga 1\""] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Fuego de supresión",
          t: "Siempre que un agente enemigo esté a 3\" o menos de este agente y sea visible para él, si este agente tiene una orden de Trabarse y no tiene agentes enemigos en su zona de control, resta 1 al atributo Atq de las armas de ese agente enemigo (hasta un mínimo de 1). Esta regla no tiene efecto si este agente ha realizado la acción de Cargar en este punto de inflexión.",
        },
      ],
    },
    {
      id: "soldado",
      name: "Espectro Soldado",
      type: "SOLDADO",
      img: "imagenes/escuadra-espectro-img/espectro-soldado.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "SOLDADO"],
      w: [
        { n: "Carabina láser", a: 4, i: "3+", d: "2/3", r: ["Desgarradora"] },
        { n: "Rifle láser pesado", a: 4, i: "3+", d: "2/3", r: ["Pesada (solo Reposicionarse)", "Letal 5+"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Mente fría",
          t: "Una vez por punto de inflexión, 1 agente ESCUADRA ESPECTRO amigo con esta regla puede interrumpir la activación de un agente enemigo con la regla de facción Habilidades de campo de élite por 0PHC (esto tiene preferencia sobre las reglas normales).",
        },
      ],
    },
    {
      id: "vocooperador",
      name: "Espectro Vocooperador",
      type: "VOCOOPERADOR",
      img: "imagenes/escuadra-espectro-img/espectro-vocooperador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "VOCOOPERADOR"],
      w: [
        { n: "Carabina láser", a: 4, i: "3+", d: "2/3", r: ["Desgarradora"] },
        { n: "Rifle láser pesado", a: 4, i: "3+", d: "2/3", r: ["Pesada (solo Reposicionarse)", "Letal 5+"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Señal (1PA)",
          t: "APOYO. Elige 1 agente ESCUADRA ESPECTRO amigo (salvo VOCOBALIZA) distinto visible para este agente. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "vocobaliza",
      name: "Espectro Vocobaliza",
      type: "VOCOBALIZA",
      img: "imagenes/escuadra-espectro-img/espectro-vocobaliza.jpg",
      s: { lpa: 1, mov: "0\"", salv: "5+", h: 3 },
      kw: ["ESCUADRA ESPECTRO", "IMPERIUM", "ASTRA MILITARUM", "VOCOBALIZA"],
      w: [],
      ru: [
        {
          n: "Despliegue previo",
          t: "En el paso de Desplegar agentes, puedes desplegar este agente fuera de tu zona de descenso. Despliégalo en un lugar donde pueda colocarse, completamente dentro de tu territorio y a más de 2\" de todo marcador y equipo que sea elemento de terreno.",
        },
        {
          n: "Prescindible",
          t: "Este agente solo puede realizar la acción de Señal. No puede reaccionar, contraatacar ni asistir en un combate. Este agente no puede disputar marcadores ni áreas de la zona de aniquilación, y se ignora para las operaciones de asesinato/ eliminación de tu oponente (al quedar incapacitado, y al determinar tu número inicial de agentes). También se ignora para condiciones de victoria y PV que requieran que agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos (si escapa/sobrevive/es incapacitado; al determinar cuántos agentes deben escapar/sobrevivir/ser incapacitados, etc.). Los agentes pueden moverse a través de este agente. Tu oponente siempre puede ignorar la zona de control de este agente. Siempre que un agente ESCUADRA ESPECTRO amigo realice la acción de Disparar y elijas un blanco válido, puedes ignorar la zona de control de este agente. Ten en cuenta que, si se ignora, la zona de control no es mutua.",
        },
        {
          n: "Señal (1PA)",
          t: "Elige 1 agente ESCUADRA ESPECTRO amigo distinto a 6\" o menos de este agente. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Habilidades de campo de élite (tarjeta 1/3)",
    type: "REGLA DE FACCIÓN",
    text: "En el paso de preparación de cada fase de estrategia, ganas 1 punto de habilidades de campo de élite, (PHC). En su lugar, ganas 2PHC si un agente VOCOOPERADOR ESCUADRA ESPECTRO amigo está en la zona de aniquilación y no tiene agentes enemigos en su zona de control. Al final de cada punto de inflexión, descarta tus PHC. Después de que un agente enemigo con una orden de Trabarse realice una acción en su activación, puedes gastar 1 de tus PHC para interrumpir esa activación. Si lo haces, un agente ESCUADRA ESPECTRO amigo apostado que no tenga agentes enemigos en su zona de control puede realizar 1 acción libre de Disparar (salvo Ponerse en guardia), Correr o Reposicionarse. No puedes interrumpir la activación de cada agente enemigo más de 1 vez por activación (incluida Ponerse en guardia), y cada agente amigo no puede realizar más de 1 acción libre por punto de inflexión debido a esta regla.",
    orders: [
      {
        n: "Capas de camuflaje",
        t: "Siempre que un agente dispare contra un agente ESCUADRA ESPECTRO amigo (salvo VOCOBALIZA), si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional o en su lugar puedes guardar una salvación por cobertura como éxito crítico. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
      },
      {
        n: "Habilidades de campo de élite (tarjeta 2/3)",
        t: "Si se trata de la acción Disparar, puedes cambiar la orden de ese agente amigo para que realice esta acción. Solo puedes elegir ese agente enemigo como blanco válido durante esa acción. Estar en la zona de control de ese agente enemigo (pero no de otros) no impide que ese agente amigo realice esa acción, en cuyo caso sigue las reglas para un disparo a bocajarro de la acción Ponerse en guardia (ver Reglamento básico de Kill Team).",
      },
      {
        n: "Habilidades de campo de élite (tarjeta 3/3)",
        t: "Si es la acción de Reposicionarse, ese agente amigo no puede realizar esa acción de nuevo durante el punto de inflexión. Si es una acción de Correr o Reposicionarse, ese agente amigo no puede terminar este movimiento más cerca de ese agente enemigo o de la zona de descenso del oponente (salvo si lo termina completamente dentro de tu zona de descenso). En una zona de aniquilación que use reglas de combate cerrado (p. ej., Zona de aniquilación: Mundo Necrópolis), ignora el terreno de muro al determinar la cercanía y no puedes teleportarte.",
      },
    ],
  },
  frs: [
    {
      name: "Habilidades de campo de élite (tarjeta 1/3)",
      text: "En el paso de preparación de cada fase de estrategia, ganas 1 punto de habilidades de campo de élite, (PHC). En su lugar, ganas 2PHC si un agente VOCOOPERADOR ESCUADRA ESPECTRO amigo está en la zona de aniquilación y no tiene agentes enemigos en su zona de control. Al final de cada punto de inflexión, descarta tus PHC. Después de que un agente enemigo con una orden de Trabarse realice una acción en su activación, puedes gastar 1 de tus PHC para interrumpir esa activación. Si lo haces, un agente ESCUADRA ESPECTRO amigo apostado que no tenga agentes enemigos en su zona de control puede realizar 1 acción libre de Disparar (salvo Ponerse en guardia), Correr o Reposicionarse. No puedes interrumpir la activación de cada agente enemigo más de 1 vez por activación (incluida Ponerse en guardia), y cada agente amigo no puede realizar más de 1 acción libre por punto de inflexión debido a esta regla.",
      subs: [],
    },
    {
      name: "Capas de camuflaje",
      text: "Siempre que un agente dispare contra un agente ESCUADRA ESPECTRO amigo (salvo VOCOBALIZA), si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional o en su lugar puedes guardar una salvación por cobertura como éxito crítico. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
      subs: [],
    },
    {
      name: "Habilidades de campo de élite (tarjeta 2/3)",
      text: "Si se trata de la acción Disparar, puedes cambiar la orden de ese agente amigo para que realice esta acción. Solo puedes elegir ese agente enemigo como blanco válido durante esa acción. Estar en la zona de control de ese agente enemigo (pero no de otros) no impide que ese agente amigo realice esa acción, en cuyo caso sigue las reglas para un disparo a bocajarro de la acción Ponerse en guardia (ver Reglamento básico de Kill Team).",
      subs: [],
    },
    {
      name: "Habilidades de campo de élite (tarjeta 3/3)",
      text: "Si es la acción de Reposicionarse, ese agente amigo no puede realizar esa acción de nuevo durante el punto de inflexión. Si es una acción de Correr o Reposicionarse, ese agente amigo no puede terminar este movimiento más cerca de ese agente enemigo o de la zona de descenso del oponente (salvo si lo termina completamente dentro de tu zona de descenso). En una zona de aniquilación que use reglas de combate cerrado (p. ej., Zona de aniquilación: Mundo Necrópolis), ignora el terreno de muro al determinar la cercanía y no puedes teleportarte.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Descarga en emboscada",
        t: "Siempre que se active un agente ESCUADRA ESPECTRO amigo, si está a más de 3\" de todo agente enemigo y no es un blanco válido para los agentes enemigos antes de determinar su orden, sus armas a distancia (salvo el perfil supresión de una ametralladora) tienen la regla de armas Devastadora 1 hasta el final de esa activación. Si esa arma ya tiene la regla de arma Devastadora X, en su lugar, suma 1 a la X de Devastadora X",
      },
      {
        n: "Paciencia",
        t: "En la fase de tiroteo de este punto de inflexión aplica una de las siguientes opciones:\n• Una vez, cuando sea tu turno de activar un agente amigo, puedes ignorar esa activación. No puedes hacerlo hasta después de la primera activación de tu oponente.\n• Cuando un agente ESCUADRA ESPECTRO amigo realiza la acción de Disparar o Combatir durante su activación, si es el último agente amigo en activarse en este punto de inflexión, sus armas tienen la regla de armas Incesante para esa acción.",
      },
      {
        n: "Desaparecer",
        t: "1 agente ESCUADRA ESPECTRO amigo puede realizar inmediatamente una acción libre de Reposicionarse. No puede terminar ese movimiento más cerca de agentes enemigos o de la zona de descenso del oponente (salvo si lo termina completamente dentro de su zona de descenso) y no puede realizar esa acción de nuevo durante el punto de inflexión. En una zona de aniquilación que use las reglas de combate cerrado (p. ej., Mundo Necrópolis), ignora el terreno de muro al determinar la cercanía.",
      },
      {
        n: "Enfrentamiento oculto",
        t: "Siempre que un agente ESCUADRA ESPECTRO amigo dispare, si está tras cobertura desde la perspectiva del blanco, sus armas tienen la regla de arma Equilibrada. Ten en cuenta que tu oponente sigue determinando las líneas de tiro para esto (es decir, decide desde qué punto de la peana de su agente se trazan las líneas de tiro).",
      },
    ],
    f: [
      {
        n: "Reacciones instantáneas",
        t: "Usa este ardid de tiroteo después de que un agente enemigo con una orden de Ocultarse realice una acción durante su activación, si está a 8\" o menos de un agente ESCUADRA ESPECTRO amigo. Puedes usar la regla de facción Habilidades de campo de élite para interrumpir esa activación con ese agente ESCUADRA ESPECTRO amigo independientemente de la orden de ese agente enemigo (esto tiene preferencia sobre las reglas normales).",
      },
      {
        n: "Defensa preparada",
        t: "Utiliza este ardid de tiroteo cuando un agente ESCUADRA ESPECTRO amigo con una orden de Ocultarse o que esté apostado contraataque. Aplica una de las siguientes opciones:\n• Al inicio del paso Resolver dados de ataque, puedes resolver uno de tus éxitos antes del orden normal. Si lo haces, ese éxito debe usarse para bloquear.\n• Cada uno de tus bloqueos puede asignarse a bloquear dos éxitos no resueltos (en lugar de uno). No puedes usar este ardid en una activación en la que hayas interrumpido con la regla de facción Habilidades de campo de élite.",
      },
      {
        n: "Esquivar",
        t: "Usa este ardid de tiroteo durante la activación de un agente ESCUADRA ESPECTRO amigo. Durante esa activación, ese agente puede realizar una acción de Retroceder por 1PA menos.",
      },
      {
        n: "Asesinos silenciosos",
        t: "Usa este ardid de tiroteo durante la activación de un agente ESCUADRA ESPECTRO amigo antes o después de que realice una acción, si tiene una orden de Ocultarse y no es un blanco válido para los agentes enemigos. Hasta el final de esa activación, puede realizar la acción de Cargar mientras tenga una orden de Ocultarse, y la primera vez que golpee puede infligir 3 daños adicionales, pero no puede resolver ningún otro éxito en esa secuencia.",
      },
    ],
  },
  eq: [
    {
      n: "Bengala de señales",
      t: "GAMBITO ESTRATÉGICO. Un agente ESCUADRA ESPECTRO amigo puede realizar inmediatamente una acción libre de Granada aturdidora (ver equipo universal). Realizar esta acción mediante esta regla no cuenta para sus límites de acción (es decir, si también eliges esa granada del equipo). Si el atributo LPA de un agente enemigo cambia debido a este GAMBITO ESTRATÉGICO, no puedes volver a usar este equipo durante el resto de la batalla.",
    },
    {
      n: "Camuflaje avanzado",
      t: "Los agentes ESCUADRA ESPECTRO amigos (salvo VOCOBALIZA) pueden realizar esta acción única:\n▸ 1PA: Hasta el inicio de su siguiente activación, mientras este agente tenga una orden de Ocultarse y esté en cobertura, no se le puede elegir como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej., Buscadora, Terreno aventajado) salvo estar a 2\" o menos. Este agente no puede realizar esta acción si está a 3\" o menos de un agente enemigo y es visible para él.",
    },
    {
      n: "Fuego de francotirador",
      t: "Una vez por punto de inflexión, un agente ESCUADRA ESPECTRO amigo puede usar la siguiente arma a distancia:\nATQ IMP DAÑO\nREGLAS DE ARMAS\nDevastadora 2, Pesada (solo Correr),\nSaturación, Silenciosa\n▸ Fuego de francotirador — ATQ 4 · IMP 3+ · DAÑO 3/3",
    },
    {
      n: "Triangulación por vídeo",
      t: "Una vez por punto de inflexión, cuando un agente ESCUADRA ESPECTRO amigo realice una acción de Disparar y estés eligiendo un blanco válido, puedes usar esta regla. Si lo haces, ese blanco no puede estar ofuscado si se cumple alguna de las siguientes condiciones:\n• También es un blanco válido para otro agente ESCUADRA ESPECTRO amigo.\n• Está a 6\" o menos de un agente VOCOBALIZA amigo.",
    },
  ],
  er: [
    {
      v: "Comentarios de reglas · Agosto 2026",
      ee: [
        {
          s: "Ardides de estrategia, descarga en emboscada",
          t: "Añade este texto al final: \"Si esa arma ya tiene la regla de arma Devastadora X, en su lugar, suma 1 a la X de Devastadora X.\"",
        },
        {
          s: "Equipo de facción, bengala de señales",
          t: "Cambia la última frase a: \"Cuando el atributo LPA de un agente enemigo cambia como resultado de este GAMBITO ESTRATÉGICO, no puedes usar este equipo durante el resto de la batalla.\"",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Reconocimiento"],
    required: [{ type: "SARGENTO VETERANO", count: 1 }, { type: "VOCOBALIZA", count: 1 }],
    pool: {
      slots: 9,
      note: "Salvo Soldados, cada agente solo una vez. Los agentes con rifle láser pesado o carabina láser eligen una de las dos.",
      entries: [
        {
          type: "MEDICAE DE CAMPO",
          max: 1,
          loadouts: [
            { label: "Rifle láser pesado; culata", w: [{ n: "Rifle láser pesado" }, { n: "Culata" }] },
            { label: "Carabina láser; culata", w: [{ n: "Carabina láser" }, { n: "Culata" }] },
          ],
        },
        {
          type: "GRANADERO",
          max: 1,
          loadouts: [
            { label: "Rifle láser pesado; culata", w: [{ n: "Rifle láser pesado" }, { n: "Culata" }] },
            { label: "Carabina láser; culata", w: [{ n: "Carabina láser" }, { n: "Culata" }] },
          ],
        },
        {
          type: "GUÍA",
          max: 1,
          loadouts: [
            { label: "Rifle láser pesado; culata", w: [{ n: "Rifle láser pesado" }, { n: "Culata" }] },
            { label: "Carabina láser; culata", w: [{ n: "Carabina láser" }, { n: "Culata" }] },
          ],
        },
        {
          type: "TIRADOR",
          max: 1,
          loadouts: [
            { label: "Rifle de fusión; culata", w: [{ n: "Rifle de fusión" }, { n: "Culata" }] },
            { label: "Rifle de plasma; culata", w: [{ n: "Rifle de plasma" }, { n: "Culata" }] },
          ],
        },
        { type: "TIRADOR PESADO", max: 1 },
        { type: "CARGADOR", max: 1 },
        { type: "FRANCOTIRADOR", max: 1 },
        { type: "AMETRALLADOR", max: 1 },
        {
          type: "SOLDADO",
          max: null,
          loadouts: [
            { label: "Rifle láser pesado; culata", w: [{ n: "Rifle láser pesado" }, { n: "Culata" }] },
            { label: "Carabina láser; culata", w: [{ n: "Carabina láser" }, { n: "Culata" }] },
          ],
        },
        {
          type: "VOCOOPERADOR",
          max: 1,
          loadouts: [
            { label: "Rifle láser pesado; culata", w: [{ n: "Rifle láser pesado" }, { n: "Culata" }] },
            { label: "Carabina láser; culata", w: [{ n: "Carabina láser" }, { n: "Culata" }] },
          ],
        },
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

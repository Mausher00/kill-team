// ============================================================
//  data/operativos-inquisitoriales.js — Operativos Inquisitoriales
//  Generado desde el PDF oficial: Inquisitorial Agents (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['operativos-inquisitoriales'] = {
  id: "operativos-inquisitoriales",
  name: "Operativos Inquisitoriales",
  subfaction: "Inquisición",
  icon: "🔍",
  img: "imagenes/operativos-inquisitoriales.webp",
  desc: "El séquito de un Interrogador de la Inquisición, con especialistas y tropas decomisadas a otras ramas del Imperium.",
  tags: ["Imperium", "Seguridad", "Reconocimiento"],
  version: "Noviembre 2026",
  source: "Inquisitorial Agents (dic. 2026)",
  ops: [
    {
      id: "interrogador",
      name: "Operativo Interrogador",
      type: "INTERROGADOR",
      img: "imagenes/operativos-inquisitoriales-img/operativo-interrogador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 8 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "LÍDER", "INTERROGADOR"],
      w: [
        { n: "Pistola reliquia con culata extendida", a: 4, i: "3+", d: "2/4", r: ["Alcance 12\"", "Letal 5+"] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Tomos inquisitoriales",
          t: "GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación. Elige una de las siguientes reglas TOMO INQUISITORIAL para que la tenga este agente, y una para que la tenga un agente BIBLIOCRÁNEO OPERATIVO INQUISITORIAL amigo (No pueden ser la misma, e ignora la regla que no hayas elegido para cada agente):\n• Acusación: Siempre que un agente OPERATIVO INQUISITORIAL amigo dispare, combata o contraataque contra un agente enemigo a 2\" o menos de este agente, suma 1 al atributo Ataques de las armas de ese agente amigo.\n• Santificación: Siempre que un agente enemigo dispare, combata o contraataque contra un agente OPERATIVO INQUISITORIAL amigo a 2\" o menos de este agente, resta 1 al atributo Ataques de las armas de ese agente enemigo (hasta un mínimo de 2).",
        },
      ],
    },
    {
      id: "bibliocraneo",
      name: "Bibliocráneo",
      type: "BIBLIOCRÁNEO",
      img: "imagenes/operativos-inquisitoriales-img/bibliocraneo.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 5 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "BIBLIOCRÁNEO"],
      w: [],
      ru: [
        {
          n: "Tomo consagrado",
          t: "Este agente puede tener una regla TOMO INQUISITORIAL (ver tarjeta de datos del INTERROGADOR). Ten en cuenta que mantiene dicha regla aunque ese agente INTERROGADOR amigo sea retirado de la zona de aniquilación.",
        },
        {
          n: "Máquina",
          t: "• Las únicas acciones que puede realizar este agente son Cargar, Correr, Retroceder y Reposicionarse.\n• No puede contraatacar ni asistir en un combate.\n• Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuera 1 inferior. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio será acumulable con esto.\n• Si este agente tiene una orden de ocultarse y se encuentra tras cobertura, no puede ser tomado como blanco válido, y esto tiene prioridad sobre todas las demás reglas (p. ej., terreno Aventajado).",
        },
        {
          n: "Prescindible",
          t: "Este agente se ignora para las operaciones de asesinato/eliminación de tu oponente (al quedar incapacitado, y al determinar tu número inicial de agentes). También se ignora para condiciones de victoria y puntuar PV si esto requiere que agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos (si escapa/sobrevive/es incapacitado, al determinar cuántos agentes deben escapar/sobrevivir/ser incapacitados, etc.).",
        },
        {
          n: "Activación en grupo",
          t: "Cuando este agente haya sido usado, a continuación debes activar a un agente INTERROGADOR OPERATIVO INQUISITORIAL amigo apostado (si puedes) antes de que tu oponente active. Lo mismo ocurre en orden inverso (INTERROGADOR seguido por BIBLIOCRÁNEO). Cuando ese otro agente sea usado, tu oponente activa de manera normal.",
        },
      ],
    },
    {
      id: "autosabio",
      name: "Operativo Autosabio",
      type: "AUTOSABIO",
      img: "imagenes/operativos-inquisitoriales-img/operativo-autosabio.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 7 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "AUTOSABIO"],
      w: [{ n: "Apéndices mecánicos", a: 3, i: "5+", d: "1/2", r: [] }],
      ru: [
        {
          n: "Escriba",
          t: "Cada vez, después de la primera, que tu oponente use cada ardid durante la batalla (salvo Repetición de mando), si este agente está en la zona de aniquilación, obtienes 1PM (hasta un máximo de 2PM por punto de inflexión).",
        },
        { n: "Armamento ligero", t: "Este agente no puede usar ningún arma que no esté en su tarjeta de datos, ni realizar acciones únicas." },
        {
          n: "Informe irrefutable",
          t: "Cuando este agente dispute un marcador de objetivo o uno de tus marcadores de misión, lo controla siempre. Esto tiene prioridad sobre otras reglas.",
        },
      ],
    },
    {
      id: "veterano-de-mundo-letal",
      name: "Operativo Veterano de Mundo Letal",
      type: "VETERANO DE MUNDO LETAL",
      img: "imagenes/operativos-inquisitoriales-img/operativo-veterano-de-mundo-letal.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "VETERANO DE MUNDO LETAL"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Cuchillo", a: 1, i: "2+", d: "5/7", r: ["Letal 5+"] },
        { n: "Arma de asta", a: 4, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        { n: "Cazador", t: "Este agente puede realizar una acción de Cargar aun teniendo una orden de ocultarse." },
        {
          n: "Ahí se las den todas",
          t: "Una vez por punto de inflexión, cuando este agente combata o contraataque, en el paso de resolver dados de ataque, puedes ignorar el daño infligido contra él por un éxito normal.",
        },
      ],
    },
    {
      id: "iluminador",
      name: "Operativo Iluminador",
      type: "ILUMINADOR",
      img: "imagenes/operativos-inquisitoriales-img/operativo-iluminador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "ILUMINADOR"],
      w: [
        { n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] },
        { n: "Espadas gemelas", a: 4, i: "3+", d: "3/5", r: ["Equilibrada", "Desgarradora"] },
      ],
      ru: [
        {
          n: "Sin escapatoria",
          t: "Siempre que un agente enemigo vaya a realizar una acción de Retroceder estando en la zona de control de este agente, puedes usar esta regla. Si lo haces, tira 1D6, restando 1 al resultado si ese agente enemigo tiene un atributo Heridas más alto que este agente y sumando 1 si ese agente enemigo está herido: con 4+, ese agente enemigo no puede efectuar esa acción durante esa activación o reacción (los PA gastados no se recuperan).",
        },
        {
          n: "Extraer información",
          t: "Siempre que un agente enemigo queda incapacitado estando en la zona de control de este agente, obtienes 1PM.",
        },
      ],
    },
    {
      id: "arcanosorcista",
      name: "Operativo Arcanosorcista",
      type: "ARCANOSORCISTA",
      img: "imagenes/operativos-inquisitoriales-img/operativo-arcanosorcista.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "ARCANOSORCISTA"],
      w: [{ n: "Escopeta", a: 4, i: "3+", d: "3/3", r: ["Alcance 6\""] }, { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Arcanosorcismo",
          t: "Siempre que un agente enemigo esté a 6\" o menos de este agente y sea visible para él dispare, tu oponente no puede repetir los dados de ataque o de defensa por ese agente.",
        },
        {
          n: "Coaccionar (1PA)",
          t: "Elige un agente enemigo que sea un blanco válido para este agente y esté a 6\" o menos de él; a continuación, elige una regla adicional (incluida una acción única) que tenga el agente enemigo en su tarjeta de datos (excepto una regla de arma o una regla que indica que se ignora a efectos de las operaciones de asesinato/ eliminación). Hasta el final de la siguiente activación de ese agente enemigo, se considera que no tiene dicha regla adicional. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "mistico",
      name: "Operativo Místico",
      type: "MÍSTICO",
      img: "imagenes/operativos-inquisitoriales-img/operativo-mistico.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "PSÍQUICO", "MÍSTICO"],
      w: [{ n: "Pistola automática", a: 4, i: "2+", d: "2/3", r: ["Alcance 8\"", "Buscadora"] }, { n: "Puños", a: 3, i: "5+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Portaicono",
          t: "Al determinar el control de un marcador, trata el atributo LPA de este agente como si fuera 1 mayor. Ten en cuenta que esto no es un cambio a su atributo LPA, de modo que cualquier cambio será acumulable con esto.",
        },
        { n: "Armamento ligero", t: "Este agente no puede usar ningún arma que no esté en su tarjeta de datos." },
        {
          n: "Adivinación (1PA)",
          t: "PSÍQUICA. Elige un agente OPERATIVO INQUISITORIAL amigo a 6\" o menos de este agente; a continuación elige uno de los siguientes efectos para que dure hasta el inicio de la siguiente activación de este agente, hasta que quede incapacitado o hasta que realice esta acción otra vez (lo que ocurra antes):\n• Guía: PSÍQUICA. Siempre que el agente elegido dispare, combata o contraataque, en el paso de tirar dados de ataque, puedes guardar uno de tus fallos como un éxito normal en lugar de descartarlo, o en su lugar guardar uno de tus éxitos normales como un éxito crítico.\n• Protección: PSÍQUICA. Siempre que un agente dispare contra el agente elegido, en el paso de tirar dados de defensa, puedes guardar uno de tus fallos como un éxito normal en lugar de descartarlo, o en su lugar guardar uno de tus éxitos normales como un éxito crítico. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "legionario-penal",
      name: "Operativo Legionario Penal",
      type: "LEGIONARIO PENAL",
      img: "imagenes/operativos-inquisitoriales-img/operativo-legionario-penal.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "LEGIONARIO PENAL"],
      w: [
        { n: "Pistola lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 6\"", "Ráfaga 1\"", "Saturación"] },
        { n: "Espada sierra", a: 4, i: "4+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Potenciación química",
          t: "Puedes ignorar cualquier cambio al atributo LPA de este agente, y cualquier cambio a sus atributos por estar lesionado. Este agente no se ve afectado por las reglas de arma Aturdidora y Choque de los agentes enemigos.",
        },
        {
          n: "Cruel",
          t: "Cuando este agente dispara, combate o contraataca contra un agente enemigo herido, las armas de este agente tienen la regla de arma Implacable.",
        },
      ],
    },
    {
      id: "pistolero",
      name: "Operativo Pistolero",
      type: "PISTOLERO",
      img: "imagenes/operativos-inquisitoriales-img/operativo-pistolero.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "PISTOLERO"],
      w: [
        { n: "Pistola de plasma con mirilla (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 12\"", "Penetración 1"] },
        {
          n: "Pistola de plasma con mirilla (sobrecarga)",
          a: 4,
          i: "3+",
          d: "4/5",
          r: ["Alcance 12\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"],
        },
        { n: "Pistola automática con silenciador", a: 4, i: "3+", d: "2/3", r: ["Alcance 8\"", "Silenciosa"] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        { n: "Pistolero", t: "Puedes ignorar cualquier cambio al atributo Impactar de las armas a distancia de este agente." },
        {
          n: "Ráfaga con Pistolas (1PA)",
          t: "Efectúa dos acciones libres de Disparar con este agente (esto tiene prioridad sobre restricciones de acción). Debes elegir un perfil de su pistola de plasma con mirilla para una acción y su pistola automática con silenciador para la otra (en cualquier orden). Este agente no puede realizar esta acción si tiene una orden de ocultarse.",
          isAct: true,
        },
      ],
    },
    {
      id: "buscainfieles",
      name: "Operativo Buscainfieles",
      type: "BUSCAINFIELES",
      img: "imagenes/operativos-inquisitoriales-img/operativo-buscainfieles.jpg",
      s: { lpa: 2, mov: "6\"", salv: "5+", h: 7 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "BUSCAINFIELES"],
      w: [{ n: "Pistola automática", a: 4, i: "4+", d: "2/3", r: ["Alcance 8\""] }, { n: "Eviscerador", a: 4, i: "4+", d: "5/6", r: ["Brutal"] }],
      ru: [
        {
          n: "Propósito imparable",
          t: "Si este agente queda incapacitado durante la acción de Combatir, puedes golpear al agente enemigo en esa secuencia con uno de tus éxitos sin resolver antes de que sea retirado de la zona de aniquilación.",
        },
        { n: "Fanático", t: "Siempre que un dado de ataque inflija daño de 3 o más a este agente, tira 1D6: con 5+, resta 1 a ese daño infligido." },
      ],
    },
    {
      id: "servidor-de-ataque",
      name: "Servidor de Ataque Decomisado",
      type: "SERVIDOR DE ATAQUE",
      img: "imagenes/operativos-inquisitoriales-img/servidor-de-ataque-decomisado.jpg",
      s: { lpa: 1, mov: "5\"", salv: "4+", h: 11 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "INQUISICIÓN", "SERVIDOR DE ATAQUE"],
      w: [
        { n: "Bólter pesado (concentrado)", a: 5, i: "4+", d: "4/5", r: ["Críticos de penetración 1", "Pesada (solo Correr)"] },
        { n: "Bólter pesado (barrido)", a: 4, i: "4+", d: "4/5", r: ["Críticos de penetración 1", "Pesada (solo Correr)", "Ráfaga 1\""] },
        { n: "Cañón de fusión", a: 4, i: "4+", d: "6/3", r: ["Devastadora 4", "Penetración 2", "Pesada (solo Correr)"] },
        { n: "Cañón de plasma (normal)", a: 4, i: "4+", d: "4/6", r: ["Área 2\"", "Penetración 1", "Pesada (solo Correr)"] },
        {
          n: "Cañón de plasma (sobrecarga)",
          a: 4,
          i: "4+",
          d: "5/6",
          r: ["Área 2\"", "Letal 5+", "Penetración 1", "Pesada (solo Correr)", "Sobrecalentamiento"],
        },
        { n: "Servogarra", a: 3, i: "4+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Lobotomizado",
          t: "Cuando se active a este agente, si está a 3\" o menos de otro agente OPERATIVO INQUISITORIAL amigo (que no sea SERVIDOR DE ATAQUE) y es visible para él o viceversa, suma 1 al atributo LPA de este agente hasta el final de esa activación.",
        },
      ],
    },
    {
      id: "hermana-del-silencio-perseguidora",
      name: "Hermana del Silencio Perseguidora",
      type: "HERMANA DEL SILENCIO PERSEGUIDORA",
      img: "imagenes/operativos-inquisitoriales-img/hermana-del-silencio-perseguidora.jpg",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 8 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "ANATHEMA PSYKANA", "HERMANA DEL SILENCIO", "PERSEGUIDORA"],
      w: [{ n: "Bólter", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Culata", a: 4, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Psíquicamente nula",
          t: "Las armas a distancia PSÍQUICAS no pueden infligir daño a esta agente. A efectos de acciones PSÍQUICAS, esta agente no puede ser elegida y nunca se considera que está dentro de la distancia requerida de esas acciones. Siempre que un agente esté a 6\" o menos de esta agente:\n• Ese agente no puede realizar acciones PSÍQUICAS o usar reglas adicionales PSÍQUICAS.\n• Ese agente no puede usar armas a distancia PSÍQUICAS.\n• Las armas de combate PSÍQUICAS no tienen reglas de arma y sus atributos Daño no pueden superar 3/4.",
        },
      ],
    },
    {
      id: "hermana-del-silencio-acechadora",
      name: "Hermana del Silencio Acechadora",
      type: "HERMANA DEL SILENCIO ACECHADORA",
      img: "imagenes/operativos-inquisitoriales-img/hermana-del-silencio-acechadora.jpg",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 8 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "ANATHEMA PSYKANA", "HERMANA DEL SILENCIO", "ACECHADORA"],
      w: [{ n: "Espadón de verdugo", a: 4, i: "3+", d: "4/6", r: ["Letal 5+"] }],
      ru: [
        {
          n: "Psíquicamente nula",
          t: "Las armas a distancia PSÍQUICAS no pueden infligir daño a esta agente. A efectos de acciones PSÍQUICAS, esta agente no puede ser elegida y nunca se considera que está dentro de la distancia requerida de esas acciones. Siempre que un agente esté a 6\" o menos de esta agente:\n• Ese agente no puede realizar acciones PSÍQUICAS o usar reglas adicionales PSÍQUICAS.\n• Ese agente no puede usar armas a distancia PSÍQUICAS.\n• Las armas de combate PSÍQUICAS no tienen reglas de arma y sus atributos Daño no pueden superar 3/4.",
        },
      ],
    },
    {
      id: "hermana-del-silencio-buscabrujas",
      name: "Hermana del Silencio Buscabrujas",
      type: "HERMANA DEL SILENCIO BUSCABRUJAS",
      img: "imagenes/operativos-inquisitoriales-img/hermana-del-silencio-buscabrujas.jpg",
      s: { lpa: 2, mov: "6\"", salv: "3+", h: 8 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "ANATHEMA PSYKANA", "HERMANA DEL SILENCIO", "BUSCABRUJAS"],
      w: [
        { n: "Lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 8\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Culata", a: 4, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Psíquicamente nula",
          t: "Las armas a distancia PSÍQUICAS no pueden infligir daño a esta agente. A efectos de acciones PSÍQUICAS, esta agente no puede ser elegida y nunca se considera que está dentro de la distancia requerida de esas acciones. Siempre que un agente esté a 6\" o menos de esta agente:\n• Ese agente no puede realizar acciones PSÍQUICAS o usar reglas adicionales PSÍQUICAS.\n• Ese agente no puede usar armas a distancia PSÍQUICAS.\n• Las armas de combate PSÍQUICAS no tienen reglas de arma y sus atributos Daño no pueden superar 3/4.",
        },
      ],
    },
    {
      id: "vastago-tempestus-tirador",
      name: "Vástago Tempestus Tirador",
      type: "VÁSTAGO TEMPESTUS TIRADOR",
      img: "imagenes/operativos-inquisitoriales-img/vastago-tempestus-tirador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "ASTRA MILITARUM", "VÁSTAGO TEMPESTUS", "TIRADOR"],
      w: [
        { n: "Lanzallamas", a: 4, i: "2+", d: "3/3", r: ["Alcance 8\"", "Ráfaga 2\"", "Saturación"] },
        { n: "Lanzagranadas (frag)", a: 4, i: "3+", d: "2/4", r: ["Área 2\""] },
        { n: "Lanzagranadas (perforante)", a: 4, i: "3+", d: "4/5", r: ["Penetración 1"] },
        { n: "Fusil repetidor potenciado (concentrado)", a: 5, i: "3+", d: "3/4", r: ["Críticos de penetración 1"] },
        { n: "Fusil repetidor potenciado (barrido)", a: 4, i: "3+", d: "3/4", r: ["Críticos de penetración 1", "Ráfaga 1\""] },
        { n: "Rifle de fusión", a: 4, i: "3+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Rifle de plasma (normal)", a: 4, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
        { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [],
    },
    {
      id: "vastago-tempestus-medico",
      name: "Vástago Tempestus Médico",
      type: "VÁSTAGO TEMPESTUS MÉDICO",
      img: "imagenes/operativos-inquisitoriales-img/vastago-tempestus-medico.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "ASTRA MILITARUM", "VÁSTAGO TEMPESTUS", "MÉDICO"],
      w: [{ n: "Rifle láser potenciado", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "¡Sanitario!",
          t: "La primera vez durante cada punto de inflexión que otro agente OPERATIVO INQUISITORIAL amigo vaya a resultar incapacitado mientras es visible para este agente y se encuentra a 3\" o menos de él, puedes usar esta regla, siempre y cuando ni este ni el otro agente se encuentren en la zona de control de un agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede realizar inmediatamente una acción libre de Correr, pero debe terminarla dentro de la zona de control de este agente. Resta 1 a los atributos LPA de este y ese agente hasta el final de sus respectivas siguientes activaciones, y si esta regla se usa durante la activación de ese agente amigo, dicha activación finaliza. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario.",
        },
        {
          n: "Botiquín (1PA)",
          t: "Elige un agente OPERATIVO INQUISITORIAL amigo en la zona de control de este agente para que recupere 2D3 heridas perdidas. No puede ser un agente sobre el que se haya usado la regla ¡Sanitario! durante este punto de inflexión. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "vastago-tempestus-soldado",
      name: "Vástago Tempestus Soldado",
      type: "VÁSTAGO TEMPESTUS SOLDADO",
      img: "imagenes/operativos-inquisitoriales-img/vastago-tempestus-soldado.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "ASTRA MILITARUM", "VÁSTAGO TEMPESTUS", "SOLDADO"],
      w: [{ n: "Rifle láser potenciado", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Equipo adaptable",
          t: "Puedes hacer cada una de las siguientes cosas una vez por punto de inflexión:\n• Un agente VÁSTAGO TEMPESTUS SOLDADO OPERATIVO INQUISITORIAL amigo puede realizar la acción Granada de humo.\n• Un agente VÁSTAGO TEMPESTUS SOLDADO OPERATIVO INQUISITORIAL amigo puede realizar la acción Granada aturdidora. Las reglas para esas acciones figuran en el equipo universal. Realizar esas acciones usando esta regla no cuenta para sus límites de acciones (es decir, si también eliges esas granadas como equipo).",
        },
      ],
    },
    {
      id: "vastago-tempestus-vocooperador",
      name: "Vástago Tempestus Vocooperador",
      type: "VÁSTAGO TEMPESTUS VOCOOPERADOR",
      img: "imagenes/operativos-inquisitoriales-img/vastago-tempestus-vocooperador.jpg",
      s: { lpa: 2, mov: "6\"", salv: "4+", h: 8 },
      kw: ["OPERATIVO INQUISITORIAL", "IMPERIUM", "ASTRA MILITARUM", "VÁSTAGO TEMPESTUS", "VOCOOPERADOR"],
      w: [{ n: "Rifle láser potenciado", a: 4, i: "3+", d: "3/4", r: [] }, { n: "Culata", a: 3, i: "4+", d: "2/3", r: [] }],
      ru: [
        {
          n: "Señal (1PA)",
          t: "APOYO. Elige un agente OPERATIVO INQUISITORIAL amigo distinto en la zona de aniquilación. Hasta el final de la siguiente activación de ese agente, suma 1 a su atributo LPA. Este agente puede realizar esta acción dos veces durante su activación, pero no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Requisición inquisitorial",
    type: "REGLA DE FACCIÓN",
    text: "Los agentes DECOMISADO pueden ser escogidos de uno de los siguientes grupos para complementar un comando OPERATIVO INQUISITORIAL, como se especifica en las reglas de selección de este comando:\n• KORPS DE LA MUERTE\n• ESCUADRA DE EXACCIÓN\n• ABORDADOR DE LA ARMADA IMPERIAL\n• KASRKIN\n• HERMANA DEL SILENCIO\n• VÁSTAGO TEMPESTUS Estos agentes reemplazan su clave de facción en todas sus apariciones en su tarjeta de datos por OPERATIVO INQUISITORIAL (a menos que ya la tengan). No puedes usar ardides y equipo asociados con la clave de facción anterior de un agente DECOMISADO, y no puedes usar las reglas de facción anteriores de un agente DECOMISADO a menos que se especifique en su tarjeta de Requisición Inquisitorial (solo se aplica a esos agentes DECOMISADO). Ten en cuenta que, con su nueva clave de facción, los agentes DECOMISADO pueden interactuar con las reglas de OPERATIVO INQUISITORIAL. Por ejemplo, un agente VOCOOPERADOR DECOMISADO del grupo KORPS DE LA MUERTE reemplazaría su clave KORPS DE LA MUERTE en todas sus apariciones de su tarjeta de datos por OPERATIVO INQUISITORIAL. Esto te permite elegir cualquier otro agente OPERATIVO INQUISITORIAL amigo para su acción única Señal. Sin embargo, la regla de facción Órdenes de Guardia no está permitida, así que su regla adicional Transmitir órdenes se ignoraría. Ahora también sería un agente válido para la acción única Clarividencia del agente MÍSTICO OPERATIVO INQUISITORIAL.",
    orders: [],
  },
  frs: [
    {
      name: "Requisición inquisitorial",
      text: "Los agentes DECOMISADO pueden ser escogidos de uno de los siguientes grupos para complementar un comando OPERATIVO INQUISITORIAL, como se especifica en las reglas de selección de este comando:\n• KORPS DE LA MUERTE\n• ESCUADRA DE EXACCIÓN\n• ABORDADOR DE LA ARMADA IMPERIAL\n• KASRKIN\n• HERMANA DEL SILENCIO\n• VÁSTAGO TEMPESTUS Estos agentes reemplazan su clave de facción en todas sus apariciones en su tarjeta de datos por OPERATIVO INQUISITORIAL (a menos que ya la tengan). No puedes usar ardides y equipo asociados con la clave de facción anterior de un agente DECOMISADO, y no puedes usar las reglas de facción anteriores de un agente DECOMISADO a menos que se especifique en su tarjeta de Requisición Inquisitorial (solo se aplica a esos agentes DECOMISADO). Ten en cuenta que, con su nueva clave de facción, los agentes DECOMISADO pueden interactuar con las reglas de OPERATIVO INQUISITORIAL. Por ejemplo, un agente VOCOOPERADOR DECOMISADO del grupo KORPS DE LA MUERTE reemplazaría su clave KORPS DE LA MUERTE en todas sus apariciones de su tarjeta de datos por OPERATIVO INQUISITORIAL. Esto te permite elegir cualquier otro agente OPERATIVO INQUISITORIAL amigo para su acción única Señal. Sin embargo, la regla de facción Órdenes de Guardia no está permitida, así que su regla adicional Transmitir órdenes se ignoraría. Ahora también sería un agente válido para la acción única Clarividencia del agente MÍSTICO OPERATIVO INQUISITORIAL.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Denunciar",
        t: "Elige un agente enemigo y tira 1D3. En la fase de tiroteo de este punto de inflexión, ese agente enemigo no puede ser activado ni realizar acciones hasta que sea el último agente enemigo en ser activado, o hasta que tu oponente haya completado la activación un número de agentes enemigos igual al resultado del 1D3 (lo que ocurra primero). Este ardid te cuesta 1PM adicional por cada vez anterior que lo hayas usado durante la batalla (es decir, 1PM la primera vez, 2PM la segunda, etc).",
      },
      {
        n: "Escrutinio intenso",
        t: "Cuando vayas a elegir un blanco válido para un agente OPERATIVO INQUISITORIAL amigo, los agentes enemigos a 4\" o menos de él no pueden estar a cubierto (en lugar de a 2\" o menos). Esto puede permitir que el agente sea tomado como blanco (suponiendo que sea visible), pero no le niega la salvación por cobertura de la que disponga, a menos que el agente OPERATIVO INQUISITORIAL amigo esté a 2\" o menos, como es habitual.",
      },
      {
        n: "La presa",
        t: "Elige un agente enemigo para que sea tu presa durante el punto de inflexión. Siempre que un agente OPERATIVO INQUISITORIAL dispare, combata o contraataque contra tu presa, las armas de ese agente amigo tienen la regla de arma Incesante. Cuando tu presa quede incapacitada, puedes elegir un nuevo agente enemigo como tu presa (y puedes seguir haciéndolo durante este punto de inflexión).",
      },
      {
        n: "Jurisdicción irrefutable",
        t: "Siempre que un agente dispare contra un agente OPERATIVO INQUISITORIAL amigo que esté a 3\" o menos de un marcador de objetivo, puedes repetir uno de tus dados de defensa. Si ese agente amigo disputa ese marcador, puedes en su lugar repetir cualquiera de tus dados de defensa que tengan un resultado concreto (p. ej., resultados de 2).",
      },
    ],
    f: [
      {
        n: "Autoridad absoluta",
        t: "Usa este ardid de tiroteo durante la batalla, cuando un oponente use un ardid de estrategia o de tiroteo (excepto Repetición de mando o uno que cueste 0PM). Su ardid no se usa, recupera el PM gastado en él y no podrá usar ese ardid de nuevo en este punto de inflexión. Este ardid no puede usarse para parar un mismo ardid más de una vez por batalla. Este ardid cuesta 1 PM adicional si el ardid del oponente es un ardid de estrategia.",
      },
      {
        n: "Persecución incansable",
        t: "Usa este ardid de tiroteo cuando un agente enemigo a 2\" o menos de un agente OPERATIVO INQUISITORIAL amigo apostado realice una acción en la que se mueva. Después de que se mueva, ese agente OPERATIVO INQUISITORIAL amigo puede o bien realizar una acción libre de Reposicionarse, pero terminando ese movimiento a 2\" o menos de ese agente enemigo, o bien una acción libre de Cargar, pero debe terminar ese movimiento en la zona de control de ese agente enemigo. Si ninguna de las dos es posible, ese agente amigo no puede realizar esas acciones, este ardid no se usa y el PM gastado en él se recupera.",
      },
      {
        n: "La voluntad del Emperador",
        t: "Usa este ardid de tiroteo al activar un agente OPERATIVO INQUISITORIAL amigo. Hasta el final de su activación, puedes ignorar cualquier cambio a los atributos de este agente (incluyendo a los atributos de sus armas).",
      },
      {
        n: "Presencia intimidatoria",
        t: "Usa este ardid de tiroteo cuando un agente enemigo a 3\" o menos de un agente OPERATIVO INQUISITORIAL amigo y visible para él, o a 6\" o menos de un agente MÍSTICO amigo y visible para él, realiza una acción de Recoger marcador o una acción de misión (excepto Operar portillo). Tu oponente debe gastar 1PA adicional para que ese agente enemigo realice la acción (si no puede o decide no hacerlo, los PA gastados se recuperan).",
      },
    ],
  },
  eq: [
    {
      n: "Sello inquisitorial",
      t: "Una vez por batalla, cuando se activa un agente OPERATIVO INQUISITORIAL amigo, si has usado el ardid estratégico La presa durante este punto de inflexión, puedes usar esta regla. Si lo haces, puedes elegir un nuevo agente enemigo para que sea tu presa hasta el final del punto de inflexión.",
    },
    {
      n: "Filodagas",
      t: "Los agentes OPERATIVO INQUISITORIAL amigos tienen la siguiente arma de combate. Siempre que la use una agente HERMANA DEL SILENCIO amiga, suma 1 a su atributo Ataques.\nATQ IMP DAÑO\n▸ Filodaga — ATQ 3 · IMP 4+ · DAÑO 3/4",
    },
    {
      n: "Monos blindados",
      t: "Siempre que un agente dispare contra un agente OPERATIVO INQUISITORIAL amigo (salvo bibliocráneo) que tenga un atributo Salvación de 5+, puedes guardar uno de tus dados de defensa con un resultado de 4 como un éxito normal.",
    },
    { n: "Servocráneo", t: "Una vez por batalla, un agente OPERATIVO INQUISITORIAL amigo puede realizar una acción de misión por 1 PA menos." },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Agente interrogador, regla tomos inquisitoriales",
          t: "Cambia la parte relevante del segundo punto a: \"[…], resta 1 al atributo Ataque de las armas de combate de ese agente enemigo (hasta un mínimo de 2)\".",
        },
        {
          s: "Ardides de tiroteo, autoridad absoluta",
          t: "Frase adicional: \"Este ardid cuesta 1 PM adicional si el ardid del oponente es un ardid de estrategia\".",
        },
        {
          s: "Selección de comando",
          t: "Añade este texto al final del párrafo de restricciones del comando: “Tu comando (incluyendo todo agente DECOMISADO) no puede incluir más de 1 arma con la regla de arma Penetración 2, y no puede incluir más de 3 armas con la regla de arma Penetración X (salvo Críticos de penetración X) combinadas.”",
        },
        {
          s: "Agente autosabio, regla escriba",
          t: "Cambiar la parte relevante a: “Cada vez, después de la primera, que tu oponente use cada ardid durante la batalla (salvo Repetición de mando), si este agente está en la zona de aniquilación, obtienes 1PM […]”",
        },
        {
          s: "Operativo arcanosorcista, acción coaccionar",
          t: "Cambiar la parte relevante del efecto a: “[...] (salvo una regla de arma o una regla que indica que se ignora a efectos de las operaciones de asesinato/eliminación)”.",
        },
        {
          s: "Agente interrogador, regla tomos inquisitoriales",
          t: "Cambia el primer párrafo por: “GAMBITO ESTRATÉGICO si este agente está en la zona de aniquilación y/o cuando este agente se active. Elige 1 de las siguientes reglas de TOMOS INQUISITORIALES para que la tenga este agente, y otra para otro agente OPERATIVO INQUISITO- RIAL amigo que sea BIBLIOCRÁNEO. No pueden ser la misma, e ignora la regla que no elegiste para cada agente): […]\" Cambia la parte relevante de la regla Acusación a: “Siempre que un agente OPERATIVO INQUISITORIAL amigo dispare, combata, o contraataque contra un agente enemigo a 2\" o menos de algún agente amigo con esta regla, [...]” Cambia la parte relevante de la regla Santificación a: “Siempre que un agente enemigo dispare a, combata con, o contraataque contra un agente OPERATIVO INQUISITORIAL amigo a 2\" o menos de algún agente amigo con esta regla, [...]”",
        },
        {
          s: "Agente místico, acción adivinación",
          t: "Borra la segunda frase de la condición: “Este agente puede realizar esta acción dos veces durante su activación, pero debes elegir efectos diferentes si lo hace”.",
        },
        {
          s: "Agente pistolero, acción ráfaga con pistolas",
          t: "Cambia la condición a: “Este agente no puede realizar esta acción mientras tenga una orden de Ocultarse, o durante una activación en la que realizó la acción de Disparar (o viceversa).”",
        },
        { s: "Agente buscainfieles, arma eviscerador", t: "Cambia su atributo Impactar a “4+”." },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente vástago tempestus médico, regla ¡sanitario!",
          t: "Cambia a: “La primera vez durante cada punto de inflexión que otro agente OPERATIVO INQUISITORIAL amigo vaya a resultar incapacitado mientras era visible para este agente y estaba a 3\" o menos de él, puedes usar esta regla siempre que ni este ni ese agente estén en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede entonces realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Resta 1 a los atributos LPA de este y de ese agente hasta el final de sus próximas activaciones respectivamente, y si esta regla fue usada durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario”.",
        },
        {
          s: "Agente bibliocráneo, regla máquina",
          t: "Cambia el punto final a: “Siempre que este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.”",
        },
        {
          s: "Agente tomocráneo, regla prescindible",
          t: "Cambia las partes relevantes de la segunda frase por: “También se ignora para condiciones de victoria y puntuar PV si esto requiere que agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos […]\"",
        },
        {
          s: "Agente tomocráneo, regla tomo consagrado",
          t: "Borra el segundo párrafo “La primera vez que este agente quede incapacitado durante la batalla, puedes desplegarlo de nuevo en la zona de control de un agente INTERROGADOR amigo en un lugar en que pueda colocarse, y elegir una regla TOMO INQUISITORIAL para asignársela. Si lo haces, ese agente INTERROGADOR no podrá tener una regla TOMO INQUISITORIAL durante el resto de la batalla (aunque puede continuar cambiando la de este agente de forma normal)”.",
        },
        {
          s: "Ardides de estrategia, denunciar",
          t: "Cambia la parte relevante de la segunda frase por: \"[…], o hasta que tu oponente haya completado la activación de un número de agentes enemigos igual al resultado del 1D3 (lo que ocurra antes)\".",
        },
        {
          s: "Ardides de tiroteo, presencia intimidatoria",
          t: "Cambia la parte relevante de la primera frase por: \"[…] realiza la acción de Recoger marcador o una acción de misión (salvo Abrir brecha y Operar portillo)\".",
        },
        {
          s: "Equipo de facción, monos blindados",
          t: "Cambiar la parte relevante a: “Siempre que un agente dispare a un agente OPERATIVO INQUISITORIAL amigo (salvo BIBLIOCRÁNEO) que tenga un atributo Salvación de 5+, […]”",
        },
        { s: "Equipo de facción, servocráneo", t: "Cambiar la parte relevante a: “Una vez por batalla, […]”" },
      ],
    },
  ],
  roster: {
    archetypes: ["Seguridad", "Reconocimiento"],
    required: [{ type: "INTERROGADOR", count: 1 }, { type: "BIBLIOCRÁNEO", count: 1 }],
    pool: {
      slots: 10,
      note: "5 operativos y otros 5 operativos o agentes DECOMISADO de un solo grupo de la Requisición inquisitorial. Cada agente solo una vez (dos Servidores de ataque con opciones distintas si no hay decomisados). Máx. 3 armas con Penetración (solo una con Penetración 2). Aquí solo están los grupos cuyas fichas trae este PDF (Hermanas del Silencio y Vástagos Tempestus); los de Korps, Exacción, Abordadores y Kasrkin usan las fichas de sus propios comandos.",
      entries: [
        { type: "AUTOSABIO", max: 1, section: "Operativos" },
        { type: "BUSCAINFIELES", max: 1, section: "Operativos" },
        { type: "VETERANO DE MUNDO LETAL", max: 1, section: "Operativos" },
        { type: "ILUMINADOR", max: 1, section: "Operativos" },
        { type: "ARCANOSORCISTA", max: 1, section: "Operativos" },
        { type: "MÍSTICO", max: 1, section: "Operativos" },
        { type: "LEGIONARIO PENAL", max: 1, section: "Operativos" },
        { type: "PISTOLERO", max: 1, section: "Operativos" },
        { type: "SERVIDOR DE ATAQUE", max: 1, key: "sa-bolter", label: "Servidor de ataque · bólter pesado", section: "Operativos" },
        { type: "SERVIDOR DE ATAQUE", max: 1, key: "sa-fusion", label: "Servidor de ataque · cañón de fusión", section: "Operativos" },
        { type: "SERVIDOR DE ATAQUE", max: 1, key: "sa-plasma", label: "Servidor de ataque · cañón de plasma", section: "Operativos" },
        { type: "HERMANA DEL SILENCIO PERSEGUIDORA", max: null, section: "Decomisados (un solo grupo)" },
        { type: "HERMANA DEL SILENCIO ACECHADORA", max: null, section: "Decomisados (un solo grupo)" },
        { type: "HERMANA DEL SILENCIO BUSCABRUJAS", max: null, section: "Decomisados (un solo grupo)" },
        { type: "VÁSTAGO TEMPESTUS TIRADOR", max: null, section: "Decomisados (un solo grupo)" },
        { type: "VÁSTAGO TEMPESTUS MÉDICO", max: 1, section: "Decomisados (un solo grupo)" },
        { type: "VÁSTAGO TEMPESTUS SOLDADO", max: null, section: "Decomisados (un solo grupo)" },
        { type: "VÁSTAGO TEMPESTUS VOCOOPERADOR", max: 1, section: "Decomisados (un solo grupo)" },
      ],
    },
    constraints: [
      {
        types: ["SERVIDOR DE ATAQUE"],
        max: 2,
        label: "Máx. 2 Servidores",
        msg: "Solo puedes incluir hasta dos Servidores de ataque (con opciones distintas).",
      },
      {
        types: [
          "HERMANA DEL SILENCIO PERSEGUIDORA",
          "HERMANA DEL SILENCIO ACECHADORA",
          "HERMANA DEL SILENCIO BUSCABRUJAS",
          "VÁSTAGO TEMPESTUS TIRADOR",
          "VÁSTAGO TEMPESTUS MÉDICO",
          "VÁSTAGO TEMPESTUS SOLDADO",
          "VÁSTAGO TEMPESTUS VOCOOPERADOR",
        ],
        max: 5,
        label: "Máx. 5 decomisados",
        msg: "Solo puedes incluir hasta cinco agentes DECOMISADO.",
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

// ============================================================
//  data/circulo-canoptico.js — Círculo Canóptico
//  Generado desde el PDF oficial: Canoptek Circle (oct. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['circulo-canoptico'] = {
  id: "circulo-canoptico",
  name: "Círculo Canóptico",
  subfaction: "Necrones",
  icon: "🦂",
  img: "imagenes/circulo-canoptico.webp",
  desc: "Un Geomante necrón y sus constructos canópticos, que tejen matrices de nodos de obeliscos.",
  tags: ["Necrones", "Reconocimiento", "Seguridad"],
  version: "Octubre 2026",
  source: "Canoptek Circle (oct. 2026)",
  ops: [
    {
      id: "geomante",
      name: "Geomante",
      type: "GEOMANTE",
      img: "imagenes/circulo-canoptico-img/geomante.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["CÍRCULO CANÓPTICO", "NECRÓN", "LÍDER", "CRIPTECNÓLOGO", "GEOMANTE"],
      w: [
        { n: "Tembloarcha (partemateria)", a: 4, i: "3+", d: "4/5", r: ["Penetración 1", "Críticos de penetración 2"] },
        { n: "Tembloarcha (seísmo)", a: 5, i: "3+", d: "1/2", r: ["Área 2\"", "Buscadora (Ligero)", "Aturdir"] },
        { n: "Tembloarcha (barrido)", a: 4, i: "4+", d: "4/5", r: ["Severa", "Choque", "Aturdir"] },
      ],
      ru: [
        {
          n: "Control de Nodo de obeliscos",
          t: "Siempre que este agente fuera a llevar a cabo una acción de misión (salvo Recoger marcador o Recuperar, Operaciones Aprobadas 2025), si dicha acción requiere que este agente controle un marcador de objetivo, en su lugar puedes determinar el control desde uno de tus marcadores de NODO DE OBELISCOS (ver la regla de facción Matriz de Nodos de obeliscos). Siempre que este agente vaya a realizar la acción Operar portillo, en su lugar puedes abrir o cerrar ACCIONES DE GEOMANTE",
        },
        {
          n: "Perturbación Geomántica (1PA)",
          t: "Elige un punto en un elemento de terreno; ese punto debe encontrarse a 8\" o menos de este agente y ser visible para él. Tira por separado 2D6 por cada agente a 2\" o menos de ese punto. Si el resultado es mayor que las heridas restantes de ese agente, inflígele una cantidad de daño igual a la diferencia. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o si tiene una orden de ocultarse. ACCIONES DE GEOMANTE",
          isAct: true,
        },
        {
          n: "Brecha Molecular (1PA)",
          t: "APOYO. Elige un agente CÍRCULO CANÓPTICO a 6\" o menos de este agente y visible para él. Como alternativa, puedes elegir un agente CÍRCULO CANÓPTICO amigo que sea visible para este agente y se encuentre dentro de tu MATRIZ DE NODOS DE OBELISCOS (APOYO no se aplica a esta selección). LAS ACCIONES DEL GEOMANTE SE PRESENTAN EN SUS PROPIAS TARJETAS. una escotilla cuyo punto de acceso se encuentre a 1\" o menos de uno de tus marcadores de NODO DE OBELISCOS. Ten en cuenta aún así deberás cumplir las condiciones de la acción Operar portillo.",
          isAct: true,
        },
        {
          n: "Control Canóptico (1PA)",
          t: "APOYO. Elige un agente CANÓPTICO CÍRCULO CANÓPTICO amigo a 6\" o menos de este agente y visible para él. Como alternativa, puedes elegir un agente CANÓPTICO CÍRCULO CANÓPTICO amigo que sea visible para este agente y se encuentre en tu MATRIZ DE NODOS DE OBELISCOS (APOYO no se aplica a esta selección). El agente elegido puede realizar de inmediato una acción libre de 1PA; durante esa acción, no puede moverse más de 2\" ni ser retirado y desplegado de nuevo a más de 2\". Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o como reacción. La próxima vez que este agente realice una acción en la que se mueva, no lo muevas. En su lugar, retíralo de la zona de aniquilación y vuelve a desplegarlo completamente a una distancia de su ubicación original igual o menor que su atributo Movimiento (o a 3” o menos si la acción era de Correr) en horizontal (en una zona de aniquilación que utilice las reglas de combate cerrado, como por ejemplo Zona de aniquilación: Mundo Necrópolis, esta distancia puede medirse por encima y a través de terreno de Muro y el agente puede ser desplegado en el otro lado). Ten en cuenta que el agente no gana distancia adicional al realizar la acción de Cargar. Debe ser desplegado en una ubicación en la que pueda ser colocado y, a menos que la acción fuera de Cargar, no puede desplegarse dentro de la zona de control de un agente enemigo. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "acelerador",
      name: "Acelerador Macrocito Canóptico",
      type: "ACELERADOR",
      img: "imagenes/circulo-canoptico-img/acelerador-macrocito-canoptico.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 7 },
      kw: ["CÍRCULO CANÓPTICO", "NECRÓN", "CANÓPTICO", "MACROCITO", "ACELERADOR"],
      w: [
        { n: "Chispazo", a: 4, i: "4+", d: "2/3", r: ["Alcance 4\"", "Penetración 1"] },
        { n: "Garras y chispazo", a: 3, i: "4+", d: "3/4", r: ["Letal 5+", "Aturdir"] },
      ],
      ru: [
        {
          n: "Sobrecarga (1PA)",
          t: "Elige un agente CANÓPTICO CÍRCULO CANÓPTICO a 3\" o menos de este agente y visible para él. Como alternativa, si este agente se encuentra en tu MATRIZ DE NODOS DE OBELISCOS, puedes elegir a otro agente CANÓPTICO CÍRCULO CANÓPTICO amigo en tu MATRIZ DE NODOS DE OBELISCOS. Hasta el final de la siguiente activación del agente elegido, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Sobrecarga Craneal (1PA)",
          t: "Elige un agente enemigo a 3\" o menos de este agente y visible para él. Como alternativa, si este agente se encuentra en tu MATRIZ DE NODOS DE OBELISCOS, puedes elegir un agente enemigo en tu MATRIZ DE NODOS DE OBELISCOS. Hasta el final de la siguiente activación de ese agente enemigo, resta 1 a su atributo LPA. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "reanimador",
      name: "Reanimador Macrocito Canóptico",
      type: "REANIMADOR",
      img: "imagenes/circulo-canoptico-img/reanimador-macrocito-canoptico.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 7 },
      kw: ["CÍRCULO CANÓPTICO", "NECRÓN", "CANÓPTICO", "MACROCITO", "REANIMADOR"],
      w: [{ n: "Rayo atomizador", a: 4, i: "4+", d: "3/4", r: ["Alcance 6\"", "Letal 5+"] }, { n: "Garras y cola", a: 4, i: "4+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Reanimar",
          t: "Una vez por punto de inflexión, cuando otro agente CÍRCULO CANÓPTICO amigo vaya a quedar incapacitado, si está a 6\" o menos de este agente y visible para él, o si este agente y ese otro agente amigo están en tu MATRIZ DE NODOS DE OBELISCOS, puedes usar esta regla, siempre que ni este ni ese agente estén en la zona de control de un agente enemigo. Si lo haces, ese otro agente amigo no resulta incapacitado, le queda 1 herida restante y no puede quedar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede realizar de inmediato una acción libre de Correr, pero debe terminar esa acción en la zona de control de este agente o dentro de tu MATRIZ DE NODOS DE OBELISCOS. Resta 1 a los atributos LPA de este agente y ese otro agente hasta el final de sus siguientes activaciones respectivas, y si esta regla se usó durante la activación de ese agente amigo, dicha activación termina. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente sería un blanco primario o secundario.",
        },
        {
          n: "Haz de Nanoescarabajos (1PA)",
          t: "Elige un agente CÍRCULO CANÓPTICO a 6\" o menos de este agente y visible para él. Como alternativa, si este agente se encuentra en tu MATRIZ DE NODOS DE OBELISCOS, puedes elegir otro agente CÍRCULO CANÓPTICO amigo distinto en tu MATRIZ DE NODOS DE OBELISCOS. El agente elegido recupera hasta 3D3 heridas perdidas. No puede ser un agente sobre el que se haya usado la regla Reanimar durante este punto de inflexión. Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo, ni más de 1 vez por punto de inflexión.",
          isAct: true,
        },
      ],
    },
    {
      id: "combatiente",
      name: "Combatiente Macrocito Canóptico",
      type: "COMBATIENTE",
      img: "imagenes/circulo-canoptico-img/combatiente-macrocito-canoptico.webp",
      s: { lpa: 2, mov: "7\"", salv: "4+", h: 7 },
      kw: ["CÍRCULO CANÓPTICO", "NECRÓN", "CANÓPTICO", "MACROCITO", "COMBATIENTE"],
      w: [
        { n: "Escalpelo gauss", a: 4, i: "4+", d: "2/3", r: ["Penetración 1"] },
        { n: "Lanzapartículas tesla (concentrado)", a: 4, i: "4+", d: "2/3", r: [] },
        { n: "Lanzapartículas tesla (relámpago viviente)", a: 4, i: "4+", d: "2/3", r: ["Área 2\""] },
        { n: "Garras y cola", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Defensa agresiva",
          t: "Si este agente resulta incapacitado por un agente enemigo que está a 2\" o menos, tira 1D3 antes de retirar este agente de la zona de aniquilación: con 2+, inflige a ese agente enemigo una cantidad de daño igual al resultado.",
        },
        {
          n: "Constructo prescindible",
          t: "Este agente se ignora para las operaciones de asesinato/eliminación de tu oponente (al quedar incapacitado, y al determinar tu número inicial de agentes). También se ignora para condiciones de victoria y para obtener PV que requieran (en ambos casos) que agentes “escapen”, “sobrevivan” o sean incapacitados por agentes enemigos (si escapa/sobrevive/es incapacitado, al determinar cuántos agentes deben escapar/sobrevivir/ser incapacitados, etc.).",
        },
        {
          n: "Escabullirse incesantemente",
          t: "Como GAMBITO ESTRATÉGICO en cada punto de inflexión tras el primero, si tienes menos de tres agentes COMBATIENTECÍRCULO CANÓPTICO amigos no incapacitados, puedes desplegar en tu zona de descenso a otro más apostado y con una orden de ocultarse (puedes elegir sus opciones de armas de manera normal).",
        },
      ],
    },
    {
      id: "trepatumbas",
      name: "Trepatumbas Canóptico",
      type: "TREPATUMBAS",
      img: "imagenes/circulo-canoptico-img/trepatumbas-canoptico.webp",
      s: { lpa: 2, mov: "5\"", salv: "3+", h: 18 },
      kw: ["CÍRCULO CANÓPTICO", "NECRÓN", "CANÓPTICO", "TREPATUMBAS"],
      w: [
        { n: "Aislador transdimensional", a: 5, i: "4+", d: "5/6", r: ["Destierro dimensional*"] },
        { n: "Segador gauss doble (concentrado)", a: 5, i: "4+", d: "4/5", r: ["Penetración 1", "Severa"] },
        { n: "Segador gauss doble (barrido)", a: 4, i: "4+", d: "4/5", r: ["Penetración 1", "Severa", "Ráfaga 1\""] },
        { n: "Garras", a: 4, i: "4+", d: "4/4", r: [] },
      ],
      ru: [
        {
          n: "Destierro dimensional",
          t: "Después de que este agente use su arma, si has infligido daño o guardado uno o más éxitos críticos, tira 2D6: con un resultado mayor que las heridas restantes del blanco, dicho blanco queda incapacitado (esto tiene preferencia frente a reglas que impiden quedar incapacitado, como ¡Sanitario!, o Furia asesina de EXPOLIAGORES IMPÍOS ) y, si iba a hacerlo, tu oponente no puede poner marcadores de reanimación (CÍRCULO DE HIEROTECNÓLOGOS ) para ese agente. Esta regla no tiene efecto si el blanco es un agente NÉMESIS o un ANJ TERROR ROJO.",
        },
        {
          n: "Centinela armado",
          t: "Cuando tu oponente elige un blanco válido, si este agente tiene una orden de ocultarse, no puede usar terreno ligero como cobertura. Esto puede permitir que el agente sea tomado como blanco (suponiendo que sea visible), pero no le niega la salvación por cobertura de la que disponga.",
        },
        {
          n: "Firmeza",
          t: "Al determinar el control de un marcador, puedes considerar que este agente tiene un atributo LPA de 3. Si lo haces, esto tiene preferencia sobre todas las demás reglas, lo que significa que cualquier cambio a su atributo LPA se ignora.",
        },
      ],
    },
  ],
  fr: {
    name: "Matriz de nodos de obeliscos",
    type: "REGLA DE FACCIÓN",
    text: "Como GAMBITO ESTRATÉGICO en el primer punto de inflexión, coloca tus tres marcadores de NODO DE OBE- LISCOS completamente dentro de tu territorio. Como GAMBITO ESTRATÉGICO en cada punto de inflexión tras el primero, puedes mover cada uno de tus marcadores NODO DE OBELISCOS hasta 3\" en horizontal. Tus marcadores de NODO DE OBELISCOS controlan otros marcadores a 1\" o menos de ellos que no estén disputados por agentes enemigos (para este propósito, trata tus marcadores de NODO DE OBELISCOS como agentes amigos). Si más de un jugador fuera a usar sus marcadores de NODO DE OBELISCOS para controlar el mismo marcador, ningún marcador de NODO DE OBELISCOS lo controla.",
    orders: [],
  },
  frs: [
    {
      name: "Matriz de nodos de obeliscos",
      text: "Como GAMBITO ESTRATÉGICO en el primer punto de inflexión, coloca tus tres marcadores de NODO DE OBE- LISCOS completamente dentro de tu territorio. Como GAMBITO ESTRATÉGICO en cada punto de inflexión tras el primero, puedes mover cada uno de tus marcadores NODO DE OBELISCOS hasta 3\" en horizontal. Tus marcadores de NODO DE OBELISCOS controlan otros marcadores a 1\" o menos de ellos que no estén disputados por agentes enemigos (para este propósito, trata tus marcadores de NODO DE OBELISCOS como agentes amigos). Si más de un jugador fuera a usar sus marcadores de NODO DE OBELISCOS para controlar el mismo marcador, ningún marcador de NODO DE OBELISCOS lo controla.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Repulsión criptogravítica",
        t: "Una vez por acción, la primera vez que un agente enemigo fuera a moverse dentro de tu MATRIZ DE NODOS DE OBELISCOS, la distancia se trata como 1\" adicional. Ten en cuenta que esto significa que si un agente enemigo no tiene suficiente distancia de movimiento (es decir, si está al final de su movimiento), ese agente no puede moverse dentro de tu MATRIZ DE NODOS DE OBELISCOS.",
      },
      {
        n: "Drenaalmas",
        t: "Siempre que un agente enemigo se encuentre dentro de tu MATRIZ DE NODOS DE OBELISCOS, o siempre que combata o contraataque contra un agente CÍRCULO CANÓPTICO amigo que se encuentre dentro de tu MATRIZ DE NODOS DE OBELISCOS, resta 1 a ambos atributos de Daño de las armas de combate de ese agente enemigo (hasta un mínimo de 2), hasta el final de la activación/reacción. Ten en cuenta que esto significa que si el agente enemigo se mueve a través de tu MATRIZ DE NODOS DE OBELISCOS, aplica este cambio al final de esa acción de movimiento y hasta el final de la activación/ reacción.",
      },
      {
        n: "Hiperescudos",
        t: "Siempre que un agente dispare contra un agente CÍRCULO CANÓPTICO, si tu MATRIZ DE NODOS DE OBELISCOS está interpuesta, o si ese agente amigo se encuentra en tu MATRIZ DE NODOS DE OBELISCOS, puedes repetir tus dados de defensa de un mismo resultado (p.ej., todos los dados con un resultado de 2).",
      },
      {
        n: "Amplificación transdinámica",
        t: "Cuando un agente CÍRCULO CANÓPTICO amigo dispare, si tu MATRIZ DE NODOS DE OBELISCOS está interpuesta, o si el blanco se enuentra en tu MATRIZ DE NODOS DE OBELISCOS, las armas de ese agente amigo tiene la regla de armas Incesante.",
      },
    ],
    f: [
      {
        n: "Respuesta nodal",
        t: "Usa este ardid de tiroteo durante la activación de un agente CÍRCULO CANÓPTICO amigo, antes o después de que realice una acción. Puedes o bien cambiar uno de los ardides de estrategia que has usado durante este punto de inflexión (pagando solo los PM adicionales, si ese ardid cuesta más), o bien usar ahora un ardid de estrategia (pagando su coste en PM de manera normal).",
      },
      {
        n: "Esclavo para el sacrificio",
        t: "Usa este ardid de tiroteo cuando un agente GEOMANTE CÍRCULO CANÓPTICO amigo sea elegido para combatir contra él durante una acción de Combatir o como blanco válido de una acción de Disparar. Elige 1 agente CANÓPTICO CÍRCULO CANÓPTICO distinto a 3\" o menos de ese primer agente amigo y visible para él, para combatir contra él o para que se convierta en el blanco, según sea apropiado (aunque normalmente no fuera válido para ello). Si la acción era de Combatir se considerará que ese otro agente se encuentra en la zona de control del agente que combate mientras dure esa acción. Este ardid no tiene efecto si es una acción de Disparar y el arma a distancia tiene las reglas de armas Área o Ráfaga.",
      },
      {
        n: "Estallido de escudos",
        t: "Usa este ardid de tiroteo cuando un dado de ataque inflija Daño normal a un agente CÍRCULO CANÓPTICO amigo. Si tu MATRIZ DE NODOS DE OBELISCOS está interpuesta, o ese agente amigo se encuentra dentro de tu MATRIZ DE NODOS DE OBELISCOS, ignora ese daño infligido. Ten en cuenta que tu oponente determina la interposición (es decir, a partir de qué punto de la peana de su agente traza las líneas de visión).",
      },
      {
        n: "Animar nodos de obeliscos",
        t: "Usa este ardid de tiroteo cuando sea tu turno de activar o reaccionar con un agente amigo. En su lugar, mueve cualquier número de tus marcadores de NODO DE OBELISCOS. Pueden moverse hasta 6\" combinados, y las distancias siempre se redondean hacia la pulgada más cercana (así pues, si mueves un marcador 1,5\", se trata como si lo hubieses movido 2\"). P. ej., puedes mover un marcador 6\", tres marcadores 1\" cada uno, o cualquier combinación que no exceda los 6\" en total. También puedes moverlos todos 0\" (ignorando esa activación, a efectos prácticos). En cualquier caso, tu oponente se activa de manera normal tras esto.",
      },
    ],
  },
  eq: [
    { n: "Ataud de nanoescarabajos", t: "Siempre que un agente CÍRCULO CANÓPTICO amigo se active, recupera hasta 1D3 heridas perdidas." },
    {
      n: "Cambiafases",
      t: "Una vez por punto de inflexión, cuando un agente dispare contra un agente GEOMANTE CÍRCULO CANÓPTICO amigo, al inicio del paso de Tirar dados de defensa puedes usar esta regla. Si lo haces, hasta el final de esa secuencia empeora en 1 la x de la regla de armas Penetración (si la hay). Eso significa que Penetración 1 se ignoraría.",
    },
    {
      n: "Manipulador de matriz",
      t: "Una vez por batalla, durante la activación o reacción de un agente CÍRCULO CANÓPTICO amigo, puedes usar esta regla. Si lo haces, hasta el final de esa activación/reación, un agente GEOMANTE CÍRCULO CANÓPTICO amigo se trata como si fuera tu cuarto marcador de NODO DE OBELISCOS.",
    },
    {
      n: "Nodos de obeliscos despiertos",
      t: "Tras revelar esta opción de equipo, tira 1D3. Durante la batalla, por 0 PM puedes usar el ardid de tiroteo Animar Nodos de obeliscos tantas veces como el resultado de la tirada.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Octubre 2026",
      ee: [
        {
          s: "Agente trepatumbas. regla de armas destierro dimensional",
          t: "Cambia la parte relevante de la primera frase por: \"Después de que este agente use su arma, si has infligido daño o has guardado uno o más éxitos críticos, y el blanco no está incapacitado, tira 2D6: […]\"",
        },
        {
          s: "Reglas de facción, matriz de nodos de obeliscos",
          t: "Cambia la segunda frase del primer párrafo por: \"Como GAMBITO ESTRATÉGICO cada punto de inflexión después del primero, puedes mover cada uno de tus marcadores NODO DE OBELISCOS hasta 3\" horizontalmente\". Cambia el primer punto a: \"Las armas de esta tarjeta de datos tienen la regla de armas Certera 1\". Cambia el segundo punto a: “Suma 1 a su atributo LPA (hasta un máximo de 3)”.",
        },
        {
          s: "Ardides de tiroteo, esclavo para el sacrificio",
          t: "Cambia la parte relevante de la segunda frase por: \"Elige otro agente CÍRCULO CANÓPTICO CANÓPTICO amigo […]\" Añade este texto al final del primer párrafo: “Si es la acción de Disparar, ese otro agente solo está a cubierto u ofuscado si el blanco original lo estaba.”",
        },
        {
          s: "Ardides de tiroteo, animar nodos de obeliscos",
          t: "Cambia la parte relevante de la tercera frase por: \"Pueden mover hasta 6\" combinados horizontalmente […]\"",
        },
        { s: "Agente geomante, perfil de arma tembloarcha (seísmo)", t: "Cambia su atributo Atq a “5”. Cambia el atributo Daño a “1/2”." },
        {
          s: "Agente geomante, regla control de nodo de obeliscos",
          t: "Cambia la parte relevante de la primera frase por: \"Siempre que este agente fuera a llevar a cabo una acción de misión (salvo Recoger marcador o Recuperar, Operaciones Aprobadas 2025), si dicha acción requiere que este agente […]\"",
        },
        {
          s: "Agente geomante, acción control canóptico",
          t: "Cambia la parte relevante de la última frase del efecto por: “[…] durante esa acción, no puede mover más de 2\", o debe desplegar completamente a 2\" o menos si es retirado y desplegado de nuevo”. Cambia la condición a: “Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o como reacción”.",
        },
        {
          s: "Agente reanimador macrocito, acción haz de nanoescarabajos",
          t: "Cambia la condición a: “Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo, ni más de una vez por punto de inflexión”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente reanimador macrocito, regla reanimar",
          t: "Cambia a: \"Una vez por punto de inflexión, cuando otro un agente CÍR- CULO CANÓPTICO amigo vaya a resultar incapacitado, si ese agente está a 6\" o menos de este agente y es visible para él, o si ambos agentes están dentro de tu MATRIZ DE NODOS DE OBE- LISCOS, puedes usar esta regla siempre que ninguno de los dos agentes esté en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede entonces realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente o en tu MATRIZ DE NODOS DE OBELISCOS. Resta 1 a los atributos LPA de los dos agente hasta el final de sus próximas activaciones respectivamente, y si esta regla se usó durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario”.",
        },
        { s: "Agente trepatumbas", t: "Cambia su atributo Heridas a “18”." },
        {
          s: "Agente trepatumbas, regla de arma destierro dimensio- nal",
          t: "Cambiar la parte relevante a: \"[…]: si el resultado es mayor que el número de heridas restantes del blanco, el blanco resulta incapacitado (teniendo esto prioridad frente a reglas que impiden quedar incapacitado como ¡Sanitario! o Furia de los EXPOLIAGORES IMPÍOS ) y tu oponente no puede colocar un marcador de reanimación (CÍRCULO DE HIEROTECNÓLOGOS ) para ese agente, si es que es el caso\". \"Esta regla no tiene efecto si el blanco es un agente NÉMESIS o un ANJ TERROR ROJO.\"",
        },
        {
          s: "Agente combatiente macrocito, perfiles de arma lanza- partículas tesla (concentrado) y lanzapartículas tesla (relámpago viviente)",
          t: "Cambia su atributo Atq a “4”.",
        },
        {
          s: "Agente combatiente macrocito, reglas constructo prescindible",
          t: "Cambia las partes relevantes de la segunda frase por: “También se ignora para condiciones de victoria y puntuar PV si esto requiere que agentes “escapen”, “sobrevivan” o queden incapacitados por agentes enemigos […]\"",
        },
        {
          s: "Agente combatiente macrocito, regla defensa agresiva",
          t: "Cambiar las partes relevantes a: “[…] con 2+, inflige 1 daño a ese agente enemigo equivalente al resultado”.",
        },
        { s: "Agente combatiente macrocito, arma garras y cola", t: "Cambia su atributo Atq a “3”." },
        { s: "Agente combatiente macrocito, arma escalpelo gauss", t: "Cambia el atributo Daño a “2/3”." },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Seguridad"],
    required: [
      { type: "GEOMANTE", count: 1 },
      {
        type: "TREPATUMBAS",
        count: 1,
        loadouts: [
          { label: "Segador gauss doble; garras", w: [{ n: "Segador gauss doble" }, { n: "Garras" }] },
          { label: "Aislador transdimensional; garras", w: [{ n: "Aislador transdimensional" }, { n: "Garras" }] },
        ],
      },
      {
        type: "TREPATUMBAS",
        count: 1,
        loadouts: [
          { label: "Segador gauss doble; garras", w: [{ n: "Segador gauss doble" }, { n: "Garras" }] },
          { label: "Aislador transdimensional; garras", w: [{ n: "Aislador transdimensional" }, { n: "Garras" }] },
        ],
      },
      { type: "ACELERADOR", count: 1 },
      { type: "REANIMADOR", count: 1 },
      {
        type: "COMBATIENTE",
        count: 1,
        loadouts: [
          { label: "Escalpelo gauss; garras y cola", w: [{ n: "Escalpelo gauss" }, { n: "Garras y cola" }] },
          { label: "Lanzapartículas tesla; garras y cola", w: [{ n: "Lanzapartículas tesla" }, { n: "Garras y cola" }] },
        ],
      },
      {
        type: "COMBATIENTE",
        count: 1,
        loadouts: [
          { label: "Escalpelo gauss; garras y cola", w: [{ n: "Escalpelo gauss" }, { n: "Garras y cola" }] },
          { label: "Lanzapartículas tesla; garras y cola", w: [{ n: "Lanzapartículas tesla" }, { n: "Garras y cola" }] },
        ],
      },
      {
        type: "COMBATIENTE",
        count: 1,
        loadouts: [
          { label: "Escalpelo gauss; garras y cola", w: [{ n: "Escalpelo gauss" }, { n: "Garras y cola" }] },
          { label: "Lanzapartículas tesla; garras y cola", w: [{ n: "Lanzapartículas tesla" }, { n: "Garras y cola" }] },
        ],
      },
    ],
    pool: {
      slots: 0,
      note: "Composición fija: elige el armamento de cada Trepatumbas y Combatiente por separado. Solo un aislador transdimensional.",
      entries: [],
    },
    constraints: [{ match: "aislador", max: 1, label: "Máx. 1 aislador", msg: "Solo puedes incluir un aislador transdimensional." }],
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

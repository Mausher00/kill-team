// ============================================================
//  data/exploradores-lobo.js — Exploradores Lobo
//  Generado desde el PDF oficial: Wolf Scouts (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['exploradores-lobo'] = {
  id: "exploradores-lobo",
  name: "Exploradores Lobo",
  subfaction: "Lobos Espaciales",
  icon: "🐺",
  img: "imagenes/exploradores-lobo.webp",
  desc: "Veteranos solitarios de los Lobos Espaciales que cazan por delante de las manadas junto a un lobo fenrisiano.",
  tags: ["Imperium", "Reconocimiento", "Buscar y destruir"],
  version: "Agosto 2026",
  source: "Wolf Scouts (dic. 2026)",
  ops: [
    {
      id: "jefe-de-manada",
      name: "Jefe de Manada Explorador Lobo",
      type: "JEFE DE MANADA",
      img: "imagenes/exploradores-lobo-img/jefe-de-manada-explorador-lobo.jpg",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 10 },
      kw: ["EXPLORADOR LOBO", "IMPERIUM", "ADEPTUS ASTARTES", "LOBOS ESPACIALES", "JEFE DE MANADA"],
      w: [
        { n: "Arma de energía", a: 5, i: "3+", d: "4/6", r: ["Letal 5+"] },
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
      ],
      ru: [
        {
          n: "Astucia lupina",
          t: "Una vez por batalla, después de desempatar para decidir la iniciativa, si este agente está en la zona de aniquilación, puedes repetir tu D6.",
        },
        {
          n: "Rudo veterano",
          t: "La primera vez que este agente quedaría incapacitado durante la batalla, no queda incapacitado, le queda 1 herida restante y no puede ser incapacitado durante el resto de la acción. Todos los dados de ataque restantes se descartan (incluyendo los tuyos si este agente está combatiendo o contraatacando). No puedes usar el ardid de tiroteo Contraataque para infligir daño como resultado de el ardid de estrategia Luchadores salvajes al final de esa acción.",
        },
      ],
    },
    {
      id: "portacolmillos",
      name: "Portacolmillos Explorador Lobo",
      type: "PORTACOLMILLOS",
      img: "imagenes/exploradores-lobo-img/portacolmillos-explorador-lobo.jpg",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 13 },
      kw: ["EXPLORADOR LOBO", "IMPERIUM", "ADEPTUS ASTARTES", "LOBOS ESPACIALES", "PORTACOLMILLOS"],
      w: [
        { n: "Filopuñal", a: 5, i: "3+", d: "4/5", r: [] },
        { n: "Pistola bólter absolvor", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Críticos de penetración 1"] },
      ],
      ru: [
        {
          n: "Cirugía espiritual",
          t: "Puedes ignorar los cambios a los atributos de los agentes EXPLORADOR LOBO amigos (salvo LOBO FENRISIANO) por estar lesionados (incluyendo los atributos de sus armas). Recuerda que los agentes amigos solo tienen estas reglas si incluyes a este agente en la batalla (incluso si luego resulta incapacitado).",
        },
        {
          n: "Bálsamos Curativos (1PA)",
          t: "Elige un agente EXPLORADOR LOBO amigo en la zona de control de este agente. Ese agente recupera hasta 1D3+3 heridas perdidas. Este agente no puede realizar esta acción si se encuentra en la zona de control de algún agente enemigo, ni más de una vez por punto de inflexión.",
          isAct: true,
        },
      ],
    },
    {
      id: "ojogelido",
      name: "Ojogélido Explorador Lobo",
      type: "OJOGÉLIDO",
      img: "imagenes/exploradores-lobo-img/ojogelido-explorador-lobo.jpg",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 13 },
      kw: ["EXPLORADOR LOBO", "IMPERIUM", "ADEPTUS ASTARTES", "LOBOS ESPACIALES", "OJOGÉLIDO"],
      w: [
        { n: "Carabina bólter instigador", a: 4, i: "3+", d: "3/4", r: ["Críticos de penetración 1", "Silenciosa"] },
        { n: "Filopuñal", a: 4, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Tormenta ejecutora",
          t: "Siempre que este agente esté completamente dentro de tu TORMENTA:\n• Puede realizar la acción de Ponerse en guardia independientemente de la zona de aniquilación (ver reglas de combate cerrado, Reglamento básico de Kill Team).\n• Puede realizar la acción de Ponerse en guardia mientras tiene una orden de ocultarse.",
        },
        {
          n: "Sentidos de Cazador (1PA)",
          t: "Elige 1 de las siguientes reglas de la carabina bólter instigador de este agente. La tendrán hasta el inicio de su siguiente activación:\n• Severa.\n• Saturación, y siempre que este agente dispare con esa arma, los agentes enemigos no pueden estar ofuscados. Este agente no puede realizar esta acción si se encuentra en la zona de control de algún agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador Explorador Lobo",
      type: "TIRADOR",
      img: "imagenes/exploradores-lobo-img/tirador-explorador-lobo.jpg",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 13 },
      kw: ["EXPLORADOR LOBO", "IMPERIUM", "ADEPTUS ASTARTES", "LOBOS ESPACIALES", "TIRADOR"],
      w: [
        { n: "Filopuñal", a: 4, i: "3+", d: "4/5", r: [] },
        { n: "Rifle de plasma (normal)", a: 4, i: "3+", d: "4/6", r: ["Penetración 1"] },
        { n: "Rifle de plasma (sobrecarga)", a: 4, i: "3+", d: "5/6", r: ["Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
      ],
      ru: [
        {
          n: "Furia de la tempestad",
          t: "Siempre que este agente esté completamente dentro de tu TORMENTA:\n• Todos los perfiles de su rifle de plasma tienen la regla de armas Castigadora.\n• Su rifle de plasma (sobrecarga) no tiene la regla de armas Sobrecalentamiento.",
        },
      ],
    },
    {
      id: "cazador",
      name: "Cazador Explorador Lobo",
      type: "CAZADOR",
      img: "imagenes/exploradores-lobo-img/cazador-explorador-lobo.jpg",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 13 },
      kw: ["EXPLORADOR LOBO", "IMPERIUM", "ADEPTUS ASTARTES", "LOBOS ESPACIALES", "CAZADOR"],
      w: [
        { n: "Filopuñal", a: 5, i: "3+", d: "4/5", r: [] },
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
      ],
      ru: [
        {
          n: "Temperamento fiero",
          t: "Siempre que este agente esté completamente dentro de tu TORMENTA, sus armas tienen la regla de armas Severa.",
        },
      ],
    },
    {
      id: "sacerdote-runico-escaldo",
      name: "Sacerdote Rúnico Escaldo Explorador Lobo",
      type: "SACERDOTE RÚNICO ESCALDO",
      img: "imagenes/exploradores-lobo-img/sacerdote-runico-escaldo-explorador-lobo.jpg",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 13 },
      kw: ["EXPLORADOR LOBO", "IMPERIUM", "ADEPTUS ASTARTES", "LOBOS ESPACIALES", "PSÍQUICO", "SACERDOTE RÚNICO ESCALDO"],
      w: [
        { n: "Fauces del Mundo Lobo", a: 4, i: "3+", d: "3/5", r: ["PSÍQUICA", "Área 2”", "Severa"] },
        {
          n: "Golpe de trueno",
          a: 5,
          i: "2+",
          d: "2/2",
          r: ["PSÍQUICA", "Alcance 6”", "Aturdidora", "Buscadora (Ligero)", "Ráfaga 2”", "Saturación"],
        },
        { n: "Pistola bólter", a: 4, i: "3+", d: "3/4", r: ["Alcance 8\""] },
        { n: "Báculo rúnico", a: 5, i: "3+", d: "4/6", r: ["PSÍQUICA", "Choque"] },
      ],
      ru: [
        {
          n: "Lanzar las runas",
          t: "Tras elegir este agente, antes de la batalla, tira tres D6 y déjalos a un lado. Por cada 1-4, puedes usar el ardid de tiroteo Repetición de mando por 0PM una vez durante el punto de inflexión que coincida con el resultado. Si alguno de los resultados es 5-6, ganas 1PM. Por ejemplo, si obtuviste 2, 2, y 5, ganas 1PM y durante el segundo punto de inflexión podrás usar Repetición de mando dos veces por 0PM.",
        },
        {
          n: "Llamar a la Tormenta (1PA)",
          t: "PSÍQUICA. Retira tu marcador de Tormenta de la zona de aniquilación (si lo hay). A continuación, colócalo en la zona de aniquilación. PSÍQUICA. Alternativamente, en lugar de resolver el efecto anterior, elige 1 agente EXPLORADOR LOBO amigo. Hasta el inicio de la siguiente activación de este agente, hasta que resulte incapacitado, o hasta que realice esta acción de nuevo (lo que ocurra antes), siempre que ese agente amigo esté completamente dentro de tu TORMENTA y a más de 3\" del agente activo, estará ofuscado. Este agente no puede realizar esta acción si se encuentra en la zona de control de algún agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "maestro-trampero",
      name: "Maestro Trampero Explorador Lobo",
      type: "MAESTRO TRAMPERO",
      img: "imagenes/exploradores-lobo-img/maestro-trampero-explorador-lobo.jpg",
      s: { lpa: 3, mov: "7\"", salv: "3+", h: 13 },
      kw: ["EXPLORADOR LOBO", "IMPERIUM", "ADEPTUS ASTARTES", "LOBOS ESPACIALES", "MAESTRO TRAMPERO"],
      w: [
        { n: "Filopuñal", a: 5, i: "3+", d: "4/5", r: [] },
        { n: "Pistola de plasma (normal)", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\"", "Penetración 1"] },
        { n: "Pistola de plasma (sobrecarga)", a: 4, i: "3+", d: "4/5", r: ["Alcance 8\"", "Letal 5+", "Penetración 1", "Sobrecalentamiento"] },
      ],
      ru: [
        {
          n: "Mina de disrupción",
          t: "Este agente lleva tu marcador de Mina de disrupción. Puede realizar la acción de Recoger marcador sobre ese marcador, pero ese marcador no puede ser colocado en la zona de control de un agente enemigo (si este agente queda incapacitado mientras lleva el marcador en cuestión y el marcador no puede ser colocado, es retirado junto con este agente).",
        },
        {
          n: "Mina de proximidad",
          t: "La primera vez que tu marcador de Mina de disrupción quede dentro de la zona de control de otro agente, retira ese marcador, resta 1 al atributo LPA de ese agente hasta el final de su siguiente activación, e inflígele 2D3+3 daños (o 1D3+6 si ese marcador está completamente a 6” o menos en horizontal de tu marcador de Tormenta); si no resulta incapacitado, termina su acción (si está realizando una), aunque los efectos de la misma no se hayan completado. Si no puede ser colocado, muévelo la distancia mínima hasta que pueda. Este agente se ignora de cara a esos efectos (no puede activar ese marcador ni sufrir daños debido al mismo).",
        },
      ],
    },
    {
      id: "lobo-fenrisiano",
      name: "Lobo Fenrisiano Explorador Lobo",
      type: "LOBO FENRISIANO",
      img: "imagenes/exploradores-lobo-img/lobo-fenrisiano-explorador-lobo.jpg",
      s: { lpa: 2, mov: "8\"", salv: "5+", h: 9 },
      kw: ["EXPLORADOR LOBO", "IMPERIUM", "ADEPTUS ASTARTES", "LOBOS ESPACIALES", "LOBO FENRISIANO"],
      w: [{ n: "Colmillos", a: 4, i: "3+", d: "4/5", r: ["Desgarradora"] }],
      ru: [
        {
          n: "Depredador instintivo",
          t: "Este agente solo puede realizar las acciones de Cargar, Correr, Retroceder, Combatir, Ponerse en guardia y Reposicionarse. No puede usar armas que no estén en su hoja de datos. Este agente puede realizar la acción de Cargar mientras tenga una orden de ocultarse.",
        },
        {
          n: "Sin parar",
          t: "Una vez por batalla GAMBITO ESTRATÉGICO. Si el atributo LPA de este agente es 2 o más, este agente puede realizar una acción libre de Cargar, Retroceder o Reposicionarse. Si lo hace, hasta el final de su siguiente activación, resta 1 a su atributo LPA y no puede realizar ninguna de las acciones anteriores. 60x35",
        },
      ],
    },
  ],
  fr: {
    name: "Astartes a la caza",
    type: "REGLA DE FACCIÓN",
    text: "Durante la activación de cada agente EXPLORADOR LOBO amigo, este puede realizar dos acciones de Disparar o dos acciones de Combatir. Si realiza dos acciones de Disparar:\n• Se debe gastar 1PA adicional para la segunda acción si en ambas se usa un rifle de plasma o una pistola de plasma.\n• No puedes elegir dos armas a distancia PSÍQUICA. Todo agente EXPLORADOR LOBO amigo puede reaccionar sin importar su orden. Siempre que lo haga completamente dentro de tu TORMENTA, puedes cambiar primero su orden, o cambiar su orden en lugar de realizar una acción (en este caso, se sigue considerando que ha reaccionado en este punto de inflexión).",
    orders: [
      {
        n: "Tormenta elemental",
        t: "GAMBITO ESTRATÉGICO. Retira tu marcador de tormenta de la zona de aniquilación (si hay alguno), y colócalo en la zona de aniquilación. Siempre que un agente esté a completamente a 6\" o menos horizontalmente de tu marcador de tormenta, se considera completamente dentro de tu TORMENTA. Todo agente EXPLORADOR LOBO amigo puede realizar la acción de Cargar mientras tiene una orden de ocultarse si termina esa acción completamente dentro de tu TORMENTA.",
      },
    ],
  },
  frs: [
    {
      name: "Astartes a la caza",
      text: "Durante la activación de cada agente EXPLORADOR LOBO amigo, este puede realizar dos acciones de Disparar o dos acciones de Combatir. Si realiza dos acciones de Disparar:\n• Se debe gastar 1PA adicional para la segunda acción si en ambas se usa un rifle de plasma o una pistola de plasma.\n• No puedes elegir dos armas a distancia PSÍQUICA. Todo agente EXPLORADOR LOBO amigo puede reaccionar sin importar su orden. Siempre que lo haga completamente dentro de tu TORMENTA, puedes cambiar primero su orden, o cambiar su orden en lugar de realizar una acción (en este caso, se sigue considerando que ha reaccionado en este punto de inflexión).",
      subs: [],
    },
    {
      name: "Tormenta elemental",
      text: "GAMBITO ESTRATÉGICO. Retira tu marcador de tormenta de la zona de aniquilación (si hay alguno), y colócalo en la zona de aniquilación. Siempre que un agente esté a completamente a 6\" o menos horizontalmente de tu marcador de tormenta, se considera completamente dentro de tu TORMENTA. Todo agente EXPLORADOR LOBO amigo puede realizar la acción de Cargar mientras tiene una orden de ocultarse si termina esa acción completamente dentro de tu TORMENTA.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Mordisco de la tormenta",
        t: "Siempre que un agente EXPLORADOR LOBO amigo combata contra un agente enemigo que esté completamente dentro de tu TORMENTA, resta 1 al atributo Ataque de las armas de combate de dicho agente enemigo (hasta un mínimo de 3).",
      },
      {
        n: "Luchadores salvajes",
        t: "Siempre que un agente EXPLORADOR LOBO amigo termine de contraatacar, si no quedó incapacitado y aún está en la zona de control del agente enemigo en esa secuencia, puedes infligir 1D3+1 daños a ese agente enemigo.",
      },
      {
        n: "Ocultos en la tormenta",
        t: "Siempre que un agente dispare a un agente EXPLORADOR LOBO amigo completamente dentro de tu TORMENTA, puedes repetir uno de tus dados de defensa.",
      },
      {
        n: "Ira tempestuosa",
        t: "Siempre que un agente EXPLORADOR LOBO amigo ataque o contraataque, si está completamente dentro de tu TORMENTA o estaba completamente dentro de tu TORMENTA al inicio de la activación, sus armas de combate tienen las regla de armas Equilibrada.",
      },
    ],
    f: [
      {
        n: "Tocado por lokyar",
        t: "Usa este ardid de tiroteo tras tirar tus dados de ataque para un agente EXPLORADOR LOBO amigo (salvo LOBO FENRISIANO) si está combatiendo a más de 5\" de todo otro agente amigo. Puedes repetir cualquiera de tus dados de ataque.",
      },
      {
        n: "Fisiología transhumana",
        t: "Usa este ardid de tiroteo cuando un agente dispare a un agente EXPLORADOR LOBO (salvo LOBO FENRISIANO) amigo, en el paso de tirar dados de defensa. Puedes guardar uno de tus éxitos normales como éxito crítico en su lugar.",
      },
      {
        n: "Sentidos aguzados",
        t: "Usa este ardid de tiroteo cuando un agente EXPLORADOR LOBO amigo realice la acción de Disparar y elijas un blanco válido. Hasta el final de esa acción, las armas a distancia de ese agente amigo tienen las reglas de armas Alcance 6\" y Buscadora (Ligero), y los agentes enemigos no pueden estar ofuscados.",
      },
      {
        n: "Devolver el ataque",
        t: "Usa este ardid de tiroteo al final de la activación de un agente enemigo, o después de que un agente enemigo realice la acción de Combatir. 1 agente EXPLORADOR LOBO amigo puede realizar de inmediato una acción libre de Combatir, pero solo puede combatir contra ese agente enemigo.",
      },
    ],
  },
  eq: [
    {
      n: "Collares de dientes de lobo",
      t: "Una vez por punto de inflexión, cuando un agente EXPLORADOR LOBO (salvo LOBO FENRISIANO) amigo dispare, combata o contraataque, si sacas dos o más fallos, puedes descartar uno de ellos para guardar otro como un éxito normal en su lugar.",
    },
    {
      n: "Trofeos y talismanes",
      t: "Siempre que un agente EXPLORADOR LOBO amigo (salvo LOBO FENRISIANO) que esté completamente dentro de tu TORMENTA combata o contraataque, en el paso de Resolver dados de ataque, puedes restar 1 al daño que sufra por uno de los éxitos normales.",
    },
    {
      n: "Armas gélidas",
      t: "Siempre que un agente EXPLORADOR LOBO amigo esté completamente dentro de tu TORMENTA, su filopuñal (si aplica) tiene la regla de armas Letal 4+.",
    },
    {
      n: "Colgantes rúnicos",
      t: "Una vez por punto de inflexión, cuando un agente dispare a un agente EXPLORADOR LOBO (salvo LOBO FENRISIANO) amigo que esté completamente dentro de tu TORMENTA, al inicio del paso de Tirar dados de defensa puedes usar esta regla. Si lo haces, hasta el final de esa secuencia empeora en 1 la x de la regla de armas Penetración (si aplica). Eso significa que Penetración 1 se ignoraría.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Agosto 2026",
      ee: [
        { s: "Reglas de equipo", t: "Todas las apariciones de \"dentro de tu TORMENTA\" cambian a \"completamente dentro de tu TORMENTA\"." },
        {
          s: "Reglas de facción, tormenta elemental",
          t: "Cambia la segunda frase del primer párrafo por: \"Siempre que un agente esté completamente a 6\" o menos en horizontal de tu marcador de Tormenta, se le considera completamente dentro de tu TORMENTA\".",
        },
        {
          s: "Ardides de estrategia, luchadores salvajes",
          t: "Cambiar la parte relevante a: \"Siempre que un agente EXPLORADOR LOBO amigo termine de contraatacar, si no quedó incapacitado y aún está en la zona de control del agente enemigo en esa secuencia, puedes infligir 1D3+1 daños a ese agente enemigo\".",
        },
        {
          s: "Agente portacolmillos, perfil de arma pistola bólter absolvor",
          t: "Las reglas de arma cambian a \"Alcance 8\", Críticos de penetración 1\".",
        },
        {
          s: "Agente portacolmillos, acción bálsamos curativos",
          t: "Cambia la condición a: “Este agente no puede realizar esta acción si está en la zona de control de algún agente enemigo, ni más de una vez por punto de inflexión”.",
        },
        { s: "Agente lobo fenrisiano, perfil de arma colmillos", t: "Cambia su atributo Atq a “4”." },
        { s: "Agente sacerdote rúnico escaldo, perfil de arma fauces del mundo lobo", t: "Cambia su atributo Atq a “4”." },
        {
          s: "Agente sacerdote rúnico escaldo, regla lanzar las runas",
          t: "Cambia la tercera frase a: \"Si alguno de los resultados es 5-6, ganas 1 PM\".",
        },
        {
          s: "Reglas de facción, tormenta elemental",
          t: "Borra la parte relevante del segundo párrafo: \"Cada agente EXPLORADOR LOBO amigo puede realizar la acción de Cargar mientras tenga una orden de Ocultarse si empieza y/o termina esa acción dentro de tu TORMENTA\".",
        },
        {
          s: "Ardides de estrategia, luchadores salvajes",
          t: "Elimina la parte relevante: \"Siempre que un agente EXPLORADOR LOBO termine de combatir o de contraatacar, [...]\"",
        },
        {
          s: "Ardides de estrategia, mordisco de la tormenta",
          t: "Cambia a: \"Siempre que un agente EXPLORADOR LOBO amigo combata contra un agente enemigo que está dentro de tu TORMENTA, resta 1 al atributo Atq de las armas de combate de ese agente enemigo (hasta un mínimo de 3)\".",
        },
        {
          s: "Agente portacolmillos, regla cirugía espiritual",
          t: "Cambia la segunda y tercera frases a: \"Los agentes EXPLORADOR LOBO amigos (salvo LOBO FENRISIANO) no se ven afectados por las reglas Choque y Aturdir de las armas enemigas, y puedes ignorar los cambios a su atributo LPA. Recuerda que los agentes amigos solo tienen esta regla si incluyes a este agente en la batalla (incluso si resulta incapacitado más adelante)”.",
        },
        {
          s: "Agente lobo fenrisiano, regla depredador instintivo",
          t: "Cambia la primera frase a: “Este agente solo puede realizar acciones de Cargar, Correr, Retroceder, Combatir, Ponerse en guardia y Reposicionarse”.",
        },
        { s: "Agente ojogélido, lista de armas", t: "Eliminado el perfil de armas de la “Carabina bólter instigador (pesada)”." },
        { s: "Agente ojogélido, perfil de arma carabina bólter instigador (móvil)", t: "Nombre cambiado a “carabina bólter instigador”." },
        {
          s: "Agente ojogélido, acción sentidos de cazador",
          t: "Eliminada parte del efecto: “Elige 1 de las siguientes reglas para todos los perfiles de la carabina bólter instigador de este agente. La tendrán hasta el inicio de su siguiente activación: […]”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        { s: "Agente jefe de manada", t: "Cambia su atributo Heridas a “13”." },
        {
          s: "Agente jefe de manada, regla veterano encallecido",
          t: "Añade este texto al final del primer párrafo: “No puedes usar el ardid de tiroteo Devolver el ataque ni infligir daño como resultado del ardid de estrategia Luchadores salvajes al final de esa acción”.",
        },
        {
          s: "Agente jefe de manada, regla astucia lupina",
          t: "Cambia a: \"Una vez por batalla, después de desempatar para decidir la iniciativa, si este agente está en la zona de aniquilación, puedes repetir tu D6\".",
        },
        {
          s: "Equipo de facción, armas gélidas",
          t: "Cambia a: \"Siempre que un agente EXPLORADOR LOBO amigo esté completamente dentro de tu TORMENTA, sus filopuñales (si los tiene) tienen la regla de arma Letal 5+, y el arma de energía (si la tiene) de 1 agente JEFE DE MANADA EXPLORADOR LOBO tiene la reglas de arma Letal 4+ (si se puede)\".",
        },
        {
          s: "Equipo de facción, colgantes rúnicos",
          t: "Cambia la parte relevante de la primera frase por: \"[…] cuando un agente dispara contra un agente EXPLORADOR LOBO amigo (salgo LOBO FENRISIANO) que está completamente en tu TORMENTA, […]\"",
        },
        {
          s: "Equipo de facción, trofeos y talismanes",
          t: "Cambia a: \"Siempre que un agente EXPLORADOR LOBO amigo (salvo LOBO FENRISIANO) que esté completamente dentro de tu TORMENTA combata o contraataque, puedes restar 1 al daño que sufra por uno de los éxitos normales”. Esta sección aclara interacciones complejas o ambiguas entre reglas. P: ¿Cómo debe medirse el movimiento para el LOBO FENRISIANO (peana de 60 × 35mm) si dicho agente pivota durante un movimiento? R: Ninguna parte de su peana puede moverse más que la distancia permitida, así que si la miniatura pivota, al medir debes incluir la distancia que pivota. Por ejemplo, si el agente puede moverse 8\" y el frontal de su peana se ha movido esa distancia pero la parte trasera de la peana ha pivotado 90° en el proceso, esto habrá causado que la parte trasera de la peana se mueva más de 8\" en total, que es más que la distancia permitida.",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Buscar y destruir"],
    required: [{ type: "LOBO FENRISIANO", count: 1 }],
    pool: {
      slots: 5,
      note: "Salvo Cazadores, cada agente solo una vez.",
      entries: [
        { type: "JEFE DE MANADA", max: 1 },
        { type: "PORTACOLMILLOS", max: 1 },
        { type: "OJOGÉLIDO", max: 1 },
        { type: "TIRADOR", max: 1 },
        { type: "MAESTRO TRAMPERO", max: 1 },
        { type: "SACERDOTE RÚNICO ESCALDO", max: 1 },
        { type: "CAZADOR", max: null },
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

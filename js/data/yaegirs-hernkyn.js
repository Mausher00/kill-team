// ============================================================
//  data/yaegirs-hernkyn.js — Yaegirs Hernkyn
//  Generado desde el PDF oficial: Hernkyn Yaegirs (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['yaegirs-hernkyn'] = {
  id: "yaegirs-hernkyn",
  name: "Yaegirs Hernkyn",
  subfaction: "Ligas de los Votann",
  icon: "🔥",
  img: "imagenes/yaegirs-hernkyn.webp",
  desc: "Exploradores Kin de largo alcance que cazan en la vanguardia de las Ligas de los Votann.",
  tags: ["Votann", "Infiltración", "Buscar y destruir"],
  version: "Noviembre 2026",
  source: "Hernkyn Yaegirs (dic. 2026)",
  ops: [
    {
      id: "theyn",
      name: "Theyn Yaegir",
      type: "THEYN",
      img: "imagenes/yaegirs-hernkyn-img/theyn-yaegir.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 9 },
      kw: ["YAEGIR HERNKYN", "LIGAS DE LOS VOTANN", "LÍDER", "THEYN"],
      w: [
        { n: "Rebóltver", a: 4, i: "3+", d: "3/5", r: ["Alcance 8\""] },
        { n: "Escopeta bólter (corto alcance)", a: 4, i: "3+", d: "4/4", r: ["Alcance 6\""] },
        { n: "Escopeta bólter (largo alcance)", a: 4, i: "5+", d: "2/3", r: [] },
        { n: "Cuchillo de plasma", a: 4, i: "3+", d: "3/5", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Aventurero veterano",
          t: "En el paso de preparación de cada fase de estrategia, si este agente está en la zona de aniquilación y no está dentro de la zona de control de agentes enemigos, obtienes 1 punto de Habilidosos.",
        },
        {
          n: "Convicción total",
          t: "La primera vez que este agente quedaría incapacitado durante la batalla, no queda incapacitado, le queda 1 herida restante y no puede ser incapacitado durante el resto de la acción. Todos los dados de ataque restantes se descartan (incluyendo los tuyos si este agente está combatiendo o contraatacando).",
        },
      ],
    },
    {
      id: "filofamiliar",
      name: "Filofamiliar Yaegir",
      type: "FILOFAMILIAR",
      img: "imagenes/yaegirs-hernkyn-img/filofamiliar-yaegir.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["YAEGIR HERNKYN", "LIGAS DE LOS VOTANN", "FILOFAMILIAR"],
      w: [
        { n: "Cuchillo de plasma arrojadizo", a: 4, i: "3+", d: "3/5", r: ["Alcance 6\"", "Letal 5+", "Limitada 1", "Silenciosa"] },
        { n: "Cuchillos de plasma dobles", a: 4, i: "3+", d: "3/5", r: ["Incesante", "Letal 5+"] },
      ],
      ru: [
        { n: "Acechador", t: "Este agente puede realizar una acción de Cargar aún teniendo una orden de ocultarse." },
        {
          n: "Dureza incontrolable",
          t: "Si este agente queda incapacitado durante una acción de Combatir, puedes golpear al agente enemigo en esa secuencia con uno de tus éxitos sin resolver antes de que este agente sea retirado de la zona de aniquilación.",
        },
      ],
    },
    {
      id: "fanfarron",
      name: "Fanfarrón Yaegir",
      type: "FANFARRÓN",
      img: "imagenes/yaegirs-hernkyn-img/fanfarron-yaegir.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["YAEGIR HERNKYN", "LIGAS DE LOS VOTANN", "FANFARRÓN"],
      w: [
        { n: "Revólveres implacables", a: 4, i: "3+", d: "3/5", r: ["Alcance 9\"", "Incesante", "Letal 5+"] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Negociación implacable",
          t: "GAMBITO ESTRATÉGICO. Este agente puede efectuar inmediatamente una acción libre de Disparar (si tiene una orden de ocultarse, puedes cambiarla por trabarse para hacerlo).",
        },
        {
          n: "Asesino descarado",
          t: "Cada vez que este agente incapacita a un agente enemigo con sus revólveres implacables, tira 1D6 por separado por cada agente enemigo distinto a 2\" o menos de ese primer agente enemigo y visible para él:si el resultado es mayor que el atributo LPA de ese otro agente enemigo, resta 1 a su atributo LPA hasta el final de su siguiente activación.",
        },
      ],
    },
    {
      id: "tirador",
      name: "Tirador Yaegir",
      type: "TIRADOR",
      img: "imagenes/yaegirs-hernkyn-img/tirador-yaegir.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["YAEGIR HERNKYN", "LIGAS DE LOS VOTANN", "TIRADOR"],
      w: [
        { n: "Lanza MCA (perforablindaje)", a: 5, i: "4+", d: "4/5", r: ["Penetración 1", "Pesada (solo Reposicionarse)", "Bípode*"] },
        { n: "Lanza MCA (abrefisuras)", a: 5, i: "4+", d: "3/5", r: ["Área 2\"", "Pesada (solo Reposicionarse)", "Bípode*"] },
        { n: "Lanza MCA (detonador)", a: 5, i: "4+", d: "2/4", r: ["Área 3\"", "Pesada (solo Reposicionarse)", "Bípode*"] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Bípode",
          t: "Cuando este agente dispara con esta arma, si no se ha movido durante la activación o si es una reacción, esta arma tiene la regla de arma Incesante. Ten en cuenta que este agente no tiene prohibido moverse tras disparar.",
        },
      ],
    },
    {
      id: "ferrobraek",
      name: "Ferrobraek Yaegir",
      type: "FERROBRAEK",
      img: "imagenes/yaegirs-hernkyn-img/ferrobraek-yaegir.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["YAEGIR HERNKYN", "LIGAS DE LOS VOTANN", "FERROBRAEK"],
      w: [{ n: "Rebóltver", a: 4, i: "4+", d: "3/5", r: ["Alcance 8\""] }, { n: "Pala de trinchera", a: 3, i: "4+", d: "3/4", r: [] }],
      ru: [
        {
          n: "Campo de minas",
          t: "Tienes 5 marcadores de Campo de minas para la batalla. En el reverso, 3 son minas AP-Pex y 2 están en blanco. Coloca dichos marcadores como un elemento de equipo. Cada uno se coloca bocabajo (sin revelar su naturaleza) a más de 2\" de todo otro marcador, punto de acceso, y terreno Accesible, y a más de 6\" de la zona de descenso del oponente y de tus otros marcadores de Campo de minas. Cada vez que este agente sea apostado, si no está en la zona de control de agentes enemigos, puede reprogramar uno de tus marcadores de Campo de minas dados la vuelta que esté en su zona de control (voltea el marcador de nuevo).",
        },
        {
          n: "Minas AP-Pex",
          t: "Cuando uno de tus marcadores de Campo de minas bocabajo esté en la zona de control de un agente enemigo pero no en la zona de control de agentes YAEGIR HERNKYN amigos, voltéalo. Si está en blanco, no hay efecto. Si es una mina AP-Pex, inflige 3 de daño a ese agente enemigo y tira 1D6: si el resultado es menor que el atributo Salvación del agente enemigo, inflígele daños adicionales iguales al resultado del dado; independientemente del resultado, si no resulta incapacitado, termina su acción, aunque no esté resuelta del todo. Si no puede ser colocado, muévelo el mínimo para poder hacerlo. En cualquier caso, deja el marcador donde está.",
        },
      ],
    },
    {
      id: "riflefamiliar",
      name: "Riflefamiliar Yaegir",
      type: "RIFLEFAMILIAR",
      img: "imagenes/yaegirs-hernkyn-img/riflefamiliar-yaegir.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["YAEGIR HERNKYN", "LIGAS DE LOS VOTANN", "RIFLEFAMILIAR"],
      w: [
        {
          n: "Rifle de bobina magnética (oculto)",
          a: 4,
          i: "2+",
          d: "3/3",
          r: ["Devastadora 3", "Penetración 1", "Pesada", "Silenciosa", "Posición oculta*"],
        },
        { n: "Rifle de bobina magnética (móvil)", a: 4, i: "3+", d: "3/4", r: ["Penetración 1", "Pesada (solo Reposicionarse)"] },
        { n: "Rifle de bobina magnética (inmóvil)", a: 4, i: "2+", d: "3/3", r: ["Devastadora 3", "Penetración 1", "Pesada"] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
      ],
      ru: [
        { n: "Posición oculta", t: "Este agente solo puede usar esta arma la primera vez que realiza una acción de Disparar durante la batalla." },
        {
          n: "Capa de wërketela",
          t: "Cuando un agente dispara contra este agente:\n• Ignora la regla de arma Saturación.\n• Si puedes guardar alguna salvación por cobertura, puedes guardar una salvación por cobertura adicional, o puedes guardar una salvación por cobertura como éxito crítico en su lugar. Esto no se acumula con las salvaciones por cobertura mejoradas debido a terreno Aventajado.",
        },
      ],
    },
    {
      id: "rastreador",
      name: "Rastreador Yaegir",
      type: "RASTREADOR",
      img: "imagenes/yaegirs-hernkyn-img/rastreador-yaegir.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["YAEGIR HERNKYN", "LIGAS DE LOS VOTANN", "RASTREADOR"],
      w: [
        { n: "Arco SiNR", a: 4, i: "4+", d: "3/5", r: ["Silenciosa"] },
        { n: "Hacha arrojadiza", a: 4, i: "3+", d: "3/5", r: ["Alcance 6\"", "Desgarradora", "Limitada 1", "Silenciosa"] },
        { n: "Hacha", a: 4, i: "3+", d: "4/5", r: [] },
      ],
      ru: [
        {
          n: "Visor panespectral",
          t: "Cuando este agente dispara contra un agente a 6\" o menos de él:\n• Las armas de este agente tienen la regla de arma Buscadora (Ligero).\n• Ese agente no puede estar ofuscado.",
        },
        {
          n: "Rastreador",
          t: "Cuando este agente dispare o combata contra un agente usado a 6\" o menos de él, las armas de este agente tienen la regla de arma Castigadora.",
        },
      ],
    },
    {
      id: "combatiente",
      name: "Combatiente Yaegir",
      type: "COMBATIENTE",
      img: "imagenes/yaegirs-hernkyn-img/combatiente-yaegir.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["YAEGIR HERNKYN", "LIGAS DE LOS VOTANN", "COMBATIENTE"],
      w: [
        { n: "Rebóltver", a: 4, i: "4+", d: "3/5", r: ["Alcance 8\""] },
        { n: "Escopeta bólter (corto alcance)", a: 4, i: "3+", d: "4/4", r: ["Alcance 6\""] },
        { n: "Escopeta bólter (largo alcance)", a: 4, i: "5+", d: "2/3", r: [] },
        { n: "Puños", a: 3, i: "4+", d: "2/3", r: [] },
        { n: "Cuchillo de plasma", a: 4, i: "4+", d: "3/5", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Intrépido",
          t: "Cada vez que gastes un punto de Habilidosos por este agente, las siguientes reglas tienen prioridad:\n• Si sumas 1 a su atributo LPA, en su lugar dura hasta el inicio de su siguiente activación.\n• Si recupera heridas perdidas, en su lugar recupera hasta 4.",
        },
      ],
    },
  ],
  fr: {
    name: "Exploradores intrépidos",
    type: "REGLA DE FACCIÓN",
    text: "GAMBITO ESTRATÉGICO en el primer punto de inflexión. Cada agente YAEGIR HERNKYN amigo completamente dentro de tu zona de descenso puede efectuar inmediatamente una acción libre de Reposicionarse. Cada uno que lo haga deberá terminar ese movimiento completamente a 4\" o menos de tu zona de descenso.",
    orders: [
      {
        n: "Habilidosos",
        t: "En el paso de preparación de cada fase de estrategia después de la primera, obtienes puntos de Habilidosos en función del número de agentes YAEGIR HERNKYN amigos en la zona de aniquilación que no estén en la zona de control de agentes enemigos. Al final de cada punto de inflexión, descarta tus puntos de Habilidosos.",
      },
      { n: "Habilidosos · Agentes puntos de habilidosos", t: "5+ 1-4" },
    ],
  },
  frs: [
    {
      name: "Exploradores intrépidos",
      text: "GAMBITO ESTRATÉGICO en el primer punto de inflexión. Cada agente YAEGIR HERNKYN amigo completamente dentro de tu zona de descenso puede efectuar inmediatamente una acción libre de Reposicionarse. Cada uno que lo haga deberá terminar ese movimiento completamente a 4\" o menos de tu zona de descenso.",
      subs: [],
    },
    {
      name: "Habilidosos",
      text: "En el paso de preparación de cada fase de estrategia después de la primera, obtienes puntos de Habilidosos en función del número de agentes YAEGIR HERNKYN amigos en la zona de aniquilación que no estén en la zona de control de agentes enemigos. Al final de cada punto de inflexión, descarta tus puntos de Habilidosos.",
      subs: [{ n: "Agentes puntos de habilidosos", t: "5+ 1-4" }],
    },
  ],
  pl: {
    s: [
      {
        n: "Esgrima maestra",
        t: "Siempre que un agente YAEGIR HERNKYN amigo combata, o contraataque mientras tiene una orden de ocultarse, suma 1 al atributo Atq de sus armas de combate (hasta un máximo de 4) y estas tienen la regla de arma Equilibrada; si el arma tiene ya esa regla de arma, tiene la regla de arma Incesante en lugar de Equilibrada.",
      },
      {
        n: "Supervivientes curtidos",
        t: "La primera vez que un dado de ataque inflija daño a cada agente YAEGIR HERNKYN amigo durante el punto de inflexión, en el paso de resolver dados de ataque, puedes dividir a la mitad el daño infligido (redondeando al alza, hasta un mínimo de 2).",
      },
      {
        n: "Enfrentamiento oculto",
        t: "Siempre que un agente YAEGIR HERNKYN amigo dispare, si está tras cobertura desde la perspectiva del blanco, las armas de ese agente amigo tienen la regla de arma Incesante; si el arma tiene ya esa regla de arma, tiene las reglas de arma Incesante y Equilibrada. Ten en cuenta que tu oponente sigue determinando las líneas de tiro para esto (es decir, decide desde qué punto de la peana de su agente se trazan las líneas de tiro).",
      },
      {
        n: "En posición",
        t: "Siempre que un agente YAEGIR HERNKYN amigo tenga una orden de ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p.ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos.",
      },
    ],
    f: [
      {
        n: "Todo lo que nos liga",
        t: "Usa este ardid de tiroteo cuando se active un agente YAEGIR HERNKYN amigo. Elige otro agente YAEGIR HERNKYN amigo apostado a 3\" o menos de ese agente y visible para él. En cuanto el primer agente quede usado, puedes activar a ese otro agente amigo antes de que active tu oponente, y cuando ese segundo agente amigo quede usado, el oponente puede activar normalmente. Si se ha utilizado el GAMBITO ESTRATÉGICO Negociación implacable de un FANFARRÓN este punto de inflexión, este no puede ser ninguno de esos dos agentes.",
      },
      {
        n: "No se abandona a la familia",
        t: "Usa este ardid de tiroteo cuando un agente YAEGIR HERNKYN amigo quede incapacitado. Antes de retirar al agente de la zona de aniquilación, retira tu marcador de Familiar caído de la zona de aniquilación (de haberlo), y a continuación colócalo en la zona de control de ese agente. A continuación, ese agente es retirado de la zona de aniquilación de forma normal. Cuando un agente YAEGIR HERNKYN amigo a 3\" o menos de tu marcador de Familiar caído dispare, combata o contraataque, en el paso de tirar dados de ataque, puedes guardar uno de tus fallos como un éxito normal en lugar de descartarlo, o, en su lugar, guardar uno de tus éxitos normales como un éxito crítico.",
      },
      {
        n: "Recios",
        t: "Usa este ardid de tiroteo cuando un agente dispare contra un agente YAEGIR HERNKYN amigo, cuando reúnas tus dados de defensa. Cambia los éxitos críticos guardados de tu atacante por éxitos normales (cualquier regla de arma que ya se haya resuelto no se ve afectada, p.ej., Críticos de penetración).",
      },
      {
        n: "Defensa férrea",
        t: "Usa este ardid de tiroteo cuando un agente enemigo termine una acción de Cargar en la zona de control de un agente YAEGIR HERNKYN amigo. Elige un agente YAEGIR HERNKYN amigo distinto a 6\" o menos de ese agente y visible para él, pero que no se encuentre en la zona de control de agentes enemigos. El agente elegido puede realizar una acción libre de Disparar. Durante esa acción:\n• Puede tomar como blanco a ese agente enemigo aunque esté en la zona de control de un agente amigo.\n• No se puedes tomar otros agentes enemigos como blancos válidos.\n• No puedes elegir una granada frag o granada perforante, ni un arma con la regla de arma Área o x\" Devastadora x (es decir, Devastadora con una distancia).\n• No puedes usar este ardid durante una activación en la que hayas interrumpide con la acción Ponerse en guardia (o viceversa)",
      },
    ],
  },
  eq: [
    {
      n: "Cartuchos bólter estabilizados",
      t: "Hasta dos veces por punto de inflexión, cuando un agente YAEGIR HERNKYN amigo realice una acción de Disparar y elijas una escopeta bólter (largo alcance), puedes usar esta regla. Si lo haces, hasta el final de esa acción, mejora en 1 el atributo Impactar de esa arma, suma 1 a sus dos atributos Dañ, y esa arma tiene la regla de arma Certera.",
    },
    {
      n: "Cartuchos bólter tormenta de llamas",
      t: "Una vez por punto de inflexión, cuando un agente YAEGIR HERNKYN amigo realice una acción de Disparar y elijas una escopeta bólter (corto alcance), puedes usar esta regla. Si lo haces, hasta el final de esa acción, esa arma tiene la regla de arma Área 1\".",
    },
    {
      n: "Cuchillos de plasma",
      t: "Los agentes YAEGIR HERNKYN amigos tienen la siguiente arma de combate. Ten en cuenta que algunos agentes ya tienen esta arma pero con mejores atributos; en esos casos, usa la mejor versión, y esa arma tiene la regla de arma Equilibrada durante esta batalla.\nATQ IMP DAÑO\nREGLAS DE ARMAS\nLetal 5+\n▸ Cuchillo de plasma — ATQ 3 · IMP 4+ · DAÑO 3/5",
    },
    {
      n: "Mono de ceramida-kv",
      t: "Siempre que un agente dispare contra un agente YAEGIR HERNKYN amigo, si el arma a distancia en esa secuencia tiene la regla de arma Área o Ráfaga, puedes repetir uno de tus dados de defensa. Además, los agentes YAEGIR HERNKYN amigos no se ven afectados por la regla de arma x\" Devastadora x (es decir, Devastadora con una distancia) a menos que sean el blanco en esa secuencia.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Ardides de estrategia, enfrentamiento oculto",
          t: "Cambia la parte relevante de la primera frase por: \"[…] si está tras cobertura desde la perspectiva del blanco, las armas de ese agente amigo tienen la regla de arma Incesante; si el arma tiene ya esa regla de arma, tiene las reglas de arma Incesante y Equilibrada\".",
        },
        {
          s: "Reglas de facción, habilidosos",
          t: "La tabla cambia a: Agentes Puntos de Habilidoso 5+ 2 1-4 1 0-2 0 Cambia el segundo párrafo y los puntos a: “Puedes gastar 1 de tus puntos de Habilidosos durante cada activación de cada agente YAEGIR HERNKYN amigo para hacer una de las siguientes cosas: • \u0007Antes o después de que realice una acción, si no está dentro de la zona de control de los agentes enemigos puedes usar esta regla. En tal caso, suma 1 al atributo LPA de ese agente amigo hasta el final de su activación. • \u0007Cuando se active, si no está dentro de la zona de control de los agentes enemigos recupera hasta 1D3+1 heridas perdidas”.",
        },
        {
          s: "Agente ferrobraek, regla campo de minas",
          t: "Cambia la cuarte frase a: “Cada uno debe colocarse boca abajo (no se revelan sus especificaciones), a más de 2\" de todo otro marcador, punto de acceso y terreno Accesible, y a más de 6\" de la zona de descenso de tu oponente y de tus otros marcadores de Campo de minas.”",
        },
        {
          s: "Agente theyn, regla aventurero veterano",
          t: "Cambiar la parte relevante a: “[…] si este agente está en la zona de aniquilación y no tiene agentes enemigos en su zona de control […]”",
        },
        { s: "Agentes theyn y combatiente, perfil de arma escopeta bólter (largo alcance)", t: "Cambia el atributo Daño a “2/3”." },
        {
          s: "Ardides estratégicos, en posición",
          t: "Cambia a: \"Siempre que un agente YAEGIR HERNKYN amigo tenga una orden de ocultarse y se encuentre tras cobertura, no puede ser tomado como blanco válido, y esto tiene prioridad sobre todas las demás reglas (p. ej., Buscadora, Terreno Aventajado), excepto si está a 2\" o menos\".",
        },
        {
          s: "Ardides de estrategia, esgrima maestra",
          t: "Cambia a: “Siempre que un agente YAEGIR HERNKYN amigo combata o contraataque mientras tiene una orden de ocultarse, suma 1 al atributo Atq de sus armas de combate (hasta un máximo de 4) y estas tienen la regla de arma Equilibrada; si el arma tiene ya esa regla de arma, tiene la regla de arma Incesante en lugar de Equilibrada\".",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Ardides de tiroteo, defensa férrea",
          t: "Elimina el tercer punto: \"Empeora en 1 el atributo Imp de sus armas\". Añade este texto al final: \"No puedes usar este ardid durante una activación en la que hayas interrumpido con la acción Ponerse en guardia (o viceversa)\".",
        },
        {
          s: "Equipo de facción, cuchillos de plasma",
          t: "Añade este texto al final de la segunda frase: Ten en cuenta que algunos agentes ya tienen esta arma pero con mejores atributos; en esos casos, usa la mejor versión, y esa arma tiene la regla de arma Equilibrada durante esta batalla.”",
        },
        {
          s: "Equipo de facción, cartuchos bólter estabilizados",
          t: "Añade este texto al final de la última frase: \"[…] mejora en 1 el atributo Impactar de esa arma, suma 1 a sus dos atributos Dañ, y esa arma tiene la regla de arma Certera\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Buscar y destruir"],
    required: [{ type: "THEYN", count: 1 }],
    pool: {
      slots: 9,
      note: "Salvo Combatientes, cada agente solo una vez.",
      entries: [
        { type: "FILOFAMILIAR", max: 1 },
        { type: "FANFARRÓN", max: 1 },
        { type: "TIRADOR", max: 1 },
        { type: "FERROBRAEK", max: 1 },
        { type: "RIFLEFAMILIAR", max: 1 },
        { type: "RASTREADOR", max: 1 },
        { type: "COMBATIENTE", max: null, key: "comb-rebolt", label: "Combatiente · rebóltver" },
        { type: "COMBATIENTE", max: null, key: "comb-escopeta", label: "Combatiente · escopeta bólter" },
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

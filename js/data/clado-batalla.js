// ============================================================
//  data/clado-batalla.js — Clado de Batalla
//  Generado desde el PDF oficial: Battleclade (ago. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['clado-batalla'] = {
  id: "clado-batalla",
  name: "Clado de Batalla",
  subfaction: "Adeptus Mechanicus",
  icon: "⚙️",
  img: "imagenes/clado-batalla.webp",
  desc: "Tecnoarqueólogos del Mechanicus al mando de servidores conectados por una red noosférica.",
  tags: ["Imperium", "Infiltración", "Reconocimiento"],
  version: "Agosto 2026",
  source: "Battleclade (ago. 2026)",
  ops: [
    {
      id: "tecnoarqueologo",
      name: "Tecnoarqueólogo de Clado de Batalla",
      type: "TECNOARQUEÓLOGO",
      img: "imagenes/clado-batalla-img/tecnoarqueologo-de-clado-de-batalla.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 9 },
      kw: ["CLADO DE BATALLA", "IMPERIUM", "ADEPTUS MECHANICUS", "TECNOSACERDOTE", "LÍDER", "TECNOARQUEÓLOGO"],
      w: [
        { n: "Pistola erradicadora", a: 4, i: "3+", d: "4/2", r: ["Alcance 8\"", "1\" Devastadora 3", "Letal 5+"] },
        { n: "Garra servovoltaica", a: 4, i: "3+", d: "3/4", r: ["Choque", "Severa"] },
      ],
      ru: [
        {
          n: "Buscador de misterios divinos",
          t: "GAMBITO ESTRATÉGICO. Puedes realizar de inmediato una acción libre de Omniescáner, Retroceder, Colocar marcador, Recoger marcador, Reposicionarse o acción libre de misión. Si es la acción de Retroceder o de Reposicionarse y este agente no está transportando un marcador, debe terminar ese movimiento o bien dentro de tu zona de descenso (si no es posible, tan cerca de ella como pueda) o bien con un marcador de objetivo o uno de tus marcadores de misión dentro de su zona de control.",
        },
        {
          n: "Omniescáner (1PA)",
          t: "Elige un agente enemigo a 8\" o menos de este agente o visible para él. El agente enemigo elegido obtiene uno de tus marcadores de Omniescáner. Siempre que un agente CLADO DE BATALLA amigo dispare, combata o contraataque contra un agente enemigo que tenga uno de tus marcadores de Omniescáner, las armas de ese agente amigo tienen la regla de armas Incesante. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "servidor-autotransmisor",
      name: "Servidor Autotransmisor de Clado de Batalla",
      type: "SERVIDOR AUTOTRANSMISOR",
      img: "imagenes/clado-batalla-img/servidor-autotransmisor-de-clado-de-batalla.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["CLADO DE BATALLA", "IMPERIUM", "ADEPTUS MECHANICUS", "AUTOTRANSMISOR", "SERVIDOR"],
      w: [{ n: "Vara táser", a: 4, i: "4+", d: "3/4", r: ["Choque", "Letal 5+"] }],
      ru: [
        {
          n: "Ojo aquiliano",
          t: "Siempre que un agente CLADO DE BATALLA amigo dispare contra un agente enemigo visible para este agente, las armas a distancia de ese agente amigo tienen la regla de armas Saturación. Esta regla no tiene efecto si este agente se encuentra en la zona de control de un agente enemigo.",
        },
        {
          n: "Mirada del Omnissiah (1PA)",
          t: "Elige un agente enemigo visible para este agente. Hasta el final del punto de inflexión, cuando un agente CLADO DE BATALLA amigo dispare contra ese agente enemigo, puedes usar este efecto.",
          isAct: true,
        },
        {
          n: "Si lo haces",
          t: "• Las armas a distancia de ese agente amigo tienen la regla de armas Buscadora (Ligero).\n• Ese agente enemigo no puede estar ofuscado. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
        },
      ],
    },
    {
      id: "servidor-irruptor",
      name: "Servidor Irruptor de Clado de Batalla",
      type: "SERVIDOR IRRUPTOR",
      img: "imagenes/clado-batalla-img/servidor-irruptor-de-clado-de-batalla.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["CLADO DE BATALLA", "IMPERIUM", "ADEPTUS MECHANICUS", "IRRUPTOR", "SERVIDOR"],
      w: [
        { n: "Cortadora láser (corto alcance)", a: 4, i: "3+", d: "4/5", r: ["Alcance 2\"", "Letal 5+", "Penetración 2"] },
        { n: "Cortadora láser (corto alcance)", a: 4, i: "3+", d: "4/5", r: ["Alcance 6\"", "Letal 5+"] },
        { n: "Pinza hidráulica y cortadora láser", a: 4, i: "4+", d: "4/6", r: ["Letal 5+"] },
      ],
      ru: [
        {
          n: "Abrir Brecha (1PA)",
          t: "Coloca uno de tus marcadores de Brecha dentro de la zona de control de este agente y tan cerca como sea posible de un elemento de terreno en su zona de control. Cuando un agente se encuentre a 1\" o menos de ese marcador, las partes de ese elemento de terreno que no tengan más de 1\" de grosor se considerarán terreno Accesible para él. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo, o si no hay un elemento de terreno en su zona de control.",
          isAct: true,
        },
      ],
    },
    {
      id: "servidor-de-combate",
      name: "Servidor de Combate de Clado de Batalla",
      type: "SERVIDOR DE COMBATE",
      img: "imagenes/clado-batalla-img/servidor-de-combate-de-clado-de-batalla.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["CLADO DE BATALLA", "IMPERIUM", "ADEPTUS MECHANICUS", "COMBATE", "SERVIDOR"],
      w: [
        { n: "Bláster phosphor", a: 4, i: "4+", d: "3/4", r: ["Área 1\"", "Severa"] },
        { n: "Cebador Incendine", a: 4, i: "2+", d: "4/4", r: ["Alcance 6\"", "Ráfaga 1\"", "Saturación"] },
        { n: "Rifle de fusión", a: 4, i: "4+", d: "6/3", r: ["Alcance 6\"", "Devastadora 4", "Penetración 2"] },
        { n: "Servogarra", a: 3, i: "4+", d: "3/4", r: [] },
      ],
      ru: [],
    },
    {
      id: "servidor-de-armamento",
      name: "Servidor de Armamento de Clado de Batalla",
      type: "SERVIDOR DE ARMAMENTO",
      img: "imagenes/clado-batalla-img/servidor-de-armamento-de-clado-de-batalla.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 11 },
      kw: ["CLADO DE BATALLA", "IMPERIUM", "ADEPTUS MECHANICUS", "ARMAMENTO", "SERVIDOR"],
      w: [
        { n: "Rifle voltaico pesado", a: 5, i: "4+", d: "4/6", r: ["Aturdidora", "Penetración 1", "Pesada (solo Correr)"] },
        { n: "Bólter pesado (concentrado)", a: 5, i: "4+", d: "4/5", r: ["Críticos de penetración 1", "Pesada (solo Correr)"] },
        { n: "Bólter pesado (barrido)", a: 4, i: "4+", d: "4/5", r: ["Críticos de penetración 1", "Pesada (solo Correr)", "Ráfaga 1\""] },
        { n: "Garra augmética", a: 3, i: "4+", d: "4/5", r: ["Brutal"] },
      ],
      ru: [],
    },
    {
      id: "supervisor-de-servidores",
      name: "Supervisor de Servidores de Clado de Batalla",
      type: "SUPERVISOR DE SERVIDORES",
      img: "imagenes/clado-batalla-img/supervisor-de-servidores-de-clado-de-batalla.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 9 },
      kw: ["CLADO DE BATALLA", "IMPERIUM", "ADEPTUS MECHANICUS", "TECNOSACERDOTE", "SUPERVISOR DE SERVIDORES"],
      w: [
        { n: "Pistola radium artesanal", a: 4, i: "3+", d: "2/4", r: ["Alcance 8\"", "Desgarradora", "Equilibrada"] },
        { n: "Pinchos de datos", a: 3, i: "5+", d: "2/3", r: [] },
      ],
      ru: [
        {
          n: "Acumulador Datacoronario (1PA)",
          t: "APOYO. Determine qué agentes CLADO DE BATALLA amigos están a 6\" o menos de este agente y/o de un agente AUTOTRANSMISOR CLADO DE BATALLA amigo, y a continuación tira 1D3. Si el resultado es igual o menor al número de marcadores de objetivo que esos agentes amigos disputan, ganas 1PM. A efectos del equipo universal Aparato de comunicaciones, el agente desde el que se determina la distancia debe controlar tu marcador de Aparato de comunicaciones para sumar 3\" al requisito de distancia de esta regla. Este agente puede realizar esta acción dos veces durante su activación, pero debe elegir un agente amigo diferente cada vez y no puede realizarla si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
        {
          n: "Anulación de Red (1PA)",
          t: "APOYO. Elige un agente SERVIDOR CLADO DE BATALLA amigo a 6\" o menos de o bien este agente o bien de un agente AUTOTRANSMISOR CLADO DE BATALLA amigo para REACCIONAR EN RED inmediatamente (no tienes que TRANSFERIR POTENCIA para ello) o realizar una acción libre de Correr. Continúa la activación de este agente tras hacerlo. A efectos del equipo universal Aparato de comunicaciones, el agente desde el que se determina la distancia debe controlar ese marcador. Este agente puede realizar esta acción dos veces durante su activación, pero no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "servidor-tecnomedico",
      name: "Servidor Tecnomédico de Clado de Batalla",
      type: "SERVIDOR TECNOMÉDICO",
      img: "imagenes/clado-batalla-img/servidor-tecnomedico-de-clado-de-batalla.webp",
      s: { lpa: 2, mov: "5\"", salv: "4+", h: 8 },
      kw: ["CLADO DE BATALLA", "IMPERIUM", "ADEPTUS MECHANICUS", "MÉDICO", "TECNOMÉDICO", "SERVIDOR"],
      w: [{ n: "Garra servoquirúrgica", a: 4, i: "4+", d: "3/4", r: ["Desgarradora"] }],
      ru: [
        {
          n: "Matriz de mecanosutura",
          t: "Una vez por punto de inflexión, cuando un agente CLADO DE BATALLA amigo distinto vaya a resultar incapacitado estando a 3\" o menos de este agente y siendo visible para él, puedes usar esta regla siempre que ni este ni el otro agente estén en la zona de control de algún agente enemigo Si lo haces, ese agente amigo no resulta incapacitado, le queda 1 herida restante y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede entonces realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Si esta regla fue usada durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco principal o secundario.",
        },
        {
          n: "Reparación Conveniente (1PA)",
          t: "Elige un agente CLADO DE BATALLA amigo en la zona de control de este agente para que recupere hasta 1D3+3 heridas perdidas. No puede ser un agente con el que se haya usado la regla Matriz de mecanosutura durante este punto de inflexión. Este agente no puede realizar esta acción si está en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
  ],
  fr: {
    name: "Red noosférica",
    type: "REGLA DE FACCIÓN",
    text: "Una vez durante la activación de cada agente SERVIDOR CLADO DE BATALLA amigo, antes o después de que realice una acción, puedes gastar 1PA para TRANSFERIR POTENCIA. Tras esa activación, puedes REACCIONAR EN RED con otro agente SERVIDOR CLADO DE BATALLA antes de que active tu oponente. Cuando REACCIONES EN RED con un agente amigo, primero selecciona su orden. A continuación puede realizar una acción de 1PA gratis, pero no puede moverse más de 2” durante dicha acción. Tras esto, tu oponente activa de forma normal. Un agente no puede TRANSFERIR POTENCIA ni REACCIONAR EN RED si tiene un atributo LPA menor que 2 (p. ej., si el atributo ha cambiado a menos que 2 por una regla). REACCIONAR EN RED es una reacción, pero no hace falta que el agente gaste una orden de trabarse para hacerlo. Eso significa que si está apostado al REACCIONAR EN RED, puede ser activado de forma normal más tarde en ese punto de inflexión. Un agente que REACCIONE EN RED no puede ni volver a hacerlo ni reaccionar durante ese punto de inflexión.",
    orders: [],
  },
  frs: [
    {
      name: "Red noosférica",
      text: "Una vez durante la activación de cada agente SERVIDOR CLADO DE BATALLA amigo, antes o después de que realice una acción, puedes gastar 1PA para TRANSFERIR POTENCIA. Tras esa activación, puedes REACCIONAR EN RED con otro agente SERVIDOR CLADO DE BATALLA antes de que active tu oponente. Cuando REACCIONES EN RED con un agente amigo, primero selecciona su orden. A continuación puede realizar una acción de 1PA gratis, pero no puede moverse más de 2” durante dicha acción. Tras esto, tu oponente activa de forma normal. Un agente no puede TRANSFERIR POTENCIA ni REACCIONAR EN RED si tiene un atributo LPA menor que 2 (p. ej., si el atributo ha cambiado a menos que 2 por una regla). REACCIONAR EN RED es una reacción, pero no hace falta que el agente gaste una orden de trabarse para hacerlo. Eso significa que si está apostado al REACCIONAR EN RED, puede ser activado de forma normal más tarde en ese punto de inflexión. Un agente que REACCIONE EN RED no puede ni volver a hacerlo ni reaccionar durante ese punto de inflexión.",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Deber de recuperación",
        t: "Una vez por acción, puedes usar el ardid de tiroteo Repetición de mando por 0PM si un agente CLADO DE BATALLA amigo que disputa un marcador de objetivo o uno de tus marcadores de misión ha tirado el dado de ataque o de defensa.",
      },
      {
        n: "Cántico del alma de hierro",
        t: "Siempre que un dado de ataque inflija un daño de 3 o más a un agente CLADO DE BATALLA amigo, tira 1D6: con 4+, resta 1 al daño infligido.",
      },
      {
        n: "Posesión noosférica",
        t: "APOYO. Siempre que un agente SERVIDOR CLADO DE BATALLA amigo se encuentre a 6\" o menos de un agente AUTOTRANSMISOR CLADO DE BATALLA o SUPERVISOR DE SERVIDORES CLADO DE BATALLA amigo, las armas de ese agente SERVIDOR amigo tienen la regla de armas Certera 1. A efectos del equipo universal Aparato de comunicaciones, el agente desde el que se determina la distancia debe controlar tu marcador de Aparato de comunicaciones para sumar 3\" al requisito de distancia de esta regla.",
      },
      {
        n: "Adquisición priorizada",
        t: "Elige un marcador de objetivo o uno de tus marcadores de misión.\n• Al determinar el control de ese marcador, trata el atributo LPA total de los agentes CLADO DE BATALLA amigos que lo disputen como si fuera 1 punto mayor si al menos un agente CLADO DE BATALLA amigo disputa ese marcador. Ten en cuenta que esto no es un cambio al atributo LPA, de modo que cualquier cambio es acumulativo con esto.\n• Cuando un agente CLADO DE BATALLA amigo se encuentre a 3\" o menos de ese marcador, suma 1 al atributo Ataque de sus armas de combate (hasta un máximo de 4).",
      },
    ],
    f: [
      {
        n: "Acceso remoto",
        t: "Usa este ardid de tiroteo durante la activación de un agente TECNOSACERDOTE CLADO DE BATALLA amigo. Una vez durante esa activación puedes usar una de las siguientes reglas:\n• Ese agente no necesita estar dentro de la zona de control de un marcador para realizar una acción de misión que normalmente lo requiera (teniendo prioridad sobre las condiciones de esa acción). En su lugar, el marcador debe estar a 4\" o menos de él y ningún agente enemigo puede disputar ese marcador. Sin embargo, puedes ignorar los agentes enemigos dentro de la zona de control de otros agentes CLADO DE BATALLA amigos al determinar esto.\n• Ese agente no necesita que un punto de acceso de escotilla esté dentro de la zona de control para realizar una acción de Operar portillo. En su lugar, ese punto de acceso debe estar a 4\" o menos de él.",
      },
      {
        n: "Súplica autoférrica",
        t: "Usa este ardid de tiroteo cuando un agente dispare a un agente TECNOSACERDOTE CLADO DE BATALLA amigo al inicio del paso de tirar dados de ataque. Hasta el final de la secuencia, ignora la regla de armas Penetración.",
      },
      {
        n: "Exorcismo del sistema",
        t: "Usa este ardid de tiroteo cuando activarías un agente CLADO DE BATALLA amigo. Retira un efecto de reglas o cambio de atributo que te haya aplicado un oponente (es decir, marcador de veneno, -1LPA, no puede ser activado o efectuar acciones, etc); a continuación, actívalo. Este ardid no te permite recuperar heridas perdidas ni ignorar los efectos de estar lesionado.",
      },
      {
        n: "Suplencia servil",
        t: "Usa este ardid de tiroteo cuando un agente TECNOSACERDOTE CLADO DE BATALLA amigo sea elegido para combatir contra él durante una acción de Combatir o tomado como blanco válido de una acción de Disparar. Elige otro agente SERVIDOR CLADO DE BATALLA amigo a 3\" o menos de ese primer agente y visible para él, para combatir contra él o para que sea tomado como blanco en su lugar (lo que sea apropiado), aunque normalmente no fuese un blanco válido para ello. Si se trata de una acción de Combatir, trata a ese otro agente SERVIDOR como si estuviera en la zona de control del agente combatiente mientras dure esa acción. Si es la acción de Disparar, ese otro agente SERVIDOR solo está en cobertura u ofuscado si el blanco original lo estaba. Este ardid no tiene efecto si es una acción de Disparar y el arma a distancia tiene las reglas de armas Área o Ráfaga.",
      },
    ],
  },
  eq: [
    {
      n: "Capacitadores electrománticos",
      t: "Las armas de combate de los agentes CLADO DE BATALLA amigos tienen la regla de armas Choque. Siempre que un agente CLADO DE BATALLA amigo contraataque, sus armas de combate tienen la regla de armas Severa.",
    },
    {
      n: "Equipo oculto",
      t: "Una vez por batalla, un agente SERVIDOR DE COMBATE o SERVIDOR DE ARMAMENTO puede usar otra opción de arma de su tarjeta de datos que no haya seleccionado para la batalla.",
    },
    {
      n: "Disfraces",
      t: "Tras revelar esta opción de equipo, tira 1D3. Como GAMBITO ESTRATÉGICO en el primer punto de inflexión, un número de agentes CLADO DE BATALLA amigos igual al resultado de la tirada que estén completamente dentro de tu zona de descenso pueden realizar de inmediato una acción libre de Reposicionarse, pero deben terminarla completamente a 3\" o menos de tu zona de descenso. Tu agente TECNOARQUEÓLOGO no puede realizar más de una acción de Reposicionarse en la fase de estrategia del primer punto de inflexión (p. ej., como resultado de la regla Buscadores de misterios divinos).",
    },
    {
      n: "Células de reserva neurocíclica",
      t: "Una vez por punto de inflexión, cuando lleves a cabo TRANSFERIR POTENCIA por 0PA. Si lo haces, no restes 1 al atributo LPA del agente (esto tiene preferencia sobre las reglas normales de Red noosférica).",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Agosto 2026",
      ee: [
        { s: "Agente tecnoarqueólogo, perfil de arma garra servovoltaica", t: "Cambia su atributo Impactar a “3+”." },
        {
          s: "Agente supervisor de servidores, acción anulación de red",
          t: "Cambiar la parte relevante de la condición a: “Este agente puede realizar esta acción dos veces durante su activación, pero debe elegir un agente amigo diferente cada vez y no puede realizarla si se encuentra en la zona de control de un agente enemigo”.",
        },
        {
          s: "Reglas de facción, red noosférica",
          t: "Cambia el primer párrafo por: \"Una vez durante la activación de cada agente SERVIDOR CLADO DE BATALLA amigo, antes o después de que realice una acción, puedes gastar 1PA para TRANSFERIR POTENCIA.\" Cambia la tercera frase del segundo párrafo por: \"A continuación puede realizar una acción de 1PA gratis, pero no puede mover más de 2\" durante dicha acción.",
        },
        {
          s: "Ardides de estrategia, cántico del alma de hierro",
          t: "Cambia las partes relevantes de la segunda frase del efecto por: “[…] tira 1D6: con 4+, resta 1 a ese daño infligido\".",
        },
        {
          s: "Ardides de tiroteo, suplencia servil",
          t: "Añade este texto al final del primer párrafo: “Si es la acción de Disparar, ese otro agente SERVIDOR solo está a cubierto u ofuscado si el blanco original lo estaba\".",
        },
        {
          s: "Ardides de tiroteo, exorcismo del sistema",
          t: "Cambia la última frase a: \"Este ardid no te permite recuperar heridas perdidas, ignorar los efectos de estar lesionado, retirar reglas de pack de misiones, o retirar -1LPA que tú le hayas aplicado (p. ej., por TRANSFERIR POTENCIA)”.",
        },
        { s: "Agente servidor de combate, arma bláster phosphor", t: "Añadida la regla de arma “Área 1\"”." },
        {
          s: "Agente supervisor de servidores",
          t: "Acción única “Incentivo noosférico” eliminada y acción única “Acumulador datacoronario” añadida.",
        },
        {
          s: "Agente supervisor de servidores, acción anulación de red",
          t: "Añade este texto al final de la segunda frase del efecto: \"[…] o un agente AUTOTRANSMISOR CLADO DE BATALLA amigo para REACCIONAR EN RED inmediatamente (no tienes que TRANSFERIR POTENCIA para ello) o realizar una acción libre de Correr”. Añade este texto al final del efecto: “A efectos del equipo universal Aparato de comunicaciones, el agente desde el que se determina la distancia debe controlar ese marcador”. Cambia la condición a: “Este agente puede realizar esta acción dos veces durante su activación, pero no puede realizarla si se encuentra en la zona de control de un agente enemigo”.",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente servidor tecnomédico, regla matriz de mecanosutura",
          t: "Cambia a: \"Una vez por punto de inflexión, cuando otro agente CLADO DE BATALLA amigo vaya a resultar incapacitado mientras es visible para este agente y estaba a 3\" o menos de él, puedes usar esta regla siempre que ni este ni ese agente estén en la zona de control de algún agente enemigo. Si lo haces, ese agente amigo no queda incapacitado, le queda 1 herida y no puede resultar incapacitado durante el resto de la acción. Después de esa acción, ese agente amigo puede entonces realizar inmediatamente una acción libre de Correr, pero debe terminar ese movimiento en la zona de control de este agente. Resta 1 a los atributos LPA de este y de ese agente hasta el final de sus próximas activaciones respectivamente, y si esta regla fue usada durante la activación de ese agente amigo, esa activación termina. No puedes usar esta regla si este agente resulta incapacitado, o si es una acción de Disparar y este agente iba a ser el blanco primario o secundario”.",
        },
        {
          s: "Equipo de facción, capacitadores electrománticos",
          t: "Eliminada la parte relevante de la segunda frase: \"Siempre que un agente CLADO DE BATALLA, apostado, y amigo, esté contraatacando, [...]\"",
        },
        {
          s: "Equipo de facción, equipo oculto",
          t: "Cambia a: “Una vez por batalla, un agente SERVIDOR DE COMBATE o SERVIDOR DE ARMAMENTO puede usar otra opción de arma de su tarjeta de datos que no haya seleccionado para la batalla”.",
        },
        {
          s: "Equipo de facción, células de reserva neurocíclica",
          t: "Cambia a: Tras revelar esta opción de equipo, tira un D3. Una vez por punto de inflexión, al TRANSFERIR POTENCIA, puedes usar esta regla. Si lo haces, puedes TRANSFERIR POTENCIA por 0PA, pero durante esa activación no puedes realizar acciones de Combatir ni de Disparar (esto tiene preferencia sobre las reglas normales de Red noosférica).",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Infiltración", "Reconocimiento"],
    required: [{ type: "TECNOARQUEÓLOGO", count: 1 }, { type: "SUPERVISOR DE SERVIDORES", count: 1 }],
    pool: {
      slots: 8,
      note: "Salvo Servidores de combate, cada agente solo una vez. Hasta un Servidor de combate con rifle de fusión y hasta tres con cebador incendine.",
      entries: [
        { type: "SERVIDOR AUTOTRANSMISOR", max: 1 },
        { type: "SERVIDOR IRRUPTOR", max: 1 },
        { type: "SERVIDOR DE COMBATE", max: 3, key: "sc-incendine", label: "Servidor de combate · cebador incendine" },
        { type: "SERVIDOR DE COMBATE", max: 1, key: "sc-fusion", label: "Servidor de combate · rifle de fusión" },
        { type: "SERVIDOR DE COMBATE", max: null, key: "sc-phosphor", label: "Servidor de combate · bláster phosphor" },
        { type: "SERVIDOR DE ARMAMENTO", max: 1, key: "sa-voltaico", label: "Servidor de armamento · rifle voltaico pesado" },
        { type: "SERVIDOR DE ARMAMENTO", max: 1, key: "sa-bolter", label: "Servidor de armamento · bólter pesado" },
        { type: "SERVIDOR TECNOMÉDICO", max: 1 },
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

// ============================================================
//  data/hierotecnologos.js — Círculo de Hierotecnólogos
//  Generado desde el PDF oficial: Hierotek Circle (dic. 2026)
//  Si se regenera desde el PDF, este archivo se sobrescribe.
// ============================================================

FACTIONS['hierotecnologos'] = {
  id: "hierotecnologos",
  name: "Círculo de Hierotecnólogos",
  subfaction: "Necrones",
  icon: "☥",
  img: "imagenes/hierotecnologos.webp",
  desc: "Criptecnólogos necrones escoltados por Inmortales y plasmacitas, maestros de la ciencia arcana.",
  tags: ["Necrones", "Reconocimiento", "Seguridad"],
  version: "Noviembre 2026",
  source: "Hierotek Circle (dic. 2026)",
  ops: [
    {
      id: "cronomante",
      name: "Cronomante",
      type: "CRONOMANTE",
      img: "imagenes/hierotecnologos-img/cronomante.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "LÍDER", "CRIPTECNÓLOGO", "CRONOMANTE"],
      w: [
        { n: "Bastón eónico (disparo)", a: 5, i: "3+", d: "3/3", r: ["Área 2\"", "Aturdidora", "Letal 5+", "Magnificar*"] },
        { n: "Lanza entrópica (disparo)", a: 4, i: "3+", d: "5/3", r: ["Devastadora 3", "Penetración 1", "Magnificar*"] },
        { n: "Bastón eónico (combate)", a: 4, i: "4+", d: "3/4", r: ["Choque", "Letal 5+"] },
        { n: "Lanza entrópica (combate)", a: 4, i: "4+", d: "3/6", r: [] },
      ],
      ru: [
        {
          n: "Orden Interpuesta (1PA)",
          t: "APOYO. Elige otro agente CÍRCULO DE HIEROTECNÓLOGOS amigo (salvo APRENTECNÓLOGO o CRIPTECNÓLOGO) a 6\" o menos de este agente y visible para él, o a 6\" o menos de y visible para un agente DESPOTECNÓLOGO amigo que sea visible para este agente. Dicho agente puede realizar de inmediato una acción libre de 1PA, pero no puede mover más de 2\", ni ser retirado y situado a más de 2\" de distancia, durante esa acción, ni realizar una acción que ya haya realizado durante este punto de inflexión, ni tampoco podrá volver a realizar esa acción durante este punto de inflexión. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o al reaccionar. ACCIONES DE CRONOMANTE",
          isAct: true,
        },
        {
          n: "Nanomina Contratemporal (1PA)",
          t: "Coloca tu marcador de Nanominas contratemporales visible para este agente y a 8\" o menos de él, o a 8\" o menos de este agente y en el terreno Aventajado de un elemento de terreno que sea visible para este agente. Siempre que un agente enemigo se encuentre a 4\" o menos de tu marcador de Nanomina contratemporal, resta 2\" a su atributo Movimiento. La próxima vez que este agente sea activado, resulte incapacitado o un agente amigo realice de nuevo esta acción (lo que ocurra antes), retira ese marcador. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo. LAS ACCIONES DE CRONOMANTE SE PRESENTAN EN SUS PROPIAS CARTAS",
          isAct: true,
        },
        {
          n: "Astilla Temporal (1PA)",
          t: "Elige un agente CÍRCULO DE HIEROTECNÓLOGOS amigo distinto usado a 5\" o menos de este agente y visible para él. Retíralo de la zona de aniquilación y despliégalo de nuevo a 5\" o menos en horizontal de este agente y visible para él, en una ubicación en la que pueda ser colocado. Ten en cuenta que el equipo universal Aparato de comunicaciones solo afecta a la primera distancia de esta regla. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, durante el primer punto de inflexión, o si un agente amigo ya ha realizado esta acción durante este punto de inflexión.",
          isAct: true,
        },
        {
          n: "Cronometrón (1PA)",
          t: "APOYO. Elige un agente CÍRCULO DE HIEROTECNÓLOGOS amigo a 6\" o menos de este agente y visible para él. Hasta el inicio de la siguiente activación de este agente, hasta que este agente resulte incapacitado o hasta que un agente amigo realice de nuevo esta acción (lo que ocurra antes), resta 1 al atributo Ataques de las armas de un agente siempre que dispare contra ese agente elegido. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "psicomante",
      name: "Psicomante",
      type: "PSICOMANTE",
      img: "imagenes/hierotecnologos-img/psicomante.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "LÍDER", "CRIPTECNÓLOGO", "PSICOMANTE"],
      w: [
        { n: "Lanza abisal (disparo)", a: 5, i: "3+", d: "2/2", r: ["Área 2\"", "2\" Devastadora 1", "Penetración 2", "Magnificar*"] },
        { n: "Lanza abisal (combate)", a: 4, i: "4+", d: "4/4", r: ["2\" Devastadora 1"] },
      ],
      ru: [],
    },
    {
      id: "tecnomante",
      name: "Tecnomante",
      type: "TECNOMANTE",
      img: "imagenes/hierotecnologos-img/tecnomante.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 14 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "LÍDER", "CRIPTECNÓLOGO", "TECNOMANTE"],
      w: [
        { n: "Báculo de luz (disparo)", a: 6, i: "3+", d: "3/4", r: ["Desgarradora", "Magnificar*"] },
        { n: "Báculo de luz (combate)", a: 4, i: "4+", d: "3/5", r: ["Desgarradora"] },
      ],
      ru: [
        {
          n: "Orden Interpuesta (1PA)",
          t: "APOYO. Elige otro agente CÍRCULO DE HIEROTECNÓLOGOS amigo (salvo APRENTECNÓLOGO o CRIPTECNÓLOGO) a 6\" o menos de este agente y visible para él, o a 6\" o menos de y visible para un agente DESPOTECNÓLOGO amigo que sea visible para este agente. Dicho agente puede realizar de inmediato una acción libre de 1PA, pero no puede mover más de 2\", ni ser retirado y situado a más de 2\" de distancia, durante esa acción, ni realizar una acción que ya haya realizado durante este punto de inflexión, ni tampoco podrá volver a realizar esa acción durante este punto de inflexión. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o al reaccionar. LAS ACCIONES DE TECNOMANTE SE PRESENTAN EN SUS PROPIAS CARTAS",
          isAct: true,
        },
        {
          n: "Reparación Canóptica (1PA)",
          t: "APOYO. Elige un agente CÍRCULO DE HIEROTECNÓLOGOS amigo a 6\" o menos de este agente y visible para él para que recupere 1D3+3 heridas perdidas. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, ni si un agente amigo ya ha realizado esta acción durante este punto de inflexión.",
          isAct: true,
        },
      ],
    },
    {
      id: "acelerador-plasmacita",
      name: "Acelerador Plasmacita",
      type: "ACELERADOR PLASMACITA",
      img: "imagenes/hierotecnologos-img/acelerador-plasmacita.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 5 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "PLASMACITA", "ACELERADOR"],
      w: [{ n: "Chispazo", a: 4, i: "4+", d: "2/3", r: ["Alcance 4\"", "Penetración 1"] }, { n: "Garras", a: 3, i: "5+", d: "1/2", r: [] }],
      ru: [
        {
          n: "Elusivo",
          t: "• Siempre que este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, Terreno aventajado) salvo estar a 2\" o menos.\n• Este agente puede realizar la acción de Retroceder por 1 PA menos.\n• Este agente no puede usar armas que no figuren en su tarjeta de datos, ni realizar acciones únicas salvo Acelerar.",
        },
        {
          n: "Acelerar (1PA)",
          t: "Elige un agente OMNICIDA o INMORTAL amigo a 6\" o menos de este agente y visible para él. Hasta el final de la siguiente activación de dicho agente, suma 1 a su atributo LPA. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "reanimador-plasmacita",
      name: "Reanimador Plasmacita",
      type: "REANIMADOR PLASMACITA",
      img: "imagenes/hierotecnologos-img/reanimador-plasmacita.webp",
      s: { lpa: 2, mov: "7\"", salv: "5+", h: 5 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "MÉDICO", "PLASMACITA", "REANIMADOR"],
      w: [{ n: "Rayo atomizador", a: 4, i: "4+", d: "3/4", r: ["Alcance 6\"", "Letal 5+"] }, { n: "Garras", a: 3, i: "5+", d: "1/2", r: [] }],
      ru: [
        {
          n: "Elusivo",
          t: "• Siempre que este agente tenga una orden de Ocultarse y esté tras cobertura, no puede ser elegido como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, Terreno aventajado) salvo estar a 2\" o menos.\n• Este agente puede realizar la acción de Retroceder por 1 PA menos.\n• Este agente no puede usar armas que no figuren en su tarjeta de datos, ni realizar acciones únicas salvo Reanimar. REANIMAR 1/2PA Elige uno de tus marcadores de Reanimación a 6\" o menos de este agente y visible para él. Tira 1D6: con 3+, un agente amigo es REANIMADO; si has gastado 1 PA adicional, un agente amigo es REANIMADO automáticamente (no hace falta que tires). Un agente REANIMADO debido a esta acción única es desplegado usado si ya fue usado durante este punto de inflexión. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
        },
      ],
    },
    {
      id: "aprentecnologo",
      name: "Aprentecnólogo",
      type: "APRENTECNÓLOGO",
      img: "imagenes/hierotecnologos-img/aprentecnologo.webp",
      s: { lpa: 3, mov: "6\"", salv: "3+", h: 11 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "APRENTECNÓLOGO"],
      w: [
        { n: "Conducto arcano (disparo)", a: 4, i: "3+", d: "4/5", r: ["Penetración 1", "Magnificar*"] },
        { n: "Conducto arcano (combate)", a: 3, i: "4+", d: "3/5", r: [] },
      ],
      ru: [
        {
          n: "Asistencia de Aprentecnólogo",
          t: "Este agente tiene las mismas acciones únicas que el agente CRIPTECNÓLOGO que hayas elegido para la batalla, pero solo puede realizar una acción única de CRIPTECNÓLOGO por punto de inflexión.",
        },
      ],
    },
    {
      id: "omnicida",
      name: "Omnicida",
      type: "OMNICIDA",
      img: "imagenes/hierotecnologos-img/omnicida.webp",
      s: { lpa: 2, mov: "5\"", salv: "3+", h: 10 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "OMNICIDA"],
      w: [
        { n: "Desintegrador sináptico", a: 4, i: "2+", d: "4/3", r: ["Devastadora 2", "Penetración 1", "Pesada (solo Correr)", "Severa"] },
        { n: "Puños", a: 3, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Marca de la Muerte",
          t: "Siempre que este agente termine una acción de Disparar, el blanco recibe una de tus fichas de Marca de la Muerte si no resultó incapacitado (el blanco principal, si es relevante). Siempre que un agente OMNICIDA CÍRCULO DE HIEROTECNÓLOGOS amigo dispare contra un agente enemigo que tenga una de tus fichas de Marca de la Muerte, las armas a distancia de ese agente amigo tienen la regla de armas Buscadora.",
        },
        {
          n: "Visión Multidimensional (1PA)",
          t: "Hasta el inicio de la siguiente activación de este agente, siempre que dispare los agentes enemigos no pueden estar ofuscados. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo.",
          isAct: true,
        },
      ],
    },
    {
      id: "despotecnologo",
      name: "Despotecnólogo Inmortal",
      type: "DESPOTECNÓLOGO",
      img: "imagenes/hierotecnologos-img/despotecnologo-inmortal.webp",
      s: { lpa: 2, mov: "5\"", salv: "3+", h: 11 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "INMORTAL", "DESPOTECNÓLOGO"],
      w: [
        { n: "Bláster gauss", a: 4, i: "3+", d: "4/5", r: ["Penetración 1"] },
        { n: "Carabina tesla", a: 5, i: "3+", d: "3/3", r: ["2\" Devastadora 1"] },
        { n: "Bayoneta", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Firmeza",
          t: "Al determinar el control de un marcador, puedes considerar que este agente tiene un atributo LPA de 3. Si lo haces, esto tiene preferencia sobre todas las demás reglas, lo que significa que cualquier cambio a su atributo LPA se ignora.",
        },
        {
          n: "Orden Interpuesta (1PA)",
          t: "APOYO. Elige otro agente CÍRCULO DE HIEROTECNÓLOGOS amigo (salvo APRENTECNÓLOGO o CRIPTECNÓLOGO) a 6\" o menos de este agente y visible para él. Dicho agente puede realizar de inmediato una acción de 1PA como acción libre (excepto Acelerar), pero no puede mover más de 2\", ni ser retirado y situado a más de 2\" de distancia, durante esa acción, ni realizar una acción que ya haya realizado durante este punto de inflexión, ni tampoco podrá volver a realizar esa acción durante este punto de inflexión. Este agente no puede realizar esta acción si se encuentra en la zona de control de un agente enemigo, o al reaccionar.",
          isAct: true,
        },
      ],
    },
    {
      id: "guardian",
      name: "Guardián Inmortal",
      type: "GUARDIÁN",
      img: "imagenes/hierotecnologos-img/guardian-inmortal.webp",
      s: { lpa: 2, mov: "5\"", salv: "3+", h: 10 },
      kw: ["CÍRCULO DE HIEROTECNÓLOGOS", "NECRÓN", "INMORTAL", "GUARDIÁN"],
      w: [
        { n: "Bláster gauss", a: 4, i: "3+", d: "4/5", r: ["Penetración 1"] },
        { n: "Carabina tesla", a: 5, i: "3+", d: "3/3", r: ["2\" Devastadora 1"] },
        { n: "Bayoneta", a: 4, i: "3+", d: "3/4", r: [] },
      ],
      ru: [
        {
          n: "Firmeza",
          t: "Al determinar el control de un marcador, puedes considerar que este agente tiene un atributo LPA de 3. Si lo haces, esto tiene preferencia sobre todas las demás reglas, lo que significa que cualquier cambio a su atributo LPA se ignora.",
        },
      ],
    },
  ],
  fr: {
    name: "Protocolos de reanimación",
    type: "REGLA DE FACCIÓN",
    text: "La primera vez que cada agente CÍRCULO DE HIEROTECNÓLOGOS amigo resulta incapacitado, antes de retirarlo de la zona de aniquilación, coloca uno de tus marcadores de Reanimación en su zona de control. Luego retíralo como incapacitado, retirando también cualquier ficha y efectos de reglas que tenga (p. ej. la acción Cronometrón de un agente CRONO- MANTE, fichas de Veneno, cambios al atributo LPA, implantes, etc.). En el Paso de Preparación de cada fase de estrategia, elige uno de tus marcadores de Reanimación y tira 1D6: con 1-2, deja ese marcador de Reanimación en la zona de aniquilación y repite este proceso con otro de tus marcadores de Reanimación (si los hay); con 3+, un agente es REANIMADO. Solo puedes elegir cada uno de tus marcadores de Reanimación una vez por punto de inflexión, y en cuanto saques 3+, ya no eliges ningún otro durante ese punto de inflexión. Cuando un agente es REANIMADO:\n• Despliega al agente por el que se colocó ese marcador de Reanimación (deja de estar incapacitado). Debe ser desplegado a 3\" o menos de ese marcador de Reanimación y fuera de la zona de control de todo agente enemigo (si eso no es posible, trata la tirada como si fuera 1-2 en su lugar).\n• Le queda 1 herida restante.\n• Tiene la orden que tú elijas y está apostado.\n• Retira ese marcador de Reanimación. A efectos de la operación de asesinato, tu oponente considera que tu número inicial de agentes CÍRCULO DE HIEROTECNÓLOGOS es 5 (en otras palabras, su nota de asesinato sube cuando un agente CÍRCULO DE HIEROTECNÓLOGOS amigo queda incapacitado, hasta un máximo de 5, y baja cuando un agente CÍRCULO DE HIEROTECNÓLOGOS amigo es REANI- MADO). Como los agentes REANIMADOS ya no están incapacitados, a efectos de la operación de asesinato eso puede hacer que la nota de asesinato de tu oponente descienda durante la batalla (comportando la consecuente pérdida de PV). Sin embargo, no cambia retroactivamente otros PV que tu oponente haya obtenido (p. ej. debido a operaciones tácticas)",
    orders: [
      {
        n: "Magnificar",
        t: "Algunas armas del APRENTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS y CRIPTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS en las reglas de este comando tienen la regla de armas Magnificar, explicada a continuación. *Magnificar: Siempre que este agente realice una acción de DISPARAR con esta arma, si el blanco es visible para este agente, y hay otro APRENTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS o CRIPTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS amigo con una orden de trabarse y visible para este agente, puedes usar esta regla. Si lo haces, trata ese agente como el agente activo a efectos de determinar un blanco válido, cobertura y ofuscación. Si lo haces, esta arma tiene la regla de armas Incesante hasta el final de esa acción.",
      },
      {
        n: "Metal viviente",
        t: "En el paso de preparación de cada fase de estrategia, antes de resolver todas las otras reglas de facción de este paso (p. ej. Protocolos de reanimación), cada agente CÍRCULO DE HIEROTECNÓLOGOS amigo recupera hasta 1D3+1 heridas perdidas (tira por separado por cada uno).",
      },
    ],
  },
  frs: [
    {
      name: "Protocolos de reanimación",
      text: "La primera vez que cada agente CÍRCULO DE HIEROTECNÓLOGOS amigo resulta incapacitado, antes de retirarlo de la zona de aniquilación, coloca uno de tus marcadores de Reanimación en su zona de control. Luego retíralo como incapacitado, retirando también cualquier ficha y efectos de reglas que tenga (p. ej. la acción Cronometrón de un agente CRONO- MANTE, fichas de Veneno, cambios al atributo LPA, implantes, etc.). En el Paso de Preparación de cada fase de estrategia, elige uno de tus marcadores de Reanimación y tira 1D6: con 1-2, deja ese marcador de Reanimación en la zona de aniquilación y repite este proceso con otro de tus marcadores de Reanimación (si los hay); con 3+, un agente es REANIMADO. Solo puedes elegir cada uno de tus marcadores de Reanimación una vez por punto de inflexión, y en cuanto saques 3+, ya no eliges ningún otro durante ese punto de inflexión. Cuando un agente es REANIMADO:\n• Despliega al agente por el que se colocó ese marcador de Reanimación (deja de estar incapacitado). Debe ser desplegado a 3\" o menos de ese marcador de Reanimación y fuera de la zona de control de todo agente enemigo (si eso no es posible, trata la tirada como si fuera 1-2 en su lugar).\n• Le queda 1 herida restante.\n• Tiene la orden que tú elijas y está apostado.\n• Retira ese marcador de Reanimación. A efectos de la operación de asesinato, tu oponente considera que tu número inicial de agentes CÍRCULO DE HIEROTECNÓLOGOS es 5 (en otras palabras, su nota de asesinato sube cuando un agente CÍRCULO DE HIEROTECNÓLOGOS amigo queda incapacitado, hasta un máximo de 5, y baja cuando un agente CÍRCULO DE HIEROTECNÓLOGOS amigo es REANI- MADO). Como los agentes REANIMADOS ya no están incapacitados, a efectos de la operación de asesinato eso puede hacer que la nota de asesinato de tu oponente descienda durante la batalla (comportando la consecuente pérdida de PV). Sin embargo, no cambia retroactivamente otros PV que tu oponente haya obtenido (p. ej. debido a operaciones tácticas)",
      subs: [],
    },
    {
      name: "Magnificar",
      text: "Algunas armas del APRENTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS y CRIPTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS en las reglas de este comando tienen la regla de armas Magnificar, explicada a continuación. *Magnificar: Siempre que este agente realice una acción de DISPARAR con esta arma, si el blanco es visible para este agente, y hay otro APRENTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS o CRIPTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS amigo con una orden de trabarse y visible para este agente, puedes usar esta regla. Si lo haces, trata ese agente como el agente activo a efectos de determinar un blanco válido, cobertura y ofuscación. Si lo haces, esta arma tiene la regla de armas Incesante hasta el final de esa acción.",
      subs: [],
    },
    {
      name: "Metal viviente",
      text: "En el paso de preparación de cada fase de estrategia, antes de resolver todas las otras reglas de facción de este paso (p. ej. Protocolos de reanimación), cada agente CÍRCULO DE HIEROTECNÓLOGOS amigo recupera hasta 1D3+1 heridas perdidas (tira por separado por cada uno).",
      subs: [],
    },
  ],
  pl: {
    s: [
      {
        n: "Asalto implacable",
        t: "Siempre que un agente CÍRCULO DE HIEROTECNÓLOGOS amigo dispare contra un agente a 8\" o menos de él, las armas a distancia de ese agente amigo tienen la regla de armas Equilibrada. Ten en cuenta que cuando usas la regla de armas Magnificar, este agente aún debe encontrarse a 8\" o menos del blanco para poder usar esta regla (no del otro agente amigo desde el cuál estás determinando un blanco válido).",
      },
      {
        n: "Dirigir subordinados",
        t: "Elige una de las siguientes opciones:\n• APOYO. Cada otro agente CÍRCULO DE HIEROTECNÓLOGOS amigo a 6\" o menos de un agente CRIPTECNÓLOGO amigo y visible para él puede realizar inmediatamente una acción libre de Correr en el orden que elijas.\n• APOYO. Cada otro agente CÍRCULO DE HIEROTECNÓLOGOS amigo (salvo CRIPTECNÓLOGO) a 3\" o menos de un agente APRENTECNÓLOGO amigo y visible para él puede realizar inmediatamente una acción libre de Correr en el orden que elijas.",
      },
      {
        n: "Androides imperecederos",
        t: "Siempre que un agente dispare contra un agente CÍRCULO DE HIEROTECNÓLOGOS amigo, si no puedes guardar salvaciones por cobertura, puedes guardar uno de tus dados de defensa como éxito normal sin tirarlo.",
      },
      {
        n: "Eliminación metódica",
        t: "Las armas de combate de agentes CÍRCULO DE HIEROTECNÓLOGOS amigos tienen la regla de armas Certera 1. Siempre que un agente CÍRCULO DE HIEROTECNÓLOGOS amigo combata durante una activación en la que no se haya movido más que su atributo Movimiento, o cuando contraataque, en lugar de eso sus armas de combate tienen la regla de armas Certera 2.",
      },
    ],
    f: [
      {
        n: "Control cortical",
        t: "Usa este ardid de tiroteo cuando un agente APRENTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS o CRIPTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS amigo realiza una acción única de APOYO. Hasta el final de esa acción, al elegir otro agente amigo, ignora el requisito de distancia (solo es un requisito la visibilidad).",
      },
      {
        n: "Emboscada dimensional",
        t: "Usa este ardid de tiroteo durante la activación de un agente OMNICIDA CÍRCULO DE HIEROTECNÓLOGOS amigo, si tiene una orden de ocultarse. Durante esa activación, ese agente puede realizar una acción de Ponerse en guardia (ver reglas de combate cerrado, en el Reglamento de Kill Team) sin importar la zona de aniquilación y aún teniendo una orden de ocultarse, pero cuando realices la acción libre de Combatir o Disparar durante la interrupción, debes cambiar su orden por trabarse.",
      },
      {
        n: "Función reanimada",
        t: "Usa este ardid de tiroteo al determinar el control de un marcador. Elige uno de tus marcadores de Reanimación. Hasta el inicio del siguiente punto de inflexión, al determinar el control de un marcador, ese marcador de Reanimación cuenta como un agente CÍRCULO DE HIEROTECNÓLOGOS amigo con un atributo LPA de 1. A efectos de la operación táctica Mártires (Operaciones Aprobadas 2025), este ardid no tiene efecto.",
      },
      {
        n: "Rayo viviente",
        t: "Usa este ardid de tiroteo cuando un agente INMORTAL CÍRCULO DE HIEROTECNÓLOGOS amigo realice una acción de Disparar y elijas una carabina tesla. Hasta el final de dicha acción, esa arma no tiene las 2\" de su regla de armas Devastadora, pero tiene la regla de armas Área 2\".",
      },
    ],
  },
  eq: [
    {
      n: "Conductos magnificadores",
      t: "Una vez por punto de inflexión, cuando un agente APRENTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS o CRIPTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS amigo realice una acción de Disparar, puedes usar esta regla. Si lo haces, elige otro agente CÍRCULO DE HIEROTECNÓLOGOS amigo (salvo PLASMACITA) que tenga una orden de trabarse, no tenga agentes enemigos en su zona de control, y sea visible para ese agente amigo. Hasta el final de esa acción, puede tratarse a ese otro agente amigo como el agente activo para la regla de armas Magnificar.",
    },
    {
      n: "Tejido tesla",
      t: "Una vez por punto de inflexión, cuando un agente enemigo termine la acción de CARGAR con agentes CÍRCULO DE HIEROTECNÓLOGOS amigos en su zona de control, puedes usar esta regla. Si lo haces, inflige 1D3+1 daños a ese agente enemigo.",
    },
    {
      n: "Cambiafases",
      t: "Una vez por punto de inflexión, cuando un agente dispare contra un agente CRIPTECNÓLOGO amigo, al inicio del paso de Tirar dados de defensa, puedes usar esta regla. Si lo haces, empeora en 1 la x de la regla de armas Penetración (si procede) hasta el final de esa secuencia. Ten en cuenta que en tal caso Penetración 1 pasaría a ignorarse.",
    },
    {
      n: "Cubo teseráctico",
      t: "En el Paso de preparación de cada fase de estrategia, cuando ganes PM, si un agente CRIPTECNÓLOGO amigo que no esté incapacitado, se encuentre fuera de la zona de control de todos los agentes enemigos y no ha sido REANIMADO durante este punto de inflexión, puedes usar esta regla. Si lo haces, tira 1D6: con un resultado de 1, no puedes usar esta regla durante el resto de la batalla; con un resultado de 4+, ganas 1PM. En cuanto hayas ganado 2PM con esta regla, ya no podrás usarla más durante el resto de la batalla.",
    },
  ],
  er: [
    {
      v: "Fe de erratas · Noviembre 2026",
      ee: [
        {
          s: "Agente tecnomante, acción reparación canóptica",
          t: "Cambia la parte relevante de la segunda frase por: \"Elige 1 agente CÍRCULO DE HIEROTECNÓLOGOS amigo a 6\" o menos de este agente y visible para él para que recupere 1D3+3 heridas perdidas\".",
        },
        {
          s: "Agentes plasmacita, regla elusivo",
          t: "Cambia el primer punto a: “Siempre que este agente tenga una orden de Ocultarse y esté tras cobertura, no puede elegirse como blanco válido, teniendo esto prioridad sobre todas las demás reglas (p. ej. Buscadora, terreno Aventajado) salvo estar a 2\" o menos\".",
        },
        {
          s: "Agente cronomante, acción astilla temporal",
          t: "Cambia el efecto a: “APOYO. Elige otro agente CÍRCULO DE HIEROTECNÓLOGOS amigo usado a 5\" o menos de este agente y visible para él. Retíralo de la zona de aniquilación y vuelve a desplegarlo a 5\" o menos en horizontal de este agente y visible para él, en una ubicación en la que pueda ser colocado. Recuerda que el equipo universal Aparato de comunicaciones solo afecta la primera distancia de esta regla\". Cambiar la parte relevante de la condición a: ”[…] un agente enemigo, durante el primer punto de inflexión, o si un agente amigo ya ha realizado esta acción durante este punto de inflexión\".",
        },
        {
          s: "Agente cronomante, acción cronometrón",
          t: "Cambia la parte relevante de la última frase del efecto por: “[...] resta 1 al atributo Atq de las armas de un agente cuando esté disparando, combatiendo o contraatacando contra ese agente elegido”.",
        },
        {
          s: "Agente cronomante, acción nanominas contratemporales",
          t: "Cambia la primera y segunda frase del efecto a: \"Coloca tu marcador de Nanominas contratemporales visible para este agente y a 8\" o menos de él, o a 8\" o menos de este agente y en el terreno Aventajado de un elemento de terreno visible para este agente. Siempre que un agente enemigo esté a 4\" o menos de tu marcador de Nanomina contratemporal, resta 2\" a su atributo Movimiento\".",
        },
        {
          s: "Agente psicomante, acción sudario de pesadilla",
          t: "Cambiar las partes relevantes del efecto a: “[…] siempre que un agente enemigo a 4\" o menos de este agente dispare, combata, o contraataque, tu oponente no puede repetir sus dados de ataque y no puede guardar dados de ataque con un resultado menor de 6 como éxitos críticos (p.ej. por reglas como Letal, Severa o Penetración)\".",
        },
        {
          s: "Agente tecnomante, acción reparación canóptica",
          t: "Cambia el efecto a: \"APOYO. Elige 1 agente CÍRCULO DE HIEROTECNÓLOGOS amigo a 6\" o menos de este agente y visible para él para que recupere 2D3 heridas perdidas.”",
        },
      ],
    },
    {
      v: "Erratas anteriores",
      ee: [
        {
          s: "Agente tecnomante, acción potenciar arma",
          t: "Añade este texto al final del efecto: “Recuerda que si eliges un báculo de luz o un conducto arcano, solo eliges las reglas se arma adicionales del perfil de combate o a distancia de esa arma, no ambos.”",
        },
        {
          s: "Agentes cronomante, psicomante y tecnomante, acción orden interpuesta",
          t: "Cambia las partes relevantes de la segunda frase del efecto por: “[…] a 6\" o menos de este agente y visible para él, o a 6\" o menos de y visible para un agente DESPOTECNÓLOGO amigo que sea visible para este agente\".",
        },
        {
          s: "Agente despotecnólogo inmortal, acción orden interpuesta",
          t: "Cambia la parte relevante de la última frase del efecto por: “Ese agente elegido puede realizar inmediatamente una acción de 1 PA libre (excepto Acelerar); [...]”",
        },
        {
          s: "Agentes cronomante, psicomante, tecnomante y despotecnólogo inmortal, acción orden interpuesta",
          t: "Cambiar la parte relevante de la tercera frase del efecto a: “[…] no puede mover más de y no puede retirarse del juego y desplegarse a más de 2\" durante esa acción, […]” Cambiar la parte relevante de la condición a: ”[…] un agente enemigo, o como reacción.”",
        },
        {
          s: "Ardides de tiroteo, función reanimada",
          t: "Añade este texto al final: “A efectos de la operación táctica Mártires (Operaciones Aprobadas 2025), este ardid no tiene efecto\".",
        },
        {
          s: "Reglas de facción, metal viviente",
          t: "Cambia la parte relevante de la primera frase por: \"En el paso de preparación de cada fase de estrategia, antes de resolver todas las otras reglas de faction de este paso (p. ej. la regla de facción Protocolos de reanimación), […]\"",
        },
        {
          s: "Regla de facción, protocolos de reanimación",
          t: "Cambia el segundo punto a: “• Le queda 1 herida restante.” Cambia el último párrafo por: “Como los agentes REANIMADOS ya no están incapacitados, a efectos de la operación de asesinato eso puede hacer que la nota de asesinato de tu oponente descienda durante la batalla (comportando la consecuente pérdida de PV). Sin embargo, no cambia retroactivamente otros PV que tu oponente haya obtenido (p. ej. debido a operaciones tácticas)”.",
        },
        {
          s: "Regla de facción, magnificar, regla de arma magnificar",
          t: "Cambia a: \"Siempre que este agente realice la acción de Disparar con esta arma, si el blanco es visible para este agente, y otro agente amigo APRENTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS o CRIPTECNÓLOGO CÍRCULO DE HIEROTECNÓLOGOS que tiene una orden de Trabarse y no tiene agentes enemigos en su zona de control es visible para este agente, puedes usar esta regla. Si lo haces, trata ese agente como el agente activo a efectos de determinar un blanco válido, a efectos de las condiciones de la acción de Disparar, y a efectos de cobertura y ofuscación. Si lo haces, esta arma tiene la regla de arma Incesante hasta el final de dicha acción\".",
        },
        {
          s: "Equipo de facción, conductos magnificadores",
          t: "Cambia la parte relevante de la segunda frase por: \"[...] elige otro agente CÍRCULO DE HIEROTECNÓLOGOS amigo (salvo PLASMACITA) que tenga una orden de Trabarse, no tenga agentes enemigos en su zona de control, y sea visible para ese agente amigo\". Esta sección aclara interacciones complejas o ambiguas entre reglas. P: ¿Cómo interactúa la regla de arma Magnificar con un agente EXPLORADO LOBO enemigo que está ofuscado debido a la acción Llamar a la tormenta del agente SACERDOTE RÚNICO ESCALDO, cuando el otro agente CÍRCULO DE HIEROTECNÓ- LOGOS amigo desde el que se está determinando un blanco válido está a 3\" o menos de ese agente enemigo? A: El agente EXPLORADOR LOBO no está ofuscado en esta situación. P: ¿Cómo interactúa la regla de arma Magnificar con un agente enemigo que está completamente en un área de humo cuando el agente amigo que se considera el agente activo para determinar blanco válido, cobertura, y ofuscado está a 2\" o menos de ese agente? R: Las granadas de humo y reglas similares (p. ej., Tejer las tinieblas MANDRÁGORAS ) no tienen efecto en esta situación.",
        },
        {
          s: "Equipo de facción, tejido tesla",
          t: "Cambia a: “Una vez por punto de inflexión, cuando un agente enemigo termina la acción de Cargar con algún agente CÍRCULO DE HIEROTECNÓLOGOS amigo en su zona de control, puedes usar esta regla. Si lo haces, inflige 1D3+1 daños a ese agente enemigo\".",
        },
      ],
    },
  ],
  roster: {
    archetypes: ["Reconocimiento", "Seguridad"],
    required: [{ type: "ACELERADOR PLASMACITA", count: 1 }, { type: "REANIMADOR PLASMACITA", count: 1 }],
    pool: {
      slots: 6,
      note: "1 criptecnólogo líder y 5 agentes. Salvo Omnicidas y Guardianes, cada agente solo una vez.",
      entries: [
        {
          type: "CRONOMANTE",
          max: 1,
          section: "Líder (elige 1)",
          loadouts: [{ label: "Bastón eónico", w: [{ n: "Bastón eónico" }] }, { label: "Lanza entrópica", w: [{ n: "Lanza entrópica" }] }],
        },
        { type: "PSICOMANTE", max: 1, section: "Líder (elige 1)" },
        { type: "TECNOMANTE", max: 1, section: "Líder (elige 1)" },
        { type: "APRENTECNÓLOGO", max: 1, section: "Agentes (5)" },
        { type: "OMNICIDA", max: null, section: "Agentes (5)" },
        {
          type: "DESPOTECNÓLOGO",
          max: 1,
          section: "Agentes (5)",
          loadouts: [
            { label: "Bláster gauss; bayoneta", w: [{ n: "Bláster gauss" }, { n: "Bayoneta" }] },
            { label: "Carabina tesla; bayoneta", w: [{ n: "Carabina tesla" }, { n: "Bayoneta" }] },
          ],
        },
        { type: "GUARDIÁN", max: null, key: "g-gauss", label: "Guardián · bláster gauss", section: "Agentes (5)" },
        { type: "GUARDIÁN", max: null, key: "g-tesla", label: "Guardián · carabina tesla", section: "Agentes (5)" },
      ],
    },
    constraints: [
      {
        types: ["CRONOMANTE", "PSICOMANTE", "TECNOMANTE"],
        min: 1,
        max: 1,
        label: "1 líder",
        msg: "Elige exactamente un Cronomante, Psicomante o Tecnomante.",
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

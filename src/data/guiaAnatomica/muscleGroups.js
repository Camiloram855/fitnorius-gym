/**
 * Contenido editorial de la guía anatómica interactiva.
 *
 * Cada grupo muscular declara en qué vista del modelo se puede seleccionar
 * (`views`) y la lista de ejercicios con su técnica, errores comunes y los
 * implementos del catálogo local recomendados.
 */
export const MUSCLE_GROUPS = {
  pectorales: {
    id: 'pectorales',
    name: 'Pectorales',
    latinName: 'Pectoralis Major & Minor',
    views: ['front'],
    region: 'Tren Superior Anterior',
    description:
      'Músculo amplio en forma de abanico ubicado en la parte anterior del tórax. Es responsable de la aducción horizontal del brazo, la flexión del hombro y la rotación interna del húmero, fundamental en todos los movimientos de empuje.',
    primaryFunctions: ['Empuje horizontal', 'Aducción de brazos', 'Estabilidad escapular'],
    exercises: [
      {
        id: 'pec-1',
        name: 'Press de Banca Plano con Barra',
        difficulty: 'Intermedio',
        setsReps: '4 series × 8–10 repeticiones (Descanso: 90s)',
        equipmentLabel: 'Barra Olímpica y Banco Plano',
        equipmentIds: ['barra_olimpica', 'banco_ajustable'],
        videoPlaceholderLabel: 'Press de Banca Plano con Barra — Técnica de Retracción Escapular y Trayectoria',
        videoDuration: '01:45',
        steps: [
          'Acuéstate boca arriba sobre el banco con los ojos alineados justo debajo de la barra y los pies firmemente apoyados en el suelo.',
          'Junta y desciende tus escápulas contra el respaldo (retracción escapular) generando un ligero arco lumbar natural.',
          'Sujeta la barra con un agarre ligeramente más ancho que el ancho de tus hombros, rodeando la barra con los pulgares.',
          'Desengancha la barra, bájala de forma controlada hasta rozar la línea media del pecho con los codos a unos 45° del torso.',
          'Empuja explosivamente hacia arriba hasta extender los brazos sin perder la compactación de los hombros.',
        ],
        commonErrors: [
          'Abrir los codos a 90° respecto al torso, lo que sobrecarga el manguito rotador.',
          'Rebotar la barra contra el esternón o despegar los glúteos del banco.',
          'Perder la retracción escapular al final de la fase de empuje.',
        ],
      },
      {
        id: 'pec-2',
        name: 'Aperturas Inclinadas con Mancuernas',
        difficulty: 'Intermedio',
        setsReps: '3 series × 12–15 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Mancuernas Hexagonales y Banco Ajustable (30°)',
        equipmentIds: ['mancuernas_hex', 'banco_ajustable'],
        videoPlaceholderLabel: 'Aperturas Inclinadas con Mancuernas — Enfoque en Fibras Claviculares',
        videoDuration: '01:20',
        steps: [
          'Ajusta el respaldo del banco a una inclinación de 30° a 45° para enfatizar la porción clavicular (superior) del pectoral.',
          'Sostén una mancuerna en cada mano sobre el pecho con las palmas enfrentadas y una ligera semiflexión fija en los codos.',
          'Inhala y abre los brazos en un arco amplio hacia los lados hasta sentir un estiramiento profundo y controlado en el pecho.',
          'Exhala y reúne las mancuernas siguiendo el mismo arco, contrayendo intensamente los pectorales en la parte superior.',
        ],
        commonErrors: [
          'Bajar las mancuernas demasiado profundo por debajo de la línea de los hombros.',
          'Convertir el movimiento en un press doblando excesivamente los codos durante la bajada.',
        ],
      },
      {
        id: 'pec-3',
        name: 'Flexiones de Pecho con Resistencia (Push-Ups)',
        difficulty: 'Principiante',
        setsReps: '3 series × 12–20 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Colchoneta Deportiva y Banda de Resistencia (opcional)',
        equipmentIds: ['colchoneta_pro', 'bandas_resistencia'],
        videoPlaceholderLabel: 'Flexiones de Pecho Estrictas — Alineación de Core y Control Excéntrico',
        videoDuration: '01:10',
        steps: [
          'Coloca las manos en el suelo ligeramente más abiertas que los hombros y mantén el cuerpo en una línea recta de cabeza a talones.',
          'Activa glúteos y abdomen para evitar que la cadera se hunda.',
          'Desciende el pecho hasta quedar a pocos centímetros del suelo manteniendo los codos apuntando hacia atrás en diagonal (45°).',
          'Empuja el suelo con firmeza hasta volver a la posición inicial.',
        ],
        commonErrors: [
          'Dejar caer la zona lumbar o elevar demasiado los glúteos.',
          'Adelantar el cuello buscando tocar el suelo con la barbilla antes que con el pecho.',
        ],
      },
    ],
  },

  hombros: {
    id: 'hombros',
    name: 'Hombros (Deltoides)',
    latinName: 'Deltoideus (Anterior, Lateral & Posterior)',
    views: ['front', 'back'],
    region: 'Cintura Escapular',
    description:
      'Músculo triangular dividido en tres cabezas (anterior, lateral y posterior) que rodea la articulación glenohumeral. Proporciona movilidad multidireccional al brazo y otorga amplitud y estética atlética al tren superior.',
    primaryFunctions: ['Abducción del brazo', 'Flexión y extensión de hombro', 'Estabilización articular'],
    exercises: [
      {
        id: 'hom-1',
        name: 'Press Militar Sentado con Mancuernas',
        difficulty: 'Intermedio',
        setsReps: '4 series × 8–12 repeticiones (Descanso: 90s)',
        equipmentLabel: 'Mancuernas Hexagonales y Banco Ajustable (85°)',
        equipmentIds: ['mancuernas_hex', 'banco_ajustable'],
        videoPlaceholderLabel: 'Press Militar con Mancuernas — Plano Escapular y Estabilidad Lumbar',
        videoDuration: '01:35',
        steps: [
          'Siéntate con la espalda firme contra el respaldo casi vertical (80°–85°) y los pies bien apoyados.',
          'Lleva las mancuernas a la altura de las orejas con los codos ligeramente adelantados respecto al tronco (plano escapular).',
          'Empuja las mancuernas verticalmente hacia arriba sin chocarlas en la cima.',
          'Desciende de manera controlada en 2–3 segundos hasta volver a la altura de las orejas.',
        ],
        commonErrors: [
          'Arquear excesivamente la espalda baja al fatigarse en las últimas repeticiones.',
          'Bajar las mancuernas demasiado poco (rango de movimiento incompleto).',
        ],
      },
      {
        id: 'hom-2',
        name: 'Elevaciones Laterales Controladas',
        difficulty: 'Principiante',
        setsReps: '4 series × 12–15 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Mancuernas Hexagonales o Bandas de Resistencia',
        equipmentIds: ['mancuernas_hex', 'bandas_resistencia'],
        videoPlaceholderLabel: 'Elevaciones Laterales — Aislamiento de Deltoides Medio sin Impulso',
        videoDuration: '01:15',
        steps: [
          'De pie con el torso erguido y una ligera inclinación hacia adelante (10°), sostén las mancuernas a los costados.',
          'Eleva los brazos hacia los lados liderando el movimiento con los codos hasta alcanzar la altura de los hombros.',
          'Haz una breve pausa de medio segundo arriba y desciende resistiendo la gravedad.',
        ],
        commonErrors: [
          'Balancear el tronco para levantar más peso del que el deltoides puede controlar.',
          'Encoger los trapecios llevando los hombros hacia las orejas.',
        ],
      },
      {
        id: 'hom-3',
        name: 'Pájaros (Elevaciones Posteriores) Inclinado',
        difficulty: 'Intermedio',
        setsReps: '3 series × 15 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Mancuernas Hexagonales o Banco Inclinado',
        equipmentIds: ['mancuernas_hex', 'banco_ajustable'],
        videoPlaceholderLabel: 'Pájaros para Deltoides Posterior — Postura y Alineación',
        videoDuration: '01:18',
        steps: [
          'Inclina el torso hacia adelante manteniendo la espalda completamente neutra (o apoya el pecho en un banco inclinado).',
          'Con las palmas enfrentadas, abre los brazos hacia afuera enfocándote en la parte posterior del hombro.',
          'Controla el regreso sin dejar caer el peso por inercia.',
        ],
        commonErrors: [
          'Juntar en exceso las escápulas robando trabajo al deltoides posterior en favor del romboides.',
        ],
      },
    ],
  },

  biceps: {
    id: 'biceps',
    name: 'Bíceps',
    latinName: 'Biceps Brachii & Brachialis',
    views: ['front'],
    region: 'Brazo Anterior',
    description:
      'Compuesto por cabeza larga y cabeza corta, el bíceps braquial flexiona el codo, supina el antebrazo y colabora en la flexión del hombro. Trabajarlo junto al braquial aporta volumen y definición al brazo.',
    primaryFunctions: ['Flexión de codo', 'Supinación del antebrazo', 'Estabilidad anterior del hombro'],
    exercises: [
      {
        id: 'bic-1',
        name: 'Curl de Bíceps Estricto con Barra Z',
        difficulty: 'Principiante',
        setsReps: '4 series × 10–12 repeticiones (Descanso: 75s)',
        equipmentLabel: 'Barra Z Olímpica Cromada',
        equipmentIds: ['barra_z'],
        videoPlaceholderLabel: 'Curl con Barra Z — Aislamiento de Bíceps sin Balanceo',
        videoDuration: '01:22',
        steps: [
          'Sujeta la barra Z en sus curvaturas ergonómicas con las palmas mirando hacia arriba/adentro.',
          'Mantén los codos pegados a los costados del torso y el abdomen contraído.',
          'Flexiona los codos elevando la barra hasta la altura del pecho sin adelantar los hombros.',
          'Desciende lentamente hasta extender casi por completo los brazos.',
        ],
        commonErrors: [
          'Impulsar la barra con la zona lumbar echando los hombros hacia atrás.',
          'Adelantar excesivamente los codos al subir.',
        ],
      },
      {
        id: 'bic-2',
        name: 'Curl Alterno Supino + Martillo con Mancuernas',
        difficulty: 'Principiante',
        setsReps: '3 series × 12 repeticiones por brazo (Descanso: 60s)',
        equipmentLabel: 'Mancuernas Hexagonales',
        equipmentIds: ['mancuernas_hex'],
        videoPlaceholderLabel: 'Curl Alterno con Supinación — Activación Completa del Bíceps',
        videoDuration: '01:12',
        steps: [
          'Comienza con las mancuernas a los lados en agarre neutro (palmas mirando al cuerpo).',
          'Al iniciar la flexión del codo, gira la muñeca hacia afuera (supinación) para que el meñique quede más alto que el pulgar arriba.',
          'Alterna con repeticiones en agarre martillo para estimular también el braquial y braquiorradial.',
        ],
        commonErrors: [
          'Subir ambas mancuernas apresuradamente perdiendo la tensión excéntrica en la bajada.',
        ],
      },
    ],
  },

  triceps: {
    id: 'triceps',
    name: 'Tríceps',
    latinName: 'Triceps Brachii (Cabeza Larga, Lateral y Medial)',
    views: ['back'],
    region: 'Brazo Posterior',
    description:
      'Representa aproximadamente dos tercios de la masa muscular del brazo. Su función principal es la extensión del codo, además de asistir en la extensión y aducción del hombro mediante su cabeza larga.',
    primaryFunctions: ['Extensión de codo', 'Asistencia en empujes', 'Estabilidad posterior del brazo'],
    exercises: [
      {
        id: 'tri-1',
        name: 'Press Francés (Rompecráneos) con Barra Z',
        difficulty: 'Intermedio',
        setsReps: '4 series × 10–12 repeticiones (Descanso: 75s)',
        equipmentLabel: 'Barra Z y Banco Plano',
        equipmentIds: ['barra_z', 'banco_ajustable'],
        videoPlaceholderLabel: 'Press Francés con Barra Z — Trabajo de Cabeza Larga del Tríceps',
        videoDuration: '01:40',
        steps: [
          'Acuéstate en el banco plano sosteniendo la barra Z con los brazos extendidos verticalmente y ligeramente inclinados hacia atrás (10°).',
          'Manteniendo los codos fijos apuntando al techo, flexiona los antebrazos llevando la barra justo detrás de la coronilla.',
          'Extiende los codos con control contrayendo los tríceps sin abrir los brazos hacia los lados.',
        ],
        commonErrors: [
          'Abrir excesivamente los codos hacia afuera durante la extensión.',
          'Mover los hombros hacia adelante y atrás convirtiendo el ejercicio en un pull-over.',
        ],
      },
      {
        id: 'tri-2',
        name: 'Extensiones de Tríceps sobre la Cabeza con Mancuerna o Banda',
        difficulty: 'Principiante',
        setsReps: '3 series × 12–15 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Mancuerna Hexagonal o Banda de Resistencia',
        equipmentIds: ['mancuernas_hex', 'bandas_resistencia'],
        videoPlaceholderLabel: 'Extensión Overhead — Máximo Estiramiento de Cabeza Larga',
        videoDuration: '01:15',
        steps: [
          'De pie o sentado, sostén una mancuerna con ambas manos por detrás de la cabeza con los codos apuntando hacia arriba.',
          'Extiende los antebrazos hasta bloquear suavemente los codos arriba sin arquear la espalda baja.',
          'Desciende despacio sintiendo el estiramiento completo en la parte posterior del brazo.',
        ],
        commonErrors: [
          'Hiperextender el cuello hacia adelante o arquear la zona lumbar por falta de movilidad.',
        ],
      },
    ],
  },

  antebrazos: {
    id: 'antebrazos',
    name: 'Antebrazos',
    latinName: 'Brachioradialis, Flexores y Extensores del Carpo',
    views: ['front', 'back'],
    region: 'Extremidad Superior Distal',
    description:
      'Conjunto complejo de músculos flexores, extensores y el braquiorradial. Determinan la fuerza de agarre (grip), protegen la articulación de la muñeca y transfieren fuerza en dominadas, remos y peso muerto.',
    primaryFunctions: ['Fuerza de agarre', 'Flexión y extensión de muñeca', 'Pronosupinación'],
    exercises: [
      {
        id: 'ant-1',
        name: 'Paseo del Granjero Pesado (Farmer’s Walk)',
        difficulty: 'Principiante',
        setsReps: '4 series × 30–40 metros (Descanso: 75s)',
        equipmentLabel: 'Mancuernas Hexagonales Pesadas o Kettlebells',
        equipmentIds: ['mancuernas_hex', 'kettlebell'],
        videoPlaceholderLabel: 'Farmer’s Walk — Fuerza Funcional de Agarre y Estabilidad de Core',
        videoDuration: '01:05',
        steps: [
          'Toma un par de mancuernas o kettlebells pesadas a los lados del cuerpo con el pecho erguido y hombros atrás.',
          'Camina a paso firme y controlado manteniendo las muñecas neutras y apretando con fuerza los mangos.',
          'Evita que las pesas golpeen tus piernas estabilizando el tronco en cada paso.',
        ],
        commonErrors: [
          'Encorvar los hombros hacia adelante o caminar demasiado rápido perdiendo control postural.',
        ],
      },
      {
        id: 'ant-2',
        name: 'Curl Invertido (Prono) con Barra Z',
        difficulty: 'Intermedio',
        setsReps: '3 series × 12–15 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Barra Z Olímpica',
        equipmentIds: ['barra_z'],
        videoPlaceholderLabel: 'Curl Prono con Barra Z — Desarrollo de Braquiorradial y Extensores',
        videoDuration: '01:14',
        steps: [
          'Sujeta la barra Z con las palmas mirando hacia abajo (agarre prono) y codos pegados al cuerpo.',
          'Eleva la barra manteniendo las muñecas rectas y alineadas con los antebrazos.',
          'Baja lentamente controlando todo el recorrido.',
        ],
        commonErrors: [
          'Doblar las muñecas hacia abajo al llegar a la parte más alta del movimiento.',
        ],
      },
    ],
  },

  abdominales: {
    id: 'abdominales',
    name: 'Abdominales',
    latinName: 'Rectus Abdominis & Transversus Abdominis',
    views: ['front'],
    region: 'Core Anterior',
    description:
      'El recto abdominal y el transverso forman la pared anterior del núcleo (core). Su papel clave es la flexión de la columna, el control de la inclinación pélvica y la estabilización anti-extensión bajo cargas pesadas.',
    primaryFunctions: ['Flexión de tronco', 'Estabilidad anti-extensión', 'Control pélvico'],
    exercises: [
      {
        id: 'abd-1',
        name: 'Despliegues con Rueda Abdominal (Ab Wheel Rollout)',
        difficulty: 'Avanzado',
        setsReps: '3 series × 8–12 repeticiones (Descanso: 75s)',
        equipmentLabel: 'Rueda Abdominal Doble + Colchoneta',
        equipmentIds: ['rueda_abdominal', 'colchoneta_pro'],
        videoPlaceholderLabel: 'Ab Wheel Rollout — Técnica Anti-Extensión y Retroversión Pélvica',
        videoDuration: '01:30',
        steps: [
          'Arrodíllate sobre la almohadilla, sujeta la rueda abdominal y realiza una ligera retroversión pélvica (mete glúteos y abdomen).',
          'Rueda lentamente hacia adelante extendiendo brazos y cadera sin que la zona lumbar se arquee.',
          'Detente antes de perder la tensión abdominal y regresa contrayendo el recto abdominal.',
        ],
        commonErrors: [
          'Dejar caer la cadera hacia el suelo generando hiperextensión y dolor lumbar.',
          'Regresar tirando solo con los brazos y la cadera en lugar de flexionar el abdomen.',
        ],
      },
      {
        id: 'abd-2',
        name: 'Elevaciones de Piernas Colgado en Barra',
        difficulty: 'Intermedio',
        setsReps: '3 series × 10–15 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Barra de Dominadas Multifunción',
        equipmentIds: ['barra_dominadas'],
        videoPlaceholderLabel: 'Elevaciones de Piernas Colgado — Enfoque en Porción Infraumbilical',
        videoDuration: '01:18',
        steps: [
          'Cuélgate de la barra con agarre firme y activa ligeramente las escápulas para evitar balanceos.',
          'Eleva las piernas (extendidas o con rodillas flexionadas) enrollando la pelvis hacia el pecho en la parte superior.',
          'Desciende de manera controlada evitando que el cuerpo oscile.',
        ],
        commonErrors: [
          'Subir las piernas únicamente con los flexores de cadera sin curvar la pelvis hacia arriba.',
        ],
      },
    ],
  },

  oblicuos: {
    id: 'oblicuos',
    name: 'Oblicuos',
    latinName: 'Obliquus Externus & Internus Abdominis',
    views: ['front'],
    region: 'Core Lateral',
    description:
      'Situados en los laterales del abdomen, los oblicuos internos y externos controlan la rotación del tronco, la flexión lateral y resisten fuerzas de rotación (anti-rotación), enmarcando la cintura atlética.',
    primaryFunctions: ['Rotación de tronco', 'Flexión lateral', 'Estabilidad anti-rotación'],
    exercises: [
      {
        id: 'obl-1',
        name: 'Press Pallof Anti-Rotación con Banda',
        difficulty: 'Principiante',
        setsReps: '3 series × 12 repeticiones por lado (Descanso: 45s)',
        equipmentLabel: 'Banda de Resistencia Power Band',
        equipmentIds: ['bandas_resistencia'],
        videoPlaceholderLabel: 'Press Pallof con Banda — Estabilidad Profunda de Oblicuos',
        videoDuration: '01:10',
        steps: [
          'Ancla una banda de resistencia a la altura del pecho y colócate de costado con tensión inicial en la banda.',
          'Sostén el extremo con ambas manos pegado al esternón y semiflexiona ligeramente las rodillas.',
          'Extiende los brazos hacia adelante resistiendo la fuerza lateral de la banda que intenta girar tu torso.',
          'Mantén 2 segundos al frente y regresa al pecho con control.',
        ],
        commonErrors: [
          'Permitir que los hombros o la cadera giren hacia el punto de anclaje de la banda.',
        ],
      },
      {
        id: 'obl-2',
        name: 'Plancha Lateral con Elevación de Cadera',
        difficulty: 'Intermedio',
        setsReps: '3 series × 30–40s por lado (Descanso: 45s)',
        equipmentLabel: 'Colchoneta Deportiva Alta Densidad',
        equipmentIds: ['colchoneta_pro'],
        videoPlaceholderLabel: 'Plancha Lateral Dinámica — Fortalecimiento del Cinturón Lateral',
        videoDuration: '01:08',
        steps: [
          'Apoya el antebrazo derecho en la colchoneta con el codo exactamente debajo del hombro y los pies apilados.',
          'Eleva la cadera formando una línea recta lateral desde la cabeza hasta los talones.',
          'Mantén la posición o realiza descensos y elevaciones controladas de cadera.',
        ],
        commonErrors: [
          'Dejar caer el hombro superior hacia adelante o adelantar el codo respecto al hombro.',
        ],
      },
    ],
  },

  trapecios: {
    id: 'trapecios',
    name: 'Trapecios',
    latinName: 'Trapezius (Porción Superior, Media e Inferior)',
    views: ['front', 'back'],
    region: 'Espalda Alta y Cuello',
    description:
      'Músculo extenso en forma de diamante que abarca desde la base del cráneo hasta la columna torácica media y la escápula. Controla la elevación, retracción y depresión escapular, clave para una postura sólida.',
    primaryFunctions: ['Elevación escapular', 'Retracción y depresión de escápulas', 'Soporte cervical'],
    exercises: [
      {
        id: 'tra-1',
        name: 'Encogimientos de Hombros con Mancuernas Pesadas',
        difficulty: 'Principiante',
        setsReps: '4 series × 12–15 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Mancuernas Hexagonales',
        equipmentIds: ['mancuernas_hex'],
        videoPlaceholderLabel: 'Encogimientos con Mancuernas — Contracción Isométrica Superior',
        videoDuration: '01:05',
        steps: [
          'De pie con una mancuerna en cada mano a los costados, mantén el cuello neutro y la mirada al frente.',
          'Eleva los hombros directamente hacia las orejas en línea recta (sin rotarlos).',
          'Sostén la contracción máxima arriba durante 1–2 segundos y baja lentamente estirando el trapecio.',
        ],
        commonErrors: [
          'Hacer círculos con los hombros, lo cual no aporta beneficio muscular y estresa la articulación.',
          'Adelantar la cabeza mientras se encogen los hombros.',
        ],
      },
      {
        id: 'tra-2',
        name: 'Remo al Mentón Agarre Ancho con Barra Z',
        difficulty: 'Intermedio',
        setsReps: '3 series × 10–12 repeticiones (Descanso: 75s)',
        equipmentLabel: 'Barra Z Olímpica',
        equipmentIds: ['barra_z'],
        videoPlaceholderLabel: 'Remo Alto con Barra Z — Activación de Trapecio Superior y Deltoides',
        videoDuration: '01:20',
        steps: [
          'Toma la barra Z con un agarre al ancho de los hombros (evita agarres excesivamente cerrados).',
          'Eleva la barra pegada al cuerpo guiando el movimiento con los codos hasta la altura del pecho superior.',
          'Controla la bajada sin dejar caer el peso.',
        ],
        commonErrors: [
          'Subir la barra por encima de la clavícula con agarre estrecho, provocando pinzamiento subacromial.',
        ],
      },
    ],
  },

  dorsales: {
    id: 'dorsales',
    name: 'Dorsales',
    latinName: 'Latissimus Dorsi & Teres Major',
    views: ['back'],
    region: 'Espalda Media y Lateral',
    description:
      'El dorsal ancho es el músculo más grande de la parte superior del cuerpo. Produce la característica forma en "V" de la espalda y ejecuta la extensión, aducción y rotación interna del hombro en todos los jalones.',
    primaryFunctions: ['Aducción de hombro (jalón vertical)', 'Extensión de hombro (remo)', 'Estabilidad toracolumbar'],
    exercises: [
      {
        id: 'dor-1',
        name: 'Dominadas Pronas (Pull-Ups) o Asistidas con Banda',
        difficulty: 'Avanzado',
        setsReps: '4 series × 6–12 repeticiones (Descanso: 90s)',
        equipmentLabel: 'Barra de Dominadas y Banda de Resistencia (opcional)',
        equipmentIds: ['barra_dominadas', 'bandas_resistencia'],
        videoPlaceholderLabel: 'Dominadas Estrictas — Depresión Escapular y Rango Completo',
        videoDuration: '01:45',
        steps: [
          'Sujeta la barra con agarre prono ligeramente más ancho que tus hombros (usa una banda bajo las rodillas si necesitas asistencia).',
          'Inicia descendiendo los hombros lejos de las orejas (depresión escapular) y saca ligeramente el pecho.',
          'Tira llevando los codos hacia las costillas hasta que la barbilla supere la barra.',
          'Baja de forma controlada hasta extender casi por completo los brazos.',
        ],
        commonErrors: [
          'Patear o balancear las piernas para subir mediante impulso.',
          'Recortar la bajada a la mitad perdiendo el estiramiento del dorsal.',
        ],
      },
      {
        id: 'dor-2',
        name: 'Remo Unilateral con Mancuerna Apoyado en Banco',
        difficulty: 'Principiante',
        setsReps: '4 series × 10–12 repeticiones por lado (Descanso: 60s)',
        equipmentLabel: 'Mancuerna Hexagonal y Banco Ajustable',
        equipmentIds: ['mancuernas_hex', 'banco_ajustable'],
        videoPlaceholderLabel: 'Remo Unilateral — Trayectoria en Arco hacia la Cadera',
        videoDuration: '01:28',
        steps: [
          'Apoya una rodilla y la mano del mismo lado sobre el banco manteniendo la espalda plana y paralela al suelo.',
          'Con la otra mano sujeta la mancuerna dejando que el hombro se estire ligeramente hacia abajo.',
          'Tira de la mancuerna en un ligero arco hacia tu cadera (no hacia el pecho) pegando el codo al torso.',
          'Desciende despacio sintiendo la expansión del dorsal.',
        ],
        commonErrors: [
          'Girar el torso bruscamente al subir para levantar una mancuerna demasiado pesada.',
        ],
      },
    ],
  },

  lumbar: {
    id: 'lumbar',
    name: 'Zona Lumbar',
    latinName: 'Erector Spinae (Iliocostalis, Longissimus & Spinalis)',
    views: ['back'],
    region: 'Espalda Baja',
    description:
      'Los erectores espinales recorren verticalmente la columna vertebral y brindan soporte postural, extensión del tronco y resistencia isométrica fundamental para proteger los discos intervertebrales al levantar peso.',
    primaryFunctions: ['Extensión de columna', 'Estabilidad postural isométrica', 'Protección vertebral'],
    exercises: [
      {
        id: 'lum-1',
        name: 'Buenos Días (Good Mornings) con Banda o Barra Ligera',
        difficulty: 'Intermedio',
        setsReps: '3 series × 12–15 repeticiones (Descanso: 75s)',
        equipmentLabel: 'Banda de Resistencia o Barra Olímpica',
        equipmentIds: ['bandas_resistencia', 'barra_olimpica'],
        videoPlaceholderLabel: 'Buenos Días — Bisagra de Cadera y Fortalecimiento de Erectores',
        videoDuration: '01:25',
        steps: [
          'Coloca la banda bajo tus pies y pásala detrás de tus hombros/cuello, manteniendo las rodillas ligeramente flexionadas.',
          'Con la espalda completamente recta y el pecho abierto, empuja la cadera hacia atrás como si quisieras tocar una pared detrás de ti.',
          'Desciende el torso hasta casi quedar paralelo al suelo sintiendo tensión en isquiotibiales y zona lumbar.',
          'Contrae glúteos y erectores espinales para volver a la vertical.',
        ],
        commonErrors: [
          'Redondear la espalda baja (flexión lumbar) al bajar demasiado.',
        ],
      },
      {
        id: 'lum-2',
        name: 'Bird-Dog con Pausa Isométrica (Estabilidad Lumbar)',
        difficulty: 'Principiante',
        setsReps: '3 series × 10 repeticiones por lado (pausa 3s)',
        equipmentLabel: 'Colchoneta Deportiva Alta Densidad',
        equipmentIds: ['colchoneta_pro'],
        videoPlaceholderLabel: 'Bird-Dog — Control Neuromuscular y Salud de Columna',
        videoDuration: '01:02',
        steps: [
          'Colócate en cuadrupedia sobre la colchoneta con las manos bajo los hombros y rodillas bajo las caderas.',
          'Extiende simultáneamente el brazo derecho hacia adelante y la pierna izquierda hacia atrás sin rotar la pelvis.',
          'Mantén la alineación neutra durante 3 segundos apretando abdomen y lumbar, y cambia de lado.',
        ],
        commonErrors: [
          'Elevar la pierna demasiado alto arqueando en exceso la zona lumbar.',
        ],
      },
    ],
  },

  gluteos: {
    id: 'gluteos',
    name: 'Glúteos',
    latinName: 'Gluteus Maximus, Medius & Minimus',
    views: ['back'],
    region: 'Cadera y Pelvis',
    description:
      'El glúteo mayor es el músculo más potente del cuerpo humano. Impulsa la extensión explosiva de la cadera, mientras que los glúteos medio y menor estabilizan la pelvis al caminar, correr o realizar ejercicios unilaterales.',
    primaryFunctions: ['Extensión de cadera', 'Abducción y rotación externa', 'Estabilidad pélvica'],
    exercises: [
      {
        id: 'glu-1',
        name: 'Empuje de Cadera (Hip Thrust) con Barra',
        difficulty: 'Intermedio',
        setsReps: '4 series × 8–12 repeticiones (Descanso: 90s)',
        equipmentLabel: 'Barra Olímpica y Banco Ajustable',
        equipmentIds: ['barra_olimpica', 'banco_ajustable'],
        videoPlaceholderLabel: 'Hip Thrust con Barra — Máxima Activación del Glúteo Mayor',
        videoDuration: '01:50',
        steps: [
          'Apoya la parte inferior de tus escápulas contra el borde de un banco estable y coloca la barra acolchada sobre el pliegue de la cadera.',
          'Separa los pies al ancho de hombros de modo que tus espinillas queden verticales (90°) en la parte alta.',
          'Empuja a través de los talones elevando la cadera hasta formar una mesa horizontal con el torso, apretando glúteos 1 segundo arriba.',
          'Mantén la barbilla ligeramente pegada al pecho y desciende con control.',
        ],
        commonErrors: [
          'Hiperextender la espalda baja arriba por no mantener las costillas abajo y la pelvis neutra.',
          'Colocar los pies demasiado cerca o demasiado lejos del banco.',
        ],
      },
      {
        id: 'glu-2',
        name: 'Zancadas Búlgaras con Mancuernas',
        difficulty: 'Avanzado',
        setsReps: '3 series × 10 repeticiones por pierna (Descanso: 75s)',
        equipmentLabel: 'Mancuernas Hexagonales y Banco Ajustable',
        equipmentIds: ['mancuernas_hex', 'banco_ajustable'],
        videoPlaceholderLabel: 'Sentadilla Búlgara — Enfoque en Glúteo mediante Inclinación de Torso',
        videoDuration: '01:36',
        steps: [
          'Coloca el empeine del pie trasero sobre el banco y da un paso amplio hacia adelante con la pierna de apoyo.',
          'Inclina ligeramente el torso hacia adelante (15°–20°) manteniendo la espalda neutra.',
          'Desciende flexionando la rodilla delantera hasta que el muslo quede paralelo al suelo, cargando el peso en el talón delantero.',
          'Empuja con fuerza hacia arriba sin bloquear la rodilla.',
        ],
        commonErrors: [
          'Dejar que la rodilla delantera colapse hacia adentro (valgo de rodilla).',
        ],
      },
    ],
  },

  cuadriceps: {
    id: 'cuadriceps',
    name: 'Cuádriceps',
    latinName: 'Rectus Femoris, Vastus Lateralis, Medialis & Intermedius',
    views: ['front'],
    region: 'Muslo Anterior',
    description:
      'Poderoso grupo de cuatro cabezas ubicado en la cara anterior del muslo. Es el principal extensor de la rodilla y participa en la flexión de cadera (recto femoral), esencial en sentadillas, saltos y sprints.',
    primaryFunctions: ['Extensión de rodilla', 'Flexión de cadera (recto femoral)', 'Absorción de impacto'],
    exercises: [
      {
        id: 'cua-1',
        name: 'Sentadilla Copa (Goblet Squat) Profunda con Kettlebell o Mancuerna',
        difficulty: 'Principiante',
        setsReps: '4 series × 10–12 repeticiones (Descanso: 90s)',
        equipmentLabel: 'Kettlebell Competition o Mancuerna Hexagonal',
        equipmentIds: ['kettlebell', 'mancuernas_hex'],
        videoPlaceholderLabel: 'Sentadilla Goblet — Profundidad, Postura Vertical y Activación de Vastos',
        videoDuration: '01:32',
        steps: [
          'Sostén una pesa rusa o mancuerna pegada al pecho con los codos apuntando hacia abajo.',
          'Coloca los pies al ancho de hombros con las puntas ligeramente hacia afuera (15°–20°).',
          'Desciende flexionando rodillas y cadera simultáneamente, manteniendo el torso lo más vertical posible y los talones apoyados.',
          'Baja hasta romper el paralelo y empuja el suelo con toda la planta del pie para subir.',
        ],
        commonErrors: [
          'Levantar los talones del suelo por falta de dorsiflexión de tobillo.',
          'Meter las rodillas hacia adentro al iniciar la subida.',
        ],
      },
      {
        id: 'cua-2',
        name: 'Sentadilla Trasera con Barra Olímpica',
        difficulty: 'Avanzado',
        setsReps: '4 series × 6–10 repeticiones (Descanso: 120s)',
        equipmentLabel: 'Barra Olímpica y Discos Bumper',
        equipmentIds: ['barra_olimpica'],
        videoPlaceholderLabel: 'Back Squat Olímpico — Bracing Abdominal y Trayectoria Vertical',
        videoDuration: '02:05',
        steps: [
          'Apoya la barra sobre los trapecios superiores (barra alta) con agarre firme y codos apuntando hacia abajo.',
          'Inhala profundamente expandiendo el abdomen (bracing) para estabilizar la columna.',
          'Inicia el descenso controlando la flexión de rodillas y cadera en sincronía.',
          'Sube manteniendo el pecho alto y la barra alineada sobre el mediopié.',
        ],
        commonErrors: [
          'Elevar la cadera mucho más rápido que los hombros ("buenos días squat").',
        ],
      },
    ],
  },

  isquiotibiales: {
    id: 'isquiotibiales',
    name: 'Isquiotibiales',
    latinName: 'Biceps Femoris, Semitendinosus & Semimembranosus',
    views: ['back'],
    region: 'Muslo Posterior',
    description:
      'Ubicados en la parte posterior del muslo, cruzan tanto la cadera como la rodilla. Actúan como extensores de cadera y flexores de rodilla, siendo vitales para la velocidad, el salto y la prevención de lesiones de ligamento cruzado.',
    primaryFunctions: ['Flexión de rodilla', 'Extensión de cadera (bisagra)', 'Desaceleración en carrera'],
    exercises: [
      {
        id: 'isq-1',
        name: 'Peso Muerto Rumano (RDL) con Mancuernas o Barra',
        difficulty: 'Intermedio',
        setsReps: '4 series × 8–10 repeticiones (Descanso: 90s)',
        equipmentLabel: 'Barra Olímpica o Mancuernas Hexagonales',
        equipmentIds: ['barra_olimpica', 'mancuernas_hex'],
        videoPlaceholderLabel: 'Peso Muerto Rumano — Bisagra de Cadera y Estiramiento bajo Carga',
        videoDuration: '01:48',
        steps: [
          'De pie con los pies al ancho de caderas, sostén la barra o mancuernas frente a tus muslos con rodillas desbloqueadas (semiflexión fija de 15°).',
          'Manteniendo la espalda neutra y los dorsales activos, empuja la cadera hacia atrás deslizando el peso pegado a tus piernas.',
          'Detente justo debajo de las rodillas o donde alcances tu máximo estiramiento de isquiotibiales sin curvar la espalda.',
          'Empuja la cadera hacia adelante contrayendo isquiotibiales y glúteos para volver arriba.',
        ],
        commonErrors: [
          'Doblar demasiado las rodillas convirtiendo el ejercicio en una sentadilla.',
          'Alejar la barra o mancuernas de las piernas durante el descenso.',
        ],
      },
      {
        id: 'isq-2',
        name: 'Curl Femoral Tumbado con Mancuerna o Banda',
        difficulty: 'Principiante',
        setsReps: '3 series × 12–15 repeticiones (Descanso: 60s)',
        equipmentLabel: 'Banco Ajustable y Mancuerna o Banda de Resistencia',
        equipmentIds: ['banco_ajustable', 'mancuernas_hex', 'bandas_resistencia'],
        videoPlaceholderLabel: 'Curl Femoral Aislado — Flexión de Rodilla Controlada',
        videoDuration: '01:16',
        steps: [
          'Acuéstate boca abajo sobre el banco o colchoneta sujetando una mancuerna entre los pies (o con banda anclada a los tobillos).',
          'Mantén la pelvis presionada contra el banco y flexiona las rodillas llevando los talones hacia los glúteos.',
          'Baja lentamente en 3 segundos resistiendo la extensión.',
        ],
        commonErrors: [
          'Despegar la cadera del banco compensando con la zona lumbar.',
        ],
      },
    ],
  },

  pantorrillas: {
    id: 'pantorrillas',
    name: 'Pantorrillas (Tríceps Sural)',
    latinName: 'Gastrocnemius & Soleus',
    views: ['front', 'back'],
    region: 'Pierna Inferior',
    description:
      'Formadas principalmente por el gastrocnemio (dos cabezas visibles) y el sóleo profundo. Realizan la flexión plantar del tobillo, impulsando cada paso, salto y cambio de dirección.',
    primaryFunctions: ['Flexión plantar del tobillo', 'Propulsión al caminar/correr', 'Estabilidad del tobillo'],
    exercises: [
      {
        id: 'pan-1',
        name: 'Elevaciones de Talones de Pie Unilaterales con Mancuerna',
        difficulty: 'Principiante',
        setsReps: '4 series × 12–15 repeticiones por pierna (Descanso: 45s)',
        equipmentLabel: 'Mancuerna Hexagonal',
        equipmentIds: ['mancuernas_hex'],
        videoPlaceholderLabel: 'Elevaciones de Talón — Pausa en Estiramiento y Máxima Contracción',
        videoDuration: '01:08',
        steps: [
          'Coloca el antepié sobre un escalón o disco estable sosteniendo una mancuerna en una mano y apoyando la otra para equilibrio.',
          'Deja descender el talón por debajo de la horizontal durante 2 segundos para estirar el tendón de Aquiles y gastrocnemio.',
          'Impúlsate hacia arriba hasta quedar de puntillas máximas, sostén 1 segundo y repite.',
        ],
        commonErrors: [
          'Rebotar rápidamente aprovechando la elasticidad del tendón de Aquiles sin pausa abajo.',
        ],
      },
      {
        id: 'pan-2',
        name: 'Elevaciones de Talones Sentado (Enfoque Sóleo)',
        difficulty: 'Principiante',
        setsReps: '3 series × 15–20 repeticiones (Descanso: 45s)',
        equipmentLabel: 'Mancuernas Hexagonales y Banco Ajustable',
        equipmentIds: ['mancuernas_hex', 'banco_ajustable'],
        videoPlaceholderLabel: 'Elevación Sentado — Aislamiento del Sóleo con Rodilla a 90°',
        videoDuration: '01:04',
        steps: [
          'Siéntate en el borde del banco con las rodillas a 90° y apoya dos mancuernas verticalmente sobre la parte distal de tus muslos.',
          'Eleva los talones lo más alto posible haciendo presión sobre la bola del pie.',
          'Desciende de manera controlada hasta sentir estiramiento profundo.',
        ],
        commonErrors: [
          'Realizar repeticiones cortas y aceleradas sin rango completo de tobillo.',
        ],
      },
    ],
  },
};

/** Orden de navegación de los 14 grupos musculares. */
export const MUSCLE_ORDER = [
  'pectorales',
  'hombros',
  'biceps',
  'triceps',
  'antebrazos',
  'abdominales',
  'oblicuos',
  'trapecios',
  'dorsales',
  'lumbar',
  'gluteos',
  'cuadriceps',
  'isquiotibiales',
  'pantorrillas',
];

import { DiagnosticQuestion, Module, EvaluationQuestion, Badge } from '../types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'diag-starter',
    title: 'Diagnóstico Completado',
    description: 'Completaste la evaluación adaptativa inicial en la planta de Vasanico.',
    icon: 'BrainCircuit',
    unlocked: false,
  },
  {
    id: 'quimica-base',
    title: 'Especialista en Materias Primas',
    description: 'Dominas la química de tensioactivos y secuestrantes.',
    icon: 'FlaskConical',
    unlocked: false,
  },
  {
    id: 'sim-master',
    title: 'Ingeniero de Mezclado',
    description: 'Lograste la viscosidad y pH óptimos en el simulador de producción.',
    icon: 'Sliders',
    unlocked: false,
  },
  {
    id: 'seguridad-pro',
    title: 'Líder en Seguridad SGA/GHS',
    description: 'Aprobaste el módulo de matriz de riesgo y fichas HDS con 100%.',
    icon: 'ShieldCheck',
    unlocked: false,
  },
  {
    id: 'cadena-sinergia',
    title: 'Sinergia Producción-Logística',
    description: 'Optimizaste la comunicación entre Compras, Almacén y Planta.',
    icon: 'Truck',
    unlocked: false,
  },
  {
    id: 'jefe-master',
    title: 'Jefe de Producción Certificado',
    description: 'Aprobaste la Evaluación Final de Avance con más de 70%.',
    icon: 'Award',
    unlocked: false,
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 1,
    category: 'formulation',
    categoryLabel: 'Formulación y Química de Detergentes',
    question: 'En la producción de un detergente líquido para ropa en la planta Vasanico, se observa que la mezcla perdió viscosidad y quedó turbia. ¿Cuál es la causa fisicoquímica más probable?',
    options: [
      {
        text: 'Exceso de agua añadida al inicio sin ajustar la temperatura.',
        level: 'basico',
        isCorrect: false,
        explanation: 'La temperatura influye, pero la turbidez y pérdida drástica de viscosidad con surfactantes como SLES suele ser un exceso de sal de ajuste (NaCl) pasando el punto de curva de sal.',
      },
      {
        text: 'Se sobrepasó la concentración de electrólito (sal NaCl) sobrepasando la curva de viscosidad del SLES/LAS.',
        level: 'avanzado',
        isCorrect: true,
        explanation: '¡Correcto! En sistemas surfactantes (ej. SLES con amidas), la viscosidad aumenta con NaCl hasta un máximo (curva de sal); si se agrega más, las micelas se colapsan y la mezcla se vuelve turbia y líquida.',
      },
      {
        text: 'No se encendió el agitador a máxima velocidad.',
        level: 'basico',
        isCorrect: false,
        explanation: 'La agitación excesiva crea espuma pero no provoca turbidez por precipitación micelar.',
      },
    ],
  },
  {
    id: 2,
    category: 'safety',
    categoryLabel: 'Seguridad Química e Higiene Industrial',
    question: 'Durante la recepción de Soda Cáustica líquida (50%) en tanques de materia prima, ¿cuál es el protocolo obligatorio según la norma SGA/GHS y HDS?',
    options: [
      {
        text: 'Verificar pictograma de corrosividad, conectar polo a tierra, usar EPP alcalino resistente (máscara con careta, guantes de nitrilo/neopreno, peto) y verificar ducha de emergencia.',
        level: 'avanzado',
        isCorrect: true,
        explanation: 'Exacto. La soda cáustica causa quemaduras graves por hidrólisis de tejido. Requiere EPP completo, verificación de lavaojos y protocolo estricto.',
      },
      {
        text: 'Utilizar tapabocas quirúrgico y guantes de látex convencionales.',
        level: 'basico',
        isCorrect: false,
        explanation: 'Incorrecto. El látex es permeable y atacado por soluciones alcalinas concentradas.',
      },
      {
        text: 'Iniciar la descarga de inmediato para no retrasar el turno de producción.',
        level: 'basico',
        isCorrect: false,
        explanation: 'Nunca debe priorizarse la velocidad sobre la seguridad industrial.',
      },
    ],
  },
  {
    id: 3,
    category: 'quality',
    categoryLabel: 'Control de Calidad y Parámetros Críticos',
    question: '¿Cuáles son los 3 parámetros de liberación inmediatos que debe aprobar el laboratorio de control de calidad antes de autorizar el envasado de un lote de detergente Vasanico?',
    options: [
      {
        text: 'Color del envase, peso de la estiba y marca de la etiqueta.',
        level: 'basico',
        isCorrect: false,
        explanation: 'Estos son controles de empaque secundario, no del producto químico formulado.',
      },
      {
        text: 'Porcentaje de Materia Activa (Surfactante total), Viscosidad Brookfield y pH en solución al 1%.',
        level: 'intermedio',
        isCorrect: true,
        explanation: '¡Excelente! La materia activa garantiza el poder limpiador, la viscosidad asegura la reología para el consumidor y el pH garantiza la estabilidad y seguridad dermatológica/textil.',
      },
      {
        text: 'Temperatura del reactor y tiempo de descanso únicamente.',
        level: 'basico',
        isCorrect: false,
        explanation: 'Son variables de proceso, no parámetros químicos finales de liberación.',
      },
    ],
  },
  {
    id: 4,
    category: 'leadership',
    categoryLabel: 'Gestión de Equipos y Liderazgo Operativo',
    question: 'Un operario nuevo en el turno de noche comete un error al dosificar un aditivo colorante en un lote de 5,000 litros. Como Jefe de Producción, ¿cuál es la acción de liderazgo y control más efectiva?',
    options: [
      {
        text: 'Aplicar una sanción disciplinaria inmediata y detener la planta todo el turno.',
        level: 'basico',
        isCorrect: false,
        explanation: 'El castigo sin análisis de causa raíz genera ocultamiento de errores y no soluciona el lote.',
      },
      {
        text: 'Aislar el lote, consultar con el Ingeniero Químico/Formulador la posibilidad de dilución o reajuste, y realizar un análisis de Causa Raíz (5 Porqués / Poka-Yoke de dosificación).',
        level: 'avanzado',
        isCorrect: true,
        explanation: 'Correcto. La prioridad es la seguridad del producto, recuperar el lote si es posible y crear una ayuda visual/Poka-Yoke para que el operador no pueda equivocarse de nuevo.',
      },
      {
        text: 'Descartar el lote entero de 5,000L por el drenaje sin avisar a calidad.',
        level: 'basico',
        isCorrect: false,
        explanation: 'Violación grave ambiental y de costos de materia prima.',
      },
    ],
  },
  {
    id: 5,
    category: 'supplyChain',
    categoryLabel: 'Sinergia Producción, Logística y Compras',
    question: 'El área de Compras informa que el tensioactivo SLES (Lauril Éter Sulfato de Sodio) importado tiene un retraso de 10 días (Lead Time). Producción tiene un pedido crítico de 20 toneladas en 4 días. ¿Cómo debe reaccionar el Jefe de Producción?',
    options: [
      {
        text: 'Aumentar la velocidad del mezclador para terminar más rápido con el stock actual.',
        level: 'basico',
        isCorrect: false,
        explanation: 'La velocidad del equipo no sustituye la materia prima física.',
      },
      {
        text: 'Coordinar sesión S&OP inmediata con Logística y Compras para evaluar stock de seguridad, reprogramar órdenes según demanda de clientes prioritarios y analizar formulación alternativa validada por Calidad.',
        level: 'avanzado',
        isCorrect: true,
        explanation: '¡Exacto! El Jefe de Producción no trabaja aislado. Debe articular el plan de producción con Logística (despachos) y Compras (sustitutos/proveedores locales).',
      },
      {
        text: 'Cancelar los turnos de la semana y enviar al personal a vacaciones sin notificar a la gerencia.',
        level: 'basico',
        isCorrect: false,
        explanation: 'Parada no planificada que impacta financieramente a la compañía.',
      },
    ],
  },
  {
    id: 6,
    category: 'quality',
    categoryLabel: 'Metodología OKRs e Indicadores de Clase Mundial (OEE, Rendimiento, Mermas Vasanico)',
    question: 'En la planta Vasanico, la Gerencia define el Objetivo "Maximizar la Eficiencia Operativa en Envasado". ¿Cuál de los siguientes pares es un Resultado Clave (Key Result - KR) medible y alineado con el indicador OEE?',
    options: [
      {
        text: 'KR1: Elevar el OEE de la línea del 68% al 85% calculando Disponibilidad × Rendimiento × Calidad, y KR2: Reducir mermas de empaque a <1.5%.',
        level: 'avanzado',
        isCorrect: true,
        explanation: '¡Excelente! Los OKRs conectan objetivos cualitativos con resultados clave (KRs) numéricos medibles. El OEE (>85%) y las mermas (<1.5%) son KRs estándar de clase mundial.',
      },
      {
        text: 'KR1: Trabajar más horas extra en la noche sin medir paradas ni mermas.',
        level: 'basico',
        isCorrect: false,
        explanation: 'Las horas extra sin control de eficiencia incrementan costos sin solucionar las causas raíz de las pérdidas.',
      },
      {
        text: 'KR1: Comprar más insumos sin importar el costo o desperdicio.',
        level: 'basico',
        isCorrect: false,
        explanation: 'Aumentar compras sin optimización aumenta el capital de trabajo inmovilizado y los desperdicios en planta.',
      },
    ],
  },
];

export const MODULES: Module[] = [
  // NIVEL 1: BÁSICO
  {
    id: 'mod-1-1',
    level: 'basico',
    levelNumber: 1,
    code: 'N1-M1',
    title: 'El Rol del Jefe de Producción en Planta de Detergentes',
    subtitle: 'Funciones Clave para Ingenieros Químicos e Industriales',
    description: 'Comprende el alcance estratégico, responsabilidades diarias de planta, gestión de turnos y cumplimiento del Plan Maestro de Producción.',
    estimatedTime: '25 min',
    iconName: 'Building2',
    competency: 'Gestión Operativa de Planta',
    topics: [
      {
        title: '1. Responsabilidades Principales del Jefe de Producción',
        content: [
          'Un Jefe de Producción de detergentes y productos de aseo en Vasanico S.A.S. es la columna vertebral de la planta. Integra conocimientos de ingeniería química (comportamiento de fluidos, reacciones de saponificación, mezclas neutras) con ingeniería industrial (eficiencia de procesos, layout, tiempos y movimientos).',
          'Supervisión directa de turnos de rotación (Mañana, Tarde, Noche), asegurando la continuidad operativa y la prevención de tiempos muertos.',
          'Garantía de cumplimiento del programa diario de fabricación (volumen en litros/toneladas) manteniendo los estándares de inocuidad, estabilidad del producto y cero accidentes.',
        ],
        highlights: [
          'Liderazgo en reunión diaria de cambio de turno (Tier 1)',
          'Seguimiento al OEE en tiempo real',
          'Aseguramiento de inocuidad y balance de masa',
        ],
        industrialKeyPoint: 'En la industria de detergentes, un descuido de 15 minutos en el orden de adición de un reactivo puede arruinar un lote de 10.000 litros de producto.',
      },
      {
        title: '2. Perfil para Ingenieros Nuevos vs. Personal Actual',
        content: [
          'Ingenieros Químicos Nuevos: Aportan fuerte base teórica en termodinámica y reología, pero requieren adaptación rápida a la escala industrial (reactores de 15.000L, bombas de desplazamiento positivo, control de espuma).',
          'Ingenieros Industriales Nuevos: Destacan en gestión de procesos y costos, requiriendo reforzar conceptos de compatibilidad química, corrosión y seguridad HDS/SGA.',
          'Personal Actual (Supervisores ascendidos / Jefes experimentados): Enfoque en actualización normativa (SGA, REACH, ISO 9001:2015) y digitalización de indicadores de planta.',
        ],
      },
    ],
    videoLesson: {
      id: 'vid-1-1',
      title: 'Video Lección N1-M1: Qué HACE un SUPERVISOR DE PRODUCCIÓN',
      duration: '6:10 min',
      youtubeId: 'aoRoDTZ9SFc',
      summary: 'Elitelogis analiza en detalle la figura del responsable de dirigir, planificar y coordinar la producción en planta, gestionando recursos humanos, materiales y cumplimiento de metas.',
      note: 'Analiza las responsabilidades clave de dirección, planificación y coordinación directa en piso de planta.',
      keyTimestamps: [
        { time: '0:30', label: 'Funciones de Dirección y Planificación' },
        { time: '2:15', label: 'Coordinación de Equipos Operativos' },
        { time: '4:45', label: 'Cumplimiento de Metas y Eficiencia' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 90,
          question: '¿Cuál es la responsabilidad central del Supervisor / Jefe de Producción según el análisis?',
          options: [
            'Dirigir, planificar y coordinar la producción para cumplir metas con eficiencia y calidad',
            'Supervisar únicamente las compras de papelería',
            'Diseñar anuncios publicitarios',
          ],
          correctIndex: 0,
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-1',
        term: 'Plan Maestro de Producción (MPS)',
        definition: 'Documento que especifica la cantidad exacta a fabricar de cada SKU de detergente por día y línea.',
        category: 'Planificación',
        example: 'Producir 12.000L de Detergente Líquido Vasanico Manta Fresca en Línea 2 durante el turno mañana.',
      },
      {
        id: 'fc-2',
        term: 'Reunión Tier 1',
        definition: 'Reunión de 10 minutos al pie de máquina para revisar Seguridad, Calidad, Entregas y Costos del turno saliente.',
        category: 'Liderazgo',
        example: 'Identificar que la envasadora B tuvo 20 min de parada por micro-switches fallados.',
      },
    ],
    quiz: [
      {
        id: 'q-1-1',
        question: '¿Cuál es la diferencia clave de enfoque entre un Ingeniero Químico y uno Industrial al asumir la Jefatura de Producción?',
        options: [
          'El Químico se enfoca en el comportamiento de la formulación y calidad reactiva; el Industrial en el flujo de proceso, tiempos y balance de línea.',
          'No existe ninguna diferencia en sus funciones.',
          'El Químico sólo maneja compras y el Industrial sólo trabaja en laboratorio.',
        ],
        correctAnswer: 0,
        explanation: 'Ambos perfiles se complementan: la ingeniería química asegura la integridad de la reacción/mezcla y la industrial la eficiencia sistemática de la planta.',
      },
    ],
  },
  {
    id: 'mod-1-2',
    level: 'basico',
    levelNumber: 1,
    code: 'N1-M2',
    title: 'Materias Primas y Fisicoquímica de Detergentes',
    subtitle: 'Tensioactivos, Builders, Ajustadores de pH y Aditivos',
    description: 'Aprende las familias químicas fundamentales usadas en detergentes y limpiadores Vasanico, su función técnica y las precauciones de manipulación industrial.',
    estimatedTime: '30 min',
    iconName: 'FlaskConical',
    competency: 'Formulación y Química Aplicada',
    topics: [
      {
        title: '1. Agentes Surfactantes / Tensioactivos',
        content: [
          'Surfactantes Aniónicos: Lauril Éter Sulfato de Sodio (SLES) y Ácido Dodecilbenceno Sulfónico (LAS). Aportan poder espumante y remoción de grasa por formación de micelas.',
          'Surfactantes No Iónicos: Alcoholes etoxilados (ej. Nonilfenol 9M o C12-C15 etoxilado). Reducen la tensión superficial en agua fría y mejoran la detergencia en telas sintéticas.',
          'Surfactantes Anfóteros: Betaína de Coco (CAPB). Utilizada como co-surfactante para suavizar la fórmula y estabilizar la espuma.',
        ],
        highlights: [
          'LAS: Alta eficacia de desengrase, requiere neutralización previa con Soda Cáustica',
          'SLES: Genera viscosidad al interactuar con sales salinas (NaCl)',
        ],
        industrialKeyPoint: 'El LAS debe neutralizarse a un pH exacto de 7.5 a 8.5. Un sobrante de ácido arruinará la viscosidad y corroerá los equipos de envasado.',
      },
      {
        title: '2. Builders, Secuestrantes y Modificadores de pH',
        content: [
          'Coadyuvantes / Builders: Tripolifosfato de Sodio (STPP) o Citrato de Sodio. Atrapan los iones de Calcio (Ca²⁺) y Magnesio (Mg²⁺) del agua dura que desactivan el detergente.',
          'Modificadores de pH: Trietanolamina (TEA) y Soda Cáustica en escamas/líquida al 50%.',
          'Esenciales de Acabado: Conservantes isotiazolinonas (para evitar contaminación bacteriana en base agua), blanqueadores ópticos y fragancias encapsuladas.',
        ],
      },
    ],
    videoLesson: {
      id: 'vid-1-2',
      title: 'Video Lección N1-M2: Guía de Insumos y Materias Primas para Productos de Limpieza 🌎🧽🧼',
      duration: '7:15 min',
      youtubeId: 'ojoRoBST-tY',
      summary: 'Guía práctica centrada en las distintas materias primas empleadas en la elaboración de productos de limpieza (tensoactivos, alcalinizantes, conservantes, fragancias) y la función técnica de cada una.',
      note: 'Se enfoca en las materias primas utilizadas para la fabricación de limpiadores y detergentes, detallando su función técnica.',
      keyTimestamps: [
        { time: '0:40', label: 'Materia Activa y Tensoactivos Principales' },
        { time: '3:10', label: 'Agentes Secuestrantes, pH y Auxiliares' },
        { time: '5:30', label: 'Fragancias, Colorantes y Preservantes' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 100,
          question: '¿Por qué es fundamental comprender la función técnica de cada materia prima en la guía de formulación?',
          options: [
            'Para dosificar adecuadamente en el reactor y asegurar la estabilidad y eficacia limpiadora',
            'Para alterar los colores sin control de calidad',
            'Para eliminar la necesidad de controlar el pH',
          ],
          correctIndex: 0,
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-3',
        term: 'Materia Activa (AM%)',
        definition: 'Porcentaje real de tensioactivo puro disuelto en la fórmula final del detergente.',
        category: 'Calidad',
        example: 'Detergente Multiusos Vasanico posee un 14.5% de materia activa total.',
      },
      {
        id: 'fc-4',
        term: 'Dureza del Agua',
        definition: 'Concentración de sales de calcio y magnesio expresada en ppm de CaCO3.',
        category: 'Fisicoquímica',
        example: 'Agua de proceso >150 ppm requiere mayor concentración de agente quelante (EDTA o Citrato).',
      },
    ],
    quiz: [
      {
        id: 'q-1-2',
        question: '¿Por qué es indispensable incluir un agente secuestrante (como EDTA o Citrato de Sodio) en la formulación de detergentes Vasanico?',
        options: [
          'Para inactivar los cationes Ca²⁺ y Mg²⁺ del agua dura que de lo contrario precipitarían los surfactantes aniónicos.',
          'Para darle color azul brillante al detergente.',
          'Para reemplazar el uso de agua en la fábrica.',
        ],
        correctAnswer: 0,
        explanation: 'El agua dura reacciona con los surfactantes aniónicos inactivándolos. El quelante atropa estos minerales para dejar libre al surfactante.',
      },
    ],
  },
  {
    id: 'mod-1-3',
    level: 'basico',
    levelNumber: 1,
    code: 'N1-M3',
    title: 'El Proceso Productivo Completo en Planta',
    subtitle: 'Desde el Reactor de Mezcla hasta el Envasado Final',
    description: 'Etapas consecutivas de elaboración: dosificación, secuencia de adición, mezclado, homogenización, madurado y llenado.',
    estimatedTime: '25 min',
    iconName: 'Cog',
    competency: 'Ingeniería de Procesos',
    topics: [
      {
        title: '1. Secuencia Estándar de Carga en Reactor de 10.000 Litros',
        content: [
          'Paso 1 - Carga de Agua de Proceso Tratada (Desmineralizada/Osmotizada) al 60% del volumen final.',
          'Paso 2 - Adición de Quelantes y Quelatos (EDTA / Citrato) con agitación moderada (30 RPM) hasta disolución completa.',
          'Paso 3 - Dosificación de Surfactantes Principales (LAS + SLES) a velocidad controlada para evitar aireación e incorporación masiva de espuma.',
          'Paso 4 - Neutralización y Ajuste de pH mediante adición lenta de hidróxido de sodio diluido.',
          'Paso 5 - Adición de preservantes, blanqueadores ópticos y fragancia (temperatura de mezcla <35°C para evitar volatilización de aroma).',
          'Paso 6 - Ajuste de Viscosidad con solución salina al 20% y enrase final con agua tratada.',
        ],
        industrialKeyPoint: 'Si añade la fragancia cuando la batch está caliente (>40°C), el perfume se evapora y perderá hasta el 60% de la intensidad olfativa en percha.',
      },
    ],
    videoLesson: {
      id: 'vid-1-3',
      title: 'Video Lección N1-M3: Así Se Fabrica El Detergente Líquido 🧴 | ¡Impresionante Proceso Industrial!',
      duration: '10:15 min',
      youtubeId: 'Qn7WJOgP9GY',
      summary: 'Recorrido industrial detallado que explica el proceso completo desde la formulación y pruebas de desarrollo, pasando por el proceso productivo en reactor con controles durante la fabricación, hasta el envasado y tapado final.',
      note: 'Explica el proceso desde la formulación, pruebas de desarrollo, proceso productivo, controles durante la fabricación y envasado final.',
      keyTimestamps: [
        { time: '1:10', label: 'Formulación Inicial y Pruebas de Desarrollo' },
        { time: '4:30', label: 'Proceso Productivo y Controles en Reactor' },
        { time: '7:50', label: 'Línea de Envasado, Llenado y Tapado Final' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 180,
          question: '¿En qué etapa se verifica la homogeneidad y especificación del detergente en la fábrica?',
          options: [
            'En los controles durante la fabricación y agitación en reactor',
            'Al cargar las cajas al camión',
            'Al almacenar el producto en percha',
          ],
          correctIndex: 0,
        },
      ],
    },
    quiz: [
      {
        id: 'q-1-3',
        question: '¿A qué temperatura máxima se debe realizar la adición de fragancias hidrosolubles y biocidas preservantes?',
        options: [
          'Por debajo de 35 °C para prevenir la descomposición térmica de preservantes y volatilización de aromas.',
          'A 80 °C para hervir los componentes.',
          'A -5 °C bajo cero.',
        ],
        correctAnswer: 0,
        explanation: 'La temperatura superior a 35-40 °C volatiliza los componentes aromáticos y desactiva ciertos biocidas sensibles al calor.',
      },
    ],
  },

  // NIVEL 2: INTERMEDIO / INTERACTIVO
  {
    id: 'mod-2-1',
    level: 'intermedio',
    levelNumber: 2,
    code: 'N2-M1',
    title: 'Simulador Fisicoquímico de Formulación',
    subtitle: 'Práctica Interactiva de Mezclado, Viscosidad y pH',
    description: 'Experimenta con la dosificación de ingredientes en tiempo real, analiza la curva de viscosidad y calcula el costo unitario de producción por litro de detergente Vasanico.',
    estimatedTime: '35 min',
    iconName: 'Sliders',
    competency: 'Simulación Operativa',
    hasSimulator: 'formulation',
    topics: [
      {
        title: '1. El Fenómeno Reológico de la Curva de Sal',
        content: [
          'En detergentes líquidos basados en SLES (Lauril Éter Sulfato de Sodio), la adición de electrólitos (NaCl) transforma las micelas esféricas en micelas cilíndricas entrelazadas, aumentando la viscosidad.',
          'Sin embargo, existe un "Punto de Saturación Peak": sobrepasar la concentración óptima rompe la estructura micelar, causando una caída abrupta de viscosidad y opalescencia (turbidez).',
          'Utiliza el simulador a continuación para encontrar el punto óptimo de viscosidad (entre 1.200 y 1.800 cPs) manteniendo un pH neutro/ligero (7.2 - 8.2) al menor costo por litro.',
        ],
      },
    ],
    videoLesson: {
      id: 'vid-2-1',
      title: 'Video Lección N2-M1: Curva de Sal y Ajuste Fisicoquímico',
      duration: '5:30 min',
      youtubeId: 'ocYPUtvYd04',
      summary: 'Vídeo Técnico - Curva de Sal: Demostración técnica del comportamiento de la curva de sal para el ajuste óptimo de viscosidad en formulaciones detergentes.',
      note: 'Módulo con video principal (Curva de Sal) y dos videos técnicos complementarios (Punto de Turbidez y Viscosidad).',
      keyTimestamps: [
        { time: '0:30', label: 'Comportamiento de la Adición de NaCl' },
        { time: '2:15', label: 'Punto Máximo de Viscosidad (Peak)' },
        { time: '4:00', label: 'Colapso Micelar por Exceso de Sal' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 120,
          question: '¿Qué fenómeno ocurre al exceder la concentración óptima de sal en la curva de viscosidad?',
          options: [
            'La viscosidad cae drásticamente y el producto puede enturbiarse o separarse',
            'La solución se convierte en hielo seco',
            'El pH sube automáticamente a 14',
          ],
          correctIndex: 0,
        },
      ],
      complementaryVideos: [
        {
          id: 'comp-2-1-a',
          title: 'Ponto de Turvação (Punto de Turbidez)',
          youtubeId: 'XunssuTfR1E',
          duration: '4:20 min',
          note: 'Vídeo técnico en portugués (activar subtítulos en español). Explica la temperatura límite donde la mezcla se vuelve opaca o turbia.',
          summary: 'Explicación técnica del Ponto de Turvação (Punto de Turbidez / Cloud Point), parámetro determinante de la estabilidad térmica del producto.'
        },
        {
          id: 'comp-2-1-b',
          title: 'Ajuste y Medición de Viscosidad',
          youtubeId: 'g1AAdifPpTs',
          duration: '5:10 min',
          note: 'Vídeo técnico en español que ilustra los principios de reología y medición de viscosidad en productos de limpieza.',
          summary: 'Demostración de laboratorio para la medición de viscosidad en centipoises (cPs) y ajuste reológico en limpiadores líquidos.'
        }
      ]
    },
    quiz: [
      {
        id: 'q-2-1',
        question: 'En el simulador, ¿qué sucede si se dosifica 2.5% de NaCl en una fórmula con 10% SLES?',
        options: [
          'Se sobrepasa la curva de sal, la viscosidad cae drásticamente y la solución se vuelve turbia por salting-out.',
          'El detergente se congela instantáneamente.',
          'La mezcla se vuelve transparente como el cristal sin cambiar viscosidad.',
        ],
        correctAnswer: 0,
        explanation: 'Superar el límite salino provoca salting-out (precipitación micelar) reduciendo la viscosidad del líquido.',
      },
    ],
  },
  {
    id: 'mod-2-2',
    level: 'intermedio',
    levelNumber: 2,
    code: 'N2-M2',
    title: 'Seguridad Química e Higiene Industrial SGA/GHS (Vasanico S.A.S.)',
    subtitle: 'Fichas FDS/HDS, Matriz de Incompatibilidad (Decreto 1496 & Res. 773 Colombia)',
    description: 'Aprende a aplicar la norma legal colombiana del Sistema Globalmente Armonizado (SGA/GHS) en la planta de Vasanico: etiquetado de bidones, matriz de almacenamiento y hojas de seguridad de 16 secciones.',
    estimatedTime: '30 min',
    iconName: 'ShieldAlert',
    competency: 'Seguridad Industrial y Cumplimiento Legal',
    topics: [
      {
        title: '1. Marfomulación Normativa en Colombia (Decreto 1496 / Res. 773)',
        content: [
          'En Colombia, el Decreto 1496 de 2018 y la Resolución 773 de 2021 obligan a Vasanico S.A.S. a clasificar, etiquetar y proveer Hojas de Datos de Seguridad (FDS/HDS) de 16 secciones para todas las materias primas y productos químicos.',
          'Pictograma Corrosivo (GHS05): Presente en Soda Cáustica 50%, Ácido Sulfónico LABSA 96%, Desengrasante Heavy Duty Vasanico e Hipoclorito 13%. Provoca lesiones oculares graves e irrecuperables.',
          'Pictograma Nocivo/Irritante (GHS07): Presente en surfactantes concentrados SLES, biocidas y detergentes terminados.',
          'Matriz de Almacenamiento Incompatible Vasanico: PROHIBIDO almacenar desinfectantes clorados junto a reactivos ácidos -> Riesgo inminente de nube de Gas Cloro (Cl₂) letal.',
        ],
        industrialKeyPoint: 'Toda mezcla trasvasada a contenedores secundarios en la planta de Vasanico debe llevar etiqueta SGA completa con palabra de advertencia (PELIGRO/ATENCIÓN) y frases H/P antes de ser transportada.',
      },
    ],
    videoLesson: {
      id: 'vid-2-2',
      title: 'Video Lección N2-M2: Fundamentos del SGA/GHS en Colombia (Res. 773/2021 & Dec. 1496/2018)',
      duration: '9:50 min',
      youtubeId: 'Clm-sOLwYa8',
      summary: 'Fundamentos del Sistema Globalmente Armonizado (SGA/GHS), citando la Resolución 773 de 2021 y el Decreto 1496 de 2018 de la normativa colombiana para etiquetado y FDS.',
      keyTimestamps: [
        { time: '1:15', label: 'Marco Legal Colombiano: Dec. 1496/2018 y Res. 773/2021' },
        { time: '4:00', label: 'Elementos de Etiquetado y Pictogramas SGA' },
        { time: '7:20', label: 'Fichas de Datos de Seguridad (HDS/FDS) de 16 Secciones' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 160,
          question: '¿Cuál es la norma del Ministerio del Trabajo en Colombia que reglamenta la aplicación del SGA en centros de trabajo?',
          options: [
            'Resolución 773 de 2021 (y Decreto 1496 de 2018)',
            'Ley 100 de 1993',
            'Resolución 2400 de 1979',
          ],
          correctIndex: 0,
        },
      ],
    },
    flashcards: [
      {
        id: 'fc-5',
        term: 'Gas Cloro (Cl₂)',
        definition: 'Gas tóxico verde-amarillento liberado al mezclar hipoclorito de sodio con ácidos (ej. LABSA). Causa edema pulmonar.',
        category: 'Seguridad Vasanico',
        example: 'Nunca limpiar reactores de acidificación con agua lavandina/clorada.',
      },
      {
        id: 'fc-6',
        term: 'Res. 773 / 2021 Colombia',
        definition: 'Reglamento de etiquetado y FDS SGA del Ministerio del Trabajo para entornos laborales en Colombia.',
        category: 'Normativa SGA',
        example: 'Provee la lista obligatoria de 16 secciones en español para todas las bodegas de Vasanico.',
      },
    ],
    quiz: [
      {
        id: 'q-2-2',
        question: 'Según la Resolución 773 de 2021 para Vasanico, ¿cuáles son los elementos indispensables que debe contener la etiqueta SGA de un garrafón de Desengrasante Industrial?',
        options: [
          'Identificación de sustancia/fabricante (Vasanico), Pictogramas de peligro en diamante rojo, Palabra de advertencia (PELIGRO/ATENCIÓN), Frases H (Peligro) y P (Prudencia).',
          'Únicamente el precio de venta sugerido y el logo publicitario.',
          'Solamente la fecha de vencimiento sin ninguna advertencia química.',
        ],
        correctAnswer: 0,
        explanation: 'El estándar SGA requiere obligatoriamente pictogramas estandarizados en rombo de borde rojo, palabra de advertencia, frases H/P e identificación del fabricante.',
      },
    ],
  },
  {
    id: 'mod-2-3',
    level: 'intermedio',
    levelNumber: 2,
    code: 'N2-M3',
    title: 'Control de Calidad en Planta y Resolución de Fallas',
    subtitle: 'Puntos Críticos de Control (PCC) y Solución de Desvíos',
    description: 'Aprende a diagnosticar e intervenir en tiempo real sobre problemas comunes de lote: separación de fases, sedimento, variación de pH y espuma descontrolada.',
    estimatedTime: '25 min',
    iconName: 'Wrench',
    competency: 'Aseguramiento de Calidad',
    hasSimulator: 'troubleshooting',
    topics: [
      {
        title: '1. Diagnóstico de Fallas de Lote Frecuentes',
        content: [
          'Falla A: Separación de Fases (Capa oleosa en la superficie). Causa: Incompatibilidad de fragancia o falta de co-surfactante solutizante.',
          'Falla B: Producto Opaco o Precipitado Blanco. Causa: Cristalinidad del SLES a bajas temperaturas o exceso de sal.',
          'Falla C: Variación de Viscosidad durante el envasado. Causa: Cambio de temperatura en el tanque de almacenamiento sin camisa de calentamiento/enfriamiento.',
        ],
      },
    ],
    videoLesson: {
      id: 'vid-2-3',
      title: 'Video Lección N2-M3: Control de Calidad del Jabón / Detergente Líquido',
      duration: '7:20 min',
      youtubeId: 'Nw_SdX6m4lA',
      summary: 'Parámetros e inspección de laboratorio para realizar el control de calidad de jabón y detergente líquido (viscosidad, pH, densidad y apariencia organoléptica).',
      note: 'Menciona los parámetros que hay que tener en cuenta para realizar control de calidad, enfocado en productos líquidos de aseo.',
      keyTimestamps: [
        { time: '0:45', label: 'Toma de Muestra y Evaluación Organoléptica' },
        { time: '2:50', label: 'Pruebas de pH y Densidad con Picnómetro' },
        { time: '5:15', label: 'Criterios de Aceptación y Liberación de Lote' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 110,
          question: '¿Cuáles son los parámetros básicos a medir en el control de calidad de un detergente o jabón líquido antes de liberar el lote?',
          options: [
            'pH, viscosidad, densidad, materia activa y apariencia organoléptica',
            'Número de llantas del camión',
            'El color del piso de la bodega',
          ],
          correctIndex: 0,
        },
      ],
    },
    quiz: [
      {
        id: 'q-2-3',
        question: 'Si un lote en tanque presenta una pequeña separación de fase en la superficie debido al perfume, ¿cuál es la acción correctora de laboratorio?',
        options: [
          'Añadir un porcentaje controlado de co-solvente / emulgente (ej. alcohol etoxilado o solubilizante de fragancia) y homogenizar.',
          'Tirar el perfume a la basura.',
          'Congelar el reactor.',
        ],
        correctAnswer: 0,
        explanation: 'Adicionar un emulsificante/co-surfactante ayuda a solubilizar las micelas de fragancia no polares en la matriz acuosa.',
      },
    ],
  },

  // NIVEL 3: AVANZADO Y CADENA DE VALOR
  {
    id: 'mod-3-1',
    level: 'avanzado',
    levelNumber: 3,
    code: 'N3-M1',
    title: 'Capacitación y Liderazgo Operativo de Equipos de Planta',
    subtitle: 'Matrices de Polivalencia y Desarrollo de Colaboradores',
    description: 'Estrategias para que el Jefe de Producción capacite a su personal operativo, alcance tasas de aprobación >70% y mantenga un clima de alta disciplina.',
    estimatedTime: '30 min',
    iconName: 'Users',
    competency: 'Liderazgo y Desarrollo Humano',
    topics: [
      {
        title: '1. El Método TWI (Training Within Industry) en Plantas Químicas',
        content: [
          'Paso 1: Preparar al trabajador (crear interés y verificar conocimientos previos).',
          'Paso 2: Presentar la operación (demostrar la tarea paso a paso enfatizando los Puntos Clave de Seguridad).',
          'Paso 3: Ensayar el desempeño (hacer que el operario realice la operación y explique los puntos clave).',
          'Paso 4: Seguimiento continuo y evaluación de aprendizaje (asegurar niveles de comprensión superiores al 70%).',
        ],
      },
    ],
    quiz: [
      {
        id: 'q-3-1',
        question: '¿Qué instrumento se utiliza en planta para mapear si los operarios dominan múltiples estaciones de trabajo (ej. mezclado, envasado, soplado)?',
        options: [
          'La Matriz de Polivalencia / Habilidades (Polyvalence Matrix).',
          'La factura de energía eléctrica.',
          'La lista de precios del supermercado.',
        ],
        correctAnswer: 0,
        explanation: 'La matriz de polivalencia permite visualizar visualmente qué operarios están capacitados para cubrir ausencias en distintas líneas.',
      },
    ],
    videoLesson: {
      id: 'vid-3-1',
      title: 'Video Lección N3-M1: E05 - Liderazgo Operativo',
      duration: '8:15 min',
      youtubeId: 'n7zFZuPj-R4',
      summary: 'Análisis práctico sobre el liderazgo operativo directo en piso de planta, comunicación efectiva con el equipo de operarios, motivación y resolución de conflictos de turno.',
      note: 'E05 - Liderazgo Operativo: Enfoque directo en las competencias de liderazgo y gestión de equipos en entornos industriales.',
      keyTimestamps: [
        { time: '1:00', label: 'Pilares del Liderazgo Operativo en Planta' },
        { time: '3:40', label: 'Comunicación Asertiva e Instrucción a Operarios' },
        { time: '6:10', label: 'Manejo de Contingencias y Disciplina Operativa' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 150,
          question: '¿Cuál es el factor clave para mantener la disciplina operacional en piso de planta?',
          options: [
            'Liderazgo operativo presente, instrucciones claras y entrega formal de turno',
            'Aislarse en una oficina sin inspeccionar la planta',
            'Delegar la toma de decisiones críticas sin seguimiento',
          ],
          correctIndex: 0,
        },
      ],
    },
  },
  {
    id: 'mod-3-2',
    level: 'avanzado',
    levelNumber: 3,
    code: 'N3-M2',
    title: 'Sinergia Tripartita: Producción 🔗 Logística 🔗 Compras',
    subtitle: 'Integración de la Cadena de Valor para Detergente X_X',
    description: 'Estudio interactivo de cómo la planificación de materias primas (MRP), el Stock de Seguridad y la gestión de Lead Times previenen paradas de planta.',
    estimatedTime: '35 min',
    iconName: 'Truck',
    competency: 'Cadena de Suministro Unificada',
    hasSimulator: 'supplyChain',
    topics: [
      {
        title: '1. El Triángulo Estratégico de Operaciones en Detergente X_X',
        content: [
          'PRODUCCIÓN: Necesita insumos a tiempo, tanques libres y secuencias de producción eficientes para minimizar lavados CIP/SIP.',
          'LOGÍSTICA: Garantiza espacio en almacén de materias primas, maniobra de isotanques y despacho a tiempo de producto terminado (OTIF).',
          'COMPRAS: Negocia precios por volumen de surfactantes, gestiona las fichas técnicas de proveedores y controla los tiempos de entrega (Lead Time).',
        ],
        highlights: [
          'S&OP (Sales and Operations Planning): Reunión mensual para alinear la capacidad con las compras',
          'Cálculo de Punto de Reorden (ROP) = (Demanda Diaria × Lead Time) + Stock de Seguridad',
        ],
        industrialKeyPoint: 'Un retraso de 3 días en la llegada del camión cisterna de LAS paraliza 4 líneas de envasado y genera multas por incumplimiento de entrega a supermercados.',
      },
    ],
    quiz: [
      {
        id: 'q-3-2',
        question: 'Si la demanda diaria de SLES es de 2,000 kg, el Lead Time del proveedor es de 5 días y el Stock de Seguridad es de 3,000 kg, ¿cuál es el Punto de Reorden (ROP)?',
        options: [
          '13,000 kg ( (2,000 × 5) + 3,000 )',
          '5,000 kg',
          '100 kg',
        ],
        correctAnswer: 0,
        explanation: 'ROP = (2,000 kg/día × 5 días) + 3,000 kg = 10,000 + 3,000 = 13,000 kg. Cuando el inventario llegue a 13,000 kg, Compras debe emitir la OC inmediatamente.',
      },
    ],
    videoLesson: {
      id: 'vid-3-2',
      title: 'Video Lección N3-M2: La Relación Estratégica entre Logística y Producción',
      duration: '7:50 min',
      youtubeId: 'CG_BRLkodGw',
      summary: 'Explicación de la interdependencia estratégica entre producción, logística de abastecimiento y compras para prevenir cuellos de botella y paradas de planta.',
      note: 'La relación entre logística-producción: Muestra el impacto en el flujo continuo de materias primas y despacho de producto terminado.',
      keyTimestamps: [
        { time: '0:50', label: 'Cadena de Suministro Interna: Producción + Logística' },
        { time: '3:20', label: 'Gestión de Puntos de Reorden y Lead Time de Compras' },
        { time: '5:45', label: 'Aseguramiento del Nivel de Servicio al Cliente (OTIF)' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 130,
          question: '¿Qué impacto directo tiene una alta sinergia entre Producción, Compras y Logística?',
          options: [
            'Asegura el flujo continuo sin paradas por faltantes de insumos y optimiza el costo del inventario',
            'Duplica el costo de almacenamiento',
            'Aumenta los tiempos de cambio de lote',
          ],
          correctIndex: 0,
        },
      ],
    },
  },
  {
    id: 'mod-3-3',
    level: 'avanzado',
    levelNumber: 3,
    code: 'N3-M3',
    title: 'Indicadores de Clase Mundial (OEE, Rendimiento y Mermas Vasanico)',
    subtitle: 'Maximización de la Eficiencia Global del Equipo',
    description: 'Monitoreo de rendimiento sintético, reducción de merma de empaque/químicos y análisis de causa raíz para pérdidas en líneas automáticas de Vasanico S.A.S.',
    estimatedTime: '30 min',
    iconName: 'BarChart3',
    competency: 'Excelencia Operativa',
    videoLesson: {
      id: 'vid-3-3',
      title: 'Video Lección N3-M3: OEE — Explicación de Qué es, Cómo Calcularlo y Para Qué Sirve',
      duration: '8:40 min',
      youtubeId: 'z4oQ21KohJk',
      summary: 'Videotutorial fundamental sobre cómo calcular y analizar el OEE (Overall Equipment Effectiveness) descomponiéndolo en Disponibilidad, Rendimiento/Desempeño y Calidad.',
      note: 'Módulo con video principal (OEE) y video complementario sobre la Metodología OKR (Objetivos y Resultados Clave) para alineación gerencial.',
      keyTimestamps: [
        { time: '1:00', label: '¿Qué es el OEE y sus 3 Factores Clave?' },
        { time: '3:30', label: 'Cálculo de Disponibilidad y Rendimiento' },
        { time: '6:15', label: 'Tasa de Calidad y Acciones de Mejora' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 150,
          question: '¿Cuáles son las 3 variables que multiplicadas entre sí determinan el valor del OEE?',
          options: [
            'Disponibilidad × Rendimiento × Calidad',
            'Precio × Volumen × Descuento',
            'Temperatura × Presión × pH',
          ],
          correctIndex: 0,
        },
      ],
      complementaryVideos: [
        {
          id: 'comp-3-3-a',
          title: '¿Qué son los OKR? Resumen y Ejemplos Prácticos',
          youtubeId: 'aOqNiyVpvxo',
          duration: '6:30 min',
          note: 'Resumen práctico sobre los OKR (Objectives and Key Results) para alinear metas de jefatura con el rendimiento de planta.',
          summary: 'Metodología de Objetivos y Resultados Clave para alineación estratégica, establecimiento de KPIs y medición del desempeño.'
        }
      ]
    },
    topics: [
      {
        title: '1. Desglose del OEE en Detergente X_X',
        content: [
          'Disponibilidad: Impactada por cambios de formato (ej. pasar de botella 1L a galón 5L) y paradas no planificadas.',
          'Desempeño / Rendimiento: Velocidad real de llenado de botellas por minuto (BPM) versus la velocidad de diseño del fabricante.',
          'Calidad: Porcentaje de botellas sin defectos (nivel de llenado correcto, etiqueta alineada, tapa torqueada correctamente).',
        ],
      },
    ],
    quiz: [
      {
        id: 'q-3-3',
        question: 'Una línea teóricamente produce 100 botellas/min. En un turno de 8 horas (480 min), tuvo 30 min de paradas, produjo 40,000 botellas totales, de las cuales 800 tenían la etiqueta torcida. ¿Qué componente afectó la calidad?',
        options: [
          'La tasa de calidad fue de 98% ( (40,000 - 800) / 40,000 ).',
          'La calidad fue de 100%.',
          'No se puede calcular.',
        ],
        correctAnswer: 0,
        explanation: '39,200 botellas conformes de 40,000 producidas representa un 98.0% de tasa de calidad.',
      },
    ],
  },
  {
    id: 'mod-3-4',
    level: 'avanzado',
    levelNumber: 3,
    code: 'N3-M4',
    title: 'Decisiones Estratégicas y Metodologías Ágiles en Planta (Scrum, Kanban y SMED)',
    subtitle: 'Optimización de Recursos: Dinero ($), Tiempos (⏱️) y Mermas (📉) en Vasanico',
    description: 'Implementación de marcos ágiles adaptados a la ingeniería de producción química. Gestión de Sprints de planta, límites de WIP en Kanban, Daily Gemba Standups y reducción de mermas de materia prima mediante metodología SMED.',
    estimatedTime: '40 min',
    iconName: 'Zap',
    competency: 'Gestión Ágil de Proyectos y Finanzas de Planta',
    hasSimulator: 'supplyChain',
    videoLesson: {
      id: 'vid-3-4',
      title: 'Video Lección N3-M4: Metodología SMED — Explicación en 4 Minutos',
      duration: '4:15 min',
      youtubeId: 'tfXbK7R5sf8',
      summary: 'Explicación concisa y visual de la metodología SMED (Single-Minute Exchange of Die) para reducción drástica de tiempos de cambio de formato y eliminación de mermas.',
      note: 'Video principal (SMED) complementado con lección técnica en Scrum + Kanban para la gestión ágil de procesos y tareas.',
      keyTimestamps: [
        { time: '0:30', label: 'Qué es SMED y Objetivo de los 10 Minutos' },
        { time: '1:45', label: 'Diferencia entre Operaciones Internas y Externas' },
        { time: '3:10', label: 'Paso a Paso para Convertir e Innovar Operaciones' },
      ],
      interactiveQuestions: [
        {
          timeSeconds: 100,
          question: '¿Cuál es el propósito central de la metodología SMED en un cambio de lote o formato?',
          options: [
            'Reducir los tiempos de preparación/cambio de máquina a menos de 10 minutos',
            'Comprar repuestos de contrabando',
            'Aumentar la cantidad de operarios sin entrenamiento',
          ],
          correctIndex: 0,
        },
      ],
      complementaryVideos: [
        {
          id: 'comp-3-4-a',
          title: 'Aprende SCRUM y KANBAN para Planta',
          youtubeId: '6ZBIE0XJU1M',
          duration: '9:10 min',
          note: 'Tutorial complementario para comprender la implementación de tableros Kanban y ciclos de mejora continua Scrum.',
          summary: 'Metodologías ágiles Scrum y Kanban aplicadas a la gestión visual del trabajo en proceso (WIP) y agilidad operativa en planta.'
        }
      ]
    },
    topics: [
      {
        title: '1. Framework Scrum Operativo para Jefes de Producción Vasanico',
        content: [
          'Sprint de Producción (1-2 Semanas): Período definido en el cual el equipo de planta se compromete a entregar un incremento de volumen y optimización de costos específico.',
          'Daily Standup de 10 min al pie de máquina (Gemba Walk): Reunión diaria para sincronizar operarios, mantenimiento, calidad y jefe de producción, detectando cuellos de botella e indicadores de mermas en tiempo real.',
          'Sprint Retrospective: Análisis de cierre de Sprint para identificar causas raíz de desperdicios en dinero y tiempo.',
        ],
        highlights: [
          'Optimización directa del P&L mediante la erradicación de reprocesos',
          'Aumento del Takt Time alineado con la demanda del cliente',
        ],
        industrialKeyPoint: 'Un Daily Standup enfocado de 10 minutos previene desviaciones de viscosidad en las primeras 2 toneladas, ahorrando hasta $15.000.000 COP en reprocesos mensuales.',
      },
      {
        title: '2. SMED (Single-Minute Exchange of Die) para Minimizar Mermas y Tiempo de Lavado',
        content: [
          'Análisis de Operaciones Internas vs. Externas: Preparar herramientas, colorantes y empaques mientras la máquina aún opera.',
          'Estandarización de Acoples Rápidos y Boquillas de Envasado: Reducción del tiempo de cambio de formato de 120 minutos a 18 minutos.',
          'Recuperación Ágil de Efluentes en Lavados CIP: Reutilización del agua del primer enjuague de reactor para el siguiente lote de formulación compatible.',
        ],
      },
    ],
    quiz: [
      {
        id: 'q-3-4',
        question: 'Al aplicar la metodología SMED en la línea de garrafas Vasanico, ¿cuál es el primer paso indispensable?',
        options: [
          'Separar las actividades de ajuste en Operaciones Internas (solo con máquina parada) y Operaciones Externas (realizables con máquina en marcha).',
          'Comprar maquinaria completamente nueva sin analizar el proceso actual.',
          'Aumentar la velocidad del motor hasta que falle.',
        ],
        correctAnswer: 0,
        explanation: 'El pilar de SMED es convertir operaciones internas en externas para realizar la preparación antes de apagar el equipo.',
      },
    ],
  },
];

export const FINAL_EVALUATION_QUESTIONS: EvaluationQuestion[] = [
  {
    id: 1,
    category: 'Formulación Química',
    question: 'En la mezcla de detergente en Vasanico, se agrega tripolifosfato de sodio (STPP) al agua antes que el surfactante. ¿Cuál es el propósito técnico de esta secuencia?',
    scenario: 'Planta de producción, lote de 15.000L.',
    options: [
      'Asegurar la quelación de los cationes Ca²⁺/Mg²⁺ antes de que interaccionen con la materia activa aniónica.',
      'Aumentar la temperatura a 90 °C de forma violenta.',
      'Generar espuma en todo el reactor.',
      'Espesar el producto antes de añadir agua.',
    ],
    correctAnswer: 0,
    explanation: 'Añadir primero el Builder/Secuestrante prepara el medio eliminando la dureza del agua, previniendo que los tensioactivos precipiten.',
  },
  {
    id: 2,
    category: 'Seguridad SGA',
    question: 'Un trabajador reporta un derrame de 100 litros de Ácido Dodecilbenceno Sulfónico (LAS) en el dique de contención. ¿Cuál es la primera medida ambiental y de seguridad?',
    scenario: 'Dique de contención de materias primas.',
    options: [
      'Contener el derrame con material absorbente inerte (tierra de diatomeas/arena), neutralizar con Na₂CO₃ diluido y recoger en bidón etiquetado.',
      'Lavar con abundante agua directo al alcantarillado público.',
      'Encender un fósforo para quemarlo.',
      'Ignorar el derrame si está dentro del dique.',
    ],
    correctAnswer: 0,
    explanation: 'Nunca se debe enviar ácido concentrado al alcantarillado sin neutralización previa por norma de vertimientos y SGA.',
  },
  {
    id: 3,
    category: 'Control de Calidad',
    question: 'El laboratorio informa un pH de 5.2 en un lote de detergente multiusos cuyo rango especificado es 7.5 - 8.5. ¿Qué aditivo de ajuste debe autorizar el Jefe de Producción?',
    scenario: 'Tanque de producto terminado T-104.',
    options: [
      'Dosificación calculada de solución diluida de Hidróxido de Sodio (Soda Cáustica) o Trietanolamina (TEA) bajo agitación constante.',
      'Agregar ácido sulfúrico concentrado.',
      'Agregar más perfume.',
      'Embotellar el producto así para no perder tiempo.',
    ],
    correctAnswer: 0,
    explanation: 'Para subir el pH de 5.2 a 8.0 se requiere un agente alcalinizante como la Soda Cáustica o Trietanolamina en dosis controladas.',
  },
  {
    id: 4,
    category: 'Gestión de Equipos',
    question: '¿Cuál es el beneficio de implementar una Matriz de Polivalencia en la jefatura de planta?',
    scenario: 'Gestión del equipo humano de producción.',
    options: [
      'Identificar brechas de capacitación operativas y garantizar que existan al menos 2 personas capacitadas para cada puesto crítico.',
      'Saber qué marcas de zapatos usan los empleados.',
      'Aumentar el número de jefes en la empresa.',
      'Reducir el salario del personal.',
    ],
    correctAnswer: 0,
    explanation: 'La matriz de polivalencia reduce la vulnerabilidad operativa ante ausencias, garantizando flexibilidad y aprendizaje continuo.',
  },
  {
    id: 5,
    category: 'Cadena de Suministro',
    question: 'Compras notifica que el proveedor de botellas PET de 1 Litro aumentará su Lead Time de 3 a 8 días. ¿Cómo impacta esto al Stock de Seguridad y Punto de Reorden (ROP)?',
    scenario: 'Planificación de insumos de empaque.',
    options: [
      'El Punto de Reorden (ROP) debe incrementarse para absorber el mayor tiempo de tránsito y evitar quiebres de stock en llenado.',
      'El ROP debe disminuir a cero.',
      'No tiene ningún efecto sobre la producción.',
      'Se deben apagar las máquinas de detergente.',
    ],
    correctAnswer: 0,
    explanation: 'Mayor Lead Time implica que la orden de compra debe dispararse con mayor anticipación (ROP mayor).',
  },
  {
    id: 6,
    category: 'Indicadores OEE',
    question: 'Si una envasadora opera a 80 botellas/minuto sobre una capacidad teórica de 100 botellas/minuto, ¿cuál es su porcentaje de Rendimiento/Desempeño?',
    scenario: 'Línea de llenado 1.',
    options: [
      '80%',
      '100%',
      '50%',
      '120%',
    ],
    correctAnswer: 0,
    explanation: 'Desempeño = (Velocidad Real / Velocidad Teórica) = 80 / 100 = 80%.',
  },
  {
    id: 7,
    category: 'Viscosidad y Rheología',
    question: 'En la curva de sal para un detergente líquido, sobrepasar la concentración de NaCl crítica provoca:',
    scenario: 'Control de calidad reológico.',
    options: [
      'Caída drástica de la viscosidad y pérdida de transparencia (salting-out micelar).',
      'Solidificación cristalina transparente indestructible.',
      'Aumento infinito de la viscosidad hasta convertirse en gas.',
      'No produce ningún efecto.',
    ],
    correctAnswer: 0,
    explanation: 'El exceso de electrólito desestabiliza la red micelar entrelazada reduciendo la viscosidad del fluido.',
  },
  {
    id: 8,
    category: 'Liderazgo e Instrucción',
    question: 'De acuerdo con los requerimientos de la gerencia de Vasanico S.A.S., ¿cuál es el porcentaje mínimo de satisfacción y aprobación esperado en las capacitaciones del equipo?',
    scenario: 'Métricas de desarrollo humano y aprendizaje adaptativo.',
    options: [
      'Mayor al 70% de efectividad y satisfacción.',
      '30% es suficiente.',
      '50% únicamente.',
      'No se miden las capacitaciones.',
    ],
    correctAnswer: 0,
    explanation: 'El estándar gerencial establece que tanto las evaluaciones como la satisfacción deben superar holgadamente el 70%.',
  },
  {
    id: 9,
    category: 'Sinergia Producción-Logística',
    question: '¿Qué documento técnico debe entregar Producción al almacén de Logística al finalizar la fabricación de un lote?',
    scenario: 'Transferencia de lote terminado.',
    options: [
      'Orden de Producción completada con número de lote, fecha de vencimiento y Certificado de Calidad (CoA) firmado.',
      'Un recibo de supermercado.',
      'Una carta informal manuscrita sin firmas.',
      'La lista de vacaciones del personal.',
    ],
    correctAnswer: 0,
    explanation: 'El Certificado de Análisis (CoA) y la Orden de Producción cerrada garantizan la trazabilidad y liberación segura del producto.',
  },
  {
    id: 10,
    category: 'Inocuidad y Limpieza de Planta',
    question: '¿Qué significa el procedimiento CIP (Clean In Place) en tanques reactores de detergente?',
    scenario: 'Mantenimiento e higiene de reactores.',
    options: [
      'Limpieza y desinfección automática de tuberías y tanques sin necesidad de desmontar los equipos.',
      'Limpieza manual con esponja e inspección visual simple.',
      'Cambio completo de los motores eléctricos.',
      'Pintar el exterior del tanque.',
    ],
    correctAnswer: 0,
    explanation: 'CIP (Clean In Place) recircula soluciones de lavado alcalinas/ácidas para limpiar reactores sin desmontaje.',
  },
];

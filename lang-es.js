/* Flexora - Spanish (Español). Structure documented in lang-loader.js */
window.LANGPACK = window.LANGPACK || {};
window.LANGPACK.es = {
  ui: {
    upgrade: '✨ Mejorado: posturas SVG · Dificultad · Mapa corporal · Voz · Arrastrar y soltar · Hebreo/RTL',
    daily: '⚡ DIARIO · PRINCIPIANTE', wake: 'Despertar activo', wakeSub: '5 min · 8 movimientos · Empieza el día con movilidad', start: 'Empezar →',
    byArea: 'Por zona del cuerpo', difficulty: 'Dificultad', all: 'Todo', beginner: 'Principiante', intermediate: 'Intermedio', advanced: 'Avanzado',
    routines: 'Rutinas', seeAll: 'Ver todo', library: 'Biblioteca', progress: 'Progreso', home: 'Inicio', lib: 'Biblioteca', prog: 'Progreso',
    flex: 'Flexómetro', flexSub: 'Apunta a más del 90% de constancia', streak: 'Días seguidos 🔥', sessions: 'Sesiones', minutes: 'Minutos', routinesDone: 'Rutinas',
    radar: 'Mapa corporal (esta semana)', custom: '+ Crear rutina personalizada', builder: 'Creador de rutinas',
    builderNote: 'Arrastra ☰ para reordenar. Toca + para añadir. Guarda en la biblioteca.', addPoses: 'Añadir ejercicios', save: 'Guardar rutina',
    how: 'Cómo hacerlo', secLeft: 'segundos restantes', done: '¡Listo!', doneSub: 'Acabas de invertir en tu movilidad', back: 'Volver al inicio',
    reminders: 'Recordatorios: 08:00 y 20:00 (demo)', search: 'Buscar rutinas...', namePh: 'Nombre de la rutina...',
    areas: { neck: 'Cuello', shoulders: 'Hombros', back: 'Espalda', hips: 'Caderas', hamstrings: 'Isquiotibiales', full: 'Cuerpo completo', hands: 'Manos', legs: 'Piernas y pies' },
    tip: a => `Consejo: prueba una rutina de ${a.toLowerCase()} para equilibrar tu semana`, balanced: '¡Buen equilibrio esta semana!',
    saved: '¡Guardado! Búscala en la biblioteca.', need2: 'Añade al menos 2 ejercicios'
  },
  misc: { secFor: 'Elegido para ti', secCare: 'Alivio del dolor', sec: 's', min: 'min', step: 'Paso', yourWeek: 'Tu semana', careOk: 'Entendido, empezar', careNo: 'Cancelar', exit: 'Pulsa atrás otra vez para salir',
    streakDays: 'días seguidos', complete: 'Excelente trabajo. Sesión completada.', last10: 'Últimos diez segundos', nums: ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco'],
    well: 'Muy bien', mine: 'Mi rutina', days: ['D', 'L', 'M', 'X', 'J', 'V', 'S'], lang: 'Idioma' },
  mix: 'Mix',
  sides: {
    "Sway": "Balanceo", "8 breaths": "8 respiraciones", "6 breaths": "6 respiraciones", "8 rocks": "8 balanceos", "20 steps": "20 pasos",
    'Both': 'Ambos lados', 'R then L': 'Derecha y luego izquierda', 'Slow circles': 'Círculos lentos', 'Standing': 'De pie', 'Flow': 'Fluido',
    '10–12 reps': '10–12 repeticiones', 'Hold': 'Mantén', '10 each way': '10 en cada dirección', 'Rest': 'Descanso', 'Stillness': 'Quietud',
    '15 reps': '15 repeticiones', '5 rounds': '5 rondas', '10 reps': '10 repeticiones', '10 each': '10 por lado', '8 reps': '8 repeticiones',
    '8 each way': '8 en cada dirección', '4 directions': '4 direcciones', '12 reps': '12 repeticiones', '6 reps': '6 repeticiones', '5 breaths': '5 respiraciones',
    '8 each': '8 por lado', 'Rock': 'Balanceo', 'Shake': 'Sacudida', 'Walk': 'Caminar', 'Each foot': 'Cada pie', '20 reps': '20 repeticiones',
    '12 each': '12 por lado', 'Breath': 'Respiración', '5 each side': '5 por lado', 'Slow': 'Lento', '10 each leg': '10 por pierna',
    '8 slow reps': '8 repeticiones lentas', '8 each leg': '8 por pierna', '10 rocks': '10 balanceos', '10 each side': '10 por lado',
    '10 waves': '10 ondas', '8 presses': '8 presiones', '10 each hand': '10 por mano', '2 rounds': '2 rondas', '30 steps': '30 pasos',
    'Each leg': 'Cada pierna', 'Easy': 'Suave', '6 each side': '6 por lado', '6 each leg': '6 por pierna', '5 reps': '5 repeticiones'
  },
  routines: {
    "care-headache": "Alivio del dolor de cabeza tensional", "care-desk-break": "Pausa en el escritorio: cuello y hombros", "care-textneck": "Recuperación del cuello por el móvil", "care-upperback": "Espalda alta y postura", "care-morning-back": "Rigidez matutina de espalda", "care-sitting-hips": "Caderas después de estar sentado", "care-long-drive": "Alivio tras un viaje largo o un vuelo", "care-evening-unwind": "Relajar cuello y hombros por la noche", "care-shabbat-reset": "Reinicio del cuerpo para el fin de semana", "care-standing-desk": "Alivio para el escritorio de pie", "care-parent": "Espalda y hombros de mamá y papá",
    'wake-beginner': 'Despertar activo', 'posture-beginner': 'Reinicio de postura', 'sleep-beginner': 'Relajación para dormir', 'hips-beginner': 'Apertura de caderas',
    'hips-intermediate': 'Caderas profundas', 'hips-advanced': 'Movilidad de cadera pro', 'back-beginner': 'Alivio lumbar', 'back-intermediate': 'Flujo de columna',
    'neck-beginner': 'Alivio del cuello por el móvil', 'shoulders-beginner': 'Liberar hombros', 'ham-beginner': 'Isquios sin esfuerzo', 'full-intermediate': 'Flujo de cuerpo completo',
    'full-advanced': 'Movilidad experta', 'care-carpal': 'Alivio del túnel carpiano', 'care-achilles': 'Cuidado del tendón de Aquiles', 'care-plantar': 'Alivio de talón y arco del pie',
    'care-elbow': 'Codo de tenista y de golfista', 'care-shoulder': 'Movilidad para hombro dolorido', 'care-sciatica': 'Alivio de ciática y glúteos', 'care-lowback': 'Fuerza lumbar',
    'care-knee': 'Apoyo para la rodilla', 'neck-intermediate': 'Cuello y trapecio superior', 'shoulders-intermediate': 'Apertura de hombros', 'back-core': 'Reinicio de espalda y core',
    'hips-flexor': 'Liberar flexores de cadera', 'ham-intermediate': 'Flujo de isquiotibiales', 'full-wgs': 'Apertura de cuerpo completo'
  },
  care: {
    gen: 'Esto no es consejo médico. Detente si el dolor empeora o si sientes entumecimiento, debilidad o dolor agudo, y consulta a un médico o fisioterapeuta.',
    notes: {
      "care-headache": "Ve despacio y respira. Un dolor de cabeza repentino, intenso o con cambios en la visión requiere atención médica.",
      "care-desk-break": "Hazlo en tu mismo escritorio, cada un par de horas.",
      "care-textneck": "Movimientos pequeños y suaves. Repite a diario para mejores resultados.",
      "care-upperback": "Mantén las costillas relajadas y respira dentro del estiramiento.",
      "care-morning-back": "Empieza con poco y deja que el rango crezca. Hazlo antes de levantarte de la cama o justo después.",
      "care-sitting-hips": "Mantén cada estiramiento hasta sentir un tirón leve, nunca dolor.",
      "care-long-drive": "Solo movimientos sentado. Hazlos en una parada o en tu asiento, nunca mientras conduces.",
      "care-evening-unwind": "Lento y tranquilo. Ideal antes de dormir.",
      "care-shabbat-reset": "Lento, profundo y reparador. Ideal para el viernes por la tarde o una mañana de fin de semana.",
      "care-standing-desk": "Estar de pie todo el día también genera tensión. Esta secuencia corta lo equilibra.",
      "care-parent": "Para cargar niños y carritos y para tanto agacharse. Suave y reparador.",
      'care-carpal': 'Haz cada movimiento con suavidad. Repítelo varias veces al día.',
      'care-achilles': 'Una molestia leve al bajar el talón es normal; el dolor agudo, no. Un chasquido repentino o un dolor agudo detrás del tobillo requiere atención médica inmediata.',
      'care-plantar': 'Haz el estiramiento antes de dar los primeros pasos de la mañana.',
      'care-elbow': 'Usa un peso muy ligero, como una botella pequeña.',
      'care-shoulder': 'Mantente en un rango cómodo. No fuerces el dolor.',
      'care-sciatica': 'Entumecimiento o debilidad en la pierna, o dificultad para controlar la vejiga o el intestino, requieren atención médica urgente.',
      'care-lowback': 'Muévete despacio y mantén la espalda neutra.',
      'care-knee': 'Mantente en un rango sin dolor. Hinchazón o bloqueo de la rodilla requieren un médico.'
    }
  },
  poses: `
wide-fold|Flexión con piernas abiertas|Pies más separados que los hombros;Flexiona desde las caderas con rodillas suaves;Deja caer la cabeza y respira
quad|Cuádriceps de pie|Sujeta el tobillo por detrás;Rodillas juntas;Mantente erguido
chest|Apertura de pecho|Entrelaza las manos por detrás;Abre el pecho;Mira hacia arriba si es cómodo
twist|Giro sentado|Siéntate erguido y cruza una pierna;Gira hacia la rodilla;Mano sobre el muslo
reach|Estirar los brazos hacia arriba|Brazos arriba, entrelaza los dedos;Empuja las palmas hacia arriba;Alarga los costados
side|Estiramiento lateral|Pies separados, inclínate hacia un lado;Brazo sobre la cabeza;Siente el costado largo
neck-roll|Giros de cuello|Gira la cabeza con suavidad;Nunca fuerces;3 en cada dirección
breath|Respiración final|Pies al ancho de la cadera;Brazos a los lados;5 respiraciones profundas
catcow|Gato-vaca sentado|Siéntate erguido, manos en las rodillas;Arquea y redondea la espalda;Muévete con la respiración
chin|Retracción de barbilla|Lleva la barbilla recta hacia atrás;Como si hicieras papada;Mantén 2 segundos
cactus|Brazos de cactus|Brazos a 90°;Abre el pecho;Junta los omóplatos
upperback|Apertura de espalda alta|Manos detrás de la cabeza;Codos abiertos;Arquea con suavidad
shoulder-roll|Círculos de hombros|Círculos grandes y lentos;Arriba, atrás, abajo;Suelta la tensión
child|Postura del niño|Rodillas abiertas o juntas;Inclínate hacia delante;Brazos estirados
happy|Bebé feliz|Boca arriba, agarra los pies;Rodillas hacia las axilas;Balancéate con suavidad
supine-twist|Giro tumbado|Rodillas al pecho, déjalas caer a un lado;Brazos en T;Mira al lado contrario
legs-wall|Piernas en la pared|Caderas cerca de la pared;Piernas rectas hacia arriba;Brazos relajados
savasana|Savasana|Tumbado, palmas hacia arriba;Recorre el cuerpo con la atención;Suelta
fig4|Figura 4|Túmbate boca arriba;Cruza el tobillo sobre la rodilla;Acerca el muslo hacia ti
pigeon|Preparación de paloma|Lleva la rodilla hacia delante;Estira la otra pierna;Mantén las caderas niveladas
lunge|Zancada baja|Da un paso adelante con un pie;Rodilla sobre el tobillo;Caderas hacia delante
butterfly|Mariposa|Plantas de los pies juntas;Rodillas abiertas;Inclínate hacia delante
frog|Rana|A cuatro patas, abre las rodillas;Tobillos en línea;Baja las caderas
knee-chest|Rodilla al pecho|Túmbate boca arriba;Abraza una rodilla;La otra pierna estirada
both-knees|Ambas rodillas al pecho|Abraza ambas rodillas;Balancéate con suavidad;Masajea la espalda
floor-cat|Gato-vaca en el suelo|A cuatro patas;Arquea y redondea la espalda;Con la respiración
side-neck|Estiramiento lateral del cuello|Oreja hacia el hombro;La mano puede ayudar;Sin forzar
trap|Estiramiento del trapecio|Mira hacia abajo, hacia la axila;Mano en la cabeza;Respira
doorway|Pecho en el marco de la puerta|Antebrazo en el marco;Da un paso adelante;Abre el pecho
blade|Juntar los omóplatos|Siéntate o ponte de pie erguido;Junta los omóplatos;Suelta
forward-fold|Flexión hacia delante de pie|Flexiona desde las caderas;Rodillas suaves;Deja caer la cabeza
runner|Zancada del corredor|Da un paso atrás con un pie;Baja la rodilla si quieres;Manos a los lados del pie
downdog|Perro boca abajo|Manos y pies apoyados;Caderas altas;Pedalea con los pies
cobra|Cobra / Esfinge|Túmbate boca abajo;Eleva el pecho;Pelvis apoyada
seated-fold|Flexión hacia delante sentado|Piernas estiradas;Flexiona desde las caderas;Alcanza los pies
wrist-flex|Estiramiento de flexores de muñeca|Brazo recto, palma hacia arriba;La otra mano tira de los dedos hacia abajo con suavidad;Mantén y para antes de sentir dolor
wrist-ext|Estiramiento de extensores de muñeca|Brazo recto, palma hacia abajo;La otra mano tira del dorso de la mano hacia ti;Codo recto, respira
prayer|Estiramiento de oración|Palmas juntas a la altura del pecho;Baja las manos despacio con las palmas unidas;Detente en un estiramiento suave
tendon-glide|Deslizamiento de tendones|Dedos rectos, luego en gancho, luego puño completo;Después mesa, luego puño recto;Muévete despacio en cada forma
median-glide|Deslizamiento del nervio mediano|Haz un puño suelto y abre los dedos rectos;Pulgar hacia fuera, luego gira la palma hacia arriba;La otra mano tira del pulgar con suavidad. Para si hay hormigueo
wrist-circles|Círculos de muñeca|Manos en puños sueltos;Dibuja círculos lentos;Cambia de dirección
forearm-rot|Rotaciones del antebrazo|Codo al costado, doblado 90°;Gira la palma hacia arriba y luego hacia abajo;Lento y suave, sin dolor
finger-fan|Abanico de dedos|Separa los dedos al máximo;Mantén 2 segundos;Cierra en un puño suave
ecc-wrist|Descenso lento de la muñeca|Antebrazo sobre una mesa, palma abajo, peso ligero;Levanta con la otra mano;Baja despacio durante 3 segundos
calf-wall|Gemelos en la pared|Manos en la pared, una pierna atrás;Talón trasero abajo, rodilla recta;Inclínate hacia delante con suavidad
soleus|Gemelos con rodilla flexionada|Misma posición que en la pared;Flexiona la rodilla trasera, el talón sigue abajo;Notarás el estiramiento más abajo en la pantorrilla
heel-drop|Descensos lentos de talón|Ponte en un escalón y sujeta la barandilla;Sube de puntillas con ambos pies y pasa el peso a uno;Baja el talón despacio durante 3 segundos
ankle-circles|Círculos de tobillo|Siéntate y levanta un pie;Dibuja círculos grandes con los dedos;Cambia de dirección y de pie
calf-hold|Mantener elevación de talones|Sujeta la pared para el equilibrio;Sube de puntillas;Mantén firme y respira
plantar|Estiramiento de la fascia plantar|Siéntate con el tobillo sobre la rodilla opuesta;Tira de los dedos hacia la espinilla;Siente el estiramiento del arco
towel-scrunch|Recoger la toalla con los dedos|Siéntate con el pie plano sobre una toalla pequeña;Arruga la toalla con los dedos del pie;Suelta y repite
ball-roll|Rodar el pie sobre una pelota|Siéntate con una pelota pequeña bajo el pie;Rueda despacio del talón a los dedos;Presiona solo con suavidad
heel-slide|Deslizamiento del talón|Túmbate boca arriba;Desliza el talón hacia las caderas;Vuelve despacio
slr|Elevación de pierna recta|Túmbate con una rodilla doblada;Tensa el muslo de la pierna recta;Sube hasta la altura de la rodilla y mantén 3 segundos
clamshell|Almeja|Túmbate de lado con las rodillas dobladas;Pies juntos, abre la rodilla de arriba;Baja despacio, las caderas quietas
wall-sit|Sentadilla suave en la pared|Espalda en la pared, pies adelantados;Baja un poco sin dolor;Mantén y vuelve a subir
pelvic-tilt|Inclinaciones pélvicas|Túmbate con las rodillas dobladas;Aplana la zona lumbar contra el suelo;Suelta despacio
bridge|Puente de glúteos|Túmbate con las rodillas dobladas;Presiona con los pies y sube las caderas;Baja despacio, vértebra a vértebra
bird-dog|Pájaro-perro|A cuatro patas, espalda recta;Estira el brazo y la pierna opuestos;Mantén 5 segundos, sin girar
curl-up|Elevación suave de tronco|Túmbate con una rodilla doblada;Manos bajo la zona lumbar;Eleva un poco la cabeza y los hombros y mantén
open-book|Libro abierto|Túmbate de lado con las rodillas dobladas;Abre el brazo de arriba hacia el otro lado;Sigue la mano con la mirada
lumbar-rot|Rodillas de lado a lado|Túmbate con las rodillas dobladas;Deja caer ambas rodillas a un lado;Vuelve y cambia de lado despacio
thoracic-ext|Extensión de espalda en silla|Siéntate con las manos detrás de la cabeza;Inclínate hacia atrás sobre el respaldo;Eleva el pecho y mira al frente
knee-opp|Rodilla al hombro contrario|Túmbate boca arriba;Lleva una rodilla hacia el hombro opuesto;Mantén con suavidad, sin pellizcar
fig4-seated|Figura 4 sentado|Siéntate erguido con el tobillo sobre la rodilla opuesta;Mantén la espalda larga;Inclínate hasta notarlo en la cadera
sciatic-slide|Deslizamiento del nervio sentado|Siéntate erguido con un pie en el suelo;Estira la rodilla mirando hacia arriba;Dobla la rodilla mirando hacia abajo. Sin dolor
hip-flexor|Flexor de cadera de rodillas|Arrodíllate sobre una rodilla con un cojín debajo;Mete la pelvis hacia dentro;Desplázate hacia delante con suavidad
squat|Sentadilla profunda mantenida|Pies separados, puntas ligeramente hacia fuera;Baja y sujétate si lo necesitas;Pecho alto, empuja las rodillas hacia fuera
ninety|Caderas 90/90|Siéntate con ambas rodillas dobladas a 90°;Una pierna delante y otra al lado;Siéntate erguido e inclínate hacia la espinilla delantera
hip-circles|Círculos de cadera|A cuatro patas;Dibuja un círculo con una rodilla;Mantén la pelvis estable
pendulum|Péndulo|Apóyate en una mesa, el brazo cuelga libre;Balancéalo con suavidad en círculos pequeños;Deja el brazo relajado
cross-body|Estiramiento cruzado|Lleva un brazo a través del pecho;La otra mano sujeta sobre el codo;Mantén los hombros abajo
wall-walk|Dedos caminando por la pared|Colócate frente a la pared;Sube los dedos por la pared;Detente en un estiramiento suave y baja
ext-rot|Rotación externa del hombro|Codo al costado, doblado 90°;Gira el antebrazo hacia fuera (banda ligera);Vuelve despacio
eagle|Brazos de águila|Cruza un codo sobre el otro;Enrolla los antebrazos, palmas juntas;Eleva un poco los codos
thread|Pasar el hilo por la aguja|A cuatro patas;Desliza un brazo bajo el cuerpo;Apoya el hombro y la cabeza en el suelo
wall-angel|Ángeles en la pared|Espalda contra la pared;Brazos a 90° sobre la pared;Desliza hacia arriba y abajo
arm-circles|Círculos de brazos|Brazos a los lados;Dibuja círculos pequeños;Agrándalos poco a poco
neck-rotate|Rotación del cuello|Siéntate erguido;Gira la cabeza despacio hacia un lado;Mantén, vuelve y cambia
levator|Estiramiento del elevador de la escápula|Gira la nariz hacia la axila;La mano descansa en la nuca;Respira, sin tirar fuerte
neck-iso|Presión isométrica del cuello|Mano en el lateral de la cabeza;Presiona la cabeza contra la mano, sin movimiento;Mantén 5 segundos y cambia
scalene|Estiramiento de escalenos|Sujeta la clavícula hacia abajo;Inclina la cabeza al lado contrario;Respira despacio
ham-strap|Isquiotibiales tumbado|Túmbate con una toalla alrededor de un pie;Sube la pierna con la rodilla algo suave;Tira con suavidad, caderas abajo
single-fold|Flexión sentado con una pierna|Siéntate con una pierna recta y otra doblada hacia dentro;Flexiona desde las caderas;Alcanza el pie
half-split|Media apertura|Arrodíllate y estira una pierna hacia delante;Talón abajo, puntas arriba;Lleva las caderas hacia atrás
hinge|Bisagra de cadera|De pie, manos en las caderas;Empuja las caderas atrás, espalda recta;Vuelve apretando los glúteos
wgs|El mejor estiramiento del mundo|Da un paso a una zancada profunda;Manos dentro del pie delantero;Gira y estira un brazo hacia el cielo
spine-wave|Ola de columna|De pie, rodillas suaves;Baja vértebra a vértebra;Sube despacio
side-lunge|Zancada lateral|Pies separados;Pasa el peso a un lado y flexiona esa rodilla;La otra pierna queda recta
neck-flex|Estiramiento barbilla al pecho|Siéntate erguido;Baja la barbilla hacia el pecho;Mantén y respira despacio
neck-ext-gentle|Mirada suave hacia arriba|Siéntate erguido;Mira hacia arriba despacio, sin dolor;Vuelve al centro
neck-tilt-hold|Inclinación lateral mantenida|Siéntate erguido;Inclina la oreja hacia el hombro;Mantén con el hombro abajo
neck-diagonal|Estiramiento diagonal del cuello|Gira la cabeza 45 grados;Mira hacia abajo, hacia la axila;Mantén con suavidad
neck-towel-pull|Inclinación con toalla|Sujeta una toalla detrás de la cabeza;Inclina la cabeza a un lado;Deja que la toalla añada una tensión ligera
neck-iso-flex|Presión isométrica hacia delante|Palma en la frente;Presiona la cabeza contra la mano, sin movimiento;Mantén 5 segundos
neck-iso-ext|Presión isométrica hacia atrás|Manos detrás de la cabeza;Presiona la cabeza hacia atrás contra las manos;Mantén 5 segundos
neck-iso-rot|Presión isométrica de rotación|Palma junto a la mejilla;Intenta girar la cabeza hacia la mano;Mantén 5 segundos
neck-nod|Asentimientos suaves|Siéntate erguido;Asiente despacio como diciendo sí;Hazlo pequeño y suave
neck-shake|Giros lentos de «no»|Siéntate erguido;Gira la cabeza despacio de lado a lado;Mantente dentro de lo cómodo
neck-wall-retract|Retracción de barbilla en la pared|De pie, de espaldas a la pared;Lleva la barbilla recta hacia atrás;Toca la pared con la cabeza
neck-lying-retract|Retracción de barbilla tumbado|Túmbate boca arriba;Lleva la barbilla suavemente hacia atrás;Mantén 3 segundos
neck-scm|Estiramiento del esternocleidomastoideo|Sujeta la clavícula hacia abajo;Inclina la cabeza al lado contrario;Mira un poco hacia arriba, sin dolor
neck-clasp-flex|Flexión con manos entrelazadas|Entrelaza las manos detrás de la cabeza;Deja caer los codos hacia delante;Barbilla hacia el pecho
neck-shrug|Encogimiento de hombros|Sube los hombros hacia las orejas;Mantén 2 segundos;Suéltalos por completo
neck-shrug-hold|Encoger y soltar|Sube los hombros bien alto;Aprieta durante 5 segundos;Exhala y déjalos caer
neck-scap-squeeze|Juntar los omóplatos|Siéntate erguido;Acerca los omóplatos entre sí;Mantén 3 segundos y suelta
neck-wall-slide|Deslizamiento en la pared para el cuello|Espalda y brazos en la pared;Desliza los brazos hacia arriba despacio;Mantén la cabeza tocando la pared
neck-prone-lift|Elevación con retracción de barbilla boca abajo|Túmbate boca abajo con la frente sobre las manos;Mete un poco la barbilla;Levanta un poco la cabeza y mantén 3 segundos
neck-jaw|Relajación de la mandíbula|Cierra los labios con los dientes separados;Baja la lengua del paladar;Respira despacio
neck-jaw-open|Apertura lenta de la mandíbula|Siéntate erguido;Abre la boca despacio;Cierra con suavidad, sin chasquidos
neck-suboccipital|Liberación suboccipital|Túmbate con los dedos bajo la base del cráneo;Deja que la cabeza descanse en los dedos;Respira durante un minuto
neck-ball-wall|Masaje con pelota en la pared|Coloca una pelota entre la pared y la espalda alta;Apóyate con suavidad;Rueda despacio, sin dolor agudo
neck-towel-traction|Tracción del cuello con toalla|Enrolla una toalla bajo el cráneo;Túmbate boca arriba;Relájate y respira
neck-seated-lean|Inclinación lateral sentado|Siéntate erguido con una mano en el asiento;Inclina la cabeza alejándola;Mantén con los hombros abajo
neck-arm-down|Estiramiento de cuello con brazo abajo|Estira un brazo hacia el suelo;Inclina la cabeza al lado contrario;Mantén con suavidad
neck-anchor|Estiramiento lateral anclado|Siéntate sobre una mano;Inclina la cabeza alejándola de ella;Siente el lado largo
neck-half-circle|Medios círculos|Baja la barbilla al pecho;Lleva una oreja a la otra en forma de sonrisa;Nunca gires hacia atrás
neck-shrug-tilt|Encoger e inclinar|Sube un hombro;Inclina la cabeza al otro lado;Suelta a la vez
neck-armpit-seated|Mirada a la axila sentado|Siéntate erguido con la mano en el muslo;Gira la nariz hacia la axila;Añade el peso ligero de la mano
neck-tuck-seated|Retracción de barbilla sentado|Siéntate erguido contra el respaldo;Desliza la barbilla hacia atrás;Mantén 2 segundos
neck-tuck-nod|Retraer y asentir|Lleva la barbilla hacia atrás;Asiente un poco hacia abajo;Vuelve a la posición neutra
neck-upper-ext|Elevación de espalda alta|Siéntate erguido con las manos detrás de la cabeza;Eleva el pecho;Mantén el cuello largo
neck-doorway-high|Pecho en el marco, alto|Antebrazo alto en el marco;Da un paso adelante con suavidad;Cuello relajado
neck-doorway-low|Pecho en el marco, bajo|Antebrazo bajo en el marco;Da un paso adelante con suavidad;Pecho abierto
neck-angel|Ángeles en la pared|Espalda en la pared;Brazos en W;Desliza hacia arriba y abajo
neck-arm-circles|Círculos pequeños de brazos|Brazos a los lados;Dibuja círculos pequeños;Cambia de dirección
neck-seated-cat|Gato-vaca de cuello sentado|Manos en las rodillas;Redondea la espalda alta con la barbilla abajo;Abre el pecho y mira al frente
neck-hang|Cabeza colgando|Inclínate hacia delante con las rodillas suaves;Deja que la cabeza cuelgue pesada;Respira y balancéate con suavidad
neck-yes-no|Combinación sí-no|Asiente «sí» despacio;Gira «no» despacio;Alterna con suavidad
neck-sit-reset|Reinicio de postura en el escritorio|Pies planos, siéntate erguido;Orejas sobre los hombros;Respira hacia las costillas
neck-headrest|Presión contra el reposacabezas|Siéntate con la cabeza contra el respaldo;Presiona hacia atrás con suavidad;Mantén 5 segundos
neck-desk-rotate|Rotación de cuello en el escritorio|Siéntate erguido;Gira la cabeza y mira por encima del hombro;Mantén 5 segundos
neck-phone-break|Reinicio tras el móvil|Sube la pantalla a la altura de los ojos;Lleva la barbilla hacia atrás;Echa los hombros hacia atrás
neck-breath-drop|Respira y suelta los hombros|Inhala y sube los hombros;Exhala y déjalos caer;Siente cómo se alarga el cuello
neck-self-massage|Automasaje del trapecio superior|Mano sobre la parte alta del hombro;Aprieta y suelta con suavidad;Recorre el músculo
neck-lying-bend|Inclinación lateral tumbado|Túmbate boca arriba;Desliza la oreja hacia el hombro;Vuelve al centro
neck-fan|Abanico lento de cuello|Empieza con la barbilla en el pecho;Barre despacio hacia un hombro;Vuelve y cambia
neck-corner|Pecho en la esquina|Antebrazos en dos paredes;Inclínate hacia la esquina;Cuello largo
neck-tennis|Descanso con pelota bajo el cráneo|Túmbate con una pelota bajo la base del cráneo;Deja que el peso se hunda;Respira despacio
sh-cross-seated|Estiramiento cruzado sentado|Siéntate erguido;Lleva un brazo a través del pecho;Sujeta sobre el codo
sh-cross-low|Estiramiento cruzado bajo|Brazo cruzado a la altura de la cintura;Sujétalo con la otra mano;Mantén los hombros abajo
sh-sleeper|Estiramiento del durmiente|Túmbate de lado;Codo doblado 90 grados;Presiona la muñeca hacia abajo con suavidad
sh-tricep|Estiramiento de tríceps sobre la cabeza|Codo arriba junto a la oreja;Mano por la espalda;La otra mano ayuda al codo
sh-towel-behind|Toalla detrás de la espalda|Sujeta una toalla con una mano arriba;Tira suavemente hacia arriba con la mano de arriba;Cambia de lado
sh-clasp-back|Manos entrelazadas detrás|Entrelaza las manos detrás de ti;Estira los brazos;Levanta un poco las manos
sh-reverse-prayer|Oración inversa|Palmas juntas detrás de la espalda;Dedos hacia arriba si es cómodo;Abre el pecho
sh-wall-chest|Estiramiento de pecho en la pared|Palma en la pared detrás de ti;Gira el cuerpo alejándote;Mantén con suavidad
sh-doorway-y|Estiramiento en Y en el marco|Manos altas en el marco;Da un paso adelante;Costillas abajo
sh-doorway-t|Estiramiento en T en el marco|Brazos a la altura de los hombros;Da un paso adelante despacio;Pecho abierto
sh-thread-standing|Pasar el hilo de pie|Manos en una mesa, inclínate hacia delante;Desliza un brazo por debajo;Gira el pecho
sh-puppy|Postura del cachorro|A cuatro patas, camina con las manos hacia delante;Baja el pecho;Las caderas siguen sobre las rodillas
sh-child-reach|Postura del niño con alcance lateral|Siéntate hacia atrás en la postura del niño;Camina con ambas manos hacia un lado;Siente el estiramiento del costado
sh-downdog-press|Presión de hombros en perro boca abajo|Manos al ancho de los hombros;Empuja el suelo lejos;Deja caer la cabeza
sh-wall-dog|Perro en la pared|Manos en la pared;Camina hacia atrás y flexiona las caderas;Presiona el pecho hacia el suelo
sh-ytw|Elevaciones Y-T-W|Inclínate hacia delante con los brazos colgando;Eleva en Y, luego T y luego W;Junta los omóplatos cada vez
sh-band-apart|Separación de banda|Sujeta una banda ligera a la altura del pecho;Separa las manos;Vuelve despacio
sh-face-pull|Jalón de banda a la cara|Ancla la banda a la altura del pecho;Tira hacia la cara;Codos altos y abiertos
sh-ext-rot-wall|Rotación externa en la pared|Codo doblado y dorso de la mano en la pared;Presiona con suavidad contra la pared;Mantén 5 segundos
sh-int-rot|Rotación interna con banda|Codo al costado;Gira el antebrazo hacia dentro;Vuelve despacio
sh-scap-push|Flexión escapular|Plancha o pared con los brazos rectos;Hunde un poco el pecho;Separa los omóplatos
sh-wall-slide-lift|Deslizamiento en la pared con elevación|Antebrazos en la pared;Desliza hacia arriba y despega;Baja despacio
sh-pendulum-circles|Círculos de péndulo|Apóyate en una mesa;Balancea el brazo en círculos pequeños;Deja que trabaje la gravedad
sh-pendulum-sway|Balanceo de péndulo|Apóyate en una mesa;Balancea el brazo hacia delante y atrás;Mantente relajado
sh-finger-ladder|Escalera de dedos|De cara a la pared;Sube los dedos paso a paso;Mantén arriba
sh-side-wall-walk|Caminar de lado en la pared|De lado a la pared;Sube la mano por la pared;Mantén a una altura cómoda
sh-stick-reach|Alcance con palo sobre la cabeza|Sujeta un palo con agarre ancho;Elévalo sobre la cabeza;Bájalo despacio por detrás o por delante
sh-clasp-overhead|Empuje con manos entrelazadas arriba|Entrelaza los dedos;Empuja las palmas hacia el cielo;Alarga los costados
sh-side-reach|Alcance lateral de pie|Estira un brazo sobre la cabeza;Inclínate hacia un lado;Mantén las caderas niveladas
sh-eagle-seated|Brazos de águila sentado|Cruza los codos;Enrolla los antebrazos;Eleva los codos y baja los hombros
sh-cow-face|Brazos de cara de vaca|Un brazo por encima y otro por la espalda;Intenta entrelazar las manos;Usa una cinta si hace falta
sh-hug|Estiramiento de abrazo|Abrázate a ti mismo;Lleva las manos hacia los omóplatos;Abre del todo y repite
sh-open-hug|Abrir y abrazar|Brazos abiertos;Llévalos a un abrazo;Alterna el brazo de arriba
sh-arm-swings|Balanceo de brazos adelante y atrás|De pie y erguido;Balancea los brazos adelante y atrás;Suave y suelto
sh-roll-back|Círculos de hombros hacia atrás|Sube los hombros;Gira hacia atrás despacio;Baja y haz una pausa
sh-roll-forward|Círculos de hombros hacia delante|Sube los hombros;Gira hacia delante despacio;Baja y relájate
sh-cactus-overhead|Deslizamiento de cactus sobre la cabeza|Brazos en posición de cactus;Desliza los brazos sobre la cabeza;Vuelve despacio
sh-cactus-twist|Giro de cactus|Brazos en posición de cactus;Gira el pecho con suavidad;Codos altos
sh-chest-supported|Apertura de pecho sobre rollo|Túmbate a lo largo de una toalla enrollada;Brazos bien abiertos;Respira hondo
sh-prone-t|Elevación en T boca abajo|Túmbate boca abajo;Eleva los brazos a los lados;Junta los omóplatos
sh-superman|Superman suave|Túmbate boca abajo con los brazos adelante;Eleva un poco brazos y pecho;Mantén 3 segundos
sh-bear-hold|Posición de oso para hombros|A cuatro patas;Eleva un poco las rodillas;Mantén los hombros firmes
sh-plank-shift|Cambio de peso en plancha|Plancha sobre las manos;Pasa el peso de lado a lado;Mantén el cuerpo largo
sh-wrist-rock|Balanceo de muñeca a cuatro patas|A cuatro patas con los dedos al frente;Balancéate con suavidad adelante y atrás;Hombros relajados
sh-lat-stretch|Estiramiento de dorsales en la pared|Manos en la pared, lleva las caderas atrás;Hunde el pecho;Siente el lateral de la espalda
sh-lat-child|Postura del niño para dorsales|Postura del niño con una mano cruzada;Siéntate hacia los talones;Respira hacia el costado
sh-neck-shoulder|Estiramiento con hombro caído|Sujeta el borde del asiento;Inclina la cabeza alejándola;Deja caer el hombro
sh-wall-lean|Apertura de hombro apoyado en la pared|Brazo recto en la pared;Gira el pecho alejándote;Mantén el hombro bajo
sh-bicep-wall|Estiramiento de bíceps en la pared|Palma plana en la pared con el pulgar abajo;Gira alejándote con suavidad;Codo recto
sh-forearm-wall|Deslizamiento en la pared con un brazo|Un antebrazo en la pared;Desliza hacia arriba con suavidad;Baja con control
sh-hang|Colgarse pasivo|Sujeta una barra con ambas manos;Deja que el cuerpo cuelgue;Respira y relaja los hombros
sh-door-hang|Colgarse inclinado en el marco|Sujeta el marco a la altura de la cabeza;Inclínate hacia atrás con suavidad;Deja que los brazos se alarguen
sh-breath-expand|Respiración de expansión de pecho|Brazos abiertos;Inhala y abre el pecho;Exhala y abrázate
sh-diag-reach|Alcance diagonal|Estira hacia arriba y a través del cuerpo;Mira la mano;Alcanza lejos
sh-thumb-down|Alcance con el pulgar hacia abajo|Brazo hacia fuera con el pulgar abajo;Cruza un poco;Mantente relajado
sh-snow-angel|Ángeles de nieve en el suelo|Túmbate boca arriba;Desliza los brazos por el suelo;Por encima de la cabeza y de vuelta abajo
sh-supine-reach|Alcance sobre la cabeza tumbado|Túmbate boca arriba con los brazos arriba;Baja los brazos sobre la cabeza;Costillas abajo
bk-cat-cow-slow|Gato-vaca lento|A cuatro patas;Redondea la columna con la barbilla abajo;Arquea con suavidad y el pecho adelante
bk-cat-hold|Gato mantenido|A cuatro patas;Redondea hacia arriba y mantén;Respira hacia la espalda alta
bk-cow-hold|Vaca mantenida|A cuatro patas;Eleva el pecho y el coxis;Mantén con el cuello largo
bk-thread-needle|Pasar el hilo abierto|A cuatro patas;Desliza un brazo por debajo y luego estíralo hacia arriba;Sigue la mano con la mirada
bk-sphinx|Postura de la esfinge|Túmbate boca abajo con los antebrazos apoyados;Eleva el pecho;La pelvis sigue apoyada
bk-cobra-low|Cobra baja|Túmbate boca abajo con las manos junto a las costillas;Empuja un poco hacia arriba;Baja despacio
bk-prone-prop|Apoyo sobre los codos boca abajo|Túmbate boca abajo;Apóyate en los codos;Relaja la zona lumbar
bk-child-wide|Postura del niño con rodillas abiertas|Rodillas abiertas, dedos de los pies juntos;Siéntate hacia atrás;Brazos largos al frente
bk-child-side|Postura del niño con paso lateral|Empieza en la postura del niño;Camina con ambas manos hacia un lado;Respira hacia el lado largo
bk-rock-back|Balanceo atrás hacia los talones|A cuatro patas;Siéntate hacia los talones;Vuelve adelante despacio
bk-knee-hug-single|Abrazo de una rodilla|Túmbate boca arriba;Abraza una rodilla;La otra pierna estirada
bk-knee-rock|Balanceo abrazando las rodillas|Abraza ambas rodillas;Balancéate de lado a lado;Masajea la espalda
bk-knee-circles|Círculos de rodillas tumbado|Abraza ambas rodillas;Dibuja círculos lentos;Cambia de dirección
bk-twist-supine-low|Giro bajo tumbado|Rodillas dobladas y pies planos;Baja ambas rodillas a un lado;Los hombros siguen abajo
bk-twist-cross|Giro tumbado con piernas cruzadas|Cruza una rodilla sobre la otra;Déjalas caer a un lado;Brazos en T
bk-twist-straight|Giro con pierna recta|Una pierna recta en el suelo;La otra rodilla cruza el cuerpo;Brazos abiertos
bk-twist-chair|Giro en la silla|Siéntate erguido y sujeta el respaldo;Gira con suavidad;Mantén las caderas al frente
bk-twist-seated-floor|Giro fácil sentado en el suelo|Siéntate con las piernas cruzadas;Una mano detrás y otra en la rodilla;Gira y alarga la columna
bk-twist-standing|Giro de torso de pie|Pies al ancho de la cadera;Rota el torso con los brazos sueltos;Pivota sobre los pies
bk-side-bend-seated|Inclinación lateral sentado|Siéntate erguido con un brazo sobre la cabeza;Inclínate al lado contrario;Mantén ambos isquiones abajo
bk-side-bend-stand|Inclinación lateral de pie|Estira un brazo hacia arriba;Inclínate hacia el lado;Mantente en un solo plano
bk-banana|Estiramiento del plátano|Túmbate boca arriba con los brazos sobre la cabeza;Desplaza pies y cabeza hacia un lado;Siente la curva larga
bk-forward-chair|Flexión hacia delante en la silla|Siéntate con los pies separados;Flexiónate entre las rodillas;Deja caer la cabeza
bk-roll-down|Descenso vertebral de pie|Ponte erguido;Baja vértebra a vértebra;Sube despacio
bk-hinge-wall|Bisagra de cadera en la pared|Colócate a un paso de la pared;Lleva las caderas atrás hasta tocarla;Mantén la columna larga
bk-bridge-hold|Puente mantenido|Túmbate boca arriba con las rodillas dobladas;Eleva las caderas;Mantén y aprieta los glúteos
bk-bridge-march|Marcha en el puente|Mantén un puente;Levanta un pie cada vez;Mantén las caderas niveladas
bk-bird-dog-hold|Pájaro-perro mantenido|Estira el brazo y la pierna opuestos;Mantén 8 segundos;La espalda sigue recta
bk-bird-dog-crunch|Pájaro-perro con encogimiento|Estira brazo y pierna;Lleva el codo a la rodilla;Estira de nuevo
bk-dead-bug|Bicho muerto|Túmbate boca arriba con brazos y rodillas arriba;Baja el brazo y la pierna opuestos;La espalda sigue recta
bk-curl-hold|Elevación de tronco mantenida|Manos bajo la zona lumbar;Eleva un poco cabeza y hombros;Mantén 8 segundos
bk-pelvic-clock|Reloj pélvico|Túmbate con las rodillas dobladas;Inclina la pelvis hacia las 12 y luego hacia las 6;Después de lado a lado
bk-pelvic-tilt-stand|Inclinación pélvica de pie|Colócate de espaldas a la pared;Pega la zona lumbar a la pared;Suelta con suavidad
bk-wall-lean|Postura erguida en la pared|Talones, caderas y hombros contra la pared;Deja que la cabeza siga;Respira erguido
bk-open-book-side|Rotación de libro abierto|Túmbate de lado con las rodillas dobladas;Abre el brazo de arriba hacia atrás;Los ojos siguen la mano
bk-windshield|Limpiaparabrisas|Túmbate con las rodillas dobladas y los pies separados;Baja ambas rodillas de lado a lado;Muévete despacio
bk-lumbar-flex|Estiramiento de flexión lumbar|Túmbate boca arriba;Lleva las rodillas al pecho con suavidad;Mantén y respira
bk-happy-rock|Balanceo del bebé feliz|Agarra los pies;Balancéate con suavidad de lado a lado;Deja que la espalda se ablande
bk-thoracic-roll|Rollo de toalla torácico|Túmbate sobre una toalla enrollada en la espalda alta;Brazos abiertos;Respira hondo
bk-chair-ext|Extensión de espalda en la silla|Manos detrás de la cabeza;Inclínate sobre el respaldo;Eleva el pecho
bk-upper-open|Apertura de espalda alta|Manos detrás de la cabeza;Codos abiertos;Arquea con suavidad
bk-hug-round|Redondeo de espalda alta|Abrázate;Redondea la espalda alta;Respira hacia los omóplatos
bk-quadruped-rock|Balanceo de cadera a cuatro patas|A cuatro patas;Balancea las caderas hacia los talones;Mantén la columna larga
bk-childs-hold-long|Postura del niño larga|Baja a la postura del niño;Apoya la frente en el suelo;Respira durante un minuto entero
bk-side-lying-lift|Elevación de torso de lado|Túmbate de lado con el codo bajo el hombro;Eleva un poco las caderas;Mantén 3 segundos
bk-hollow-easy|Activación suave del core|Túmbate con las rodillas dobladas;Activa el abdomen con suavidad;Respira mientras mantienes
bk-sit-tall|Reinicio de sentado erguido|Siéntate en el borde de la silla;Alarga la columna;Respira hacia las costillas
bk-spine-wave|Ola de columna sentado|Siéntate erguido;Pasa de gato a vaca;Muévete con la respiración
hp-fig4-wall|Figura 4 en la pared|Túmbate con los pies en la pared;Cruza un tobillo sobre la rodilla;Desliza el pie hacia abajo para profundizar
hp-fig4-stand|Figura 4 de pie|Sujeta un apoyo;Cruza el tobillo sobre la rodilla;Siéntate hacia atrás en media sentadilla
hp-thread-needle|Pasar el hilo de cadera|Túmbate con el tobillo sobre la rodilla;Acerca el muslo hacia ti;Mantén la cabeza apoyada
hp-pigeon-lying|Paloma reclinada|Túmbate boca arriba;Dobla una rodilla cruzándola;Abraza el muslo
hp-pigeon-fold|Paloma con flexión|Desde la paloma, flexiónate hacia delante;Descansa sobre los antebrazos;Respira hacia la cadera
hp-lizard|Zancada de lagarto|Zancada profunda con las manos dentro del pie;Baja las caderas;Empuja la rodilla hacia fuera
hp-low-lunge-twist|Giro en zancada baja|Zancada baja;Gira hacia la rodilla delantera;Eleva el brazo de arriba
hp-lunge-reach|Zancada con brazos arriba|Zancada baja;Eleva ambos brazos;Mete la pelvis hacia dentro
hp-hip-flexor-couch|Estiramiento del sofá|Pie trasero sobre un sofá o pared;Pie delantero al frente;Eleva el torso erguido
hp-hip-flexor-chair|Flexor de cadera en la silla|Siéntate en el borde de la silla;Deja una pierna colgando hacia atrás;Siéntate erguido
hp-hip-flexor-bed|Flexor de cadera en el borde de la cama|Túmbate en el borde de la cama;Abraza una rodilla;Deja colgar la otra pierna
hp-kneeling-slide|Deslizamiento de cadera de rodillas|Media rodilla en el suelo;Lleva las caderas hacia delante;Mantén y respira
hp-90-90-switch|Cambios 90/90|Siéntate en 90/90;Gira las rodillas al otro lado;Muévete con suavidad
hp-90-90-lean|Inclinación adelante en 90/90|Siéntate en 90/90;Inclínate sobre la espinilla delantera;Columna larga
hp-butterfly-active|Aleteo de mariposa|Plantas de los pies juntas;Aletea con las rodillas con suavidad;Siéntate erguido
hp-butterfly-fold|Flexión de mariposa|Plantas de los pies juntas;Flexiónate hacia delante;Deja caer la cabeza
hp-reclined-butterfly|Mariposa reclinada|Túmbate con las plantas de los pies juntas;Deja que las rodillas se abran;Respira despacio
hp-frog-forearms|Rana sobre antebrazos|Rodillas abiertas a cuatro patas;Baja a los antebrazos;Lleva las caderas atrás con suavidad
hp-happy-hold|Bebé feliz mantenido|Agarra los pies;Rodillas hacia las axilas;Relaja la zona lumbar
hp-deep-squat-hold|Sentadilla profunda mantenida|Pies separados, puntas hacia fuera;Baja a una sentadilla profunda;Presiona los codos contra las rodillas
hp-squat-rock|Balanceo lateral en sentadilla|Sentadilla profunda;Pasa el peso de lado a lado;Talones abajo
hp-squat-support|Sentadilla con apoyo|Sujeta el marco de una puerta;Baja a una sentadilla;Pecho alto
hp-hip-circles-stand|Círculos de cadera de pie|Sujeta un apoyo;Dibuja círculos grandes con la rodilla;Cambia de dirección
hp-fire-hydrant|Boca de incendios|A cuatro patas;Eleva una rodilla hacia el lado;Baja despacio
hp-donkey|Patada de burro|A cuatro patas;Empuja un talón hacia el cielo;Mantén las caderas niveladas
hp-clamshell-hold|Almeja mantenida|De lado con las rodillas dobladas;Abre la rodilla de arriba;Mantén 3 segundos
hp-side-leg-raise|Elevación lateral de pierna|Túmbate de lado;Eleva la pierna de arriba;Baja despacio
hp-glute-bridge-single|Puente a una pierna|Posición de puente;Estira una pierna;Mantén las caderas niveladas
hp-glute-squeeze|Apretar glúteos|Tumbado o de pie;Aprieta los glúteos durante 5 segundos;Suelta por completo
hp-hip-abduct-stand|Balanceo lateral de pierna de pie|Sujeta un apoyo;Balancea una pierna hacia el lado;Controla la vuelta
hp-hip-swing-front|Balanceo de pierna adelante-atrás|Sujeta un apoyo;Balancea la pierna adelante y atrás;Mantente erguido
hp-adductor-rock|Balanceo atrás para aductores|A cuatro patas con una pierna hacia el lado;Lleva las caderas atrás;Mantén la columna larga
hp-side-lunge-slow|Zancada lateral lenta|Pies separados;Baja hacia un lado;Mantén la otra pierna larga
hp-cossack|Sentadilla cosaca|Pies separados;Pasa a una sentadilla lateral profunda;El talón sigue abajo
hp-seated-fig4-hinge|Flexión de figura 4 sentado|Siéntate erguido con el tobillo sobre la rodilla;Flexiónate hacia delante;Columna larga
hp-seated-pigeon|Paloma en la silla|Tobillo cruzado sobre la rodilla;Empuja la rodilla hacia fuera con suavidad;Inclínate hacia delante
hp-knee-to-chest-stand|Abrazo de rodilla de pie|Sujeta un apoyo;Abraza una rodilla hacia arriba;Mantente erguido
hp-hip-opener-flow|Flujo de apertura de cadera|Zancada y luego lagarto;Pasa a media apertura;Repite en el otro lado
hp-psoas-lying|Estiramiento del psoas tumbado|Túmbate boca arriba;Abraza una rodilla;Presiona el otro muslo hacia abajo
hp-it-band|Estiramiento de la banda iliotibial|Cruza una pierna por detrás;Inclínate hacia el lado;Mantén y respira
hp-tfl-wall|Inclinación de cadera en la pared|De lado a la pared;Empuja la cadera hacia la pared;Mantén la pierna recta
hp-groin-kneel|Estiramiento de ingle de rodillas|Arrodíllate con una pierna hacia el lado;Siéntate hacia atrás;Mantén el pie plano
hp-pelvic-lift-wall|Elevación pélvica con piernas en la pared|Piernas arriba en la pared;Eleva un poco las caderas;Baja despacio
hp-wall-straddle|Apertura en la pared|Túmbate con las piernas arriba en la pared;Déjalas abrirse bien;Respira despacio
hp-happy-rock|Balanceo lateral del bebé feliz|Agarra los pies;Balancéate de lado a lado;Respira despacio
hp-hip-hinge-reach|Bisagra de cadera con alcance|Pies al ancho de la cadera;Flexiona y alcanza hacia delante;Aprieta los glúteos para volver
hp-spine-hip-wave|Ola de cadera y columna|Ponte erguido;Balancea la pelvis adelante y atrás;Deja que la columna siga
hp-lying-leg-circle|Círculos de pierna tumbado|Túmbate boca arriba;Levanta una pierna;Dibuja círculos pequeños
hm-towel-lying|Isquiotibiales con toalla tumbado|Túmbate con una toalla alrededor del pie;Sube la pierna con la rodilla suave;Tira con suavidad
hm-doorframe|Isquiotibiales en el marco de la puerta|Túmbate con una pierna arriba en el marco;La otra pierna por la puerta;Respira
hm-chair-fold|Estiramiento de isquios en la silla|Talón en una silla, pierna recta;Flexiónate hacia delante;Columna larga
hm-standing-heel|Isquios con talón elevado|Coloca un talón adelante sobre un escalón;Flexiona desde la cadera;Espalda recta
hm-half-split-fold|Flexión en media apertura|Media apertura;Flexiónate sobre la pierna delantera;Lleva los dedos hacia ti
hm-pyramid|Postura de la pirámide|Postura corta con la pierna delantera recta;Flexiónate hacia delante;Manos en bloques o en el suelo
hm-wide-fold-reach|Alcance en flexión ancha|Pies separados;Flexiona y sujeta los tobillos;Alarga la columna
hm-wide-fold-twist|Giro en flexión ancha|Flexión ancha con las manos abajo;Eleva un brazo;Gira el pecho
hm-wide-fold-walk|Caminar con las manos en flexión ancha|Flexión ancha;Camina con las manos hacia un lado;Luego hacia el otro
hm-ragdoll|Flexión de muñeca de trapo|Sujeta los codos opuestos;Déjate caer hacia delante;Balancéate con suavidad
hm-forward-fold-bent|Flexión con rodillas dobladas|Flexiónate con las rodillas dobladas;El vientre descansa sobre los muslos;Estira las piernas despacio
hm-fold-heel-lift|Balanceo en la flexión|Flexión hacia delante;Pasa el peso a los talones;Luego a las puntas
hm-seated-single|Alcance con una pierna sentado|Una pierna recta;Flexiónate hacia el pie;Pecho adelante
hm-seated-both|Flexión con ambas piernas sentado|Piernas rectas;Flexiona desde las caderas;Alcanza las espinillas
hm-seated-strap|Flexión con cinta sentado|Cinta alrededor de los pies;Siéntate erguido;Flexiónate con la columna larga
hm-seated-toe-pull|Tirar de los dedos sentado|Una pierna estirada con el talón abajo;Tira de los dedos hacia ti;Inclínate un poco hacia delante
hm-wall-legs|Isquios con piernas en la pared|Caderas cerca de la pared;Piernas rectas hacia arriba;Flexiona los pies
hm-wall-scoot|Estiramiento acercándote a la pared|Piernas arriba en la pared;Acércate más;Mantén un estiramiento suave
hm-scissor|Estiramiento de tijera tumbado|Túmbate boca arriba;Sube una pierna y baja la otra;Alterna con suavidad
hm-active-leg-lift|Elevación activa de pierna recta|Túmbate boca arriba;Eleva una pierna recta;Baja despacio
hm-bridge-walkout|Puente con paso de pies|Posición de puente;Camina con los pies hacia fuera;Vuelve hacia dentro
hm-heel-slide-bridge|Puente arrastrando talones|Túmbate con las rodillas dobladas;Arrastra los talones hacia fuera al subir;Vuelve despacio
hm-good-morning|Bisagra buenos días|Manos detrás de la cabeza;Flexiona con la espalda recta;Vuelve apretando los glúteos
hm-rdl-light|Bisagra rumana ligera|Rodillas suaves;Desliza las manos por los muslos;Ponte erguido
hm-single-leg-hinge|Bisagra a una pierna|Apóyate en una pierna;Flexiona y lleva la otra atrás;Mantente nivelado
hm-nerve-floss|Movilización del nervio de los isquios|Siéntate erguido;Estira la rodilla mirando arriba;Dobla la rodilla mirando abajo
hm-calf-ham-wall|Gemelos e isquios en la pared|Talón en el borde de la pared;Inclínate hacia delante;Mantén la pierna recta
hm-downdog-pedal|Pedaleo en perro boca abajo|Perro boca abajo;Dobla una rodilla cada vez;Presiona el otro talón hacia abajo
hm-downdog-hold|Perro boca abajo mantenido|Caderas altas;Los talones buscan el suelo;Alarga la columna
hm-runner-hamstring|Isquios del corredor|Rodilla trasera en el suelo y pierna delantera recta;Lleva las caderas atrás;Puntas hacia arriba
hm-standing-split-lite|Apertura de pie suave|Manos en una silla;Eleva una pierna hacia atrás;Mantén las caderas niveladas
hm-pigeon-ham|Zancada con balanceo para isquios|Zancada baja;Balancéate atrás y estira la pierna delantera;Vuelve
hm-seated-twist-ham|Giro sentado con pierna recta|Una pierna recta;Cruza la otra por encima;Gira hacia la rodilla doblada
hm-calf-seated|Gemelos e isquios sentado|Siéntate con la pierna recta;Pasa una toalla por el pie;Tira con suavidad
hm-fold-sway|Balanceo en flexión de pie|Flexiónate con las rodillas suaves;Balancéate de lado a lado;Deja caer la cabeza
hm-diamond-fold|Flexión de diamante|Sentado con las plantas juntas;Flexiónate hacia delante;Alcanza lejos
hm-supported-fold|Flexión hacia delante con apoyo|Manos en el asiento de una silla;Lleva las caderas atrás;Columna larga y plana
hm-crossed-fold|Flexión con piernas cruzadas|Cruza una pierna por delante;Flexiónate hacia delante;Cambia de pierna
hm-hand-to-toe|Mano al pie tumbado|Túmbate boca arriba;Alcanza el pie elevado;Mantén la cabeza apoyada
hm-cat-hamstring|De gato a alcance de isquios|A cuatro patas con los dedos metidos;Eleva las caderas y estira las piernas;Vuelve
hm-posterior-chain|Flujo de cadena posterior|Flexión, paso atrás al perro;Pedalea con los talones;Camina hacia delante y sube
hd-thumb-stretch|Estiramiento del pulgar|Sujeta el pulgar con suavidad;Tira de él hacia atrás y afuera;Mantén sin dolor
hd-thumb-opposition|Pulgar a las yemas|Toca cada yema con el pulgar;Haz una O redonda;Muévete despacio
hd-thumb-circles|Círculos de pulgar|Mano relajada;Dibuja círculos grandes con el pulgar;Cambia de dirección
hd-finger-lift|Elevación de dedos|Palma plana sobre una mesa;Levanta un dedo cada vez;Baja con suavidad
hd-finger-spread-band|Apertura de dedos con banda|Banda elástica alrededor de los dedos;Abre contra la banda;Cierra despacio
hd-fist-open|Abrir y cerrar el puño|Haz un puño suave;Abre los dedos al máximo;Repite despacio
hd-hook-fist|Puño en gancho|Dedos rectos;Dobla solo las dos articulaciones superiores;Vuelve a recto
hd-tabletop|Mano de mesa|Dedos rectos;Dobla por los nudillos formando una mesa;Vuelve
hd-finger-walk|Caminar con los dedos|Palma arriba, mano abierta;Cierra los dedos en puño uno a uno;Abre otra vez
hd-claw|Estiramiento de garra|Haz forma de garra;Mantén 3 segundos;Abre al máximo
hd-finger-pull|Estiramiento tirando de los dedos|Tira de cada dedo hacia atrás con suavidad;Mantén 5 segundos;Hazlo con todos los dedos
hd-finger-curl|Estiramiento flexionando los dedos|Sujeta los dedos con la otra mano;Dóblalos hacia abajo con suavidad;Mantén
hd-wrist-flex-seat|Flexores de muñeca sentado|Brazo recto sobre la mesa, palma arriba;Presiona los dedos hacia abajo;Mantén
hd-wrist-ext-seat|Extensores de muñeca sentado|Brazo sobre la mesa, palma abajo;Presiona el dorso de la mano hacia abajo;Mantén
hd-wrist-side|Inclinaciones laterales de muñeca|Antebrazo en la mesa y la mano fuera del borde;Inclina hacia el pulgar;Luego hacia el meñique
hd-wrist-lift|Flexiones de muñeca ligeras|Antebrazo en la mesa, palma arriba;Flexiona la muñeca hacia arriba;Baja despacio
hd-reverse-curl|Flexiones de muñeca inversas|Antebrazo en la mesa, palma abajo;Levanta el dorso de la mano;Baja despacio
hd-hammer|Rotaciones con martillo|Sujeta un martillo ligero o una botella;Rota el antebrazo;Para donde te resulte cómodo
hd-pronation|Pronación y supinación|Codo al costado;Gira la palma hacia arriba y luego hacia abajo;Lento y suave
hd-grip-squeeze|Apretar pelota blanda|Sujeta una pelota blanda;Aprieta con suavidad 3 segundos;Suelta por completo
hd-putty|Pellizco de masilla|Presiona la masilla con el pulgar y un dedo;Pellizca con suavidad;Suelta
hd-towel-wring|Escurrir la toalla|Sujeta una toalla con ambas manos;Retuerce como si escurrieras;Cambia de dirección
hd-prayer-stand|Estiramiento de oración de pie|Palmas juntas a la altura del pecho;Baja las manos;Mantén las palmas unidas
hd-reverse-prayer|Oración inversa de muñecas|Dorsos de las manos juntos;Dedos hacia abajo;Eleva los codos con suavidad
hd-table-press|Presión de palmas en la mesa|Palmas en la mesa con los dedos hacia ti;Inclínate hacia atrás con suavidad;Codos rectos
hd-floor-press|Presión de palmas en el suelo|A cuatro patas con los dedos hacia atrás;Siéntate hacia atrás despacio;Mantente en lo cómodo
hd-wrist-rock-floor|Balanceo de muñecas en el suelo|A cuatro patas;Balancea el peso adelante y atrás;Hazlo con suavidad
hd-nerve-ulnar|Deslizamiento del nervio cubital|Haz una O con el pulgar y el índice;Lleva la mano a la cara como una máscara;Suelta
hd-nerve-radial|Deslizamiento del nervio radial|Brazo abajo, palma hacia atrás, muñeca doblada;Inclina la cabeza alejándola con suavidad;Para si hay hormigueo
hd-nerve-median-neck|Deslizamiento mediano con inclinación de cabeza|Brazo hacia fuera, palma arriba;Inclina la cabeza hacia el mismo lado;Luego alejándola, despacio
hd-elbow-flex|Flexiones de codo|Brazo al costado;Dobla el codo despacio;Estíralo por completo
hd-elbow-ext-stretch|Estiramiento de extensión de codo|Brazo recto, palma arriba;Presiona el codo con suavidad;Mantén
hd-tennis-stretch|Estiramiento de codo de tenista|Brazo recto, puño, palma abajo;Dobla la muñeca hacia abajo;Mantén con suavidad
hd-golfer-stretch|Estiramiento de codo de golfista|Brazo recto, palma arriba;Tira de los dedos hacia atrás;Mantén con suavidad
hd-eccentric-flex|Descenso lento de flexores de muñeca|Palma arriba, peso ligero;Levanta con la otra mano;Baja durante 3 segundos
hd-tyler-twist|Torsión con barra flexible|Sujeta una barra flexible;Retuerce y extiende la muñeca;Destuerce despacio
hd-forearm-massage|Automasaje del antebrazo|Aprieta el antebrazo;Ve de la muñeca al codo;Solo presión suave
hd-palm-massage|Automasaje de la palma|Presiona el pulgar en la palma;Haz círculos pequeños;Cubre toda la palma
hd-warm-water|Movilidad en agua tibia|Agua tibia, manos relajadas;Abre y cierra despacio;Descansa entre rondas
hd-shake-out|Sacudida de manos|Deja caer los brazos;Sacude las manos sin tensión;Respira y relájate
hd-desk-reset|Reinicio de manos en el escritorio|Estiramiento de flexores de muñeca;Estiramiento de extensores;Apertura de dedos
hd-typing-break|Flujo para pausa de escritura|Brazos adelante, gira las muñecas;Haz un puño y abre al máximo;Sacude
hd-phone-thumb|Estiramiento del pulgar del móvil|Abre bien la mano;Tira del pulgar hacia atrás con suavidad;Mantén 5 segundos
hd-mouse-reset|Reinicio de la mano del ratón|Sacude la mano;Flexiona y extiende la muñeca;Abre los dedos
hd-grip-release|Apretar y soltar|Aprieta un puño con fuerza 3 segundos;Abre por completo;Sacude
hd-arm-lift-glide|Deslizamiento nervioso con brazo elevado|Brazo hacia el lado;Muñeca arriba y abajo;Ritmo lento
hd-pinch-lift|Elevación en pinza|Pellizca un objeto pequeño;Levántalo;Colócalo despacio
hd-coin-flip|Destreza: voltear una moneda|Sujeta una moneda;Dale la vuelta con los dedos;Lento y controlado
hd-wall-palm|Estiramiento de palma en la pared|Palma plana en la pared con los dedos hacia abajo;Gira el cuerpo alejándote;Mantén
hd-shoulder-hand|Flujo del hombro a los dedos|Gira los hombros;Gira las muñecas;Abre los dedos
lg-calf-step|Gemelos en el escalón|Parte delantera del pie en un escalón;Baja el talón con suavidad;Sujeta la barandilla
lg-calf-dog|Gemelos en perro boca abajo|Perro boca abajo;Presiona un talón hacia abajo;Cambia de pie
lg-calf-towel|Gemelos con toalla sentado|Siéntate con la pierna recta;Toalla alrededor de la planta del pie;Tira con suavidad
lg-soleus-seated|Estiramiento del sóleo sentado|Siéntate con el pie plano;Desliza la rodilla hacia delante;El talón sigue abajo
lg-calf-raise-both|Elevación de talones con ambos pies|Sujeta un apoyo;Sube de puntillas;Baja despacio
lg-calf-raise-single|Elevación de talón a un pie|Sujeta un apoyo;Sube sobre un pie;Baja en 3 segundos
lg-calf-seated-raise|Elevación de talones sentado|Siéntate con los pies planos;Levanta los talones;Baja despacio
lg-toe-raise|Elevación de puntas|De pie con los talones abajo;Levanta las puntas;Baja despacio
lg-heel-walk|Caminar sobre los talones|Camina con las puntas levantadas;Pasos cortos;Mantente erguido
lg-toe-walk|Caminar de puntillas|Sube de puntillas;Camina despacio;Mantente erguido
lg-ankle-alphabet|Alfabeto con el tobillo|Siéntate y levanta un pie;Traza letras con los dedos;Mueve desde el tobillo
lg-ankle-pump|Bombeo de tobillo|Tumbado o sentado;Estira y flexiona el pie;Recorre todo el rango
lg-ankle-band-in|Inversión de tobillo con banda|Siéntate con una banda alrededor del pie;Gira la planta hacia dentro;Vuelve despacio
lg-ankle-band-out|Eversión de tobillo con banda|Siéntate con una banda alrededor del pie;Gira la planta hacia fuera;Vuelve despacio
lg-ankle-knee-wall|Tobillo: rodilla a la pared|Pie a un palmo de la pared;Empuja la rodilla hacia la pared;El talón sigue abajo
lg-single-leg-balance|Equilibrio a una pierna|Apóyate en un pie;Mirada al frente;Mantén firme
lg-balance-eyes-closed|Equilibrio con los ojos cerrados|Junto a una pared por seguridad;Apóyate en un pie;Cierra los ojos un momento
lg-tandem-stand|Postura en tándem|Un pie delante del otro;Mantente erguido;Mantén firme
lg-foot-short|Pie corto|Siéntate con el pie plano;Acerca la parte delantera del pie al talón;Eleva un poco el arco
lg-toe-spread|Apertura de dedos del pie|Siéntate con el pie plano;Abre los dedos al máximo;Mantén 3 segundos
lg-big-toe-lift|Elevación del dedo gordo|Siéntate con el pie plano;Levanta solo el dedo gordo;Bájalo despacio
lg-marble-pickup|Recoger canicas|Siéntate con canicas en el suelo;Coge una con los dedos del pie;Suéltala en un vaso
lg-toe-yoga|Yoga de dedos|Levanta el dedo gordo y presiona los demás;Cambia;Muévete despacio
lg-plantar-wall|Estiramiento plantar en la pared|Dedos subidos a la pared y talón abajo;Inclínate hacia delante con suavidad;Mantén
lg-plantar-kneel|Estiramiento de dedos de rodillas|Arrodíllate con los dedos de los pies doblados;Siéntate hacia atrás con suavidad;Para si duele
lg-arch-roll|Rodar el arco con pelota|Pelota bajo el arco;Rueda despacio;Presión suave
lg-bottle-roll|Rodar una botella congelada|Siéntate con una botella bajo el pie;Rueda del talón a los dedos;Presiona con suavidad
lg-sole-massage|Automasaje de la planta|Siéntate con el pie sobre la rodilla;Los pulgares presionan la planta;Ve del talón a los dedos
lg-shin-stretch|Estiramiento de la espinilla|Arrodíllate con el empeine hacia abajo;Siéntate hacia atrás con suavidad;Mantente en lo cómodo
lg-tib-wall|Estiramiento del tibial en la pared|Colócate a un paso de la pared;Punta del pie en el suelo detrás;Presiona con suavidad
lg-knee-extension|Extensión de rodilla sentado|Siéntate erguido;Estira una rodilla;Mantén 3 segundos
lg-knee-flex-heel|Deslizamiento de talón sentado|Siéntate erguido;Desliza el talón hacia atrás bajo la silla;Vuelve
lg-terminal-ext|Extensión terminal de rodilla|Banda detrás de la rodilla;Estira la rodilla;Aprieta el muslo
lg-mini-squat|Mini sentadilla|Sujeta un apoyo;Dobla un poco las rodillas;Ponte erguido
lg-step-up|Subida a escalón bajo|Sujeta la barandilla;Sube con un pie;Baja despacio
lg-step-down|Bajada lenta de escalón|Ponte en un escalón bajo;Baja el otro talón despacio;Toca y vuelve
lg-quad-set|Contracción de cuádriceps|Sentado o tumbado con la pierna recta;Tensa el muslo;Mantén 5 segundos
lg-slr-side|Elevación de pierna de lado|Túmbate de lado;Eleva la pierna de arriba;Baja despacio
lg-slr-prone|Elevación de pierna boca abajo|Túmbate boca abajo;Eleva una pierna recta;Baja despacio
lg-hamstring-curl-lie|Talón al glúteo boca abajo|Túmbate boca abajo;Dobla la rodilla, talón al glúteo;Baja despacio
lg-quad-stand|Estiramiento fácil de cuádriceps|Sujeta un apoyo;Talón al glúteo;Rodillas juntas
lg-quad-lie|Cuádriceps de lado|Túmbate de lado;Lleva el talón al glúteo;Las caderas siguen apiladas
lg-wall-slide-knee|Sentadilla deslizando por la pared|Espalda en la pared;Baja un poco;Vuelve a subir
lg-bridge-knee|Puente para las rodillas|Túmbate con las rodillas dobladas;Eleva las caderas;Baja despacio
lg-patella-glide|Deslizamiento de la rótula|Siéntate con la pierna recta y relajada;Mueve la rótula con suavidad de lado a lado;Toque ligero
lg-foam-calf|Rodillo de gemelos|Rueda bajo la pantorrilla;Muévete despacio;Pausa en los puntos sensibles
lg-leg-swing-walk|Calentamiento suave caminando|Camina despacio;Eleva un poco las rodillas;Balancea los brazos
lg-ankle-rock-stand|Balanceo de tobillos de pie|Ponte erguido;Balancéate de talones a puntas;Con control
lg-circle-knee|Círculos de rodillas de pie|Pies juntos y manos en las rodillas;Haz círculos pequeños;Cambia de dirección
lg-leg-routine|Flujo de piernas y pies|Estiramiento de gemelos;Círculos de tobillo;Apertura de dedos
fl-wake-up|Flujo de despertar|Estírate hacia arriba;Flexiónate hacia delante;Sube despacio
fl-sun-lite|Flujo solar fácil|Estírate hacia arriba;Flexión;Paso atrás al perro;Vuelve
fl-cat-cow-child|De gato-vaca a niño|Gato-vaca 5 veces;Siéntate hacia atrás en la postura del niño;Respira
fl-dog-cobra|De perro a cobra|Perro boca abajo;Baja al suelo;Sube a cobra
fl-lunge-twist-flow|Flujo de zancada y giro|Zancada baja;Gira abriéndote;Vuelve
fl-wgs-short|Mejor estiramiento corto|Zancada con el codo abajo;Gira y estira hacia arriba;Cambia
fl-squat-reach|De sentadilla a alcance|Sentadilla profunda;Ponte de pie y estírate hacia arriba;Repite
fl-fold-roll|Flexión y ascenso|Cuélgate hacia delante;Sube vértebra a vértebra;Respira
fl-side-reach-flow|Flujo de alcance lateral|Estírate hacia arriba;Inclínate hacia el lado;Cambia
fl-arm-swing|Balanceo de brazos|Cruza los brazos por delante del pecho;Ábrelos del todo;Hazlo con suavidad
fl-hip-shoulder|Caderas y hombros|Círculos de hombros;Círculos de cadera;Inclinaciones de cuello
fl-office-reset|Reinicio de oficina|Giro sentado;Inclinación de cuello;Estiramiento de muñeca
fl-desk-break|Pausa en el escritorio|Ponte de pie y estírate;Apertura de pecho;Círculos de hombros
fl-evening-wind|Relajación de la tarde|Postura del niño;Giro tumbado;Piernas en la pared
fl-bed-stretch|Estiramiento en la cama|Estírate sobre la cabeza tumbado;Abrazo de rodilla;Giro suave
fl-bed-twist|Giro en la cama|Rodillas dobladas;Baja ambas rodillas a un lado;Cambia
fl-morning-spine|Columna matinal|Gato-vaca;Pasar el hilo por la aguja;Postura del niño
fl-post-run|Flujo tras correr|Estiramiento de cuádriceps;Estiramiento de gemelos;Flexión de isquios
fl-post-gym|Flujo tras el gimnasio|Estiramiento de pecho;Flexor de cadera;Isquiotibiales
fl-post-walk|Flujo tras caminar|Gemelos;Cuádriceps;Flexor de cadera
fl-long-drive|Tras un viaje largo en coche|Zancada para flexor de cadera;Extensión de espalda;Giros de cuello
fl-flight-reset|Reinicio tras el vuelo|Círculos de tobillo;Giro sentado;Flexión de pie
fl-standing-flow|Flujo completo de pie|Estírate;Inclinación lateral;Flexión;Sentadilla
fl-floor-flow|Flujo completo en el suelo|Abrazo de rodilla;Giro;Puente;Niño
fl-pigeon-twist-flow|De paloma a giro|Paloma;Eleva el pecho;Gira con suavidad
fl-dog-lunge|De perro a zancada|Perro boca abajo;Da un paso adelante con un pie;Asiéntate en la zancada
fl-frog-child|De rana a niño|Postura de la rana;Siéntate hacia atrás;Descansa en la postura del niño
fl-bridge-twist|Puente y giro|Sube al puente;Baja;Deja caer las rodillas a un lado
fl-happy-twist|De bebé feliz a giro|Bebé feliz;Suelta las piernas;Gira hacia un lado
fl-open-book-flow|Flujo de libro abierto|De lado;Abre el brazo de arriba hacia atrás;Vuelve
fl-wall-flow|Flujo en la pared|Ángeles en la pared;Apertura de pecho;Piernas en la pared
fl-chair-flow|Flujo completo en la silla|Gato-vaca sentado;Giro;Figura 4;Flexión
fl-balance-flow|Flujo de equilibrio|Apóyate en un pie;Flexiona desde la cadera;Alcanza
fl-core-stretch|Estiramiento del core|Cobra;Eleva el pecho;Relaja el abdomen
fl-sphinx|Esfinge mantenida|Túmbate boca abajo;Descansa sobre los antebrazos;Respira
fl-deep-breath|Respiración abdominal profunda|Túmbate;Respira hacia el abdomen;Exhalación lenta
fl-box-breath|Respiración cuadrada|Inhala 4;Mantén 4;Exhala 4;Mantén 4
fl-body-scan|Descanso con escaneo corporal|Túmbate quieto;Relaja cada parte del cuerpo;Respira despacio
fl-legs-wall-rest|Descanso con piernas arriba|Piernas arriba en la pared;Brazos abiertos;Respira
fl-child-long|Postura del niño larga|Rodillas abiertas;Brazos al frente;Descansa
fl-seated-flow|Flujo sentado en el suelo|Mariposa;Flexión;Giro
fl-neck-shoulder-quick|Cuello y hombros rápido|Inclinación de cuello;Círculos de hombros;Apertura de pecho
fl-back-quick|Alivio rápido de espalda|Abrazo de rodilla;Giro;Gato-vaca
fl-hip-quick|Liberación rápida de cadera|Figura 4;Mariposa;Zancada
fl-leg-quick|Liberación rápida de piernas|Gemelos;Cuádriceps;Isquiotibiales
fl-mobility-5|Movilidad de 5 minutos|Círculos articulares;Sentadilla;Alcance y flexión
fl-mobility-10|Movilidad de 10 minutos|Caderas;Columna;Hombros en secuencia
fl-full-stretch|Estiramiento de la cabeza a los pies|Cuello;Hombros;Espalda;Caderas;Piernas
fl-kids-play|Estiramiento divertido|Estírate como un árbol;Flexiónate como un muñeco de trapo;Agáchate como una rana
fl-senior-gentle|Flujo suave sentado|Elevación de brazos sentado;Giro suave;Círculos de tobillo
hs-standing-toe-reach|Alcanzar los pies de pie|Ponte con los pies al ancho de la cadera;Flexiónate con la rodilla suave;Mantén y respira, sin rebotes
hs-chair-fold|Flexión de isquios en la silla|Siéntate en el borde de una silla;Estira una pierna con el talón en el suelo;Inclínate con la columna larga
hs-doorway-leg|Elevación de pierna en el marco|Túmbate junto a una puerta;Apoya un talón en el marco;Deja que la pierna se relaje y mantén
hs-towel-lift|Elevación de pierna con toalla|Túmbate con una toalla alrededor del pie;Eleva la pierna con suavidad;Mantén y relaja la otra pierna
hs-bent-knee-fold|Flexión con rodillas dobladas|De pie con las rodillas algo dobladas;Flexiónate y cuelga;Estira poco a poco
hs-step-stretch|Estiramiento de isquios en escalón bajo|Pon un talón en un escalón bajo;Mantén la pierna recta;Flexiónate hacia delante desde las caderas
hs-wall-slide|Deslizamiento de piernas en la pared|Túmbate con las piernas arriba en la pared;Separa un poco los pies;Respira y deja que la parte trasera de las piernas se suavice
hs-sit-wide-fold|Flexión ancha sentado|Siéntate con las piernas abiertas;Camina con las manos hacia delante;Quédate donde te resulte cómodo
hs-dynamic-sweep|Balanceos suaves de pierna|Sujeta una pared para apoyarte;Balancea una pierna adelante y atrás;Pequeño y suave
bk-wall-roll-down|Descenso en la pared|De pie con la espalda cerca de una pared;Mete la barbilla y baja despacio;Sube vértebra a vértebra
bk-seated-cat-cow|Gato-vaca sentado|Siéntate erguido con las manos en las rodillas;Arquea la espalda y mira arriba;Redondea la espalda y mira abajo
bk-knee-sway|Balanceo de rodillas|Túmbate boca arriba con las rodillas dobladas;Deja que ambas rodillas se balanceen a un lado;Luego al otro lado despacio
bk-childs-side-reach|Postura del niño con alcance lateral|Empieza en la postura del niño;Camina con ambas manos hacia un lado;Respira hacia las costillas contrarias
bk-prone-elbow-rock|Balanceo sobre antebrazos boca abajo|Túmbate boca abajo apoyado en los antebrazos;Balancéate muy suavemente adelante y atrás;Cuello largo y respira
bk-standing-side-bend|Inclinación lateral de pie|De pie con los pies al ancho de la cadera;Estira un brazo sobre la cabeza;Inclínate con suavidad hacia el lado
bk-reclined-twist-hug|Giro y abrazo tumbado|Túmbate boca arriba;Lleva una rodilla a través del cuerpo;Sujeta la rodilla con suavidad y respira
hp-low-lunge-reach|Alcance en zancada baja|Da un paso a una zancada baja;Estira los brazos sobre la cabeza;Hunde las caderas hacia delante con suavidad
hp-seated-fig4-chair|Figura 4 en la silla|Siéntate erguido en una silla;Cruza el tobillo sobre la rodilla contraria;Inclínate hacia delante hasta notar el estiramiento
hp-windshield-wipers|Limpiaparabrisas de cadera|Túmbate boca arriba con las rodillas dobladas y los pies separados;Baja ambas rodillas a un lado;Pásalas despacio al otro lado
hp-butterfly-pulse|Inclinación de mariposa|Siéntate con las plantas de los pies juntas;Sujeta los pies;Inclínate hacia delante con la columna larga
hp-lying-fig4|Figura 4 tumbado|Túmbate boca arriba con las rodillas dobladas;Cruza un tobillo sobre la otra rodilla;Acerca las piernas hacia ti
hp-frog-rock|Balanceo de rana|Ponte a cuatro patas;Abre las rodillas;Lleva las caderas atrás despacio
hp-ninety-ninety-switch|Cambio de cadera 90-90|Siéntate con ambas rodillas dobladas a 90 grados;Gira las rodillas hacia el otro lado;Mantén la columna erguida al cambiar
nk-chin-tuck-wall|Retracción de barbilla en la pared|Colócate con la cabeza cerca de una pared;Desliza la barbilla hacia atrás con suavidad;Mantén y suelta
nk-half-circles|Medios círculos de cuello|Siéntate erguido;Lleva la oreja al hombro y luego la barbilla al pecho;Continúa hacia la otra oreja despacio
nk-look-over-shoulder|Mirar por encima del hombro|Siéntate erguido;Gira la cabeza para mirar hacia atrás;Mantén con suavidad y los hombros nivelados
nk-shoulder-drop-tilt|Inclinación con hombro caído|Siéntate erguido;Deja que una mano baje hacia el suelo;Inclina la cabeza al lado contrario
nk-upper-trap-hand|Estiramiento de trapecio con ayuda de la mano|Siéntate erguido;Apoya una mano ligeramente en la cabeza;Deja que el peso de la mano facilite la inclinación
nk-scalene-breathing|Estiramiento de escalenos con respiración|Siéntate erguido;Inclina la cabeza un poco alejándola de un lado;Respira despacio hacia la parte alta del pecho
hd-prayer-wrist-press|Presión de muñecas en oración|Junta las palmas a la altura del pecho;Baja las manos despacio;Mantén cuando sientas el estiramiento
hd-reverse-prayer-gentle|Oración inversa de muñecas|Junta los dorsos de las manos;Dedos hacia abajo;Eleva los codos con suavidad
hd-desk-finger-press|Presión de dedos en el escritorio|Apoya las yemas de los dedos en el escritorio;Presiona con suavidad y separa los dedos;Suelta y repite
hd-thumb-tuck-fist|Puño con el pulgar dentro|Mete el pulgar en un puño suave;Inclina la muñeca con suavidad hacia el meñique;Suelta y sacude
hd-wrist-figure-eight|Ochos con las muñecas|Entrelaza las manos;Dibuja ochos lentos;Mantén los codos relajados
hd-forearm-table-stretch|Estiramiento del antebrazo en la mesa|Apoya la palma en una mesa con los dedos hacia atrás;Estira el codo con suavidad;Inclínate un poco hacia el estiramiento
lg-toe-raise-lower|Subir y bajar los dedos del pie|Siéntate con los pies planos;Levanta solo los dedos, los talones siguen abajo;Baja despacio y repite
lg-seated-calf-pull|Tirón de gemelos sentado|Siéntate con una pierna estirada;Pasa una toalla por el pie;Tira de los dedos hacia ti con suavidad
lg-heel-toe-rock|Balanceo talón-punta|De pie, sujeto a una pared;Lleva el peso atrás sobre los talones;Balancéate hacia delante sobre las puntas despacio
lg-deep-squat-hold|Sentadilla profunda con apoyo|Sujeta el marco de una puerta o un poste;Baja a una sentadilla cómoda;Respira y mantén los talones abajo
lg-wall-calf-bent|Gemelos en la pared con rodilla doblada|Apoya las manos en la pared;Da un paso atrás con un pie;Dobla un poco la rodilla trasera y presiona el talón
lg-quad-wall|Cuádriceps de pie mantenido|Sujeta una pared para el equilibrio;Dobla una rodilla y sujeta el pie;Mantén las rodillas juntas
fb-sun-reach|Flujo de alcance solar|De pie, inhala y sube los brazos;Exhala y flexiónate hacia delante;Inhala y sube de nuevo
fb-downdog-pedal|Pedaleo en perro boca abajo|Ponte en perro boca abajo;Dobla una rodilla cada vez;Pedalea con los pies despacio
fb-hinge-reach|Bisagra y alcance|De pie con las rodillas suaves;Lleva las caderas atrás;Estira los brazos al frente y ponte erguido
fb-lunge-twist|Zancada con giro|Da un paso a una zancada;Junta las manos a la altura del pecho;Gira con suavidad hacia la pierna delantera
fb-breath-reset|Reinicio de respiración de pie|De pie con los pies al ancho de la cadera;Inhala y sube los brazos;Exhala y baja las manos despacio
fb-rest-scan|Descanso y escaneo corporal|Túmbate boca arriba;Relaja cada parte del cuerpo por turnos;Respira despacio y permanece quieto
sh-cow-face-arms|Brazos de cara de vaca|Estira un brazo sobre la cabeza y dóblalo hacia abajo;Lleva el otro brazo por detrás hacia arriba;Entrelaza los dedos o sujeta una toalla
sh-shoulder-circle-wall|Círculos de brazo en la pared|De lado cerca de una pared;Haz círculos lentos con el brazo;Cuello y hombros relajados
sh-puppy-pose|Postura del cachorro|Empieza a cuatro patas;Camina con las manos hacia delante, las caderas siguen arriba;Baja el pecho hacia el suelo con suavidad
fl-easy-pose|Postura fácil (Sukhasana)|Siéntate con las piernas cruzadas y las manos en las rodillas;Alarga la columna y suaviza los hombros;Respira despacio e inclínate un poco hacia delante
lg-hero-pose|Postura del héroe (Vajrasana)|Arrodíllate y siéntate sobre los talones;Espalda erguida y manos en las rodillas;Inclínate un poco hacia delante y respira
neck-eye-lead-turn|Giro de cabeza guiado por los ojos|Siéntate erguido y mira a un lado solo con los ojos;Deja que la cabeza siga despacio, solo hasta donde sea cómodo;Vuelve al centro y cambia de lado
neck-wall-ear-slide|Deslizar la oreja por la pared|De pie con la espalda y la cabeza cerca de una pared;Inclina la oreja despacio hacia el hombro;Hombros relajados y vuelve al centro
neck-eye-tracking|Calentamiento de seguimiento ocular|Mantén la cabeza quieta y mira lejos a la izquierda y luego a la derecha;Mira arriba y luego abajo, despacio;Parpadea y relaja la mandíbula entre rondas
neck-rest-in-hands|Apoyar la cabeza en las manos|Siéntate a una mesa con los codos apoyados;Deja que la cabeza se asiente en tus manos;Respira despacio y deja que el cuello se suavice
neck-towel-rotate|Giro con ayuda de toalla|Pasa una toalla por detrás de la cabeza y sujeta ambos extremos;Gira la cabeza despacio hacia un lado;Deja que la toalla guíe con suavidad y vuelve
neck-lying-side-tilt|Inclinación lateral tumbado|Túmbate boca arriba con las rodillas dobladas;Inclina la cabeza despacio hacia un hombro;Vuelve al centro y cambia de lado
neck-opposite-reach-tilt|Inclinación con alcance de la mano opuesta|Siéntate erguido y estira una mano hacia el suelo;Inclina la cabeza al lado contrario;Mantén con suavidad y respira
hm-lying-toe-point-flex|Punta y flexión tumbado|Túmbate boca arriba y levanta una pierna sujetando detrás del muslo;Estira los dedos y luego tira de ellos hacia ti;Muévete despacio y cambia de pierna
hm-counter-hinge|Bisagra en la encimera|Apoya las manos en una encimera y da un paso atrás;Lleva las caderas atrás con la espalda larga y plana;Mantén con las rodillas suaves y respira
hm-broomstick-hinge|Bisagra con palo|Sujeta un palo a lo largo de la columna tocando la cabeza y el coxis;Dobla un poco las rodillas y lleva las caderas atrás;Sube despacio sin perder el contacto del palo
hm-wall-v-spread|Apertura en V con piernas arriba|Túmbate con las piernas apoyadas en la pared;Deja que las piernas se abran despacio en V;Descansa y respira, dobla las rodillas si hace falta
hm-wall-knee-glide|Deslizamiento de rodilla en la pared|Túmbate con las piernas arriba en la pared;Desliza un pie hacia abajo por la pared doblando la rodilla;Estírala de nuevo despacio y cambia de pierna
hm-sit-bone-rock|Balanceo sobre los isquiones|Siéntate en el suelo con las piernas largas y las rodillas suaves;Inclina la pelvis hacia delante alargando la columna;Vuelve a erguirte y repite con suavidad
hm-contract-relax|Flexión con presión y relajación|Siéntate con una pierna estirada y flexiónate hasta un estiramiento suave;Presiona el talón ligeramente contra el suelo 5 segundos;Relaja y flexiónate un poco más
hm-longsit-diagonal|Alcance diagonal con piernas largas|Siéntate con ambas piernas largas;Estira una mano hacia el pie contrario;Mantén un momento y cambia de lado
bk-towel-roll-open|Apertura de pecho con toalla enrollada|Túmbate con una toalla enrollada a lo largo de la columna;Deja que los brazos caigan abiertos a los lados;Respira despacio y descansa aquí
bk-side-lying-rib-breath|Respiración costal de lado|Túmbate de lado con las rodillas dobladas y una almohada bajo la cabeza;Apoya una mano en las costillas superiores;Respira de modo que las costillas se ensanchen bajo tu mano
bk-lying-full-length-reach|Alcance a lo largo tumbado|Túmbate boca arriba con los brazos sobre la cabeza;Estira manos y talones alejándolos entre sí;Mantén, luego suelta y respira
bk-hips-shift-tabletop|Desplazamiento de caderas a cuatro patas|Empieza a cuatro patas;Lleva las caderas con suavidad hacia un talón;Vuelve al centro y cambia de lado
bk-elbows-knees-hang|Colgar con codos en las rodillas|Siéntate en una silla con los codos sobre las rodillas;Deja que la columna se redondee y la cabeza cuelgue;Respira despacio y luego sube con suavidad
bk-calves-chair-rest|Descanso con pantorrillas en la silla|Túmbate boca arriba con las pantorrillas sobre el asiento de una silla;Deja que la zona lumbar se asiente hacia el suelo;Respira despacio y relaja los hombros
hp-knee-armpit-hug|Abrazo de rodilla a la axila|Túmbate boca arriba y sujeta una rodilla;Llévala con suavidad hacia la axila del mismo lado;Mantén y respira, luego cambia
hp-knee-fallout|Caída de rodilla tumbado|Túmbate boca arriba con las rodillas dobladas y los pies planos;Deja caer una rodilla hacia fuera despacio;Vuelve y cambia de pierna
hp-seated-knee-lift|Elevación de rodilla sentado|Siéntate erguido en una silla;Sube una rodilla despacio hacia el pecho;Bájala con control y cambia de pierna
hp-split-stance-tuck|Metida de pelvis en postura dividida|De pie con un pie adelantado y el otro atrás;Mete el coxis hacia dentro y lleva las caderas adelante;Mantén un estiramiento suave en la parte delantera de la cadera trasera
hp-bridge-pillow-squeeze|Puente con presión de almohada|Túmbate boca arriba con una almohada entre las rodillas;Eleva las caderas en un puente suave;Aprieta la almohada con suavidad y baja despacio
hp-leg-cradle|Cuna de pierna de pie|De pie, sujeto a una pared para el equilibrio;Levanta una pierna y acuna la espinilla con ambas manos;Mantén y balancea con suavidad, luego cambia
hd-clasped-wrist-circles|Círculos de muñecas entrelazadas|Entrelaza los dedos frente a ti;Dibuja círculos lentos con ambas muñecas a la vez;Cambia de dirección a la mitad
hd-finger-waves|Ondas de dedos|Mantén la mano abierta frente a ti;Pliega los dedos hacia abajo uno a uno como una ola;Ábrelos de nuevo en el mismo orden
hd-thumb-web-spread|Apertura de la membrana del pulgar|Mantén la mano abierta;Separa con suavidad el pulgar del índice;Sujeta con ligereza con ayuda de la otra mano
hd-pinky-pull|Estiramiento del lado del meñique|Mantén la mano abierta con la palma hacia ti;Con la otra mano aleja el meñique hacia fuera con suavidad;Mantén en un estiramiento suave y respira
hd-steeple-press|Presión de yemas en forma de campanario|Une las yemas de los dedos de ambas manos;Presiona con suavidad para que las palmas se abran como una cúpula;Suelta y repite despacio
hd-hang-over-knee|Mano colgando sobre la rodilla|Siéntate con el antebrazo sobre el muslo y la mano colgando fuera de la rodilla;Deja caer la mano y luego súbela;Muévete despacio y cambia de mano
sh-elbow-circles|Círculos de codos|Apoya las yemas en los hombros;Dibuja círculos lentos con los codos;Cambia de dirección y mantén el cuello relajado
sh-scap-clock|Reloj de escápula|De pie o sentado erguido con los brazos relajados;Mueve los hombros a las 12, 3, 6 y 9;Ve despacio alrededor del reloj y luego al revés
sh-desk-lean-chest|Apertura de pecho apoyado en el escritorio|Apoya las manos en un escritorio y camina hacia atrás;Inclínate con la espalda larga y los brazos rectos;Deja que el pecho se hunda y respira
sh-round-open-seated|Redondear y abrir sentado|Siéntate erguido y abrázate redondeando la espalda alta;Abre los brazos del todo y eleva el pecho;Muévete despacio con la respiración
sh-elbow-wing-open|Apertura de alas con los codos|Apoya las manos ligeramente detrás de la cabeza;Lleva los codos atrás y abre el pecho;Trae los codos al frente y repite con suavidad
lg-crossed-ankle-circles|Círculos de tobillo con piernas cruzadas|Siéntate y apoya un tobillo en la rodilla contraria;Sujeta la espinilla y dibuja círculos lentos con el pie;Cambia de dirección y luego de pierna
lg-easy-march|Marcha suave en el sitio|De pie cerca de una pared o silla para apoyarte;Sube las rodillas a una altura cómoda;Balancea los brazos y mantén un ritmo constante
lg-loose-leg-shake|Sacudida suelta de pierna|De pie, sujeto a una pared;Levanta un poco un pie y sacude la pierna sin tensión;Rodilla y tobillo suaves, luego cambia
lg-small-reverse-lunge|Zancada atrás pequeña|De pie con las manos en las caderas o en una silla;Da un paso corto atrás y dobla un poco ambas rodillas;Empuja con el pie delantero para volver y cambia
lg-foot-side-rock|Balanceo lateral del pie|Siéntate con los pies planos en el suelo;Pasa el peso a los bordes externos y luego a los internos;Muévete despacio y mantén los talones abajo
fl-star-stretch|Estiramiento de estrella tumbado|Túmbate boca arriba con brazos y piernas bien abiertos;Estírate a través de las yemas y los talones;Mantén, luego suelta y respira
fl-shake-down|Sacudida suave|De pie con las rodillas suaves;Sacude las manos, los brazos y luego las piernas sin tensión;Baja el ritmo y respira hondo
fl-cross-knee-taps|Toques de rodilla cruzados|De pie y erguido con las manos detrás de la cabeza;Sube una rodilla y lleva el codo contrario hacia ella;Alterna los lados a un ritmo suave
fl-quad-reach-flow|Flujo de alcance a cuatro patas|Empieza a cuatro patas;Estira un brazo adelante y la pierna contraria atrás;Vuelve despacio y alterna los lados
fl-walking-lunge-reach|Zancada caminando con alcance|Da un paso adelante a una zancada cómoda;Estira ambos brazos sobre la cabeza y eleva el pecho;Junta los pies y cambia de pierna
fl-walkout-flow|Paso de manos al perro|Flexiónate hacia delante y camina con las manos hacia delante;Eleva las caderas a un perro boca abajo suave;Camina con las manos de vuelta y sube despacio
fl-constructive-rest|Descanso constructivo|Túmbate boca arriba con las rodillas dobladas y los pies planos;Deja que las rodillas se apoyen entre sí y los brazos descansen en el suelo;Respira despacio y suelta todo el cuerpo
hm-seated-ankle-cross-fold|Flexión sentado con tobillo cruzado|Siéntate en una silla y cruza un tobillo sobre la rodilla contraria;Inclínate hacia delante con la espalda larga;Mantén y respira, luego cambia
hm-lying-strap-pulse|Pulsos tumbado con banda|Túmbate boca arriba con una banda o toalla alrededor de un pie;Eleva la pierna a una altura cómoda;Haz pulsos suaves con movimientos pequeños
hm-kneeling-half-split-rock|Balanceo en media apertura de rodillas|Arrodíllate con una pierna estirada hacia delante y el talón en el suelo;Lleva las caderas hacia atrás despacio;Balancéate adelante y atrás respirando con calma
hm-standing-heel-prop-hinge|Bisagra con talón apoyado|Apoya un talón en un escalón bajo con la rodilla suave;Inclínate desde las caderas con la espalda recta;Mantén y vuelve a la posición erguida
hm-wide-seated-side-reach|Alcance lateral con piernas abiertas|Siéntate con las piernas abiertas en una V cómoda;Estira un brazo hacia el pie contrario;Mantén, con ambos isquiones apoyados
hm-bent-knee-fold-sway|Balanceo en flexión con rodillas suaves|De pie, inclínate hacia delante con las rodillas suaves;Balancéate con suavidad de lado a lado;Deja caer la cabeza pesada y respira
hm-supine-leg-lower|Descenso de pierna boca arriba|Túmbate boca arriba con una pierna elevada;Bájala despacio hasta la mitad, sin dolor;Súbela de nuevo y repite
bk-sphinx-side-sway|Balanceo lateral de esfinge|Túmbate boca abajo apoyado en los antebrazos;Desplaza las costillas con suavidad hacia un lado;Alterna los lados despacio
bk-wall-cat-cow|Gato-vaca en la pared|De pie frente a una pared con las manos sobre ella;Redondea la espalda y mete la barbilla;Arquea con suavidad y mira un poco hacia arriba
bk-childs-pose-thread|Hilo de aguja desde la postura del niño|Empieza en la postura del niño;Desliza un brazo por debajo del brazo contrario;Apoya el hombro y respira
bk-supine-knee-drop|Caída de rodillas boca arriba|Túmbate boca arriba con las rodillas dobladas;Deja caer ambas rodillas despacio hacia un lado;Vuelve al centro y cambia
bk-prone-pelvic-press|Presión pélvica boca abajo|Túmbate boca abajo con los brazos a los lados;Presiona la pelvis con suavidad contra el suelo;Respira y suelta
bk-seated-spine-wave|Ola de columna sentado|Siéntate erguido con las manos en las rodillas;Baja la columna vértebra a vértebra;Sube de nuevo y eleva el pecho
bk-lying-knee-hug-rock|Balanceo abrazando las rodillas|Túmbate boca arriba y abraza ambas rodillas;Balancéate con suavidad de lado a lado;Respira despacio y relaja la zona lumbar
hp-lying-hip-rotation|Rotaciones de cadera tumbado|Túmbate boca arriba con las rodillas dobladas;Deja caer una rodilla hacia fuera despacio;Vuelve y repite, luego cambia
hp-standing-fig4-lean|Inclinación en figura 4 de pie|De pie, sujeta una pared o una silla;Cruza un tobillo sobre la rodilla contraria;Lleva las caderas hacia atrás y mantén
hp-deep-lunge-pulse|Pulsos en zancada profunda|Da un paso a una zancada cómoda;Baja las caderas un poco más;Haz pulsos suaves en un rango pequeño
hp-frog-hold-wide|Rana abierta mantenida|Empieza a cuatro patas;Abre las rodillas con los tobillos alineados;Hunde las caderas hacia atrás y mantén
hp-happy-baby-sway|Balanceo del bebé feliz|Túmbate boca arriba y sujeta el exterior de los pies;Abre las rodillas hacia las axilas;Balancéate con suavidad de lado a lado
hp-seated-butterfly-lean|Inclinación en mariposa sentado|Siéntate con las plantas de los pies juntas;Sujeta los tobillos y alarga la columna;Inclínate un poco hacia delante y respira
hd-wrist-prayer-flow|Flujo de muñeca de oración a inversa|Junta las palmas a la altura del pecho;Gira los dedos hacia abajo y presiona con suavidad;Vuelve y repite despacio
hd-finger-extension-band|Extensión de dedos con goma|Coloca una goma elástica suelta alrededor de los dedos;Abre los dedos despacio;Cierra con control y repite
hd-wrist-table-slide|Deslizamiento de muñeca en la mesa|Apoya el antebrazo en una mesa con la palma hacia arriba;Tira con suavidad de los dedos hacia atrás con la otra mano;Mantén, luego cambia de lado
hd-tendon-glide-sequence|Secuencia de deslizamiento de tendones|Empieza con los dedos estirados;Pasa por gancho, puño y puño recto;Vuelve a estirar, lento y fluido
hd-forearm-rotation-light|Rotación ligera del antebrazo|Sujeta un objeto ligero como un bolígrafo;Gira la palma hacia arriba y hacia abajo despacio;Mantén el codo cerca del costado
hd-wrist-flexor-reach|Alcance de flexores de muñeca|Extiende el brazo hacia delante con la palma hacia arriba;Baja los dedos con suavidad con la otra mano;Mantén con el codo suave
lg-calf-stretch-step-drop|Descenso de gemelos en escalón|De pie en un escalón sujetando la barandilla;Deja caer un talón despacio por debajo del escalón;Mantén con suavidad y cambia
lg-seated-ankle-rotation|Rotaciones de tobillo sentado|Siéntate y levanta un pie un poco;Dibuja círculos lentos con los dedos;Invierte la dirección
lg-wall-sit-easy|Sentadilla en pared suave|Apoya la espalda en una pared;Desliza hasta una sentadilla parcial cómoda;Mantén y respira, luego levántate despacio
lg-quad-stand-hold|Cuádriceps de pie mantenido|De pie, sujeta una pared para el equilibrio;Dobla una rodilla y sujeta el pie detrás de ti;Mantén las rodillas juntas y sostén
lg-plantar-roll-ball|Rodar el arco del pie con pelota|Siéntate y coloca una pelota pequeña bajo un pie;Rueda despacio del talón a los dedos;Usa presión ligera y mantente cómodo
lg-single-leg-calf-wall|Estiramiento de gemelo en la pared|Apoya las manos en una pared y da un paso atrás con un pie;Presiona el talón con la rodilla trasera estirada;Mantén y respira
nk-seated-side-glide|Deslizamiento lateral del cuello sentado|Siéntate erguido con los hombros relajados;Desliza la cabeza hacia un lado sin inclinarla;Vuelve al centro y cambia
nk-chin-tuck-lying|Retracción de barbilla tumbado|Túmbate boca arriba con una almohada fina;Lleva la barbilla hacia atrás con suavidad, cuello largo;Mantén dos segundos y suelta
nk-shoulder-blade-neck-release|Liberación de cuello con omóplatos|Ponte erguido y baja los omóplatos;Alarga la parte trasera del cuello;Mantén y respira
nk-levator-stretch|Estiramiento del elevador de la escápula|Gira la cabeza 45 grados y mira hacia abajo;Apoya una mano ligera en la parte trasera de la cabeza;Mantén con suavidad sin tirar fuerte
nk-neck-roll-half-slow|Medio giro lento del cuello|Siéntate erguido y baja la barbilla con suavidad;Lleva la oreja hacia un hombro;Vuelve por el centro y cambia
nk-scalene-side-breath|Respiración en el lateral del cuello|Inclina la oreja hacia un hombro;Respira despacio hacia el lateral del cuello;Mantén varias respiraciones tranquilas
fl-wake-up-reach-fold|Despertar con estirar y flexionar|Ponte erguido y estira ambos brazos sobre la cabeza;Flexiona hacia delante con las rodillas suaves;Sube despacio y repite
fl-low-squat-reach|Flujo de sentadilla y alcance|Baja a una sentadilla cómoda;Estira ambos brazos hacia delante;Levántate y estira sobre la cabeza
fl-downdog-cobra-slow|Perro a cobra lento|Empieza en un perro boca abajo suave;Baja y eleva el pecho a una cobra baja;Vuelve al perro respirando despacio
fl-side-reach-stand-flow|Flujo de alcance lateral de pie|De pie con los pies a la anchura de las caderas;Estira un brazo sobre la cabeza e inclínate hacia el lado;Vuelve al centro y cambia
fl-supine-full-stretch|Estiramiento de cuerpo entero boca arriba|Túmbate boca arriba con los brazos sobre la cabeza;Estira dedos de manos y pies en sentidos opuestos;Mantén, luego suelta y descansa
fl-breath-chest-open|Flujo de respiración con apertura de pecho|Ponte erguido con los brazos a los lados;Abre los brazos al inhalar;Baja los brazos al exhalar despacio
sh-wall-chest-opener-low|Apertura de pecho baja en la pared|Apoya un antebrazo en la pared por debajo de la altura del hombro;Gira el cuerpo con suavidad hacia el lado contrario;Mantén y respira
sh-cross-body-seated-hold|Estiramiento cruzado sentado|Siéntate erguido y lleva un brazo cruzando el pecho;Sujétalo con la otra mano;Mantén con los hombros bajos
sh-pendulum-small-circles|Péndulo con círculos pequeños|Apóyate en una silla y deja colgar un brazo;Dibuja círculos pequeños con todo el cuerpo;Invierte la dirección
sh-shoulder-roll-slow-back|Rotaciones lentas de hombros hacia atrás|De pie o sentado, erguido;Sube ambos hombros y llévalos despacio hacia atrás;Déjalos caer y relájalos cada vez
sh-cactus-arm-open|Apertura de brazos de cactus|Dobla los codos a la altura de los hombros;Abre los brazos hacia atrás con suavidad;Cierra despacio delante del pecho
sh-wall-angel-slow|Ángeles en la pared lentos|De pie con la espalda cerca de una pared;Desliza los brazos hacia arriba como un ángel de nieve;Baja despacio, sin dolor
nk-wall-chin-glide|Deslizamientos de barbilla en la pared|De pie con la cabeza cerca de una pared;Desliza la barbilla recta hacia atrás con suavidad;Suelta despacio y repite
nk-hand-assist-side-tilt|Inclinación lateral con ayuda de la mano|Siéntate erguido e inclina la oreja hacia el hombro;Apoya la mano ligera en la cabeza, sin tirar;Mantén y respira
nk-diagonal-armpit-look|Estiramiento diagonal del cuello|Gira la nariz hacia una axila;Deja que el peso de la cabeza profundice con suavidad;Mantén, luego cambia de lado
nk-slow-yes-nods|Asentimientos lentos|Siéntate erguido y relaja la mandíbula;Asiente despacio con la cabeza, como diciendo que sí;Mantén el movimiento pequeño y suave
nk-slow-no-turns|Giros lentos de negación|Mira al frente;Gira la cabeza despacio hacia un lado;Vuelve al centro y gira hacia el otro lado
nk-shoulder-drop-breath|Respiración con caída de hombros|Inhala y sube los hombros hacia las orejas;Exhala y déjalos caer pesados;Suaviza el cuello cada vez
nk-towel-rest-lying|Liberación del cuello tumbado|Túmbate boca arriba con las rodillas dobladas;Apoya la cabeza en una toalla pequeña doblada;Deja que el cuello se suavice al respirar
sh-elbow-circles-fingertips|Círculos de codos con las yemas|Coloca las yemas de los dedos sobre los hombros;Dibuja círculos lentos con los codos;Invierte la dirección a la mitad
sh-towel-behind-back|Toalla detrás de la espalda|Sujeta una toalla detrás de la espalda con ambas manos;Deja que la mano inferior baje con suavidad el brazo superior;Mantén con las costillas suaves, luego cambia
sh-seated-eagle-arms|Brazos de águila sentado|Siéntate erguido y cruza un codo sobre el otro;Envuelve los antebrazos y eleva un poco los codos;Respira hacia la espalda alta, luego cambia
sh-slow-thread-needle|Hilo de aguja lento|Empieza a cuatro patas;Desliza un brazo bajo el cuerpo a lo largo del suelo;Apoya el hombro y respira, luego cambia
sh-child-arm-reach|Alcance de brazos en postura del niño|Siéntate sobre los talones con los brazos estirados hacia delante;Camina con los dedos un poco más lejos;Deja que el pecho se hunda y respira
sh-shrug-hold-release|Encoger, mantener y soltar|Eleva ambos hombros hacia las orejas;Mantén tres segundos;Suelta con una exhalación larga
bk-seated-cat-cow-slow|Gato-vaca lento sentado|Siéntate con las manos en las rodillas;Arquea con suavidad y eleva el pecho al inhalar;Redondea la espalda y baja la barbilla al exhalar
bk-knee-sway-lying|Balanceo de rodillas tumbado|Túmbate boca arriba con las rodillas dobladas y juntas;Deja que ambas rodillas se balanceen despacio hacia un lado;Vuelve al centro y balancea hacia el otro lado
bk-low-sphinx-hold|Esfinge baja mantenida|Túmbate boca abajo con los codos bajo los hombros;Eleva el pecho con suavidad, cuello largo;Mantén y respira, suelta si molesta
bk-hug-and-rock|Abrazar rodillas y balancear|Túmbate boca arriba y abraza ambas rodillas;Balancéate con suavidad hacia delante y atrás;Deja que la zona lumbar se masajee contra el suelo
bk-chair-twist-tall|Giro alto en silla|Siéntate erguido con los pies planos en el suelo;Gira el pecho hacia un lado con la mano en el respaldo;Mantén y respira, luego cambia
bk-wall-hip-hinge|Bisagra de cadera en la pared|De pie a un paso de una pared con las manos sobre ella;Inclínate desde las caderas con la espalda larga;Vuelve a estar de pie despacio
hp-chair-ankle-on-knee|Tobillo sobre rodilla en silla|Siéntate erguido y cruza un tobillo sobre la rodilla contraria;Mantén la columna larga e inclínate un poco hacia delante;Mantén y respira, luego cambia
hp-low-lunge-sink|Hundir cadera en zancada baja|Arrodíllate con un pie delante en una zancada baja;Mete el coxis y desplázate con suavidad hacia delante;Mantén, respira y cambia
hp-happy-baby-rock|Balanceo del bebé feliz|Túmbate boca arriba y sujeta el exterior de los pies;Lleva las rodillas hacia las axilas;Balancéate con suavidad de lado a lado
hp-butterfly-forward-lean|Inclinación adelante en mariposa|Siéntate con las plantas de los pies juntas;Siéntate erguido e inclínate hacia delante desde las caderas;Mantén y deja que las rodillas se relajen
hp-ninety-ninety-sway|Balanceo suave 90/90|Siéntate con ambas rodillas dobladas hacia un lado;Cambia despacio las rodillas al otro lado;Usa las manos de apoyo y hazlo con suavidad
hp-standing-circles-wall|Círculos de cadera de pie|De pie, sujeta una pared o silla para el equilibrio;Dibuja círculos lentos con una rodilla;Cambia de dirección y luego de pierna
hs-lying-slow-leg-raise|Elevación lenta de pierna tumbado|Túmbate boca arriba con una rodilla doblada;Eleva la otra pierna recta despacio;Baja con control y cambia
hs-seated-single-reach|Alcance a una pierna sentado|Siéntate con una pierna estirada y la otra doblada hacia dentro;Estírate hacia el pie de la pierna recta con la columna larga;Mantén, respira y cambia
hs-wide-stance-fold|Flexión con piernas abiertas|De pie con los pies abiertos y los dedos un poco hacia dentro;Inclínate hacia delante con las manos en el suelo o las espinillas;Deja caer la cabeza y respira
hs-half-split-easy|Media apertura suave|Arrodíllate y estira una pierna hacia delante con el talón en el suelo;Inclínate con suavidad sobre la pierna estirada;Mantén con la espalda larga, luego cambia
hs-strap-bent-knee-hold|Mantener con banda y rodilla doblada|Túmbate boca arriba con una banda o toalla alrededor de un pie;Eleva la pierna con la rodilla ligeramente doblada;Mantén con suavidad y cambia
hs-seated-nerve-slide|Deslizamiento de pierna sentado|Siéntate erguido en una silla;Estira despacio una rodilla mientras la cabeza se inclina hacia abajo;Dobla la rodilla mientras la cabeza sube, con suavidad
hs-long-spine-seated-fold|Flexión sentado con columna larga|Siéntate con ambas piernas estiradas y las rodillas suaves;Alarga la columna y flexiona desde las caderas;Mantén respirando despacio
hd-prayer-palm-press|Presión de palmas en oración|Junta las palmas delante del pecho;Baja las manos despacio hacia la cintura;Mantén cuando sientas un estiramiento suave
hd-finger-spread-squeeze|Abrir y cerrar los dedos|Abre los dedos al máximo y mantén dos segundos;Cierra en un puño suave;Repite despacio con los hombros relajados
hd-wall-palm-press|Presión de palma en la pared|Apoya una palma en la pared con los dedos hacia arriba;Gira el cuerpo ligeramente hacia el lado contrario;Mantén con suavidad, luego cambia de mano
hd-slow-tendon-glide|Deslizamientos lentos de dedos|Empieza con los dedos estirados;Dobla a gancho, luego a puño completo, paso a paso;Abre despacio y repite
hd-forearm-towel-twist|Torsión de antebrazo con toalla|Sujeta una toalla enrollada con ambas manos;Gira en sentidos opuestos como al escurrirla;Suelta con suavidad e invierte
hd-thumb-base-stretch|Estiramiento de la base del pulgar|Mete el pulgar cruzando la palma;Envuelve los dedos sobre él con suavidad;Inclina la muñeca con suavidad hacia fuera y mantén
lg-seated-ankle-alphabet|Alfabeto con el tobillo|Siéntate y levanta un pie un poco;Dibuja las letras del alfabeto con los dedos;Mantén los movimientos pequeños, luego cambia
lg-step-heel-drop|Descenso de talones en escalón|De pie en un escalón bajo sujetando la barandilla;Deja caer los talones despacio por debajo del escalón;Sube y repite con suavidad
lg-standing-quad-chair|Cuádriceps de pie con silla|Sujeta una silla para el equilibrio;Dobla una rodilla y sujeta el tobillo detrás de ti;Mantén las rodillas juntas, sostén y cambia
lg-soft-ball-foot-roll|Rodar el pie con pelota blanda|Siéntate con una pelota blanda bajo un pie;Rueda despacio del talón a los dedos;Usa presión ligera y respira, luego cambia
lg-bent-knee-calf-wall|Estiramiento de gemelo con rodilla doblada|De pie frente a una pared con un pie atrás;Dobla un poco la rodilla trasera con el talón abajo;Inclínate con suavidad y mantén, luego cambia
lg-seated-march|Marcha sentado|Siéntate erguido en el borde de una silla;Sube las rodillas una a una como marchando;Mantén un ritmo constante y suave
fl-reach-fold-slow-flow|Estirar y flexionar lento|Inhala y estira ambos brazos sobre la cabeza;Exhala y flexiona hacia delante con las rodillas suaves;Sube despacio vértebra a vértebra
fl-catcow-child-flow|Gato-vaca a postura del niño|Empieza a cuatro patas y fluye por gato-vaca;Siéntate hacia atrás en la postura del niño;Vuelve a cuatro patas despacio
fl-lunge-open-twist-flow|Flujo de zancada y giro|Da un paso a una zancada cómoda;Apoya una mano y gira el pecho para abrirlo;Vuelve y cambia de lado
fl-wide-squat-sway|Balanceo en sentadilla abierta|De pie con los pies abiertos y los dedos hacia fuera;Baja a una sentadilla cómoda;Balancéate con suavidad de lado a lado
fl-bridge-lower-flow|Flujo de puente y descenso|Túmbate boca arriba con las rodillas dobladas;Eleva las caderas despacio a un puente;Baja una vértebra cada vez
fl-body-scan-rest|Descanso con escaneo corporal|Túmbate boca arriba con los brazos relajados a los lados;Lleva la atención despacio de la cabeza a los pies;Suaviza cada zona con una exhalación larga
`
};

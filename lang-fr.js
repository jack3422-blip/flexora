/* Flexora - French (Français). Structure documented in lang-loader.js */
window.LANGPACK = window.LANGPACK || {};
window.LANGPACK.fr = {
  ui: {
    upgrade: '✨ Amélioré : postures SVG · Difficulté · Carte du corps · Voix · Glisser-déposer · Hébreu/RTL',
    daily: '⚡ QUOTIDIEN · DÉBUTANT', wake: 'Réveil en douceur', wakeSub: '5 min · 8 mouvements · Commencez la journée avec de la mobilité', start: 'Commencer →',
    byArea: 'Par zone du corps', difficulty: 'Difficulté', all: 'Tout', beginner: 'Débutant', intermediate: 'Intermédiaire', advanced: 'Avancé',
    routines: 'Routines', seeAll: 'Tout voir', library: 'Bibliothèque', progress: 'Progrès', home: 'Accueil', lib: 'Bibliothèque', prog: 'Progrès',
    flex: 'Flexomètre', flexSub: 'Visez plus de 90 % de régularité', streak: 'Jours d\'affilée 🔥', sessions: 'Séances', minutes: 'Minutes', routinesDone: 'Routines',
    radar: 'Carte du corps (cette semaine)', custom: '+ Créer une routine personnalisée', builder: 'Créateur de routine',
    builderNote: 'Faites glisser ☰ pour réorganiser. Touchez + pour ajouter. Enregistrez dans la bibliothèque.', addPoses: 'Ajouter des exercices', save: 'Enregistrer la routine',
    how: 'Comment faire', secLeft: 'secondes restantes', done: 'Terminé !', doneSub: 'Vous venez d\'investir dans votre mobilité', back: 'Retour à l\'accueil',
    reminders: 'Rappels : 08:00 et 20:00 (démo)', search: 'Rechercher des routines...', namePh: 'Nom de la routine...',
    areas: { neck: 'Cou', shoulders: 'Épaules', back: 'Dos', hips: 'Hanches', hamstrings: 'Ischio-jambiers', full: 'Corps entier', hands: 'Mains', legs: 'Jambes et pieds' },
    tip: a => `Conseil : essayez une routine « ${a.toLowerCase()} » pour équilibrer votre semaine`, balanced: 'Belle semaine équilibrée !',
    saved: 'Enregistré ! Retrouvez-la dans la bibliothèque.', need2: 'Ajoutez au moins 2 exercices'
  },
  misc: { secFor: 'Choisi pour vous', secCare: 'Soulager la douleur', sec: 's', min: 'min', step: 'Étape', yourWeek: 'Votre semaine', careOk: 'Compris, commencer', careNo: 'Annuler', exit: 'Appuyez encore sur retour pour quitter',
    streakDays: 'jours d\'affilée', complete: 'Excellent travail. Séance terminée.', last10: 'Dix dernières secondes', nums: ['', 'un', 'deux', 'trois', 'quatre', 'cinq'],
    well: 'Bravo', mine: 'Ma routine', days: ['D', 'L', 'M', 'M', 'J', 'V', 'S'], lang: 'Langue' },
  mix: 'Mix',
  sides: {
    "Sway": "Balancement", "8 breaths": "8 respirations", "6 breaths": "6 respirations", "8 rocks": "8 balancements", "20 steps": "20 pas",
    'Both': 'Des deux côtés', 'R then L': 'Droite puis gauche', 'Slow circles': 'Cercles lents', 'Standing': 'Debout', 'Flow': 'Fluide',
    '10–12 reps': '10–12 répétitions', 'Hold': 'Tenir', '10 each way': '10 dans chaque sens', 'Rest': 'Repos', 'Stillness': 'Immobilité',
    '15 reps': '15 répétitions', '5 rounds': '5 tours', '10 reps': '10 répétitions', '10 each': '10 de chaque côté', '8 reps': '8 répétitions',
    '8 each way': '8 dans chaque sens', '4 directions': '4 directions', '12 reps': '12 répétitions', '6 reps': '6 répétitions', '5 breaths': '5 respirations',
    '8 each': '8 de chaque côté', 'Rock': 'Balancement', 'Shake': 'Secousse', 'Walk': 'Marche', 'Each foot': 'Chaque pied', '20 reps': '20 répétitions',
    '12 each': '12 de chaque côté', 'Breath': 'Respiration', '5 each side': '5 de chaque côté', 'Slow': 'Lent', '10 each leg': '10 par jambe',
    '8 slow reps': '8 répétitions lentes', '8 each leg': '8 par jambe', '10 rocks': '10 balancements', '10 each side': '10 de chaque côté',
    '10 waves': '10 ondulations', '8 presses': '8 pressions', '10 each hand': '10 par main', '2 rounds': '2 tours', '30 steps': '30 pas',
    'Each leg': 'Chaque jambe', 'Easy': 'Doux', '6 each side': '6 de chaque côté', '6 each leg': '6 par jambe', '5 reps': '5 répétitions'
  },
  routines: {
    "care-headache": "Soulager les maux de tête de tension", "care-desk-break": "Pause au bureau : cou et épaules", "care-textneck": "Récupération du cou après le téléphone", "care-upperback": "Haut du dos et posture", "care-morning-back": "Raideur matinale du dos", "care-sitting-hips": "Hanches après la position assise", "care-long-drive": "Détente après un long trajet ou un vol", "care-evening-unwind": "Détente du cou et des épaules le soir", "care-shabbat-reset": "Remise à zéro du corps pour le week-end", "care-standing-desk": "Soulagement du bureau debout", "care-parent": "Dos et épaules de parent",
    'wake-beginner': 'Réveil en douceur', 'posture-beginner': 'Remise à zéro de la posture', 'sleep-beginner': 'Détente avant le sommeil', 'hips-beginner': 'Ouverture des hanches',
    'hips-intermediate': 'Hanches en profondeur', 'hips-advanced': 'Mobilité de hanche pro', 'back-beginner': 'Soulagement du bas du dos', 'back-intermediate': 'Flux de la colonne',
    'neck-beginner': 'Cou : soulagement après le téléphone', 'shoulders-beginner': 'Libérer les épaules', 'ham-beginner': 'Ischio-jambiers sans effort', 'full-intermediate': 'Flux du corps entier',
    'full-advanced': 'Mobilité experte', 'care-carpal': 'Soulagement du canal carpien', 'care-achilles': 'Soin du tendon d\'Achille', 'care-plantar': 'Soulagement du talon et de la voûte plantaire',
    'care-elbow': 'Épicondylite (tennis et golf)', 'care-shoulder': 'Mobilité pour épaule douloureuse', 'care-sciatica': 'Soulagement sciatique et fessiers', 'care-lowback': 'Renforcement lombaire',
    'care-knee': 'Soutien du genou', 'neck-intermediate': 'Cou et haut du trapèze', 'shoulders-intermediate': 'Ouverture des épaules', 'back-core': 'Remise à zéro dos et abdominaux',
    'hips-flexor': 'Libérer les fléchisseurs de la hanche', 'ham-intermediate': 'Flux des ischio-jambiers', 'full-wgs': 'Ouverture du corps entier'
  },
  care: {
    gen: 'Ceci n\'est pas un avis médical. Arrêtez si la douleur s\'aggrave ou si vous ressentez un engourdissement, une faiblesse ou une douleur vive, et consultez un médecin ou un kinésithérapeute.',
    notes: {
      "care-headache": "Allez doucement et respirez. Un mal de tête soudain, intense ou accompagné de troubles de la vue nécessite un avis médical.",
      "care-desk-break": "À faire directement à votre bureau, toutes les deux heures environ.",
      "care-textneck": "De petits mouvements doux. À répéter chaque jour pour de meilleurs résultats.",
      "care-upperback": "Gardez les côtes détendues et respirez dans l'étirement.",
      "care-morning-back": "Commencez petit et laissez l'amplitude grandir. À faire avant de vous lever ou juste après.",
      "care-sitting-hips": "Maintenez chaque étirement jusqu'à sentir une légère tension, jamais de douleur.",
      "care-long-drive": "Uniquement des mouvements assis. À faire sur une aire de repos ou sur votre siège, jamais en conduisant.",
      "care-evening-unwind": "Lent et calme. Idéal avant de dormir.",
      "care-shabbat-reset": "Lent, profond et reposant. Parfait pour le vendredi après-midi ou un matin de week-end.",
      "care-standing-desk": "Rester debout toute la journée crée aussi des tensions. Cette courte séquence rééquilibre.",
      "care-parent": "Pour porter les enfants et les poussettes et pour toutes les flexions. Doux et réparateur.",
      'care-carpal': 'Faites chaque mouvement doucement. Répétez plusieurs fois par jour.',
      'care-achilles': 'Une légère gêne en descendant le talon est normale ; une douleur vive ne l\'est pas. Un claquement soudain ou une douleur vive derrière la cheville nécessite une prise en charge médicale immédiate.',
      'care-plantar': 'Faites l\'étirement avant les premiers pas du matin.',
      'care-elbow': 'Utilisez un poids très léger, comme une petite bouteille.',
      'care-shoulder': 'Restez dans une amplitude confortable. Ne forcez pas la douleur.',
      'care-sciatica': 'Un engourdissement ou une faiblesse de la jambe, ou des difficultés à contrôler la vessie ou l\'intestin, nécessitent une prise en charge médicale urgente.',
      'care-lowback': 'Bougez lentement et gardez le dos neutre.',
      'care-knee': 'Restez dans une amplitude sans douleur. Un gonflement ou un blocage du genou nécessite un médecin.'
    }
  },
  poses: `
wide-fold|Flexion jambes écartées|Pieds plus larges que les épaules;Penchez-vous depuis les hanches, genoux souples;Laissez tomber la tête et respirez
quad|Quadriceps debout|Attrapez la cheville derrière vous;Genoux joints;Restez bien droit
chest|Ouverture de la poitrine|Joignez les mains derrière le dos;Ouvrez la poitrine;Regardez vers le haut si c'est confortable
twist|Torsion assise|Asseyez-vous droit, une jambe croisée;Tournez vers le genou;Main sur la cuisse
reach|Étirement des bras vers le haut|Bras levés, doigts entrelacés;Poussez les paumes vers le haut;Allongez les côtés
side|Étirement latéral|Pieds écartés, penchez-vous sur le côté;Bras au-dessus de la tête;Sentez le côté s'allonger
neck-roll|Rotations du cou|Tournez la tête doucement;Ne forcez jamais;3 dans chaque sens
breath|Respiration finale|Pieds à la largeur des hanches;Bras le long du corps;5 respirations profondes
catcow|Chat-vache assis|Asseyez-vous droit, mains sur les genoux;Creusez puis arrondissez le dos;Bougez avec la respiration
chin|Rétraction du menton|Reculez le menton en ligne droite;Comme pour faire un double menton;Tenez 2 secondes
cactus|Bras en cactus|Bras à 90°;Ouvrez la poitrine;Rapprochez les omoplates
upperback|Ouverture du haut du dos|Mains derrière la tête;Coudes ouverts;Cambrez en douceur
shoulder-roll|Cercles d'épaules|Grands cercles lents;Haut, arrière, bas;Relâchez la tension
child|Posture de l'enfant|Genoux écartés ou joints;Penchez-vous en avant;Bras tendus
happy|Bébé heureux|Sur le dos, attrapez les pieds;Genoux vers les aisselles;Balancez-vous doucement
supine-twist|Torsion allongée|Genoux sur la poitrine, laissez-les tomber d'un côté;Bras en T;Regardez du côté opposé
legs-wall|Jambes au mur|Hanches près du mur;Jambes tendues vers le haut;Bras relâchés
savasana|Savasana|Allongé, paumes vers le haut;Parcourez le corps avec l'attention;Relâchez
fig4|Figure 4|Allongez-vous sur le dos;Croisez la cheville sur le genou;Rapprochez la cuisse de vous
pigeon|Préparation du pigeon|Amenez le genou vers l'avant;Allongez l'autre jambe;Gardez les hanches à niveau
lunge|Fente basse|Faites un pas en avant;Genou au-dessus de la cheville;Hanches vers l'avant
butterfly|Papillon|Plantes des pieds jointes;Genoux ouverts;Penchez-vous en avant
frog|Grenouille|À quatre pattes, écartez les genoux;Chevilles alignées;Abaissez les hanches
knee-chest|Genou à la poitrine|Allongez-vous sur le dos;Serrez un genou contre vous;L'autre jambe tendue
both-knees|Les deux genoux à la poitrine|Serrez les deux genoux;Balancez-vous doucement;Massez le dos
floor-cat|Chat-vache au sol|À quatre pattes;Creusez puis arrondissez le dos;Avec la respiration
side-neck|Étirement latéral du cou|Oreille vers l'épaule;La main peut aider;Sans forcer
trap|Étirement du trapèze|Regardez vers le bas, vers l'aisselle;Main sur la tête;Respirez
doorway|Poitrine dans l'encadrement de porte|Avant-bras sur l'encadrement;Faites un pas en avant;Ouvrez la poitrine
blade|Rapprocher les omoplates|Assis ou debout, bien droit;Rapprochez les omoplates;Relâchez
forward-fold|Flexion avant debout|Penchez-vous depuis les hanches;Genoux souples;Laissez tomber la tête
runner|Fente du coureur|Reculez un pied;Posez le genou si vous voulez;Mains de chaque côté du pied
downdog|Chien tête en bas|Mains et pieds au sol;Hanches hautes;Pédalez avec les pieds
cobra|Cobra / Sphinx|Allongez-vous sur le ventre;Soulevez la poitrine;Bassin au sol
seated-fold|Flexion avant assise|Jambes tendues;Penchez-vous depuis les hanches;Allez vers les pieds
wrist-flex|Étirement des fléchisseurs du poignet|Bras tendu, paume vers le haut;L'autre main tire doucement les doigts vers le bas;Tenez et arrêtez avant la douleur
wrist-ext|Étirement des extenseurs du poignet|Bras tendu, paume vers le bas;L'autre main tire le dos de la main vers vous;Coude tendu, respirez
prayer|Étirement de la prière|Paumes jointes devant la poitrine;Descendez lentement les mains, paumes collées;Arrêtez-vous à un étirement doux
tendon-glide|Glissement des tendons|Doigts droits, puis en crochet, puis poing fermé;Ensuite table, puis poing droit;Bougez lentement dans chaque forme
median-glide|Glissement du nerf médian|Faites un poing léger, puis ouvrez les doigts tendus;Pouce vers l'extérieur, puis tournez la paume vers le haut;L'autre main tire doucement le pouce. Arrêtez en cas de fourmillements
wrist-circles|Cercles de poignet|Mains en poings légers;Dessinez des cercles lents;Changez de sens
forearm-rot|Rotations de l'avant-bras|Coude le long du corps, plié à 90°;Tournez la paume vers le haut puis vers le bas;Lent et doux, sans douleur
finger-fan|Éventail de doigts|Écartez les doigts au maximum;Tenez 2 secondes;Fermez en un poing léger
ecc-wrist|Descente lente du poignet|Avant-bras sur une table, paume vers le bas, poids léger;Montez avec l'autre main;Descendez lentement en 3 secondes
calf-wall|Mollets au mur|Mains sur le mur, une jambe en arrière;Talon arrière au sol, genou tendu;Penchez-vous doucement vers l'avant
soleus|Mollets genou fléchi|Même position qu'au mur;Fléchissez le genou arrière, le talon reste au sol;Vous sentirez l'étirement plus bas dans le mollet
heel-drop|Descentes lentes du talon|Debout sur une marche, tenez la rampe;Montez sur les pointes des deux pieds et passez le poids sur un seul;Descendez le talon lentement en 3 secondes
ankle-circles|Cercles de cheville|Asseyez-vous et levez un pied;Dessinez de grands cercles avec les orteils;Changez de sens et de pied
calf-hold|Maintien sur la pointe des pieds|Tenez le mur pour l'équilibre;Montez sur la pointe des pieds;Tenez fermement et respirez
plantar|Étirement de l'aponévrose plantaire|Asseyez-vous, cheville sur le genou opposé;Tirez les orteils vers le tibia;Sentez l'étirement de la voûte
towel-scrunch|Ramasser la serviette avec les orteils|Asseyez-vous, pied à plat sur une petite serviette;Froissez la serviette avec les orteils;Relâchez et répétez
ball-roll|Rouler le pied sur une balle|Asseyez-vous, une petite balle sous le pied;Roulez lentement du talon aux orteils;Appuyez seulement doucement
heel-slide|Glissement du talon|Allongez-vous sur le dos;Faites glisser le talon vers les hanches;Revenez lentement
slr|Élévation de jambe tendue|Allongez-vous, un genou plié;Contractez la cuisse de la jambe tendue;Montez à hauteur du genou et tenez 3 secondes
clamshell|Coquillage|Allongez-vous sur le côté, genoux pliés;Pieds joints, ouvrez le genou du haut;Descendez lentement, hanches immobiles
wall-sit|Chaise douce au mur|Dos contre le mur, pieds en avant;Descendez un peu sans douleur;Tenez puis remontez
pelvic-tilt|Bascules du bassin|Allongez-vous, genoux pliés;Aplatissez le bas du dos contre le sol;Relâchez lentement
bridge|Pont fessier|Allongez-vous, genoux pliés;Poussez sur les pieds et montez les hanches;Descendez lentement, vertèbre après vertèbre
bird-dog|Oiseau-chien|À quatre pattes, dos droit;Tendez le bras et la jambe opposés;Tenez 5 secondes, sans pivoter
curl-up|Relevé de buste doux|Allongez-vous, un genou plié;Mains sous le bas du dos;Soulevez un peu la tête et les épaules et tenez
open-book|Livre ouvert|Allongez-vous sur le côté, genoux pliés;Ouvrez le bras du haut de l'autre côté;Suivez la main du regard
lumbar-rot|Genoux d'un côté à l'autre|Allongez-vous, genoux pliés;Laissez tomber les deux genoux d'un côté;Revenez et changez de côté lentement
thoracic-ext|Extension du dos sur chaise|Asseyez-vous, mains derrière la tête;Penchez-vous en arrière sur le dossier;Soulevez la poitrine et regardez devant
knee-opp|Genou vers l'épaule opposée|Allongez-vous sur le dos;Amenez un genou vers l'épaule opposée;Tenez doucement, sans pincement
fig4-seated|Figure 4 assise|Asseyez-vous droit, cheville sur le genou opposé;Gardez le dos long;Penchez-vous jusqu'à sentir la hanche
sciatic-slide|Glissement du nerf assis|Asseyez-vous droit, un pied au sol;Tendez le genou en regardant vers le haut;Pliez le genou en regardant vers le bas. Sans douleur
hip-flexor|Fléchisseur de hanche à genoux|Mettez-vous à genoux sur un genou, un coussin dessous;Rentrez le bassin;Avancez doucement
squat|Squat profond tenu|Pieds écartés, pointes légèrement vers l'extérieur;Descendez et tenez-vous si besoin;Poitrine haute, poussez les genoux vers l'extérieur
ninety|Hanches 90/90|Asseyez-vous, les deux genoux pliés à 90°;Une jambe devant, l'autre sur le côté;Asseyez-vous droit et penchez-vous vers le tibia avant
hip-circles|Cercles de hanche|À quatre pattes;Dessinez un cercle avec un genou;Gardez le bassin stable
pendulum|Pendule|Appuyez-vous sur une table, le bras pend librement;Balancez-le doucement en petits cercles;Laissez le bras relâché
cross-body|Étirement croisé|Amenez un bras en travers de la poitrine;L'autre main tient au-dessus du coude;Gardez les épaules basses
wall-walk|Doigts qui marchent sur le mur|Placez-vous face au mur;Faites monter les doigts sur le mur;Arrêtez-vous à un étirement doux et redescendez
ext-rot|Rotation externe de l'épaule|Coude le long du corps, plié à 90°;Tournez l'avant-bras vers l'extérieur (bande légère);Revenez lentement
eagle|Bras d'aigle|Croisez un coude sur l'autre;Enroulez les avant-bras, paumes jointes;Soulevez légèrement les coudes
thread|Enfiler l'aiguille|À quatre pattes;Glissez un bras sous le corps;Posez l'épaule et la tête au sol
wall-angel|Anges au mur|Dos contre le mur;Bras à 90° sur le mur;Glissez vers le haut et vers le bas
arm-circles|Cercles de bras|Bras le long du corps;Dessinez de petits cercles;Agrandissez-les peu à peu
neck-rotate|Rotation du cou|Asseyez-vous droit;Tournez lentement la tête d'un côté;Tenez, revenez et changez
levator|Étirement de l'élévateur de la scapula|Tournez le nez vers l'aisselle;La main repose sur la nuque;Respirez, sans tirer fort
neck-iso|Pression isométrique du cou|Main sur le côté de la tête;Poussez la tête contre la main, sans bouger;Tenez 5 secondes et changez
scalene|Étirement des scalènes|Maintenez la clavicule vers le bas;Inclinez la tête du côté opposé;Respirez lentement
ham-strap|Ischio-jambiers allongé|Allongez-vous, serviette autour d'un pied;Montez la jambe, genou légèrement souple;Tirez doucement, hanches au sol
single-fold|Flexion assise une jambe|Asseyez-vous, une jambe tendue, l'autre pliée vers l'intérieur;Penchez-vous depuis les hanches;Allez vers le pied
half-split|Demi-grand écart|Mettez-vous à genoux et tendez une jambe devant;Talon au sol, orteils vers le haut;Reculez les hanches
hinge|Charnière de hanche|Debout, mains sur les hanches;Poussez les hanches en arrière, dos droit;Remontez en serrant les fessiers
wgs|Le meilleur étirement du monde|Faites un pas en fente profonde;Mains à l'intérieur du pied avant;Tournez et tendez un bras vers le ciel
spine-wave|Vague de la colonne|Debout, genoux souples;Descendez vertèbre après vertèbre;Remontez lentement
side-lunge|Fente latérale|Pieds écartés;Passez le poids d'un côté et pliez ce genou;L'autre jambe reste tendue
neck-flex|Étirement menton vers la poitrine|Asseyez-vous droit;Baissez le menton vers la poitrine;Tenez et respirez lentement
neck-ext-gentle|Regard doux vers le haut|Asseyez-vous droit;Regardez lentement vers le haut, sans douleur;Revenez au centre
neck-tilt-hold|Inclinaison latérale tenue|Asseyez-vous droit;Inclinez l'oreille vers l'épaule;Tenez, épaule basse
neck-diagonal|Étirement diagonal du cou|Tournez la tête de 45 degrés;Regardez vers le bas, vers l'aisselle;Tenez doucement
neck-towel-pull|Inclinaison avec serviette|Tenez une serviette derrière la tête;Inclinez la tête sur le côté;Laissez la serviette ajouter une légère tension
neck-iso-flex|Pression isométrique vers l'avant|Paume sur le front;Poussez la tête contre la main, sans bouger;Tenez 5 secondes
neck-iso-ext|Pression isométrique vers l'arrière|Mains derrière la tête;Poussez la tête en arrière contre les mains;Tenez 5 secondes
neck-iso-rot|Pression isométrique de rotation|Paume contre la joue;Essayez de tourner la tête vers la main;Tenez 5 secondes
neck-nod|Hochements doux|Asseyez-vous droit;Hochez lentement la tête pour dire oui;Petits mouvements, tout en douceur
neck-shake|Rotations lentes « non »|Asseyez-vous droit;Tournez lentement la tête d'un côté à l'autre;Restez dans le confortable
neck-wall-retract|Rétraction du menton au mur|Debout, dos au mur;Reculez le menton en ligne droite;Touchez le mur avec la tête
neck-lying-retract|Rétraction du menton allongé|Allongez-vous sur le dos;Reculez doucement le menton;Tenez 3 secondes
neck-scm|Étirement du sterno-cléido-mastoïdien|Maintenez la clavicule vers le bas;Inclinez la tête du côté opposé;Regardez un peu vers le haut, sans douleur
neck-clasp-flex|Flexion mains jointes|Joignez les mains derrière la tête;Laissez les coudes tomber vers l'avant;Menton vers la poitrine
neck-shrug|Haussement d'épaules|Montez les épaules vers les oreilles;Tenez 2 secondes;Relâchez complètement
neck-shrug-hold|Hausser et relâcher|Montez les épaules bien haut;Serrez pendant 5 secondes;Expirez et laissez tomber
neck-scap-squeeze|Rapprocher les omoplates|Asseyez-vous droit;Rapprochez les omoplates l'une de l'autre;Tenez 3 secondes et relâchez
neck-wall-slide|Glissement au mur pour le cou|Dos et bras contre le mur;Faites glisser lentement les bras vers le haut;Gardez la tête contre le mur
neck-prone-lift|Élévation avec rétraction du menton sur le ventre|Allongez-vous sur le ventre, front sur les mains;Rentrez un peu le menton;Soulevez légèrement la tête et tenez 3 secondes
neck-jaw|Détente de la mâchoire|Lèvres fermées, dents écartées;Baissez la langue du palais;Respirez lentement
neck-jaw-open|Ouverture lente de la mâchoire|Asseyez-vous droit;Ouvrez lentement la bouche;Refermez doucement, sans craquement
neck-suboccipital|Libération sous-occipitale|Allongez-vous, doigts sous la base du crâne;Laissez la tête reposer sur les doigts;Respirez pendant une minute
neck-ball-wall|Massage à la balle contre le mur|Placez une balle entre le mur et le haut du dos;Appuyez-vous doucement;Roulez lentement, sans douleur vive
neck-towel-traction|Traction du cou avec serviette|Roulez une serviette sous le crâne;Allongez-vous sur le dos;Détendez-vous et respirez
neck-seated-lean|Inclinaison latérale assise|Asseyez-vous droit, une main sur le siège;Inclinez la tête dans l'autre sens;Tenez, épaules basses
neck-arm-down|Étirement du cou bras baissé|Tendez un bras vers le sol;Inclinez la tête du côté opposé;Tenez doucement
neck-anchor|Étirement latéral ancré|Asseyez-vous sur une main;Inclinez la tête à l'opposé de cette main;Sentez le côté s'allonger
neck-half-circle|Demi-cercles|Baissez le menton sur la poitrine;Amenez une oreille vers l'autre en souriant;Ne tournez jamais vers l'arrière
neck-shrug-tilt|Hausser et incliner|Montez une épaule;Inclinez la tête de l'autre côté;Relâchez en même temps
neck-armpit-seated|Regard vers l'aisselle assis|Asseyez-vous droit, main sur la cuisse;Tournez le nez vers l'aisselle;Ajoutez le poids léger de la main
neck-tuck-seated|Rétraction du menton assis|Asseyez-vous droit contre le dossier;Faites glisser le menton vers l'arrière;Tenez 2 secondes
neck-tuck-nod|Rétracter et hocher|Reculez le menton;Hochez un peu vers le bas;Revenez en position neutre
neck-upper-ext|Élévation du haut du dos|Asseyez-vous droit, mains derrière la tête;Soulevez la poitrine;Gardez le cou long
neck-doorway-high|Poitrine dans l'encadrement, haut|Avant-bras haut sur l'encadrement;Avancez doucement;Cou détendu
neck-doorway-low|Poitrine dans l'encadrement, bas|Avant-bras bas sur l'encadrement;Avancez doucement;Poitrine ouverte
neck-angel|Anges au mur|Dos contre le mur;Bras en W;Glissez vers le haut et vers le bas
neck-arm-circles|Petits cercles de bras|Bras le long du corps;Dessinez de petits cercles;Changez de sens
neck-seated-cat|Chat-vache du cou assis|Mains sur les genoux;Arrondissez le haut du dos, menton baissé;Ouvrez la poitrine et regardez devant
neck-hang|Tête qui pend|Penchez-vous en avant, genoux souples;Laissez la tête pendre, lourde;Respirez et balancez-vous doucement
neck-yes-no|Combinaison oui-non|Hochez lentement « oui »;Tournez lentement « non »;Alternez en douceur
neck-sit-reset|Remise à zéro de la posture au bureau|Pieds à plat, asseyez-vous droit;Oreilles au-dessus des épaules;Respirez vers les côtes
neck-headrest|Pression contre l'appui-tête|Asseyez-vous, tête contre le dossier;Poussez doucement vers l'arrière;Tenez 5 secondes
neck-desk-rotate|Rotation du cou au bureau|Asseyez-vous droit;Tournez la tête et regardez par-dessus l'épaule;Tenez 5 secondes
neck-phone-break|Pause après le téléphone|Montez l'écran à hauteur des yeux;Reculez le menton;Ramenez les épaules en arrière
neck-breath-drop|Respirer et relâcher les épaules|Inspirez et montez les épaules;Expirez et laissez tomber;Sentez le cou s'allonger
neck-self-massage|Automassage du haut du trapèze|Main sur le haut de l'épaule;Pressez et relâchez doucement;Parcourez le muscle
neck-lying-bend|Inclinaison latérale allongé|Allongez-vous sur le dos;Faites glisser l'oreille vers l'épaule;Revenez au centre
neck-fan|Éventail lent du cou|Commencez menton sur la poitrine;Balayez lentement vers une épaule;Revenez et changez
neck-corner|Poitrine dans le coin|Avant-bras sur deux murs;Penchez-vous vers le coin;Cou long
neck-tennis|Repos avec balle sous le crâne|Allongez-vous, une balle sous la base du crâne;Laissez le poids s'enfoncer;Respirez lentement
sh-cross-seated|Étirement croisé assis|Asseyez-vous droit;Amenez un bras en travers de la poitrine;Tenez au-dessus du coude
sh-cross-low|Étirement croisé bas|Bras croisé à hauteur de la taille;Tenez-le avec l'autre main;Gardez les épaules basses
sh-sleeper|Étirement du dormeur|Allongez-vous sur le côté;Coude plié à 90 degrés;Appuyez doucement le poignet vers le bas
sh-tricep|Étirement du triceps au-dessus de la tête|Coude en haut près de l'oreille;Main dans le dos;L'autre main aide le coude
sh-towel-behind|Serviette derrière le dos|Tenez une serviette, une main en haut;Tirez doucement vers le haut avec la main du haut;Changez de côté
sh-clasp-back|Mains jointes derrière|Joignez les mains derrière vous;Tendez les bras;Levez un peu les mains
sh-reverse-prayer|Prière inversée|Paumes jointes derrière le dos;Doigts vers le haut si c'est confortable;Ouvrez la poitrine
sh-wall-chest|Étirement de la poitrine au mur|Paume sur le mur derrière vous;Tournez le corps pour vous éloigner;Tenez doucement
sh-doorway-y|Étirement en Y dans l'encadrement|Mains hautes sur l'encadrement;Avancez d'un pas;Côtes vers le bas
sh-doorway-t|Étirement en T dans l'encadrement|Bras à hauteur des épaules;Avancez lentement;Poitrine ouverte
sh-thread-standing|Enfiler l'aiguille debout|Mains sur une table, penchez-vous en avant;Faites glisser un bras en dessous;Tournez la poitrine
sh-puppy|Posture du chiot|À quatre pattes, avancez les mains;Abaissez la poitrine;Les hanches restent au-dessus des genoux
sh-child-reach|Posture de l'enfant avec allonge latérale|Asseyez-vous en arrière en posture de l'enfant;Avancez les deux mains vers un côté;Sentez l'étirement du flanc
sh-downdog-press|Pression des épaules en chien tête en bas|Mains à la largeur des épaules;Poussez le sol au loin;Laissez tomber la tête
sh-wall-dog|Chien au mur|Mains sur le mur;Reculez et pliez les hanches;Poussez la poitrine vers le sol
sh-ytw|Élévations Y-T-W|Penchez-vous en avant, bras pendants;Levez en Y, puis T, puis W;Rapprochez les omoplates à chaque fois
sh-band-apart|Écarter l'élastique|Tenez un élastique léger à hauteur de poitrine;Écartez les mains;Revenez lentement
sh-face-pull|Tirage d'élastique vers le visage|Ancrez l'élastique à hauteur de poitrine;Tirez vers le visage;Coudes hauts et ouverts
sh-ext-rot-wall|Rotation externe au mur|Coude plié, dos de la main contre le mur;Poussez doucement contre le mur;Tenez 5 secondes
sh-int-rot|Rotation interne avec élastique|Coude le long du corps;Tournez l'avant-bras vers l'intérieur;Revenez lentement
sh-scap-push|Pompe scapulaire|Planche ou mur, bras tendus;Enfoncez un peu la poitrine;Écartez les omoplates
sh-wall-slide-lift|Glissement au mur avec élévation|Avant-bras sur le mur;Glissez vers le haut et décollez;Redescendez lentement
sh-pendulum-circles|Cercles du pendule|Appuyez-vous sur une table;Balancez le bras en petits cercles;Laissez la gravité agir
sh-pendulum-sway|Balancement du pendule|Appuyez-vous sur une table;Balancez le bras d'avant en arrière;Restez détendu
sh-finger-ladder|Échelle de doigts|Face au mur;Montez les doigts pas à pas;Tenez en haut
sh-side-wall-walk|Marche latérale sur le mur|De côté par rapport au mur;Montez la main sur le mur;Tenez à une hauteur confortable
sh-stick-reach|Allonge avec bâton au-dessus de la tête|Tenez un bâton, prise large;Levez-le au-dessus de la tête;Redescendez-le lentement derrière ou devant
sh-clasp-overhead|Poussée mains jointes en haut|Entrelacez les doigts;Poussez les paumes vers le ciel;Allongez les côtés
sh-side-reach|Allonge latérale debout|Tendez un bras au-dessus de la tête;Penchez-vous sur le côté;Gardez les hanches à niveau
sh-eagle-seated|Bras d'aigle assis|Croisez les coudes;Enroulez les avant-bras;Soulevez les coudes et baissez les épaules
sh-cow-face|Bras de la vache|Un bras par-dessus, l'autre dans le dos;Essayez de joindre les mains;Utilisez une sangle si nécessaire
sh-hug|Étirement de l'étreinte|Serrez-vous dans vos bras;Amenez les mains vers les omoplates;Ouvrez complètement et répétez
sh-open-hug|Ouvrir et serrer|Bras ouverts;Ramenez-les en étreinte;Alternez le bras du dessus
sh-arm-swings|Balancement des bras avant-arrière|Debout, bien droit;Balancez les bras d'avant en arrière;Doux et détendu
sh-roll-back|Cercles d'épaules vers l'arrière|Montez les épaules;Tournez lentement vers l'arrière;Descendez et faites une pause
sh-roll-forward|Cercles d'épaules vers l'avant|Montez les épaules;Tournez lentement vers l'avant;Descendez et relâchez
sh-cactus-overhead|Glissement cactus au-dessus de la tête|Bras en position de cactus;Faites glisser les bras au-dessus de la tête;Revenez lentement
sh-cactus-twist|Torsion cactus|Bras en position de cactus;Tournez doucement la poitrine;Coudes hauts
sh-chest-supported|Ouverture de la poitrine sur rouleau|Allongez-vous le long d'une serviette roulée;Bras grands ouverts;Respirez profondément
sh-prone-t|Élévation en T sur le ventre|Allongez-vous sur le ventre;Levez les bras sur les côtés;Rapprochez les omoplates
sh-superman|Superman doux|Allongez-vous sur le ventre, bras devant;Soulevez un peu bras et poitrine;Tenez 3 secondes
sh-bear-hold|Position de l'ours pour les épaules|À quatre pattes;Soulevez un peu les genoux;Gardez les épaules fermes
sh-plank-shift|Transfert de poids en planche|Planche sur les mains;Passez le poids d'un côté à l'autre;Gardez le corps allongé
sh-wrist-rock|Balancement du poignet à quatre pattes|À quatre pattes, doigts vers l'avant;Balancez-vous doucement d'avant en arrière;Épaules détendues
sh-lat-stretch|Étirement des dorsaux au mur|Mains sur le mur, hanches en arrière;Enfoncez la poitrine;Sentez le côté du dos
sh-lat-child|Posture de l'enfant pour les dorsaux|Posture de l'enfant, une main croisée;Asseyez-vous vers les talons;Respirez vers le flanc
sh-neck-shoulder|Étirement épaule baissée|Tenez le bord du siège;Inclinez la tête à l'opposé;Laissez tomber l'épaule
sh-wall-lean|Ouverture d'épaule appuyée au mur|Bras tendu sur le mur;Tournez la poitrine pour vous éloigner;Gardez l'épaule basse
sh-bicep-wall|Étirement du biceps au mur|Paume à plat sur le mur, pouce vers le bas;Tournez doucement pour vous éloigner;Coude tendu
sh-forearm-wall|Glissement au mur à un bras|Un avant-bras sur le mur;Glissez doucement vers le haut;Redescendez avec contrôle
sh-hang|Suspension passive|Tenez une barre à deux mains;Laissez le corps pendre;Respirez et relâchez les épaules
sh-door-hang|Suspension inclinée à l'encadrement|Tenez l'encadrement à hauteur de la tête;Penchez-vous doucement en arrière;Laissez les bras s'allonger
sh-breath-expand|Respiration d'expansion de la poitrine|Bras ouverts;Inspirez et ouvrez la poitrine;Expirez et serrez-vous dans vos bras
sh-diag-reach|Allonge diagonale|Étirez vers le haut et en travers du corps;Regardez la main;Allez loin
sh-thumb-down|Allonge pouce vers le bas|Bras tendu, pouce vers le bas;Croisez un peu;Restez détendu
sh-snow-angel|Anges de neige au sol|Allongez-vous sur le dos;Faites glisser les bras sur le sol;Au-dessus de la tête et retour vers le bas
sh-supine-reach|Allonge au-dessus de la tête allongé|Allongez-vous sur le dos, bras en haut;Descendez les bras au-dessus de la tête;Côtes vers le bas
bk-cat-cow-slow|Chat-vache lent|À quatre pattes;Arrondissez la colonne, menton baissé;Cambrez doucement, poitrine en avant
bk-cat-hold|Chat tenu|À quatre pattes;Arrondissez vers le haut et tenez;Respirez vers le haut du dos
bk-cow-hold|Vache tenue|À quatre pattes;Soulevez la poitrine et le coccyx;Tenez, cou long
bk-thread-needle|Enfiler l'aiguille ouvert|À quatre pattes;Glissez un bras dessous puis étirez-le vers le haut;Suivez la main du regard
bk-sphinx|Posture du sphinx|Allongez-vous sur le ventre, avant-bras au sol;Soulevez la poitrine;Le bassin reste au sol
bk-cobra-low|Cobra bas|Allongez-vous sur le ventre, mains près des côtes;Poussez un peu vers le haut;Redescendez lentement
bk-prone-prop|Appui sur les coudes sur le ventre|Allongez-vous sur le ventre;Appuyez-vous sur les coudes;Relâchez le bas du dos
bk-child-wide|Posture de l'enfant genoux écartés|Genoux écartés, orteils joints;Asseyez-vous en arrière;Bras longs devant
bk-child-side|Posture de l'enfant avec pas latéral|Commencez en posture de l'enfant;Avancez les deux mains vers un côté;Respirez vers le côté allongé
bk-rock-back|Balancement vers les talons|À quatre pattes;Asseyez-vous vers les talons;Revenez lentement vers l'avant
bk-knee-hug-single|Étreinte d'un genou|Allongez-vous sur le dos;Serrez un genou;L'autre jambe tendue
bk-knee-rock|Balancement en serrant les genoux|Serrez les deux genoux;Balancez-vous d'un côté à l'autre;Massez le dos
bk-knee-circles|Cercles de genoux allongé|Serrez les deux genoux;Dessinez des cercles lents;Changez de sens
bk-twist-supine-low|Torsion basse allongée|Genoux pliés, pieds à plat;Abaissez les deux genoux d'un côté;Les épaules restent au sol
bk-twist-cross|Torsion allongée jambes croisées|Croisez un genou sur l'autre;Laissez-les tomber d'un côté;Bras en T
bk-twist-straight|Torsion jambe tendue|Une jambe tendue au sol;L'autre genou traverse le corps;Bras ouverts
bk-twist-chair|Torsion sur la chaise|Asseyez-vous droit et tenez le dossier;Tournez doucement;Gardez les hanches face à l'avant
bk-twist-seated-floor|Torsion facile assise au sol|Asseyez-vous jambes croisées;Une main derrière, l'autre sur le genou;Tournez et allongez la colonne
bk-twist-standing|Torsion du buste debout|Pieds à la largeur des hanches;Tournez le buste, bras relâchés;Pivotez sur les pieds
bk-side-bend-seated|Inclinaison latérale assise|Asseyez-vous droit, un bras au-dessus de la tête;Penchez-vous du côté opposé;Gardez les deux ischions au sol
bk-side-bend-stand|Inclinaison latérale debout|Tendez un bras vers le haut;Penchez-vous sur le côté;Restez dans un seul plan
bk-banana|Étirement de la banane|Allongez-vous sur le dos, bras au-dessus de la tête;Déplacez pieds et tête d'un côté;Sentez la longue courbe
bk-forward-chair|Flexion avant sur la chaise|Asseyez-vous, pieds écartés;Penchez-vous entre les genoux;Laissez tomber la tête
bk-roll-down|Déroulé vertébral debout|Tenez-vous droit;Descendez vertèbre après vertèbre;Remontez lentement
bk-hinge-wall|Charnière de hanche au mur|Placez-vous à un pas du mur;Reculez les hanches jusqu'à le toucher;Gardez la colonne longue
bk-bridge-hold|Pont tenu|Allongez-vous sur le dos, genoux pliés;Soulevez les hanches;Tenez et serrez les fessiers
bk-bridge-march|Marche dans le pont|Tenez un pont;Levez un pied à la fois;Gardez les hanches à niveau
bk-bird-dog-hold|Oiseau-chien tenu|Tendez le bras et la jambe opposés;Tenez 8 secondes;Le dos reste droit
bk-bird-dog-crunch|Oiseau-chien avec rapprochement|Tendez bras et jambe;Amenez le coude au genou;Tendez à nouveau
bk-dead-bug|Insecte mort|Allongez-vous sur le dos, bras et genoux en l'air;Descendez le bras et la jambe opposés;Le dos reste droit
bk-curl-hold|Relevé de buste tenu|Mains sous le bas du dos;Soulevez un peu la tête et les épaules;Tenez 8 secondes
bk-pelvic-clock|Horloge pelvienne|Allongez-vous, genoux pliés;Inclinez le bassin vers 12 h puis vers 6 h;Ensuite d'un côté à l'autre
bk-pelvic-tilt-stand|Bascule du bassin debout|Placez-vous dos au mur;Collez le bas du dos au mur;Relâchez doucement
bk-wall-lean|Posture droite au mur|Talons, hanches et épaules contre le mur;Laissez la tête suivre;Respirez bien droit
bk-open-book-side|Rotation du livre ouvert|Allongez-vous sur le côté, genoux pliés;Ouvrez le bras du haut vers l'arrière;Les yeux suivent la main
bk-windshield|Essuie-glace|Allongez-vous, genoux pliés, pieds écartés;Abaissez les deux genoux d'un côté à l'autre;Bougez lentement
bk-lumbar-flex|Étirement en flexion lombaire|Allongez-vous sur le dos;Amenez doucement les genoux vers la poitrine;Tenez et respirez
bk-happy-rock|Balancement du bébé heureux|Attrapez les pieds;Balancez-vous doucement d'un côté à l'autre;Laissez le dos s'assouplir
bk-thoracic-roll|Rouleau de serviette thoracique|Allongez-vous sur une serviette roulée sous le haut du dos;Bras ouverts;Respirez profondément
bk-chair-ext|Extension du dos sur la chaise|Mains derrière la tête;Penchez-vous sur le dossier;Soulevez la poitrine
bk-upper-open|Ouverture du haut du dos|Mains derrière la tête;Coudes ouverts;Cambrez doucement
bk-hug-round|Arrondi du haut du dos|Serrez-vous dans vos bras;Arrondissez le haut du dos;Respirez vers les omoplates
bk-quadruped-rock|Balancement des hanches à quatre pattes|À quatre pattes;Balancez les hanches vers les talons;Gardez la colonne longue
bk-childs-hold-long|Posture de l'enfant longue|Descendez en posture de l'enfant;Posez le front au sol;Respirez pendant une minute entière
bk-side-lying-lift|Relevé du buste sur le côté|Allongez-vous sur le côté, coude sous l'épaule;Soulevez un peu les hanches;Tenez 3 secondes
bk-hollow-easy|Activation douce du centre|Allongez-vous, genoux pliés;Activez doucement les abdominaux;Respirez en tenant
bk-sit-tall|Remise à zéro assis droit|Asseyez-vous au bord de la chaise;Allongez la colonne;Respirez vers les côtes
bk-spine-wave|Vague de la colonne assis|Asseyez-vous droit;Passez du chat à la vache;Bougez avec la respiration
hp-fig4-wall|Figure 4 au mur|Allongez-vous, pieds sur le mur;Croisez une cheville sur le genou;Faites glisser le pied vers le bas pour approfondir
hp-fig4-stand|Figure 4 debout|Tenez un appui;Croisez la cheville sur le genou;Asseyez-vous en arrière en demi-squat
hp-thread-needle|Enfiler l'aiguille de la hanche|Allongez-vous, cheville sur le genou;Rapprochez la cuisse de vous;Gardez la tête au sol
hp-pigeon-lying|Pigeon allongé|Allongez-vous sur le dos;Pliez un genou en le croisant;Serrez la cuisse
hp-pigeon-fold|Pigeon avec flexion|Depuis le pigeon, penchez-vous en avant;Reposez-vous sur les avant-bras;Respirez vers la hanche
hp-lizard|Fente du lézard|Fente profonde, mains à l'intérieur du pied;Abaissez les hanches;Poussez le genou vers l'extérieur
hp-low-lunge-twist|Torsion en fente basse|Fente basse;Tournez vers le genou avant;Levez le bras du haut
hp-lunge-reach|Fente bras en l'air|Fente basse;Levez les deux bras;Rentrez le bassin
hp-hip-flexor-couch|Étirement du canapé|Pied arrière sur un canapé ou un mur;Pied avant devant;Redressez le buste
hp-hip-flexor-chair|Fléchisseur de hanche sur la chaise|Asseyez-vous au bord de la chaise;Laissez une jambe pendre vers l'arrière;Asseyez-vous droit
hp-hip-flexor-bed|Fléchisseur de hanche au bord du lit|Allongez-vous au bord du lit;Serrez un genou;Laissez pendre l'autre jambe
hp-kneeling-slide|Glissement de hanche à genoux|Un demi-genou au sol;Amenez les hanches vers l'avant;Tenez et respirez
hp-90-90-switch|Changements 90/90|Asseyez-vous en 90/90;Tournez les genoux de l'autre côté;Bougez en douceur
hp-90-90-lean|Penché en avant en 90/90|Asseyez-vous en 90/90;Penchez-vous sur le tibia avant;Colonne longue
hp-butterfly-active|Battement de papillon|Plantes des pieds jointes;Battez doucement des genoux;Asseyez-vous droit
hp-butterfly-fold|Flexion du papillon|Plantes des pieds jointes;Penchez-vous en avant;Laissez tomber la tête
hp-reclined-butterfly|Papillon allongé|Allongez-vous, plantes des pieds jointes;Laissez les genoux s'ouvrir;Respirez lentement
hp-frog-forearms|Grenouille sur les avant-bras|Genoux écartés à quatre pattes;Descendez sur les avant-bras;Reculez doucement les hanches
hp-happy-hold|Bébé heureux tenu|Attrapez les pieds;Genoux vers les aisselles;Relâchez le bas du dos
hp-deep-squat-hold|Squat profond tenu|Pieds écartés, pointes vers l'extérieur;Descendez en squat profond;Poussez les coudes contre les genoux
hp-squat-rock|Balancement latéral en squat|Squat profond;Passez le poids d'un côté à l'autre;Talons au sol
hp-squat-support|Squat avec appui|Tenez l'encadrement d'une porte;Descendez en squat;Poitrine haute
hp-hip-circles-stand|Cercles de hanche debout|Tenez un appui;Dessinez de grands cercles avec le genou;Changez de sens
hp-fire-hydrant|Bouche d'incendie|À quatre pattes;Levez un genou sur le côté;Redescendez lentement
hp-donkey|Coup de pied d'âne|À quatre pattes;Poussez un talon vers le ciel;Gardez les hanches à niveau
hp-clamshell-hold|Coquillage tenu|Sur le côté, genoux pliés;Ouvrez le genou du haut;Tenez 3 secondes
hp-side-leg-raise|Élévation latérale de jambe|Allongez-vous sur le côté;Levez la jambe du haut;Redescendez lentement
hp-glute-bridge-single|Pont à une jambe|Position du pont;Tendez une jambe;Gardez les hanches à niveau
hp-glute-squeeze|Serrer les fessiers|Allongé ou debout;Serrez les fessiers pendant 5 secondes;Relâchez complètement
hp-hip-abduct-stand|Balancement latéral de jambe debout|Tenez un appui;Balancez une jambe sur le côté;Contrôlez le retour
hp-hip-swing-front|Balancement de jambe avant-arrière|Tenez un appui;Balancez la jambe d'avant en arrière;Restez droit
hp-adductor-rock|Balancement arrière pour les adducteurs|À quatre pattes, une jambe sur le côté;Reculez les hanches;Gardez la colonne longue
hp-side-lunge-slow|Fente latérale lente|Pieds écartés;Descendez d'un côté;Gardez l'autre jambe allongée
hp-cossack|Squat cosaque|Pieds écartés;Passez en squat latéral profond;Le talon reste au sol
hp-seated-fig4-hinge|Flexion figure 4 assise|Asseyez-vous droit, cheville sur le genou;Penchez-vous en avant;Colonne longue
hp-seated-pigeon|Pigeon sur la chaise|Cheville croisée sur le genou;Poussez doucement le genou vers l'extérieur;Penchez-vous en avant
hp-knee-to-chest-stand|Étreinte du genou debout|Tenez un appui;Serrez un genou vers le haut;Restez droit
hp-hip-opener-flow|Flux d'ouverture des hanches|Fente puis lézard;Passez au demi-grand écart;Répétez de l'autre côté
hp-psoas-lying|Étirement du psoas allongé|Allongez-vous sur le dos;Serrez un genou;Poussez l'autre cuisse vers le bas
hp-it-band|Étirement de la bandelette ilio-tibiale|Croisez une jambe derrière;Penchez-vous sur le côté;Tenez et respirez
hp-tfl-wall|Inclinaison de hanche au mur|De côté par rapport au mur;Poussez la hanche vers le mur;Gardez la jambe tendue
hp-groin-kneel|Étirement de l'aine à genoux|À genoux, une jambe sur le côté;Asseyez-vous en arrière;Gardez le pied à plat
hp-pelvic-lift-wall|Élévation du bassin jambes au mur|Jambes en l'air contre le mur;Soulevez un peu les hanches;Redescendez lentement
hp-wall-straddle|Ouverture au mur|Allongez-vous, jambes en l'air contre le mur;Laissez-les s'ouvrir largement;Respirez lentement
hp-happy-rock|Balancement latéral du bébé heureux|Attrapez les pieds;Balancez-vous d'un côté à l'autre;Respirez lentement
hp-hip-hinge-reach|Charnière de hanche avec allonge|Pieds à la largeur des hanches;Penchez-vous et allez vers l'avant;Serrez les fessiers pour revenir
hp-spine-hip-wave|Vague hanche et colonne|Tenez-vous droit;Balancez le bassin d'avant en arrière;Laissez la colonne suivre
hp-lying-leg-circle|Cercles de jambe allongé|Allongez-vous sur le dos;Levez une jambe;Dessinez de petits cercles
hm-towel-lying|Ischio-jambiers avec serviette allongé|Allongez-vous, serviette autour du pied;Montez la jambe, genou souple;Tirez doucement
hm-doorframe|Ischio-jambiers dans l'encadrement de porte|Allongez-vous, une jambe levée contre l'encadrement;L'autre jambe dans la porte;Respirez
hm-chair-fold|Étirement des ischios sur la chaise|Talon sur une chaise, jambe tendue;Penchez-vous en avant;Colonne longue
hm-standing-heel|Ischios avec talon surélevé|Posez un talon devant sur une marche;Penchez-vous depuis la hanche;Dos droit
hm-half-split-fold|Flexion en demi-grand écart|Demi-grand écart;Penchez-vous sur la jambe avant;Ramenez les orteils vers vous
hm-pyramid|Posture de la pyramide|Position courte, jambe avant tendue;Penchez-vous en avant;Mains sur des blocs ou au sol
hm-wide-fold-reach|Allonge en flexion écartée|Pieds écartés;Penchez-vous et attrapez les chevilles;Allongez la colonne
hm-wide-fold-twist|Torsion en flexion écartée|Flexion écartée, mains au sol;Levez un bras;Tournez la poitrine
hm-wide-fold-walk|Marche des mains en flexion écartée|Flexion écartée;Avancez les mains vers un côté;Puis vers l'autre
hm-ragdoll|Flexion poupée de chiffon|Tenez les coudes opposés;Laissez-vous tomber vers l'avant;Balancez-vous doucement
hm-forward-fold-bent|Flexion genoux pliés|Penchez-vous genoux pliés;Le ventre repose sur les cuisses;Tendez lentement les jambes
hm-fold-heel-lift|Balancement dans la flexion|Flexion avant;Passez le poids sur les talons;Puis sur les orteils
hm-seated-single|Allonge jambe tendue assis|Une jambe tendue;Penchez-vous vers le pied;Poitrine en avant
hm-seated-both|Flexion deux jambes assis|Jambes tendues;Penchez-vous depuis les hanches;Allez vers les tibias
hm-seated-strap|Flexion avec sangle assis|Sangle autour des pieds;Asseyez-vous droit;Penchez-vous, colonne longue
hm-seated-toe-pull|Tirer les orteils assis|Une jambe tendue, talon au sol;Tirez les orteils vers vous;Penchez-vous un peu en avant
hm-wall-legs|Ischios jambes au mur|Hanches près du mur;Jambes tendues vers le haut;Fléchissez les pieds
hm-wall-scoot|Étirement en se rapprochant du mur|Jambes en l'air contre le mur;Rapprochez-vous;Tenez un étirement doux
hm-scissor|Étirement en ciseaux allongé|Allongez-vous sur le dos;Montez une jambe et descendez l'autre;Alternez doucement
hm-active-leg-lift|Élévation active de jambe tendue|Allongez-vous sur le dos;Levez une jambe tendue;Redescendez lentement
hm-bridge-walkout|Pont avec marche des pieds|Position du pont;Marchez avec les pieds vers l'extérieur;Revenez vers l'intérieur
hm-heel-slide-bridge|Pont avec glissement des talons|Allongez-vous, genoux pliés;Faites glisser les talons vers l'extérieur en montant;Revenez lentement
hm-good-morning|Charnière « good morning »|Mains derrière la tête;Penchez-vous dos droit;Remontez en serrant les fessiers
hm-rdl-light|Soulevé de terre roumain léger|Genoux souples;Faites glisser les mains le long des cuisses;Remontez
hm-single-leg-hinge|Charnière sur une jambe|Appuyez-vous sur une jambe;Penchez-vous et reculez l'autre jambe;Restez à niveau
hm-nerve-floss|Mobilisation du nerf des ischios|Asseyez-vous droit;Tendez le genou en regardant vers le haut;Pliez le genou en regardant vers le bas
hm-calf-ham-wall|Mollets et ischios au mur|Talon au bord du mur;Penchez-vous en avant;Gardez la jambe tendue
hm-downdog-pedal|Pédalage en chien tête en bas|Chien tête en bas;Pliez un genou à la fois;Poussez l'autre talon vers le bas
hm-downdog-hold|Chien tête en bas tenu|Hanches hautes;Les talons cherchent le sol;Allongez la colonne
hm-runner-hamstring|Ischios du coureur|Genou arrière au sol, jambe avant tendue;Reculez les hanches;Orteils vers le haut
hm-standing-split-lite|Grand écart debout doux|Mains sur une chaise;Levez une jambe vers l'arrière;Gardez les hanches à niveau
hm-pigeon-ham|Fente avec balancement pour les ischios|Fente basse;Balancez-vous en arrière et tendez la jambe avant;Revenez
hm-seated-twist-ham|Torsion assise jambe tendue|Une jambe tendue;Croisez l'autre par-dessus;Tournez vers le genou plié
hm-calf-seated|Mollets et ischios assis|Asseyez-vous, jambe tendue;Passez une serviette autour du pied;Tirez doucement
hm-fold-sway|Balancement en flexion debout|Penchez-vous, genoux souples;Balancez-vous d'un côté à l'autre;Laissez tomber la tête
hm-diamond-fold|Flexion du diamant|Assis, plantes des pieds jointes;Penchez-vous en avant;Allez loin
hm-supported-fold|Flexion avant avec appui|Mains sur l'assise d'une chaise;Reculez les hanches;Colonne longue et plate
hm-crossed-fold|Flexion jambes croisées|Croisez une jambe devant;Penchez-vous en avant;Changez de jambe
hm-hand-to-toe|Main au pied allongé|Allongez-vous sur le dos;Attrapez le pied levé;Gardez la tête au sol
hm-cat-hamstring|Du chat à l'étirement des ischios|À quatre pattes, orteils repliés;Soulevez les hanches et tendez les jambes;Revenez
hm-posterior-chain|Flux de la chaîne postérieure|Flexion, pas en arrière vers le chien;Pédalez avec les talons;Avancez et remontez
hd-thumb-stretch|Étirement du pouce|Tenez doucement le pouce;Tirez-le vers l'arrière et l'extérieur;Tenez sans douleur
hd-thumb-opposition|Pouce vers le bout des doigts|Touchez chaque bout de doigt avec le pouce;Faites un O rond;Bougez lentement
hd-thumb-circles|Cercles du pouce|Main détendue;Dessinez de grands cercles avec le pouce;Changez de sens
hd-finger-lift|Élévation des doigts|Paume à plat sur une table;Levez un doigt à la fois;Redescendez doucement
hd-finger-spread-band|Écartement des doigts avec élastique|Élastique autour des doigts;Ouvrez contre l'élastique;Fermez lentement
hd-fist-open|Ouvrir et fermer le poing|Faites un poing léger;Ouvrez les doigts au maximum;Répétez lentement
hd-hook-fist|Poing en crochet|Doigts tendus;Pliez seulement les deux articulations du haut;Revenez à la position tendue
hd-tabletop|Main en table|Doigts tendus;Pliez aux articulations pour former une table;Revenez
hd-finger-walk|Marche des doigts|Paume vers le haut, main ouverte;Fermez les doigts en poing un à un;Rouvrez
hd-claw|Étirement de la griffe|Formez une griffe;Tenez 3 secondes;Ouvrez au maximum
hd-finger-pull|Étirement en tirant les doigts|Tirez chaque doigt doucement vers l'arrière;Tenez 5 secondes;Faites-le pour tous les doigts
hd-finger-curl|Étirement en fléchissant les doigts|Tenez les doigts avec l'autre main;Pliez-les doucement vers le bas;Tenez
hd-wrist-flex-seat|Fléchisseurs du poignet assis|Bras tendu sur la table, paume vers le haut;Poussez les doigts vers le bas;Tenez
hd-wrist-ext-seat|Extenseurs du poignet assis|Bras sur la table, paume vers le bas;Poussez le dos de la main vers le bas;Tenez
hd-wrist-side|Inclinaisons latérales du poignet|Avant-bras sur la table, main dans le vide;Inclinez vers le pouce;Puis vers l'auriculaire
hd-wrist-lift|Flexions de poignet légères|Avant-bras sur la table, paume vers le haut;Fléchissez le poignet vers le haut;Redescendez lentement
hd-reverse-curl|Flexions de poignet inversées|Avant-bras sur la table, paume vers le bas;Levez le dos de la main;Redescendez lentement
hd-hammer|Rotations avec marteau|Tenez un marteau léger ou une bouteille;Faites tourner l'avant-bras;Arrêtez où c'est confortable
hd-pronation|Pronation et supination|Coude le long du corps;Tournez la paume vers le haut puis vers le bas;Lent et doux
hd-grip-squeeze|Serrer une balle souple|Tenez une balle souple;Serrez doucement 3 secondes;Relâchez complètement
hd-putty|Pincement de pâte thérapeutique|Pressez la pâte avec le pouce et un doigt;Pincez doucement;Relâchez
hd-towel-wring|Essorer la serviette|Tenez une serviette à deux mains;Tordez comme pour l'essorer;Changez de sens
hd-prayer-stand|Étirement de la prière debout|Paumes jointes à hauteur de la poitrine;Descendez les mains;Gardez les paumes jointes
hd-reverse-prayer|Prière inversée des poignets|Dos des mains joints;Doigts vers le bas;Soulevez doucement les coudes
hd-table-press|Pression des paumes sur la table|Paumes sur la table, doigts vers vous;Penchez-vous doucement en arrière;Coudes tendus
hd-floor-press|Pression des paumes au sol|À quatre pattes, doigts vers l'arrière;Asseyez-vous lentement en arrière;Restez dans le confortable
hd-wrist-rock-floor|Balancement des poignets au sol|À quatre pattes;Balancez le poids d'avant en arrière;Faites-le doucement
hd-nerve-ulnar|Glissement du nerf ulnaire|Faites un O avec le pouce et l'index;Amenez la main au visage comme un masque;Relâchez
hd-nerve-radial|Glissement du nerf radial|Bras vers le bas, paume vers l'arrière, poignet plié;Inclinez doucement la tête à l'opposé;Arrêtez en cas de fourmillements
hd-nerve-median-neck|Glissement médian avec inclinaison de la tête|Bras vers l'extérieur, paume vers le haut;Inclinez la tête du même côté;Puis à l'opposé, lentement
hd-elbow-flex|Flexions du coude|Bras le long du corps;Pliez lentement le coude;Tendez-le complètement
hd-elbow-ext-stretch|Étirement d'extension du coude|Bras tendu, paume vers le haut;Appuyez doucement sur le coude;Tenez
hd-tennis-stretch|Étirement de l'épicondylite (tennis)|Bras tendu, poing, paume vers le bas;Pliez le poignet vers le bas;Tenez doucement
hd-golfer-stretch|Étirement de l'épitrochléite (golf)|Bras tendu, paume vers le haut;Tirez les doigts vers l'arrière;Tenez doucement
hd-eccentric-flex|Descente lente des fléchisseurs du poignet|Paume vers le haut, poids léger;Levez avec l'autre main;Redescendez en 3 secondes
hd-tyler-twist|Torsion avec barre flexible|Tenez une barre flexible;Tordez et étendez le poignet;Détordez lentement
hd-forearm-massage|Automassage de l'avant-bras|Pressez l'avant-bras;Allez du poignet au coude;Pression douce seulement
hd-palm-massage|Automassage de la paume|Appuyez le pouce dans la paume;Faites de petits cercles;Couvrez toute la paume
hd-warm-water|Mobilité dans l'eau tiède|Eau tiède, mains détendues;Ouvrez et fermez lentement;Reposez-vous entre les séries
hd-shake-out|Secouer les mains|Laissez tomber les bras;Secouez les mains sans tension;Respirez et relâchez
hd-desk-reset|Remise à zéro des mains au bureau|Étirement des fléchisseurs du poignet;Étirement des extenseurs;Ouverture des doigts
hd-typing-break|Flux pour pause de frappe|Bras devant, tournez les poignets;Faites un poing et ouvrez au maximum;Secouez
hd-phone-thumb|Étirement du pouce (téléphone)|Ouvrez bien la main;Tirez doucement le pouce vers l'arrière;Tenez 5 secondes
hd-mouse-reset|Remise à zéro de la main de souris|Secouez la main;Fléchissez et étendez le poignet;Ouvrez les doigts
hd-grip-release|Serrer et relâcher|Serrez fort le poing 3 secondes;Ouvrez complètement;Secouez
hd-arm-lift-glide|Glissement nerveux bras levé|Bras sur le côté;Poignet vers le haut et vers le bas;Rythme lent
hd-pinch-lift|Élévation en pince|Pincez un petit objet;Soulevez-le;Reposez-le lentement
hd-coin-flip|Dextérité : retourner une pièce|Tenez une pièce;Retournez-la avec les doigts;Lent et contrôlé
hd-wall-palm|Étirement de la paume au mur|Paume à plat sur le mur, doigts vers le bas;Tournez le corps pour vous éloigner;Tenez
hd-shoulder-hand|Flux de l'épaule aux doigts|Tournez les épaules;Tournez les poignets;Ouvrez les doigts
lg-calf-step|Mollets sur la marche|Avant du pied sur une marche;Descendez doucement le talon;Tenez la rampe
lg-calf-dog|Mollets en chien tête en bas|Chien tête en bas;Poussez un talon vers le bas;Changez de pied
lg-calf-towel|Mollets avec serviette assis|Asseyez-vous, jambe tendue;Serviette autour de la plante du pied;Tirez doucement
lg-soleus-seated|Étirement du soléaire assis|Asseyez-vous, pied à plat;Faites glisser le genou vers l'avant;Le talon reste au sol
lg-calf-raise-both|Montée sur les pointes à deux pieds|Tenez un appui;Montez sur la pointe des pieds;Redescendez lentement
lg-calf-raise-single|Montée sur la pointe d'un pied|Tenez un appui;Montez sur un pied;Redescendez en 3 secondes
lg-calf-seated-raise|Montée des talons assis|Asseyez-vous, pieds à plat;Levez les talons;Redescendez lentement
lg-toe-raise|Élévation des orteils|Debout, talons au sol;Levez les orteils;Redescendez lentement
lg-heel-walk|Marche sur les talons|Marchez, orteils levés;Petits pas;Restez droit
lg-toe-walk|Marche sur la pointe des pieds|Montez sur la pointe des pieds;Marchez lentement;Restez droit
lg-ankle-alphabet|Alphabet avec la cheville|Asseyez-vous et levez un pied;Tracez des lettres avec les orteils;Bougez depuis la cheville
lg-ankle-pump|Pompage de la cheville|Allongé ou assis;Tendez et fléchissez le pied;Parcourez toute l'amplitude
lg-ankle-band-in|Inversion de la cheville avec élastique|Asseyez-vous, élastique autour du pied;Tournez la plante vers l'intérieur;Revenez lentement
lg-ankle-band-out|Éversion de la cheville avec élastique|Asseyez-vous, élastique autour du pied;Tournez la plante vers l'extérieur;Revenez lentement
lg-ankle-knee-wall|Cheville : genou vers le mur|Pied à la largeur d'une main du mur;Poussez le genou vers le mur;Le talon reste au sol
lg-single-leg-balance|Équilibre sur une jambe|Appuyez-vous sur un pied;Regard devant;Tenez fermement
lg-balance-eyes-closed|Équilibre yeux fermés|Près d'un mur par sécurité;Appuyez-vous sur un pied;Fermez les yeux un instant
lg-tandem-stand|Position en tandem|Un pied devant l'autre;Restez droit;Tenez fermement
lg-foot-short|Pied court|Asseyez-vous, pied à plat;Rapprochez l'avant du pied du talon;Soulevez un peu la voûte
lg-toe-spread|Écartement des orteils|Asseyez-vous, pied à plat;Écartez les orteils au maximum;Tenez 3 secondes
lg-big-toe-lift|Élévation du gros orteil|Asseyez-vous, pied à plat;Levez seulement le gros orteil;Redescendez lentement
lg-marble-pickup|Ramasser des billes|Asseyez-vous, des billes au sol;Prenez-en une avec les orteils;Déposez-la dans un verre
lg-toe-yoga|Yoga des orteils|Levez le gros orteil et appuyez les autres;Inversez;Bougez lentement
lg-plantar-wall|Étirement plantaire au mur|Orteils relevés contre le mur, talon au sol;Penchez-vous doucement en avant;Tenez
lg-plantar-kneel|Étirement des orteils à genoux|À genoux, orteils repliés;Asseyez-vous doucement en arrière;Arrêtez si ça fait mal
lg-arch-roll|Rouler la voûte plantaire sur une balle|Balle sous la voûte;Roulez lentement;Pression douce
lg-bottle-roll|Rouler une bouteille congelée|Asseyez-vous, une bouteille sous le pied;Roulez du talon aux orteils;Appuyez doucement
lg-sole-massage|Automassage de la plante du pied|Asseyez-vous, pied sur le genou;Les pouces pressent la plante;Allez du talon aux orteils
lg-shin-stretch|Étirement du tibia|À genoux, cou-de-pied vers le bas;Asseyez-vous doucement en arrière;Restez dans le confortable
lg-tib-wall|Étirement du tibial au mur|Placez-vous à un pas du mur;Pointe du pied au sol derrière vous;Appuyez doucement
lg-knee-extension|Extension du genou assis|Asseyez-vous droit;Tendez un genou;Tenez 3 secondes
lg-knee-flex-heel|Glissement du talon assis|Asseyez-vous droit;Faites glisser le talon vers l'arrière sous la chaise;Revenez
lg-terminal-ext|Extension terminale du genou|Élastique derrière le genou;Tendez le genou;Serrez la cuisse
lg-mini-squat|Mini squat|Tenez un appui;Pliez un peu les genoux;Redressez-vous
lg-step-up|Montée sur marche basse|Tenez la rampe;Montez avec un pied;Redescendez lentement
lg-step-down|Descente lente de marche|Placez-vous sur une marche basse;Descendez lentement l'autre talon;Touchez et remontez
lg-quad-set|Contraction du quadriceps|Assis ou allongé, jambe tendue;Contractez la cuisse;Tenez 5 secondes
lg-slr-side|Élévation de jambe sur le côté|Allongez-vous sur le côté;Levez la jambe du haut;Redescendez lentement
lg-slr-prone|Élévation de jambe sur le ventre|Allongez-vous sur le ventre;Levez une jambe tendue;Redescendez lentement
lg-hamstring-curl-lie|Talon vers la fesse sur le ventre|Allongez-vous sur le ventre;Pliez le genou, talon vers la fesse;Redescendez lentement
lg-quad-stand|Étirement facile du quadriceps|Tenez un appui;Talon vers la fesse;Genoux joints
lg-quad-lie|Quadriceps sur le côté|Allongez-vous sur le côté;Amenez le talon vers la fesse;Les hanches restent empilées
lg-wall-slide-knee|Squat glissé contre le mur|Dos contre le mur;Descendez un peu;Remontez
lg-bridge-knee|Pont pour les genoux|Allongez-vous, genoux pliés;Soulevez les hanches;Redescendez lentement
lg-patella-glide|Glissement de la rotule|Asseyez-vous, jambe tendue et détendue;Déplacez doucement la rotule de côté à côté;Toucher léger
lg-foam-calf|Rouleau pour les mollets|Roulez sous le mollet;Bougez lentement;Faites une pause sur les points sensibles
lg-leg-swing-walk|Échauffement doux en marchant|Marchez lentement;Levez un peu les genoux;Balancez les bras
lg-ankle-rock-stand|Balancement des chevilles debout|Tenez-vous droit;Balancez-vous des talons aux orteils;Avec contrôle
lg-circle-knee|Cercles des genoux debout|Pieds joints, mains sur les genoux;Faites de petits cercles;Changez de sens
lg-leg-routine|Flux jambes et pieds|Étirement des mollets;Cercles de cheville;Écartement des orteils
fl-wake-up|Flux de réveil|Étirez-vous vers le haut;Penchez-vous en avant;Remontez lentement
fl-sun-lite|Salutation au soleil facile|Étirez-vous vers le haut;Flexion;Pas en arrière vers le chien;Revenez
fl-cat-cow-child|Du chat-vache à l'enfant|Chat-vache 5 fois;Asseyez-vous en arrière en posture de l'enfant;Respirez
fl-dog-cobra|Du chien au cobra|Chien tête en bas;Descendez au sol;Montez en cobra
fl-lunge-twist-flow|Flux fente et torsion|Fente basse;Tournez en vous ouvrant;Revenez
fl-wgs-short|Meilleur étirement, version courte|Fente, coude vers le bas;Tournez et étirez vers le haut;Changez
fl-squat-reach|Du squat à l'allonge|Squat profond;Levez-vous et étirez-vous vers le haut;Répétez
fl-fold-roll|Flexion et remontée|Laissez-vous pendre vers l'avant;Remontez vertèbre après vertèbre;Respirez
fl-side-reach-flow|Flux d'allonge latérale|Étirez-vous vers le haut;Penchez-vous sur le côté;Changez
fl-arm-swing|Balancement des bras|Croisez les bras devant la poitrine;Ouvrez-les complètement;Faites-le doucement
fl-hip-shoulder|Hanches et épaules|Cercles d'épaules;Cercles de hanche;Inclinaisons du cou
fl-office-reset|Remise à zéro au bureau|Torsion assise;Inclinaison du cou;Étirement du poignet
fl-desk-break|Pause au bureau|Levez-vous et étirez-vous;Ouverture de la poitrine;Cercles d'épaules
fl-evening-wind|Détente du soir|Posture de l'enfant;Torsion allongée;Jambes au mur
fl-bed-stretch|Étirement au lit|Étirez-vous au-dessus de la tête, allongé;Étreinte du genou;Torsion douce
fl-bed-twist|Torsion au lit|Genoux pliés;Abaissez les deux genoux d'un côté;Changez
fl-morning-spine|Colonne du matin|Chat-vache;Enfiler l'aiguille;Posture de l'enfant
fl-post-run|Flux après la course|Étirement du quadriceps;Étirement du mollet;Flexion des ischios
fl-post-gym|Flux après la salle|Étirement de la poitrine;Fléchisseur de hanche;Ischio-jambiers
fl-post-walk|Flux après la marche|Mollets;Quadriceps;Fléchisseur de hanche
fl-long-drive|Après un long trajet en voiture|Fente pour le fléchisseur de hanche;Extension du dos;Rotations du cou
fl-flight-reset|Remise à zéro après le vol|Cercles de cheville;Torsion assise;Flexion debout
fl-standing-flow|Flux complet debout|Étirez-vous;Inclinaison latérale;Flexion;Squat
fl-floor-flow|Flux complet au sol|Étreinte du genou;Torsion;Pont;Enfant
fl-pigeon-twist-flow|Du pigeon à la torsion|Pigeon;Soulevez la poitrine;Tournez doucement
fl-dog-lunge|Du chien à la fente|Chien tête en bas;Faites un pas en avant avec un pied;Installez-vous dans la fente
fl-frog-child|De la grenouille à l'enfant|Posture de la grenouille;Asseyez-vous en arrière;Reposez-vous en posture de l'enfant
fl-bridge-twist|Pont et torsion|Montez en pont;Redescendez;Laissez tomber les genoux d'un côté
fl-happy-twist|Du bébé heureux à la torsion|Bébé heureux;Relâchez les jambes;Tournez d'un côté
fl-open-book-flow|Flux du livre ouvert|Sur le côté;Ouvrez le bras du haut vers l'arrière;Revenez
fl-wall-flow|Flux au mur|Anges au mur;Ouverture de la poitrine;Jambes au mur
fl-chair-flow|Flux complet sur la chaise|Chat-vache assis;Torsion;Figure 4;Flexion
fl-balance-flow|Flux d'équilibre|Appuyez-vous sur un pied;Penchez-vous depuis la hanche;Allongez
fl-core-stretch|Étirement du centre|Cobra;Soulevez la poitrine;Relâchez l'abdomen
fl-sphinx|Sphinx tenu|Allongez-vous sur le ventre;Reposez-vous sur les avant-bras;Respirez
fl-deep-breath|Respiration abdominale profonde|Allongez-vous;Respirez vers le ventre;Expiration lente
fl-box-breath|Respiration carrée|Inspirez 4;Retenez 4;Expirez 4;Retenez 4
fl-body-scan|Repos avec scan corporel|Allongez-vous immobile;Détendez chaque partie du corps;Respirez lentement
fl-legs-wall-rest|Repos jambes en l'air|Jambes en l'air contre le mur;Bras ouverts;Respirez
fl-child-long|Posture de l'enfant longue|Genoux écartés;Bras devant;Reposez-vous
fl-seated-flow|Flux assis au sol|Papillon;Flexion;Torsion
fl-neck-shoulder-quick|Cou et épaules express|Inclinaison du cou;Cercles d'épaules;Ouverture de la poitrine
fl-back-quick|Soulagement express du dos|Étreinte du genou;Torsion;Chat-vache
fl-hip-quick|Libération express des hanches|Figure 4;Papillon;Fente
fl-leg-quick|Libération express des jambes|Mollets;Quadriceps;Ischio-jambiers
fl-mobility-5|Mobilité en 5 minutes|Cercles articulaires;Squat;Allonge et flexion
fl-mobility-10|Mobilité en 10 minutes|Hanches;Colonne;Épaules en séquence
fl-full-stretch|Étirement de la tête aux pieds|Cou;Épaules;Dos;Hanches;Jambes
fl-kids-play|Étirement ludique|Étirez-vous comme un arbre;Penchez-vous comme une poupée de chiffon;Accroupissez-vous comme une grenouille
fl-senior-gentle|Flux doux assis|Élévation des bras assis;Torsion douce;Cercles de cheville
hs-standing-toe-reach|Atteindre les pieds debout|Tenez-vous, pieds à la largeur des hanches;Penchez-vous, genou souple;Tenez et respirez, sans rebond
hs-chair-fold|Flexion des ischios sur la chaise|Asseyez-vous au bord d'une chaise;Tendez une jambe, talon au sol;Penchez-vous, colonne longue
hs-doorway-leg|Élévation de jambe dans l'encadrement|Allongez-vous près d'une porte;Posez un talon sur l'encadrement;Laissez la jambe se détendre et tenez
hs-towel-lift|Élévation de jambe avec serviette|Allongez-vous, serviette autour du pied;Levez doucement la jambe;Tenez et détendez l'autre jambe
hs-bent-knee-fold|Flexion genoux pliés|Debout, genoux un peu pliés;Penchez-vous et laissez pendre;Tendez peu à peu
hs-step-stretch|Étirement des ischios sur marche basse|Posez un talon sur une marche basse;Gardez la jambe tendue;Penchez-vous en avant depuis les hanches
hs-wall-slide|Glissement des jambes au mur|Allongez-vous, jambes en l'air contre le mur;Écartez un peu les pieds;Respirez et laissez l'arrière des jambes s'assouplir
hs-sit-wide-fold|Flexion écartée assis|Asseyez-vous jambes écartées;Avancez les mains;Restez là où c'est confortable
hs-dynamic-sweep|Balancements doux de jambe|Tenez un mur pour l'appui;Balancez une jambe d'avant en arrière;Petit et doux
bk-wall-roll-down|Déroulé au mur|Debout, dos près d'un mur;Rentrez le menton et descendez lentement;Remontez vertèbre après vertèbre
bk-seated-cat-cow|Chat-vache assis|Asseyez-vous droit, mains sur les genoux;Cambrez le dos et regardez vers le haut;Arrondissez le dos et regardez vers le bas
bk-knee-sway|Balancement des genoux|Allongez-vous sur le dos, genoux pliés;Laissez les deux genoux basculer d'un côté;Puis de l'autre côté lentement
bk-childs-side-reach|Posture de l'enfant avec allonge latérale|Commencez en posture de l'enfant;Avancez les deux mains vers un côté;Respirez vers les côtes opposées
bk-prone-elbow-rock|Balancement sur les avant-bras sur le ventre|Allongez-vous sur le ventre, appuyé sur les avant-bras;Balancez-vous très doucement d'avant en arrière;Cou long et respirez
bk-standing-side-bend|Inclinaison latérale debout|Debout, pieds à la largeur des hanches;Tendez un bras au-dessus de la tête;Penchez-vous doucement sur le côté
bk-reclined-twist-hug|Torsion et étreinte allongé|Allongez-vous sur le dos;Amenez un genou en travers du corps;Tenez doucement le genou et respirez
hp-low-lunge-reach|Allonge en fente basse|Faites un pas en fente basse;Tendez les bras au-dessus de la tête;Enfoncez doucement les hanches vers l'avant
hp-seated-fig4-chair|Figure 4 sur la chaise|Asseyez-vous droit sur une chaise;Croisez la cheville sur le genou opposé;Penchez-vous en avant jusqu'à sentir l'étirement
hp-windshield-wipers|Essuie-glace de hanche|Allongez-vous, genoux pliés, pieds écartés;Abaissez les deux genoux d'un côté;Passez-les lentement de l'autre côté
hp-butterfly-pulse|Inclinaison du papillon|Asseyez-vous, plantes des pieds jointes;Tenez les pieds;Penchez-vous en avant, colonne longue
hp-lying-fig4|Figure 4 allongé|Allongez-vous, genoux pliés;Croisez une cheville sur l'autre genou;Rapprochez les jambes de vous
hp-frog-rock|Balancement de la grenouille|Mettez-vous à quatre pattes;Écartez les genoux;Reculez lentement les hanches
hp-ninety-ninety-switch|Changement de hanche 90-90|Asseyez-vous, les deux genoux pliés à 90 degrés;Tournez les genoux de l'autre côté;Gardez la colonne droite pendant le changement
nk-chin-tuck-wall|Rétraction du menton au mur|Placez-vous, tête près d'un mur;Faites glisser doucement le menton vers l'arrière;Tenez et relâchez
nk-half-circles|Demi-cercles du cou|Asseyez-vous droit;Amenez l'oreille vers l'épaule puis le menton vers la poitrine;Continuez lentement vers l'autre oreille
nk-look-over-shoulder|Regarder par-dessus l'épaule|Asseyez-vous droit;Tournez la tête pour regarder derrière vous;Tenez doucement, épaules à niveau
nk-shoulder-drop-tilt|Inclinaison épaule baissée|Asseyez-vous droit;Laissez une main descendre vers le sol;Inclinez la tête du côté opposé
nk-upper-trap-hand|Étirement du trapèze avec l'aide de la main|Asseyez-vous droit;Posez légèrement une main sur la tête;Laissez le poids de la main faciliter l'inclinaison
nk-scalene-breathing|Étirement des scalènes avec respiration|Asseyez-vous droit;Inclinez un peu la tête à l'écart d'un côté;Respirez lentement vers le haut de la poitrine
hd-prayer-wrist-press|Pression des poignets en prière|Joignez les paumes à hauteur de la poitrine;Descendez lentement les mains;Tenez quand vous sentez l'étirement
hd-reverse-prayer-gentle|Prière inversée des poignets|Joignez le dos des mains;Doigts vers le bas;Soulevez doucement les coudes
hd-desk-finger-press|Pression des doigts sur le bureau|Posez le bout des doigts sur le bureau;Appuyez doucement et écartez les doigts;Relâchez et répétez
hd-thumb-tuck-fist|Poing avec le pouce à l'intérieur|Rentrez le pouce dans un poing léger;Inclinez doucement le poignet vers l'auriculaire;Relâchez et secouez
hd-wrist-figure-eight|Huit avec les poignets|Entrelacez les mains;Dessinez de lents huit;Gardez les coudes détendus
hd-forearm-table-stretch|Étirement de l'avant-bras sur la table|Posez la paume sur une table, doigts vers l'arrière;Tendez doucement le coude;Penchez-vous un peu vers l'étirement
lg-toe-raise-lower|Monter et descendre les orteils|Asseyez-vous, pieds à plat;Levez seulement les orteils, les talons restent au sol;Redescendez lentement et répétez
lg-seated-calf-pull|Tirage du mollet assis|Asseyez-vous, une jambe tendue;Passez une serviette autour du pied;Tirez doucement les orteils vers vous
lg-heel-toe-rock|Balancement talon-pointe|Debout, tenu à un mur;Portez le poids en arrière sur les talons;Balancez-vous lentement vers l'avant sur les orteils
lg-deep-squat-hold|Squat profond avec appui|Tenez l'encadrement d'une porte ou un poteau;Descendez en squat confortable;Respirez et gardez les talons au sol
lg-wall-calf-bent|Mollets au mur genou plié|Mains sur le mur;Reculez un pied;Pliez un peu le genou arrière et poussez le talon
lg-quad-wall|Quadriceps debout tenu|Tenez un mur pour l'équilibre;Pliez un genou et attrapez le pied;Gardez les genoux joints
fb-sun-reach|Flux d'allonge solaire|Debout, inspirez et levez les bras;Expirez et penchez-vous en avant;Inspirez et remontez
fb-downdog-pedal|Pédalage en chien tête en bas|Mettez-vous en chien tête en bas;Pliez un genou à la fois;Pédalez lentement avec les pieds
fb-hinge-reach|Charnière et allonge|Debout, genoux souples;Reculez les hanches;Tendez les bras devant et redressez-vous
fb-lunge-twist|Fente avec torsion|Faites un pas en fente;Joignez les mains à hauteur de la poitrine;Tournez doucement vers la jambe avant
fb-breath-reset|Remise à zéro par la respiration debout|Debout, pieds à la largeur des hanches;Inspirez et levez les bras;Expirez et baissez lentement les mains
fb-rest-scan|Repos et scan corporel|Allongez-vous sur le dos;Détendez chaque partie du corps tour à tour;Respirez lentement et restez immobile
sh-cow-face-arms|Bras de la vache|Tendez un bras au-dessus de la tête et pliez-le vers le bas;Passez l'autre bras derrière vers le haut;Entrelacez les doigts ou tenez une serviette
sh-shoulder-circle-wall|Cercles de bras au mur|De côté près d'un mur;Faites de lents cercles avec le bras;Cou et épaules détendus
sh-puppy-pose|Posture du chiot|Commencez à quatre pattes;Avancez les mains, les hanches restent en haut;Abaissez doucement la poitrine vers le sol
fl-easy-pose|Posture facile (Sukhasana)|Asseyez-vous jambes croisées, mains sur les genoux;Allongez la colonne et adoucissez les épaules;Respirez lentement et penchez-vous un peu en avant
lg-hero-pose|Posture du héros (Vajrasana)|Mettez-vous à genoux et asseyez-vous sur les talons;Dos droit, mains sur les genoux;Penchez-vous un peu en avant et respirez
neck-eye-lead-turn|Rotation de la tête guidée par les yeux|Asseyez-vous droit et regardez sur le côté avec les yeux seulement;Laissez la tête suivre lentement, seulement jusqu'où c'est confortable;Revenez au centre et changez de côté
neck-wall-ear-slide|Glisser l'oreille sur le mur|Debout, dos et tête près d'un mur;Inclinez lentement l'oreille vers l'épaule;Épaules détendues, puis revenez au centre
neck-eye-tracking|Échauffement par suivi oculaire|Gardez la tête immobile et regardez loin à gauche puis à droite;Regardez en haut puis en bas, lentement;Clignez des yeux et détendez la mâchoire entre les séries
neck-rest-in-hands|Poser la tête dans les mains|Asseyez-vous à une table, coudes appuyés;Laissez la tête se poser dans vos mains;Respirez lentement et laissez le cou s'assouplir
neck-towel-rotate|Rotation avec l'aide d'une serviette|Passez une serviette derrière la tête et tenez les deux bouts;Tournez lentement la tête d'un côté;Laissez la serviette guider doucement et revenez
neck-lying-side-tilt|Inclinaison latérale allongé|Allongez-vous sur le dos, genoux pliés;Inclinez lentement la tête vers une épaule;Revenez au centre et changez de côté
neck-opposite-reach-tilt|Inclinaison avec allonge de la main opposée|Asseyez-vous droit et tendez une main vers le sol;Inclinez la tête du côté opposé;Tenez doucement et respirez
hm-lying-toe-point-flex|Pointe et flexion allongé|Allongez-vous sur le dos et levez une jambe en tenant derrière la cuisse;Tendez les orteils puis tirez-les vers vous;Bougez lentement et changez de jambe
hm-counter-hinge|Charnière au plan de travail|Posez les mains sur un plan de travail et reculez;Reculez les hanches, dos long et plat;Tenez, genoux souples, et respirez
hm-broomstick-hinge|Charnière avec bâton|Tenez un bâton le long de la colonne, touchant la tête et le coccyx;Pliez un peu les genoux et reculez les hanches;Remontez lentement sans perdre le contact du bâton
hm-wall-v-spread|Ouverture en V jambes en l'air|Allongez-vous, jambes appuyées au mur;Laissez les jambes s'ouvrir lentement en V;Reposez-vous et respirez, pliez les genoux si besoin
hm-wall-knee-glide|Glissement du genou au mur|Allongez-vous, jambes en l'air contre le mur;Faites glisser un pied vers le bas du mur en pliant le genou;Tendez-le à nouveau lentement et changez de jambe
hm-sit-bone-rock|Balancement sur les ischions|Asseyez-vous au sol, jambes longues, genoux souples;Inclinez le bassin vers l'avant en allongeant la colonne;Redressez-vous et répétez doucement
hm-contract-relax|Flexion avec pression et relâchement|Asseyez-vous, une jambe tendue, et penchez-vous jusqu'à un étirement doux;Appuyez légèrement le talon au sol 5 secondes;Relâchez et penchez-vous un peu plus
hm-longsit-diagonal|Allonge diagonale jambes longues|Asseyez-vous, les deux jambes longues;Tendez une main vers le pied opposé;Tenez un instant et changez de côté
bk-towel-roll-open|Ouverture de la poitrine avec serviette roulée|Allongez-vous sur une serviette roulée le long de la colonne;Laissez les bras tomber ouverts sur les côtés;Respirez lentement et reposez-vous ici
bk-side-lying-rib-breath|Respiration costale sur le côté|Allongez-vous sur le côté, genoux pliés, un oreiller sous la tête;Posez une main sur les côtes du haut;Respirez de façon à ce que les côtes s'élargissent sous votre main
bk-lying-full-length-reach|Allonge en longueur allongé|Allongez-vous sur le dos, bras au-dessus de la tête;Étirez mains et talons en les éloignant l'un de l'autre;Tenez, puis relâchez et respirez
bk-hips-shift-tabletop|Déplacement des hanches à quatre pattes|Commencez à quatre pattes;Amenez doucement les hanches vers un talon;Revenez au centre et changez de côté
bk-elbows-knees-hang|Suspension coudes sur les genoux|Asseyez-vous sur une chaise, coudes sur les genoux;Laissez la colonne s'arrondir et la tête pendre;Respirez lentement puis remontez doucement
bk-calves-chair-rest|Repos mollets sur la chaise|Allongez-vous sur le dos, mollets sur l'assise d'une chaise;Laissez le bas du dos s'enfoncer vers le sol;Respirez lentement et relâchez les épaules
hp-knee-armpit-hug|Étreinte du genou vers l'aisselle|Allongez-vous sur le dos et tenez un genou;Amenez-le doucement vers l'aisselle du même côté;Tenez et respirez, puis changez
hp-knee-fallout|Chute du genou allongé|Allongez-vous, genoux pliés, pieds à plat;Laissez un genou tomber lentement vers l'extérieur;Revenez et changez de jambe
hp-seated-knee-lift|Élévation du genou assis|Asseyez-vous droit sur une chaise;Montez lentement un genou vers la poitrine;Redescendez avec contrôle et changez de jambe
hp-split-stance-tuck|Rentrée du bassin en position fendue|Debout, un pied devant, l'autre derrière;Rentrez le coccyx et amenez les hanches vers l'avant;Tenez un étirement doux à l'avant de la hanche arrière
hp-bridge-pillow-squeeze|Pont avec pression d'oreiller|Allongez-vous sur le dos, un oreiller entre les genoux;Soulevez les hanches en pont doux;Serrez doucement l'oreiller et redescendez lentement
hp-leg-cradle|Berceau de jambe debout|Debout, tenu à un mur pour l'équilibre;Levez une jambe et bercez le tibia des deux mains;Tenez et balancez doucement, puis changez
hd-clasped-wrist-circles|Cercles de poignets entrelacés|Entrelacez les doigts devant vous;Dessinez de lents cercles avec les deux poignets à la fois;Changez de sens à mi-parcours
hd-finger-waves|Ondulations des doigts|Tenez la main ouverte devant vous;Pliez les doigts vers le bas un à un comme une vague;Rouvrez-les dans le même ordre
hd-thumb-web-spread|Ouverture de la palmure du pouce|Tenez la main ouverte;Écartez doucement le pouce de l'index;Maintenez légèrement avec l'aide de l'autre main
hd-pinky-pull|Étirement du côté de l'auriculaire|Tenez la main ouverte, paume vers vous;Avec l'autre main, écartez doucement l'auriculaire vers l'extérieur;Tenez dans un étirement doux et respirez
hd-steeple-press|Pression des bouts de doigts en clocher|Joignez le bout des doigts des deux mains;Appuyez doucement pour que les paumes s'ouvrent en dôme;Relâchez et répétez lentement
hd-hang-over-knee|Main pendante sur le genou|Asseyez-vous, avant-bras sur la cuisse, main pendante au bord du genou;Laissez tomber la main puis relevez-la;Bougez lentement et changez de main
sh-elbow-circles|Cercles de coudes|Posez le bout des doigts sur les épaules;Dessinez de lents cercles avec les coudes;Changez de sens et gardez le cou détendu
sh-scap-clock|Horloge de la scapula|Debout ou assis droit, bras détendus;Déplacez les épaules vers 12, 3, 6 et 9 h;Faites lentement le tour de l'horloge puis dans l'autre sens
sh-desk-lean-chest|Ouverture de la poitrine appuyé au bureau|Posez les mains sur un bureau et reculez;Penchez-vous, dos long et bras tendus;Laissez la poitrine s'enfoncer et respirez
sh-round-open-seated|Arrondir et ouvrir assis|Asseyez-vous droit et serrez-vous dans vos bras en arrondissant le haut du dos;Ouvrez complètement les bras et soulevez la poitrine;Bougez lentement avec la respiration
sh-elbow-wing-open|Ouverture des ailes avec les coudes|Posez légèrement les mains derrière la tête;Ramenez les coudes en arrière et ouvrez la poitrine;Ramenez les coudes devant et répétez doucement
lg-crossed-ankle-circles|Cercles de cheville jambes croisées|Asseyez-vous et posez une cheville sur le genou opposé;Tenez le tibia et dessinez de lents cercles avec le pied;Changez de sens puis de jambe
lg-easy-march|Marche douce sur place|Debout près d'un mur ou d'une chaise pour l'appui;Montez les genoux à une hauteur confortable;Balancez les bras et gardez un rythme régulier
lg-loose-leg-shake|Secousse relâchée de la jambe|Debout, tenu à un mur;Levez un peu un pied et secouez la jambe sans tension;Genou et cheville souples, puis changez
lg-small-reverse-lunge|Petite fente arrière|Debout, mains sur les hanches ou sur une chaise;Faites un petit pas en arrière et pliez un peu les deux genoux;Poussez avec le pied avant pour revenir et changez
lg-foot-side-rock|Balancement latéral du pied|Asseyez-vous, pieds à plat au sol;Passez le poids sur les bords externes puis internes;Bougez lentement et gardez les talons au sol
fl-star-stretch|Étirement de l'étoile allongé|Allongez-vous sur le dos, bras et jambes bien écartés;Étirez-vous par le bout des doigts et les talons;Tenez, puis relâchez et respirez
fl-shake-down|Secousse douce|Debout, genoux souples;Secouez les mains, les bras puis les jambes sans tension;Ralentissez et respirez profondément
fl-cross-knee-taps|Touches genou croisé|Debout, bien droit, mains derrière la tête;Montez un genou et amenez le coude opposé vers lui;Alternez les côtés à un rythme doux
fl-quad-reach-flow|Flux d'allonge à quatre pattes|Commencez à quatre pattes;Tendez un bras devant et la jambe opposée derrière;Revenez lentement et alternez les côtés
fl-walking-lunge-reach|Fente marchée avec allonge|Faites un pas en avant en fente confortable;Tendez les deux bras au-dessus de la tête et soulevez la poitrine;Joignez les pieds et changez de jambe
fl-walkout-flow|Marche des mains vers le chien|Penchez-vous en avant et marchez avec les mains vers l'avant;Soulevez les hanches en chien tête en bas doux;Revenez avec les mains et remontez lentement
fl-constructive-rest|Repos constructif|Allongez-vous sur le dos, genoux pliés, pieds à plat;Laissez les genoux s'appuyer l'un sur l'autre et les bras reposer au sol;Respirez lentement et relâchez tout le corps
hm-seated-ankle-cross-fold|Flexion assise cheville croisée|Asseyez-vous sur une chaise et croisez une cheville sur le genou opposé;Penchez-vous en avant le dos allongé;Maintenez et respirez, puis changez
hm-lying-strap-pulse|Pulsations allongé avec sangle|Allongez-vous sur le dos avec une sangle ou une serviette autour d'un pied;Levez la jambe à une hauteur confortable;Faites de petites pulsations douces
hm-kneeling-half-split-rock|Balancement demi-grand écart à genoux|Mettez-vous à genoux, une jambe tendue devant, talon au sol;Reculez lentement les hanches;Balancez-vous d'avant en arrière en respirant calmement
hm-standing-heel-prop-hinge|Charnière talon surélevé|Posez un talon sur une marche basse, genou souple;Penchez-vous depuis les hanches, dos plat;Maintenez puis revenez debout
hm-wide-seated-side-reach|Étirement latéral jambes écartées|Asseyez-vous, jambes ouvertes en un V confortable;Tendez un bras vers le pied opposé;Maintenez en gardant les deux ischions au sol
hm-bent-knee-fold-sway|Balancement en flexion genoux souples|Debout, penchez-vous en avant, genoux souples;Balancez-vous doucement d'un côté à l'autre;Laissez la tête pendre et respirez
hm-supine-leg-lower|Descente de jambe sur le dos|Allongez-vous sur le dos, une jambe levée;Descendez-la lentement à mi-hauteur, sans douleur;Remontez-la et recommencez
bk-sphinx-side-sway|Balancement latéral du sphinx|Allongez-vous sur le ventre, appuyé sur les avant-bras;Déplacez doucement les côtes d'un côté;Alternez lentement les côtés
bk-wall-cat-cow|Chat-vache au mur|Debout face à un mur, mains dessus;Arrondissez le dos et rentrez le menton;Cambrez doucement et regardez un peu vers le haut
bk-childs-pose-thread|Aiguille depuis la posture de l'enfant|Commencez en posture de l'enfant;Glissez un bras sous le bras opposé;Posez l'épaule et respirez
bk-supine-knee-drop|Chute des genoux sur le dos|Allongez-vous sur le dos, genoux fléchis;Laissez tomber lentement les deux genoux d'un côté;Revenez au centre et changez
bk-prone-pelvic-press|Pression du bassin sur le ventre|Allongez-vous sur le ventre, bras le long du corps;Appuyez doucement le bassin contre le sol;Respirez et relâchez
bk-seated-spine-wave|Vague de colonne assis|Asseyez-vous droit, mains sur les genoux;Enroulez la colonne vertèbre par vertèbre vers l'avant;Remontez et soulevez la poitrine
bk-lying-knee-hug-rock|Balancement en serrant les genoux|Allongez-vous sur le dos et serrez les deux genoux contre vous;Balancez-vous doucement d'un côté à l'autre;Respirez lentement et détendez le bas du dos
hp-lying-hip-rotation|Rotations de hanche allongé|Allongez-vous sur le dos, genoux fléchis;Laissez un genou tomber lentement vers l'extérieur;Ramenez-le et répétez, puis changez
hp-standing-fig4-lean|Inclinaison en figure 4 debout|Debout, tenez-vous à un mur ou une chaise;Croisez une cheville sur le genou opposé;Reculez les hanches et maintenez
hp-deep-lunge-pulse|Pulsations en fente profonde|Faites un pas en une fente confortable;Descendez un peu plus les hanches;Faites de petites pulsations douces
hp-frog-hold-wide|Grenouille large maintenue|Commencez à quatre pattes;Écartez les genoux, chevilles alignées;Reculez les hanches et maintenez
hp-happy-baby-sway|Balancement du bébé heureux|Allongez-vous sur le dos et tenez l'extérieur des pieds;Ouvrez les genoux vers les aisselles;Balancez-vous doucement d'un côté à l'autre
hp-seated-butterfly-lean|Inclinaison papillon assis|Asseyez-vous, plantes des pieds jointes;Tenez les chevilles et allongez la colonne;Penchez-vous légèrement en avant et respirez
hd-wrist-prayer-flow|Enchaînement poignet prière et inverse|Joignez les paumes à hauteur de poitrine;Tournez les doigts vers le bas et appuyez doucement;Revenez et répétez lentement
hd-finger-extension-band|Extension des doigts avec élastique|Passez un élastique lâche autour des doigts;Ouvrez lentement les doigts;Refermez avec contrôle et répétez
hd-wrist-table-slide|Glissement du poignet sur la table|Posez l'avant-bras sur une table, paume vers le haut;Tirez doucement les doigts vers l'arrière avec l'autre main;Maintenez, puis changez de côté
hd-tendon-glide-sequence|Séquence de glissement des tendons|Commencez doigts tendus;Passez par crochet, poing et poing droit;Revenez doigts tendus, lentement et en douceur
hd-forearm-rotation-light|Rotation légère de l'avant-bras|Tenez un objet léger comme un stylo;Tournez lentement la paume vers le haut puis vers le bas;Gardez le coude près du corps
hd-wrist-flexor-reach|Étirement des fléchisseurs du poignet|Tendez le bras devant vous, paume vers le haut;Ramenez doucement les doigts vers le bas avec l'autre main;Maintenez, coude souple
lg-calf-stretch-step-drop|Descente du mollet sur marche|Debout sur une marche, main sur la rampe;Laissez un talon descendre lentement sous la marche;Maintenez doucement et changez
lg-seated-ankle-rotation|Rotations de cheville assis|Asseyez-vous et soulevez un pied légèrement;Dessinez de lents cercles avec les orteils;Inversez le sens
lg-wall-sit-easy|Chaise au mur facile|Appuyez le dos contre un mur;Glissez jusqu'à un demi-squat confortable;Maintenez et respirez, puis relevez-vous lentement
lg-quad-stand-hold|Quadriceps debout maintenu|Debout, tenez-vous à un mur pour l'équilibre;Fléchissez un genou et tenez le pied derrière vous;Gardez les genoux proches et maintenez
lg-plantar-roll-ball|Rouler la voûte plantaire avec une balle|Asseyez-vous et placez une petite balle sous un pied;Roulez lentement du talon aux orteils;Exercez une pression légère, restez à l'aise
lg-single-leg-calf-wall|Étirement du mollet au mur|Mains sur un mur, reculez un pied;Appuyez le talon, genou arrière tendu;Maintenez et respirez
nk-seated-side-glide|Glissement latéral du cou assis|Asseyez-vous droit, épaules détendues;Glissez la tête sur le côté sans l'incliner;Revenez au centre et changez
nk-chin-tuck-lying|Rétraction du menton allongé|Allongez-vous sur le dos avec un oreiller fin;Ramenez doucement le menton en arrière, nuque allongée;Maintenez deux secondes et relâchez
nk-shoulder-blade-neck-release|Détente du cou par les omoplates|Tenez-vous droit et abaissez les omoplates;Allongez l'arrière du cou;Maintenez et respirez
nk-levator-stretch|Étirement de l'élévateur de la scapula|Tournez la tête à 45 degrés et regardez vers le bas;Posez une main légère à l'arrière de la tête;Maintenez doucement sans tirer fort
nk-neck-roll-half-slow|Demi-rotation lente du cou|Asseyez-vous droit et baissez doucement le menton;Faites rouler l'oreille vers une épaule;Revenez par le centre et changez
nk-scalene-side-breath|Respiration sur le côté du cou|Inclinez l'oreille vers une épaule;Respirez lentement vers le côté du cou;Maintenez plusieurs respirations calmes
fl-wake-up-reach-fold|Réveil étirement et flexion|Tenez-vous droit et tendez les deux bras au-dessus de la tête;Penchez-vous en avant, genoux souples;Remontez lentement et répétez
fl-low-squat-reach|Enchaînement squat et étirement|Descendez en un squat confortable;Tendez les deux bras devant vous;Relevez-vous et tendez les bras au-dessus de la tête
fl-downdog-cobra-slow|Chien vers cobra lent|Commencez en chien tête en bas doux;Descendez et soulevez la poitrine en cobra bas;Revenez au chien en respirant lentement
fl-side-reach-stand-flow|Enchaînement d'étirement latéral debout|Debout, pieds à largeur de hanches;Tendez un bras au-dessus de la tête et penchez-vous sur le côté;Revenez au centre et changez
fl-supine-full-stretch|Étirement complet du corps sur le dos|Allongez-vous sur le dos, bras au-dessus de la tête;Allongez doigts et orteils en sens opposés;Maintenez, puis relâchez et reposez-vous
fl-breath-chest-open|Respiration avec ouverture de la poitrine|Tenez-vous droit, bras le long du corps;Ouvrez grand les bras en inspirant;Baissez les bras en expirant lentement
sh-wall-chest-opener-low|Ouverture basse de la poitrine au mur|Posez un avant-bras sur un mur sous la hauteur de l'épaule;Tournez doucement le corps à l'opposé;Maintenez et respirez
sh-cross-body-seated-hold|Étirement croisé assis|Asseyez-vous droit et amenez un bras en travers de la poitrine;Soutenez-le avec l'autre main;Maintenez en gardant les épaules basses
sh-pendulum-small-circles|Pendule en petits cercles|Appuyez-vous sur une chaise et laissez pendre un bras;Dessinez de petits cercles avec tout le corps;Inversez le sens
sh-shoulder-roll-slow-back|Rotations lentes des épaules vers l'arrière|Debout ou assis, tenez-vous droit;Montez les deux épaules puis roulez-les lentement vers l'arrière;Laissez-les retomber et détendez-vous à chaque fois
sh-cactus-arm-open|Ouverture des bras en cactus|Fléchissez les coudes à hauteur d'épaule;Ouvrez doucement les bras vers l'arrière;Refermez lentement devant la poitrine
sh-wall-angel-slow|Anges au mur lents|Debout, le dos proche d'un mur;Faites glisser les bras vers le haut comme un ange dans la neige;Descendez lentement, sans douleur
nk-wall-chin-glide|Glissements du menton au mur|Debout, la tête proche d'un mur;Faites glisser le menton tout droit vers l'arrière doucement;Relâchez lentement et répétez
nk-hand-assist-side-tilt|Inclinaison latérale aidée de la main|Asseyez-vous droit et inclinez l'oreille vers l'épaule;Posez la main légèrement sur la tête, sans tirer;Maintenez et respirez
nk-diagonal-armpit-look|Étirement diagonal du cou|Tournez le nez vers une aisselle;Laissez le poids de la tête approfondir doucement;Maintenez, puis changez de côté
nk-slow-yes-nods|Hochements lents du oui|Asseyez-vous droit et détendez la mâchoire;Hochez lentement la tête comme pour dire oui;Gardez le mouvement petit et fluide
nk-slow-no-turns|Rotations lentes du non|Regardez droit devant;Tournez lentement la tête d'un côté;Revenez au centre et tournez de l'autre côté
nk-shoulder-drop-breath|Respiration avec relâchement des épaules|Inspirez et montez les épaules vers les oreilles;Expirez et laissez-les retomber lourdement;Détendez le cou à chaque fois
nk-towel-rest-lying|Détente du cou allongé|Allongez-vous sur le dos, genoux fléchis;Posez la tête sur une petite serviette pliée;Laissez le cou se détendre en respirant
sh-elbow-circles-fingertips|Cercles de coudes, doigts sur les épaules|Posez le bout des doigts sur les épaules;Dessinez de lents cercles avec les coudes;Inversez le sens à mi-chemin
sh-towel-behind-back|Serviette derrière le dos|Tenez une serviette derrière le dos à deux mains;Laissez la main du bas tirer doucement le bras du haut vers le bas;Maintenez, côtes souples, puis changez
sh-seated-eagle-arms|Bras d'aigle assis|Asseyez-vous droit et croisez un coude sur l'autre;Enroulez les avant-bras et soulevez légèrement les coudes;Respirez dans le haut du dos, puis changez
sh-slow-thread-needle|Aiguille lente|Commencez à quatre pattes;Glissez un bras sous le corps le long du sol;Posez l'épaule et respirez, puis changez
sh-child-arm-reach|Bras tendus en posture de l'enfant|Asseyez-vous sur les talons, bras tendus devant;Avancez un peu les doigts;Laissez la poitrine s'abaisser et respirez
sh-shrug-hold-release|Hausser, maintenir, relâcher|Montez les deux épaules vers les oreilles;Maintenez trois secondes;Relâchez avec une longue expiration
bk-seated-cat-cow-slow|Chat-vache lent assis|Asseyez-vous, mains sur les genoux;Cambrez doucement et soulevez la poitrine en inspirant;Arrondissez le dos et baissez le menton en expirant
bk-knee-sway-lying|Balancement des genoux allongé|Allongez-vous sur le dos, genoux fléchis et joints;Laissez les deux genoux basculer lentement d'un côté;Revenez au centre et basculez de l'autre côté
bk-low-sphinx-hold|Sphinx bas maintenu|Allongez-vous sur le ventre, coudes sous les épaules;Soulevez doucement la poitrine, nuque allongée;Maintenez et respirez, relâchez si ça pince
bk-hug-and-rock|Serrer les genoux et se balancer|Allongez-vous sur le dos et serrez les deux genoux;Balancez-vous doucement d'avant en arrière;Laissez le bas du dos se masser contre le sol
bk-chair-twist-tall|Torsion droite sur chaise|Asseyez-vous droit, pieds à plat au sol;Tournez la poitrine d'un côté, main sur le dossier;Maintenez et respirez, puis changez
bk-wall-hip-hinge|Charnière de hanche au mur|Tenez-vous à un pas d'un mur, mains dessus;Penchez-vous depuis les hanches, dos allongé;Revenez debout lentement
hp-chair-ankle-on-knee|Cheville sur genou sur chaise|Asseyez-vous droit et croisez une cheville sur le genou opposé;Gardez la colonne longue et penchez-vous légèrement en avant;Maintenez et respirez, puis changez
hp-low-lunge-sink|Fente basse avec descente des hanches|À genoux, un pied devant en fente basse;Rentrez le coccyx et avancez doucement;Maintenez, respirez, puis changez
hp-happy-baby-rock|Balancement du bébé heureux|Allongez-vous sur le dos et tenez l'extérieur des pieds;Ramenez les genoux vers les aisselles;Balancez-vous doucement d'un côté à l'autre
hp-butterfly-forward-lean|Papillon penché en avant|Asseyez-vous, plantes des pieds jointes;Tenez-vous droit et penchez-vous en avant depuis les hanches;Maintenez et laissez les genoux se détendre
hp-ninety-ninety-sway|Balancement doux 90/90|Asseyez-vous, les deux genoux fléchis d'un côté;Faites passer lentement les genoux de l'autre côté;Aidez-vous des mains et restez en douceur
hp-standing-circles-wall|Cercles de hanche debout|Debout, tenez-vous à un mur ou une chaise pour l'équilibre;Dessinez de lents cercles avec un genou;Changez de sens, puis de jambe
hs-lying-slow-leg-raise|Levée de jambe lente allongé|Allongez-vous sur le dos, un genou fléchi;Levez lentement l'autre jambe tendue;Redescendez avec contrôle, puis changez
hs-seated-single-reach|Étirement d'une jambe assis|Asseyez-vous, une jambe tendue et l'autre repliée;Tendez-vous vers le pied de la jambe tendue, colonne allongée;Maintenez, respirez, puis changez
hs-wide-stance-fold|Flexion jambes écartées|Debout, pieds écartés, orteils légèrement vers l'intérieur;Penchez-vous en avant, mains au sol ou sur les tibias;Laissez la tête pendre et respirez
hs-half-split-easy|Demi-grand écart facile|À genoux, étendez une jambe devant, talon au sol;Penchez-vous doucement sur la jambe tendue;Maintenez, dos allongé, puis changez
hs-strap-bent-knee-hold|Maintien avec sangle genou fléchi|Allongez-vous sur le dos avec une sangle ou une serviette autour d'un pied;Levez la jambe, genou légèrement fléchi;Maintenez doucement, puis changez
hs-seated-nerve-slide|Glissement de jambe assis|Asseyez-vous droit sur une chaise;Tendez lentement un genou pendant que la tête s'incline vers le bas;Fléchissez le genou pendant que la tête se relève, en douceur
hs-long-spine-seated-fold|Flexion assise colonne allongée|Asseyez-vous, jambes tendues, genoux souples;Allongez la colonne et penchez-vous depuis les hanches;Maintenez en respirant lentement
hd-prayer-palm-press|Pression des paumes en prière|Joignez les paumes devant la poitrine;Descendez lentement les mains vers la taille;Maintenez dès que vous sentez un étirement doux
hd-finger-spread-squeeze|Écarter et serrer les doigts|Écartez largement les doigts et maintenez deux secondes;Refermez en un poing doux;Répétez lentement, épaules détendues
hd-wall-palm-press|Pression de la paume au mur|Posez une paume sur un mur, doigts vers le haut;Tournez légèrement le corps à l'opposé;Maintenez doucement, puis changez de main
hd-slow-tendon-glide|Glissements lents des doigts|Commencez doigts tendus;Fléchissez en crochet, puis en poing complet, étape par étape;Ouvrez lentement et répétez
hd-forearm-towel-twist|Torsion de l'avant-bras avec serviette|Tenez une serviette roulée à deux mains;Tordez en sens opposés comme pour l'essorer;Relâchez doucement et inversez
hd-thumb-base-stretch|Étirement de la base du pouce|Rentrez le pouce en travers de la paume;Refermez doucement les doigts dessus;Inclinez doucement le poignet vers l'extérieur et maintenez
lg-seated-ankle-alphabet|Alphabet de la cheville|Asseyez-vous et soulevez un pied légèrement;Tracez les lettres de l'alphabet avec les orteils;Gardez les mouvements petits, puis changez
lg-step-heel-drop|Descente des talons sur marche|Debout sur une marche basse, main sur la rampe;Laissez les talons descendre lentement sous la marche;Remontez et répétez doucement
lg-standing-quad-chair|Quadriceps debout avec chaise|Tenez une chaise pour l'équilibre;Fléchissez un genou et tenez la cheville derrière vous;Gardez les genoux proches, maintenez, puis changez
lg-soft-ball-foot-roll|Rouler le pied avec une balle souple|Asseyez-vous, une balle souple sous un pied;Roulez lentement du talon aux orteils;Exercez une pression légère et respirez, puis changez
lg-bent-knee-calf-wall|Étirement du mollet genou fléchi|Debout face à un mur, un pied en arrière;Fléchissez légèrement le genou arrière, talon au sol;Penchez-vous doucement et maintenez, puis changez
lg-seated-march|Marche assise|Asseyez-vous droit au bord d'une chaise;Montez les genoux l'un après l'autre comme en marchant;Gardez un rythme régulier et facile
fl-reach-fold-slow-flow|Étirement et flexion lents|Inspirez et tendez les deux bras au-dessus de la tête;Expirez et penchez-vous en avant, genoux souples;Remontez lentement vertèbre par vertèbre
fl-catcow-child-flow|Chat-vache vers l'enfant|Commencez à quatre pattes et enchaînez chat-vache;Asseyez-vous en arrière en posture de l'enfant;Revenez lentement à quatre pattes
fl-lunge-open-twist-flow|Enchaînement fente et torsion|Faites un pas en une fente confortable;Posez une main et ouvrez la poitrine en torsion;Revenez et changez de côté
fl-wide-squat-sway|Balancement en squat large|Debout, pieds écartés, orteils vers l'extérieur;Descendez en un squat confortable;Balancez-vous doucement d'un côté à l'autre
fl-bridge-lower-flow|Enchaînement pont et descente|Allongez-vous sur le dos, genoux fléchis;Soulevez lentement les hanches en pont;Redescendez une vertèbre à la fois
fl-body-scan-rest|Repos avec scan corporel|Allongez-vous sur le dos, bras détendus le long du corps;Déplacez lentement l'attention de la tête aux pieds;Relâchez chaque zone avec une longue expiration
`
};

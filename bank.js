/* Exercise bank. Append-only: add a new window.BANK.push(`...`) block at the end.
   Line format: key|emoji|seconds|side EN|side HE|name EN|name HE|steps EN (;)|steps HE (;)|figure key
   '#area' lines switch the area (neck shoulders back hips hamstrings hands legs full). */
window.BANK = window.BANK || [];
window.BANK.push(`
#neck
neck-flex|😌|30|Hold|החזקה|Chin to Chest Stretch|מתיחת סנטר לחזה|Sit tall;Lower chin toward chest;Hold and breathe slowly|שב זקוף;הורד סנטר לכיוון החזה;החזק ונשום לאט|neck-roll
neck-ext-gentle|😌|20|Hold|החזקה|Gentle Look Up|הבטה עדינה למעלה|Sit tall;Look up slowly, no pain;Return to center|שב זקוף;הבט למעלה לאט, בלי כאב;חזור למרכז|chin
neck-tilt-hold|📱|30|R then L|ימין ואז שמאל|Side Tilt Hold|הטיית צוואר והחזקה|Sit tall;Tilt ear toward shoulder;Hold, keep the shoulder down|שב זקוף;הטה אוזן לכתף;החזק, הכתף נשארת למטה|side-neck
neck-diagonal|📱|30|R then L|ימין ואז שמאל|Diagonal Neck Stretch|מתיחת צוואר באלכסון|Turn head 45 degrees;Look down toward the armpit;Hold gently|סובב ראש 45 מעלות;הבט למטה לבית השחי;החזק בעדינות|trap
neck-towel-pull|🧣|30|R then L|ימין ואז שמאל|Towel-Assisted Tilt|הטיה בעזרת מגבת|Hold a towel behind your head;Tilt head to one side;Let the towel add light tension|החזק מגבת מאחורי הראש;הטה ראש לצד;המגבת מוסיפה מתיחה קלה|side-neck
neck-iso-flex|🫱|30|Hold|החזקה|Isometric Press Forward|לחיצה איזומטרית קדימה|Palm on forehead;Press head into hand, no motion;Hold 5 seconds|כף יד על המצח;לחץ ראש ליד, בלי תנועה;החזק 5 שניות|neck-iso
neck-iso-ext|🫱|30|Hold|החזקה|Isometric Press Back|לחיצה איזומטרית אחורה|Hands behind the head;Press head back into hands;Hold 5 seconds|ידיים מאחורי הראש;לחץ ראש אחורה לידיים;החזק 5 שניות|neck-iso
neck-iso-rot|🫱|30|R then L|ימין ואז שמאל|Isometric Rotation Press|לחיצה איזומטרית לסיבוב|Palm beside the cheek;Try to turn head into the hand;Hold 5 seconds|כף יד ליד הלחי;נסה לסובב ראש ליד;החזק 5 שניות|neck-iso
neck-nod|😌|30|10 reps|10 חזרות|Gentle Nods|הנהוני ראש עדינים|Sit tall;Nod slowly like saying yes;Keep it small and smooth|שב זקוף;הנהן לאט כמו אומר כן;תנועה קטנה וחלקה|chin
neck-shake|😌|30|10 reps|10 חזרות|Slow No Turns|סיבובי לא איטיים|Sit tall;Turn head slowly side to side;Stay within comfort|שב זקוף;סובב ראש לאט מצד לצד;הישאר בנוחות|neck-rotate
neck-wall-retract|🧱|35|10 reps|10 חזרות|Wall Chin Tucks|הכנסת סנטר בקיר|Stand with back to wall;Slide chin straight back;Touch the head to the wall|עמוד עם הגב לקיר;החלק סנטר ישר אחורה;גע בראש בקיר|chin
neck-lying-retract|🛏️|35|10 reps|10 חזרות|Lying Chin Tucks|הכנסת סנטר בשכיבה|Lie on your back;Draw chin gently back;Hold 3 seconds|שכב על הגב;משוך סנטר בעדינות אחורה;החזק 3 שניות|savasana
neck-scm|📱|30|R then L|ימין ואז שמאל|SCM Stretch|מתיחת שריר צידי הצוואר|Hold collarbone down;Tilt head away;Look slightly up, no pain|החזק עצם בריח למטה;הטה ראש לצד השני;הבט מעט למעלה, בלי כאב|scalene
neck-clasp-flex|🙌|30|Hold|החזקה|Hands Clasped Flexion|כפיפה עם ידיים שלובות|Clasp hands behind the head;Let elbows drop forward;Chin toward chest|שלב ידיים מאחורי הראש;הנח מרפקים קדימה;סנטר לכיוון החזה|neck-roll
neck-shrug|🤷|30|10 reps|10 חזרות|Shoulder Shrugs|הרמות כתפיים|Lift shoulders to ears;Hold 2 seconds;Drop them fully|הרם כתפיים לאוזניים;החזק 2 שניות;שחרר לגמרי|shoulder-roll
neck-shrug-hold|🤷|30|Hold|החזקה|Shrug and Release|הרמה ושחרור|Raise shoulders high;Squeeze for 5 seconds;Exhale and melt down|הרם כתפיים גבוה;לחץ 5 שניות;נשוף ושחרר למטה|shoulder-roll
neck-scap-squeeze|✨|30|12 reps|12 חזרות|Shoulder Blade Squeeze|לחיצת שכמות|Sit tall;Draw blades together;Hold 3 seconds, release|שב זקוף;קרב שכמות;החזק 3 שניות ושחרר|blade
neck-wall-slide|🧱|35|10 reps|10 חזרות|Wall Slide for Neck|החלקה בקיר לצוואר|Back and arms on the wall;Slide arms up slowly;Keep the head touching the wall|גב וידיים על הקיר;החלק ידיים למעלה לאט;הראש נשאר צמוד לקיר|wall-angel
neck-prone-lift|🛏️|30|8 reps|8 חזרות|Prone Chin Tuck Lift|הרמת ראש בשכיבה על הבטן|Lie face down, forehead on hands;Tuck chin slightly;Lift head a little, hold 3 seconds|שכב על הבטן, מצח על הידיים;הכנס סנטר מעט;הרם ראש מעט, החזק 3 שניות|cobra
neck-jaw|😌|30|Hold|החזקה|Jaw Release|שחרור לסת|Let lips close, teeth apart;Drop the tongue from the roof of the mouth;Breathe slowly|סגור שפתיים, שיניים לא נוגעות;הורד לשון מהחך;נשום לאט|breath
neck-jaw-open|😌|30|8 reps|8 חזרות|Slow Jaw Opening|פתיחת לסת איטית|Sit tall;Open the mouth slowly;Close gently, no clicking|שב זקוף;פתח פה לאט;סגור בעדינות, בלי קליקים|breath
neck-suboccipital|🛏️|45|Hold|החזקה|Suboccipital Release|שחרור בסיס הגולגולת|Lie down, fingers under skull base;Let the head rest into the fingers;Breathe for a minute|שכב, אצבעות בבסיס הגולגולת;תן לראש לנוח על האצבעות;נשום דקה|savasana
neck-ball-wall|⚽|40|R then L|ימין ואז שמאל|Ball Wall Massage|עיסוי כדור בקיר|Place a ball between wall and upper back;Lean in gently;Roll slowly, no sharp pain|הנח כדור בין הקיר לגב העליון;הישען בעדינות;גלגל לאט, בלי כאב חד|blade
neck-towel-traction|🧣|40|Hold|החזקה|Towel Neck Traction|מתיחת צוואר עם מגבת|Roll a towel under the skull;Lie on your back;Relax and breathe|גלגל מגבת מתחת לגולגולת;שכב על הגב;הרפה ונשום|savasana
neck-seated-lean|🪑|30|R then L|ימין ואז שמאל|Seated Side Lean|הטיה בישיבה|Sit tall, one hand on the seat;Lean away with the head;Hold, shoulders down|שב זקוף, יד אחת על הכיסא;הישען עם הראש הצידה;החזק, כתפיים למטה|side-neck
neck-arm-down|📱|30|R then L|ימין ואז שמאל|Reach Down Neck Stretch|מתיחת צוואר עם הושטת יד|Reach one arm toward the floor;Tilt head the opposite way;Hold gently|הושט יד אחת לרצפה;הטה ראש לכיוון ההפוך;החזק בעדינות|side-neck
neck-anchor|📱|30|R then L|ימין ואז שמאל|Anchored Side Stretch|מתיחה עם עוגן|Sit on one hand;Tilt head away from it;Feel the long side|שב על יד אחת;הטה ראש לצד ההפוך;הרגש את הצד הארוך|side-neck
neck-half-circle|🔄|30|6 reps|6 חזרות|Half Circles|חצאי עיגול|Drop chin to chest;Swing ear to ear in a smile shape;Never roll back|הורד סנטר לחזה;נדנד מאוזן לאוזן בצורת חיוך;אל תגלגל אחורה|neck-roll
neck-shrug-tilt|🤷|30|R then L|ימין ואז שמאל|Shrug and Tilt|הרמה והטיה|Shrug one shoulder up;Tilt head to the other side;Release together|הרם כתף אחת;הטה ראש לצד השני;שחרר יחד|trap
neck-armpit-seated|🪑|30|R then L|ימין ואז שמאל|Seated Armpit Gaze|מבט לבית השחי בישיבה|Sit tall, hand on thigh;Turn nose to armpit;Add light hand weight|שב זקוף, יד על הירך;סובב אף לבית השחי;הוסף משקל יד קל|trap
neck-tuck-seated|🪑|30|10 reps|10 חזרות|Seated Chin Tucks|הכנסת סנטר בישיבה|Sit tall against the chair;Slide chin back;Hold 2 seconds|שב זקוף על הכיסא;החלק סנטר אחורה;החזק 2 שניות|chin
neck-tuck-nod|😌|35|8 reps|8 חזרות|Tuck and Nod|הכנסה והנהון|Tuck chin back;Nod down slightly;Return to neutral|הכנס סנטר אחורה;הנהן מעט למטה;חזור למצב ניטרלי|chin
neck-upper-ext|🪑|30|8 reps|8 חזרות|Upper Back Lift|הרמת גב עליון|Sit tall, hands behind head;Lift the chest;Keep the neck long|שב זקוף, ידיים מאחורי הראש;הרם חזה;שמור צוואר ארוך|thoracic-ext
neck-doorway-high|🚪|35|Hold|החזקה|High Doorway Chest|פתיחת חזה בפתח גבוה|Forearm high on the frame;Step through gently;Keep the neck relaxed|אמה גבוה על המשקוף;צעד דרך בעדינות;צוואר רפוי|doorway
neck-doorway-low|🚪|35|Hold|החזקה|Low Doorway Chest|פתיחת חזה בפתח נמוך|Forearm low on the frame;Step through gently;Chest open|אמה נמוך על המשקוף;צעד דרך בעדינות;חזה פתוח|doorway
neck-angel|👼|35|10 reps|10 חזרות|Wall Angels|מלאכים בקיר|Back on the wall;Arms in a W;Slide up and down|גב על הקיר;ידיים בצורת W;החלק למעלה ולמטה|wall-angel
neck-arm-circles|⭕|30|10 each way|10 לכל כיוון|Small Arm Circles|עיגולי ידיים קטנים|Arms out to the sides;Draw small circles;Switch direction|ידיים לצדדים;צייר עיגולים קטנים;החלף כיוון|arm-circles
neck-seated-cat|🪑|35|Flow|זרימה|Seated Neck Cat-Cow|חתול-פרה לצוואר בישיבה|Hands on knees;Round upper back, chin down;Open chest, eyes forward|ידיים על הברכיים;עגל גב עליון, סנטר למטה;פתח חזה, מבט קדימה|catcow
neck-hang|🌅|35|Hold|החזקה|Head Hang|השארת ראש תלוי|Fold forward, knees soft;Let the head hang heavy;Breathe, sway gently|התכופף קדימה, ברכיים רכות;השאר ראש כבד;נשום ונדנד בעדינות|forward-fold
neck-yes-no|😌|30|8 reps|8 חזרות|Yes-No Combo|שילוב כן-לא|Nod yes slowly;Turn no slowly;Alternate smoothly|הנהן כן לאט;סובב לא לאט;התחלף בחלקות|neck-rotate
neck-sit-reset|🪑|30|Hold|החזקה|Desk Posture Reset|איפוס יציבה בשולחן|Feet flat, sit tall;Ears over shoulders;Breathe into the ribs|כפות רגליים על הרצפה, שב זקוף;אוזניים מעל כתפיים;נשום לצלעות|breath
neck-headrest|🚗|30|Hold|החזקה|Headrest Press|לחיצה על משענת ראש|Sit with head against the rest;Press back gently;Hold 5 seconds|שב עם הראש על המשענת;לחץ אחורה בעדינות;החזק 5 שניות|neck-iso
neck-desk-rotate|🪑|30|R then L|ימין ואז שמאל|Desk Neck Rotation|סיבוב צוואר בשולחן|Sit tall;Turn head and look over the shoulder;Hold 5 seconds|שב זקוף;סובב ראש והבט מעבר לכתף;החזק 5 שניות|neck-rotate
neck-phone-break|📱|30|Hold|החזקה|Phone Break Reset|איפוס הפסקת טלפון|Lift the screen to eye level;Draw the chin back;Roll shoulders back|הרם את המסך לגובה העיניים;משוך סנטר אחורה;גלגל כתפיים אחורה|chin
neck-breath-drop|✨|40|5 breaths|5 נשימות|Breathe and Drop Shoulders|נשימה והורדת כתפיים|Inhale, lift shoulders;Exhale, let them drop;Feel the neck lengthen|שאף והרם כתפיים;נשוף והורד אותן;הרגש את הצוואר מתארך|breath
neck-self-massage|🫳|40|R then L|ימין ואז שמאל|Upper Trap Self-Massage|עיסוי עצמי לטרפז|Hand on the top of the shoulder;Squeeze and release gently;Move along the muscle|יד על החלק העליון של הכתף;לחץ ושחרר בעדינות;זוז לאורך השריר|trap
neck-lying-bend|🛏️|30|R then L|ימין ואז שמאל|Lying Side Bend|הטיה בשכיבה|Lie on your back;Slide ear toward shoulder;Return to center|שכב על הגב;החלק אוזן לכתף;חזור למרכז|savasana
neck-fan|😌|35|Flow|זרימה|Slow Neck Fan|מניפת צוואר איטית|Start chin to chest;Sweep slowly to one shoulder;Return and switch|התחל מסנטר לחזה;סרוק לאט לכתף;חזור והחלף|neck-roll
neck-corner|🧱|40|Hold|החזקה|Corner Chest Stretch|מתיחת חזה בפינה|Forearms on two walls;Lean into the corner;Neck long|אמות על שני קירות;הישען לפינה;צוואר ארוך|doorway
neck-tennis|⚽|40|Hold|החזקה|Skull Base Ball Rest|מנוחה על כדור בבסיס הגולגולת|Lie down, ball under skull base;Let the weight sink in;Breathe slowly|שכב, כדור בבסיס הגולגולת;תן למשקל לשקוע;נשום לאט|savasana
`);
window.BANK.push(`
#shoulders
sh-cross-seated|🪑|30|R then L|ימין ואז שמאל|Seated Cross-Body Stretch|מתיחת כתף חוצה גוף בישיבה|Sit tall;Pull one arm across the chest;Hold above the elbow|שב זקוף;משוך יד אחת מעל החזה;החזק מעל המרפק|cross-body
sh-cross-low|↔️|30|R then L|ימין ואז שמאל|Low Cross-Body Stretch|מתיחה חוצה גוף נמוכה|Arm across at waist height;Hold with the other hand;Keep shoulders down|יד חוצה בגובה המותן;החזק עם היד השנייה;כתפיים למטה|cross-body
sh-sleeper|🛏️|35|R then L|ימין ואז שמאל|Sleeper Stretch|מתיחת שינה|Lie on your side;Elbow bent 90 degrees;Press the wrist gently down|שכב על הצד;מרפק כפוף 90 מעלות;לחץ את שורש היד בעדינות למטה|supine-twist
sh-tricep|💪|30|R then L|ימין ואז שמאל|Overhead Triceps Stretch|מתיחת תלת-ראשי מעל הראש|Elbow up by the ear;Hand down the back;Other hand eases the elbow|מרפק למעלה ליד האוזן;יד לאורך הגב;היד השנייה מסייעת למרפק|cactus
sh-towel-behind|🧣|35|R then L|ימין ואז שמאל|Towel Behind Back|מגבת מאחורי הגב|Hold a towel, one hand high;Pull up gently with the top hand;Switch sides|החזק מגבת, יד אחת למעלה;משוך למעלה בעדינות;החלף צד|chest
sh-clasp-back|🙆|30|Hold|החזקה|Clasped Hands Behind|ידיים שלובות מאחור|Clasp hands behind you;Straighten the arms;Lift hands slightly|שלב ידיים מאחור;ישר מרפקים;הרם ידיים מעט|chest
sh-reverse-prayer|🙏|30|Hold|החזקה|Reverse Prayer|תפילה הפוכה|Palms together behind the back;Fingers point up if comfortable;Open the chest|כפות ידיים יחד מאחור;אצבעות למעלה אם נוח;פתח חזה|chest
sh-wall-chest|🧱|35|R then L|ימין ואז שמאל|Wall Chest Stretch|מתיחת חזה בקיר|Palm on the wall behind you;Turn the body away;Hold gently|כף יד על הקיר מאחור;סובב גוף לצד השני;החזק בעדינות|doorway
sh-doorway-y|🚪|35|Hold|החזקה|Doorway Y Stretch|מתיחת Y בפתח|Hands high on the frame;Step through;Keep ribs down|ידיים גבוה על המשקוף;צעד דרך;צלעות למטה|doorway
sh-doorway-t|🚪|35|Hold|החזקה|Doorway T Stretch|מתיחת T בפתח|Arms level with shoulders;Step through slowly;Chest open|ידיים בגובה כתפיים;צעד דרך לאט;חזה פתוח|doorway
sh-thread-standing|🧵|35|R then L|ימין ואז שמאל|Standing Thread|השחלה בעמידה|Hands on a table, hinge forward;Slide one arm under;Rotate the chest|ידיים על שולחן, התכופף קדימה;החלק יד אחת מתחת;סובב חזה|thread
sh-puppy|🐶|40|Hold|החזקה|Puppy Pose|תנוחת גור|On all fours, walk hands forward;Lower the chest;Hips stay over knees|על ארבע, הליכה עם הידים קדימה;הורד חזה;אגן מעל הברכיים|child
sh-child-reach|🌙|40|R then L|ימין ואז שמאל|Child's Pose Side Reach|תנוחת ילד עם הושטה לצד|Sit back in child's pose;Walk both hands to one side;Feel the side body stretch|שב לאחור בתנוחת ילד;הזז ידיים לצד אחד;הרגש מתיחה בצד|child
sh-downdog-press|🧘|35|Hold|החזקה|Downward Dog Shoulder Press|כלב מביט למטה ולחיצת כתפיים|Hands shoulder-width;Press the floor away;Let the head hang|ידיים ברוחב כתפיים;דחוף את הרצפה;תן לראש לתלות|downdog
sh-wall-dog|🧱|35|Hold|החזקה|Wall Dog|כלב בקיר|Hands on the wall;Walk back, hinge hips;Press chest toward the floor|ידיים על הקיר;צעד אחורה, כופף ירכיים;לחץ חזה לכיוון הרצפה|downdog
sh-ytw|✋|40|8 each|8 לכל תנוחה|Y-T-W Raises|הרמות Y-T-W|Hinge forward, arms hang;Lift into Y, T, then W;Squeeze blades each time|התכופף קדימה, ידיים תלויות;הרם ל-Y, ל-T ול-W;לחץ שכמות בכל פעם|blade
sh-band-apart|🎗️|35|12 reps|12 חזרות|Band Pull-Apart|משיכת גומייה לצדדים|Hold a light band at chest height;Pull hands apart;Return slowly|החזק גומייה קלה בגובה החזה;משוך ידיים לצדדים;חזור לאט|blade
sh-face-pull|🎗️|35|12 reps|12 חזרות|Band Face Pull|משיכה לפנים עם גומייה|Anchor band at chest height;Pull toward the face;Elbows high and wide|עגן גומייה בגובה החזה;משוך לכיוון הפנים;מרפקים גבוה ורחב|cactus
sh-ext-rot-wall|🧱|35|R then L|ימין ואז שמאל|Wall External Rotation|סיבוב חיצוני בקיר|Elbow bent, back of hand on wall;Press gently into the wall;Hold 5 seconds|מרפק כפוף, גב היד על הקיר;לחץ בעדינות;החזק 5 שניות|ext-rot
sh-int-rot|🔄|35|12 reps|12 חזרות|Internal Rotation Band|סיבוב פנימי עם גומייה|Elbow at the side;Rotate the forearm inward;Return slowly|מרפק בצד הגוף;סובב אמה פנימה;חזור לאט|ext-rot
sh-scap-push|✨|30|10 reps|10 חזרות|Scapular Push-Up|שכיבת סמיכה לשכמות|Plank or wall, arms straight;Sink the chest slightly;Push the blades wide|פלאנק או קיר, ידיים ישרות;הורד חזה מעט;הרחק שכמות|downdog
sh-wall-slide-lift|🧱|35|10 reps|10 חזרות|Wall Slide with Lift|החלקה בקיר עם הרמה|Forearms on the wall;Slide up and lift off;Lower slowly|אמות על הקיר;החלק למעלה והרם;הורד לאט|wall-angel
sh-pendulum-circles|🔔|40|R then L|ימין ואז שמאל|Pendulum Circles|עיגולי מטוטלת|Lean on a table;Swing the arm in small circles;Let gravity do the work|הישען על שולחן;נדנד יד בעיגולים קטנים;תן לכבידה לעבוד|pendulum
sh-pendulum-sway|🔔|40|R then L|ימין ואז שמאל|Pendulum Sway|נדנוד מטוטלת|Lean on a table;Swing the arm forward and back;Stay relaxed|הישען על שולחן;נדנד יד קדימה ואחורה;הישאר רפוי|pendulum
sh-finger-ladder|🧗|40|R then L|ימין ואז שמאל|Finger Ladder|סולם אצבעות|Face the wall;Walk the fingers up, step by step;Hold at the top|עמוד מול הקיר;טפס עם האצבעות שלב אחר שלב;החזק למעלה|wall-walk
sh-side-wall-walk|🧗|40|R then L|ימין ואז שמאל|Side Wall Walk|טיפוס צדדי בקיר|Stand sideways to the wall;Walk the hand up the wall;Hold at comfortable height|עמוד בצד לקיר;טפס עם היד למעלה;החזק בגובה נוח|wall-walk
sh-stick-reach|📏|35|10 reps|10 חזרות|Stick Overhead Reach|הרמת מקל מעל הראש|Hold a stick wide;Raise it overhead;Lower slowly behind or in front|החזק מקל ברוחב;הרם מעל הראש;הורד לאט|reach
sh-clasp-overhead|🙌|30|Hold|החזקה|Clasped Overhead Press|לחיצה מעל הראש|Interlace fingers;Press palms to the sky;Lengthen the sides|שלב אצבעות;דחוף כפות לשמיים;הארך את הצדדים|reach
sh-side-reach|🤸|30|R then L|ימין ואז שמאל|Standing Side Reach|הושטה לצד בעמידה|Reach one arm overhead;Lean to the side;Keep both hips even|הושט יד אחת מעל הראש;הטה לצד;שני צידי האגן ישרים|side
sh-eagle-seated|🦅|35|R then L|ימין ואז שמאל|Seated Eagle Arms|ידי נשר בישיבה|Cross the elbows;Wrap the forearms;Lift elbows, drop shoulders|הצלב מרפקים;לפף אמות;הרם מרפקים והורד כתפיים|eagle
sh-cow-face|🐄|35|R then L|ימין ואז שמאל|Cow Face Arms|ידי פרה|One arm over, one up the back;Reach to clasp;Use a strap if needed|יד אחת מעל ואחת מאחור;נסה לתפוס;השתמש ברצועה אם צריך|chest
sh-hug|🤗|30|8 reps|8 חזרות|Self-Hug Stretch|חיבוק עצמי|Hug yourself;Reach hands toward the shoulder blades;Open wide and repeat|חבק את עצמך;הושט ידיים לכיוון השכמות;פתח לרווחה וחזור|cross-body
sh-open-hug|🤗|30|10 reps|10 חזרות|Open and Hug|פתיחה וחיבוק|Arms wide;Swing them to a hug;Alternate the top arm|ידיים לצדדים;חבק;התחלף בזרוע העליונה|arm-circles
sh-arm-swings|⭕|30|12 reps|12 חזרות|Front and Back Swings|נדנודי ידיים קדימה ואחורה|Stand tall;Swing the arms forward and back;Keep it easy and loose|עמוד זקוף;נדנד ידיים קדימה ואחורה;בקלילות|arm-circles
sh-roll-back|😌|30|10 reps|10 חזרות|Backward Shoulder Rolls|גלגול כתפיים אחורה|Lift shoulders;Roll back slowly;Drop and pause|הרם כתפיים;גלגל אחורה לאט;הורד ועצור|shoulder-roll
sh-roll-forward|😌|30|10 reps|10 חזרות|Forward Shoulder Rolls|גלגול כתפיים קדימה|Lift shoulders;Roll forward slowly;Drop and relax|הרם כתפיים;גלגל קדימה לאט;הורד והרפה|shoulder-roll
sh-cactus-overhead|🌵|30|10 reps|10 חזרות|Cactus Overhead Slide|החלקת קקטוס למעלה|Arms in cactus;Slide the arms overhead;Return slowly|ידיים בקקטוס;החלק ידיים מעל הראש;חזור לאט|cactus
sh-cactus-twist|🌵|30|R then L|ימין ואז שמאל|Cactus Twist|סיבוב קקטוס|Arms in cactus;Rotate the chest gently;Keep elbows high|ידיים בקקטוס;סובב חזה בעדינות;מרפקים גבוה|cactus
sh-chest-supported|🛏️|40|Hold|החזקה|Chest Opener on Roll|פתיחת חזה על גליל|Lie along a rolled towel;Arms open wide;Breathe deeply|שכב לאורך מגבת מגולגלת;ידיים לרווחה;נשום עמוק|savasana
sh-prone-t|🛏️|35|10 reps|10 חזרות|Prone T Raise|הרמת T בשכיבה|Lie face down;Lift arms out to the sides;Squeeze the blades|שכב על הבטן;הרם ידיים לצדדים;לחץ שכמות|cobra
sh-superman|🦸|35|8 reps|8 חזרות|Gentle Superman|סופרמן עדין|Lie face down, arms forward;Lift arms and chest slightly;Hold 3 seconds|שכב על הבטן, ידיים קדימה;הרם ידיים וחזה מעט;החזק 3 שניות|cobra
sh-bear-hold|🐻|35|Hold|החזקה|Shoulder Bear Hold|החזקת דוב|On all fours;Lift knees slightly;Keep the shoulders packed|על ארבע;הרם ברכיים מעט;כתפיים יציבות|floor-cat
sh-plank-shift|🏋️|35|8 reps|8 חזרות|Plank Weight Shift|העברת משקל בפלאנק|Plank on hands;Shift the weight side to side;Keep the body long|פלאנק על הידיים;העבר משקל מצד לצד;גוף ארוך|downdog
sh-wrist-rock|🤲|35|10 reps|10 חזרות|Wrist Rock on All Fours|נדנוד על ארבע לשורש היד|All fours, fingers forward;Rock gently forward and back;Keep the shoulders relaxed|על ארבע, אצבעות קדימה;נדנד בעדינות קדימה ואחורה;כתפיים רפויות|floor-cat
sh-lat-stretch|🧘|35|R then L|ימין ואז שמאל|Lat Stretch on Wall|מתיחת רחב גבי בקיר|Hands on the wall, hinge hips back;Sink the chest;Feel the side of the back|ידיים על הקיר, ירכיים אחורה;הורד חזה;הרגש את צד הגב|downdog
sh-lat-child|🌙|40|R then L|ימין ואז שמאל|Lat Child's Pose|רחב גבי בתנוחת ילד|Child's pose, one hand across;Sit back toward the heels;Breathe into the side|תנוחת ילד, יד אחת חוצה;שב אחורה לעקבים;נשום לצד|child
sh-neck-shoulder|📱|30|R then L|ימין ואז שמאל|Shoulder Drop Stretch|מתיחת הורדת כתף|Hold the seat edge;Tilt head away;Let the shoulder sink|החזק את קצה הכיסא;הטה ראש לצד;תן לכתף לשקוע|trap
sh-wall-lean|🧱|35|R then L|ימין ואז שמאל|Wall Lean Shoulder Opener|פתיחת כתף בהישענות על קיר|Arm straight on the wall;Turn the chest away;Keep the shoulder low|יד ישרה על הקיר;סובב חזה הצידה;כתף נמוכה|doorway
sh-bicep-wall|🧱|30|R then L|ימין ואז שמאל|Biceps Wall Stretch|מתיחת דו-ראשי בקיר|Palm flat on the wall, thumb down;Turn away gently;Straight elbow|כף יד שטוחה על הקיר, אגודל למטה;סובב בעדינות;מרפק ישר|doorway
sh-forearm-wall|🧱|35|R then L|ימין ואז שמאל|Wall Slides One Arm|החלקת יד אחת בקיר|One forearm on the wall;Slide up gently;Lower under control|אמה אחת על הקיר;החלק למעלה בעדינות;הורד בשליטה|wall-angel
sh-hang|🧗|30|Hold|החזקה|Passive Hang|תלייה פסיבית|Hold a bar with both hands;Let the body hang;Breathe, shoulders relax|תפוס מוט בשתי ידיים;תן לגוף לתלות;נשום, כתפיים רפויות|reach
sh-door-hang|🚪|30|Hold|החזקה|Doorframe Lean Hang|הישענות מסגרת דלת|Hold the frame at head height;Lean back gently;Let the arms lengthen|החזק מסגרת בגובה הראש;הישען אחורה בעדינות;תן לידיים להתארך|reach
sh-breath-expand|✨|40|5 breaths|5 נשימות|Chest Expansion Breath|נשימת הרחבת חזה|Arms wide;Inhale and open the chest;Exhale and hug|ידיים לרווחה;שאף ופתח חזה;נשוף וחבק|chest
sh-diag-reach|↗️|30|R then L|ימין ואז שמאל|Diagonal Reach|הושטה באלכסון|Reach up and across the body;Look at the hand;Reach long|הושט למעלה ולרוחב הגוף;הבט ביד;הושט ארוך|reach
sh-thumb-down|👍|30|R then L|ימין ואז שמאל|Thumbs-Down Reach|הושטה עם אגודל למטה|Arm out, thumb down;Reach across slightly;Stay relaxed|יד לצד, אגודל למטה;הושט מעט לרוחב;הישאר רפוי|cross-body
sh-snow-angel|❄️|35|10 reps|10 חזרות|Floor Snow Angels|מלאכי שלג על הרצפה|Lie on your back;Slide arms along the floor;Overhead and back down|שכב על הגב;החלק ידיים על הרצפה;מעל הראש וחזרה|savasana
sh-supine-reach|🛏️|35|8 reps|8 חזרות|Supine Overhead Reach|הושטה בשכיבה|Lie on your back, arms up;Lower arms overhead;Keep the ribs down|שכב על הגב, ידיים למעלה;הורד ידיים מעל הראש;צלעות למטה|savasana
`);
window.BANK.push(`
#back
bk-cat-cow-slow|🐈|40|Flow|זרימה|Slow Cat-Cow|חתול-פרה איטי|On all fours;Round the spine, chin down;Arch gently, chest forward|על ארבע;עגל גב, סנטר למטה;קשת עדינה, חזה קדימה|floor-cat
bk-cat-hold|🐈|35|Hold|החזקה|Cat Hold|החזקת חתול|On all fours;Round up and hold;Breathe into the upper back|על ארבע;עגל והחזק;נשום לגב העליון|floor-cat
bk-cow-hold|🐄|35|Hold|החזקה|Cow Hold|החזקת פרה|On all fours;Lift the chest and tailbone;Hold, neck long|על ארבע;הרם חזה ועצם זנב;החזק, צוואר ארוך|floor-cat
bk-thread-needle|🧵|40|R then L|ימין ואז שמאל|Open Thread the Needle|השחלה עם פתיחה|On all fours;Slide one arm under, then reach up;Follow the hand with your eyes|על ארבע;החלק יד מתחת ואז הושט למעלה;עקוב אחרי היד במבט|thread
bk-sphinx|🦁|40|Hold|החזקה|Sphinx Pose|תנוחת ספינקס|Lie on the belly, forearms down;Lift the chest;Pelvis stays grounded|שכב על הבטן, אמות למטה;הרם חזה;אגן נשאר על הרצפה|cobra
bk-cobra-low|🐍|30|8 reps|8 חזרות|Low Cobra|קוברה נמוכה|Lie face down, hands by the ribs;Press up a little;Lower slowly|שכב על הבטן, ידיים ליד הצלעות;דחוף מעט למעלה;הורד לאט|cobra
bk-prone-prop|🛏️|40|Hold|החזקה|Prone Prop Up|התמכות על הבטן|Lie on the belly;Prop on elbows;Relax the lower back|שכב על הבטן;התמך על המרפקים;הרפה את הגב התחתון|cobra
bk-child-wide|🌙|45|Hold|החזקה|Wide-Knee Child's Pose|תנוחת ילד ברכיים רחבות|Knees wide, toes together;Sit back;Arms long ahead|ברכיים רחבות, בהונות יחד;שב אחורה;ידיים ארוכות קדימה|child
bk-child-side|🌙|40|R then L|ימין ואז שמאל|Child's Pose Side Walk|הליכה צדדית בתנוחת ילד|Start in child's pose;Walk both hands to one side;Breathe into the long side|התחל בתנוחת ילד;הזז ידיים לצד;נשום לצד המתארך|child
bk-rock-back|🪑|35|10 reps|10 חזרות|Rock Back to Heels|נדנוד לעקבים|On all fours;Sit back toward the heels;Return forward slowly|על ארבע;שב אחורה לעקבים;חזור קדימה לאט|child
bk-knee-hug-single|🤗|30|R then L|ימין ואז שמאל|Single Knee Hug|חיבוק ברך אחת|Lie on your back;Hug one knee;Other leg long|שכב על הגב;חבק ברך אחת;רגל שנייה ארוכה|knee-chest
bk-knee-rock|🤗|35|Rock|נדנוד|Knee Hug Rock|נדנוד עם חיבוק ברכיים|Hug both knees;Rock side to side;Massage the back|חבק שתי ברכיים;נדנד מצד לצד;עסה את הגב|both-knees
bk-knee-circles|🔄|35|8 each way|8 לכל כיוון|Knee Circles on Back|עיגולי ברכיים בשכיבה|Hug both knees;Draw slow circles;Switch direction|חבק שתי ברכיים;צייר עיגולים איטיים;החלף כיוון|both-knees
bk-twist-supine-low|🔀|40|R then L|ימין ואז שמאל|Low Supine Twist|סיבוב נמוך בשכיבה|Knees bent, feet flat;Lower both knees to one side;Shoulders stay down|ברכיים כפופות, כפות על הרצפה;הורד ברכיים לצד;כתפיים נשארות למטה|supine-twist
bk-twist-cross|🔀|40|R then L|ימין ואז שמאל|Crossed-Leg Supine Twist|סיבוב בשכיבה ברגליים שלובות|Cross one knee over the other;Drop both to the side;Arms in a T|שלב ברך מעל ברך;הורד לצד;ידיים בצורת T|supine-twist
bk-twist-straight|🔀|40|R then L|ימין ואז שמאל|Straight-Leg Twist|סיבוב ברגל ישרה|One leg straight on the floor;Other knee across the body;Arms wide|רגל אחת ישרה על הרצפה;ברך שנייה חוצה את הגוף;ידיים לצדדים|supine-twist
bk-twist-chair|🪑|35|R then L|ימין ואז שמאל|Chair Twist|סיבוב על כיסא|Sit tall, hold the chair back;Turn gently;Keep hips facing forward|שב זקוף, החזק גב כיסא;סובב בעדינות;אגן פונה קדימה|twist
bk-twist-seated-floor|🧘|35|R then L|ימין ואז שמאל|Easy Seated Twist|סיבוב ישיבה קלה|Cross-legged on the floor;Hand behind, hand on knee;Turn and lengthen|ישיבה מזרחית על הרצפה;יד מאחור, יד על הברך;סובב והתארך|twist
bk-twist-standing|🧍|30|R then L|ימין ואז שמאל|Standing Torso Twist|סיבוב גו בעמידה|Feet hip-width;Rotate the torso, arms loose;Pivot on the feet|רגליים ברוחב אגן;סובב גו, ידיים רפויות;הסתובב על כפות הרגליים|twist
bk-side-bend-seated|🪑|30|R then L|ימין ואז שמאל|Seated Side Bend|הטיה לצד בישיבה|Sit tall, one arm overhead;Lean to the opposite side;Keep both sit bones down|שב זקוף, יד אחת מעל הראש;הטה לצד ההפוך;שני עצמות הישיבה למטה|side
bk-side-bend-stand|🤸|30|R then L|ימין ואז שמאל|Standing Side Bend|הטיה לצד בעמידה|Reach one arm up;Lean sideways;Stay in one plane|הושט יד אחת למעלה;הטה הצידה;הישאר במישור אחד|side
bk-banana|🍌|40|R then L|ימין ואז שמאל|Banana Stretch|מתיחת בננה|Lie on your back, arms overhead;Walk feet and head to one side;Feel the long curve|שכב על הגב, ידיים מעל הראש;הזז רגליים וראש לצד;הרגש עקומה ארוכה|side
bk-forward-chair|🪑|35|Hold|החזקה|Seated Forward Fold on Chair|כפיפה קדימה על כיסא|Sit with feet wide;Fold forward between the knees;Let the head hang|שב ברגליים רחבות;התכופף קדימה בין הברכיים;תן לראש לתלות|seated-fold
bk-roll-down|🌊|35|8 reps|8 חזרות|Standing Roll Down|התגלגלות למטה בעמידה|Stand tall;Roll down one bone at a time;Roll up slowly|עמוד זקוף;התגלגל חוליה אחר חוליה;עלה לאט|forward-fold
bk-hinge-wall|🧱|35|10 reps|10 חזרות|Wall Hip Hinge|ציר ירכיים בקיר|Stand a step from the wall;Push hips back to touch it;Keep the spine long|עמוד צעד מהקיר;דחוף אגן אחורה לגעת בו;עמוד שדרה ארוך|hinge
bk-bridge-hold|🌉|35|Hold|החזקה|Bridge Hold|החזקת גשר|Lie on your back, knees bent;Lift the hips;Hold, squeeze glutes|שכב על הגב, ברכיים כפופות;הרם אגן;החזק, כווץ ישבן|bridge
bk-bridge-march|🌉|40|10 reps|10 חזרות|Bridge March|צעידת גשר|Hold a bridge;Lift one foot at a time;Keep the hips level|החזק גשר;הרם רגל אחת בכל פעם;אגן ישר|bridge
bk-bird-dog-hold|🐕|40|R then L|ימין ואז שמאל|Bird-Dog Hold|החזקת ציפור-כלב|Reach opposite arm and leg;Hold 8 seconds;Back stays flat|הושט יד ורגל מנוגדות;החזק 8 שניות;גב ישר|bird-dog
bk-bird-dog-crunch|🐕|40|8 each|8 לכל צד|Bird-Dog Crunch|כיווץ ציפור-כלב|Extend arm and leg;Bring elbow to knee;Extend again|הושט יד ורגל;קרב מרפק לברך;הושט שוב|bird-dog
bk-dead-bug|🪲|40|8 each|8 לכל צד|Dead Bug|חרק מת|Lie on your back, arms and knees up;Lower opposite arm and leg;Back stays flat|שכב על הגב, ידיים וברכיים למעלה;הורד יד ורגל מנוגדות;גב נשאר שטוח|curl-up
bk-curl-hold|🔼|35|Hold|החזקה|Curl-Up Hold|החזקת כפיפת בטן|Hands under the low back;Lift head and shoulders slightly;Hold 8 seconds|ידיים מתחת לגב התחתון;הרם ראש וכתפיים מעט;החזק 8 שניות|curl-up
bk-pelvic-clock|🕐|35|8 each way|8 לכל כיוון|Pelvic Clock|שעון אגן|Lie, knees bent;Tilt the pelvis toward 12 then 6;Then side to side|שכב, ברכיים כפופות;הטה אגן ל-12 ואז ל-6;אחר כך מצד לצד|pelvic-tilt
bk-pelvic-tilt-stand|🧍|30|10 reps|10 חזרות|Standing Pelvic Tilt|הטיית אגן בעמידה|Stand with back to wall;Flatten the low back to the wall;Release gently|עמוד עם הגב לקיר;הצמד גב תחתון לקיר;שחרר בעדינות|pelvic-tilt
bk-wall-lean|🧱|35|Hold|החזקה|Wall Posture Stand|עמידת יציבה בקיר|Heels, hips, shoulders to the wall;Let the head follow;Breathe tall|עקבים, אגן וכתפיים לקיר;הראש ממשיך אחריהם;נשום גבוה|breath
bk-open-book-side|📖|40|R then L|ימין ואז שמאל|Open Book Rotation|סיבוב ספר פתוח|Lie on your side, knees bent;Open the top arm back;Eyes follow the hand|שכב על הצד, ברכיים כפופות;פתח יד עליונה אחורה;מבט אחרי היד|open-book
bk-windshield|🚗|35|10 reps|10 חזרות|Windshield Wipers|מגבים|Lie, knees bent, feet wide;Drop both knees side to side;Move slowly|שכב, ברכיים כפופות, רגליים רחבות;הורד ברכיים מצד לצד;לאט|lumbar-rot
bk-lumbar-flex|🧘|35|Hold|החזקה|Low Back Flexion Stretch|מתיחת כפיפה לגב תחתון|Lie on your back;Pull knees gently to the chest;Hold, breathe|שכב על הגב;משוך ברכיים בעדינות לחזה;החזק ונשום|both-knees
bk-happy-rock|🧘|35|Rock|נדנוד|Happy Baby Rock|נדנוד תינוק מאושר|Hold the feet;Rock gently side to side;Let the back soften|החזק כפות רגליים;נדנד בעדינות מצד לצד;הרפה את הגב|happy
bk-thoracic-roll|🧻|40|Hold|החזקה|Thoracic Towel Roll|גליל מגבת לגב עליון|Lie on a rolled towel across the upper back;Arms wide;Breathe deeply|שכב על מגבת מגולגלת לרוחב הגב העליון;ידיים לרווחה;נשום עמוק|savasana
bk-chair-ext|🪑|35|8 reps|8 חזרות|Chair Back Extension|פתיחת גב על כיסא|Hands behind the head;Lean over the chair top;Lift the chest|ידיים מאחורי הראש;הישען על גב הכיסא;הרם חזה|thoracic-ext
bk-upper-open|🙆|35|Hold|החזקה|Upper Back Open|פתיחת גב עליון|Hands behind the head;Elbows wide;Arch gently|ידיים מאחורי הראש;מרפקים רחבים;קשת עדינה|upperback
bk-hug-round|🤗|30|Hold|החזקה|Upper Back Round|עיגול גב עליון|Hug yourself;Round the upper back;Breathe into the blades|חבק את עצמך;עגל גב עליון;נשום לשכמות|cross-body
bk-quadruped-rock|🪑|35|10 reps|10 חזרות|Quadruped Hip Rock|נדנוד אגן על ארבע|On all fours;Rock hips toward the heels;Keep the spine long|על ארבע;נדנד אגן לעקבים;עמוד שדרה ארוך|child
bk-childs-hold-long|🌙|50|Hold|החזקה|Long Child's Pose|תנוחת ילד ארוכה|Fold into child's pose;Rest the forehead down;Breathe for a full minute|התכופף לתנוחת ילד;הנח מצח למטה;נשום דקה שלמה|child
bk-side-lying-lift|🛏️|35|8 each|8 לכל צד|Side-Lying Torso Lift|הרמת גו בשכיבה על הצד|Lie on your side, elbow under shoulder;Lift the hips slightly;Hold 3 seconds|שכב על הצד, מרפק מתחת לכתף;הרם אגן מעט;החזק 3 שניות|curl-up
bk-hollow-easy|🛏️|30|Hold|החזקה|Easy Core Brace|חיזוק ליבה קל|Lie, knees bent;Brace the belly gently;Breathe while holding|שכב, ברכיים כפופות;כווץ בטן בעדינות;נשום בזמן ההחזקה|pelvic-tilt
bk-sit-tall|🪑|30|Hold|החזקה|Sit Tall Reset|איפוס ישיבה זקופה|Sit on the front of the chair;Lengthen the spine;Breathe into the ribs|שב בקצה הכיסא;הארך עמוד שדרה;נשום לצלעות|breath
bk-spine-wave|🌊|35|8 reps|8 חזרות|Seated Spine Wave|גל עמוד שדרה בישיבה|Sit tall;Roll through cat then cow;Move with breath|שב זקוף;עבור בין חתול לפרה;נוע עם הנשימה|catcow
`);
window.BANK.push(`
#hips
hp-fig4-wall|🧱|40|R then L|ימין ואז שמאל|Wall Figure-4|דמות 4 בקיר|Lie with feet on the wall;Cross one ankle over the knee;Slide the foot down to deepen|שכב עם כפות רגליים על הקיר;הצלב קרסול מעל הברך;החלק רגל למטה להעמקה|fig4
hp-fig4-stand|🧍|35|R then L|ימין ואז שמאל|Standing Figure-4|דמות 4 בעמידה|Hold a support;Cross ankle over knee;Sit back into a half squat|החזק משהו יציב;הצלב קרסול מעל ברך;שב אחורה לחצי כריעה|fig4
hp-thread-needle|🧵|40|R then L|ימין ואז שמאל|Thread the Needle Hip|השחלת מחט לירך|Lie, cross ankle over knee;Pull the thigh toward you;Keep the head down|שכב, הצלב קרסול מעל ברך;משוך ירך אליך;ראש למטה|fig4
hp-pigeon-lying|🕊️|40|R then L|ימין ואז שמאל|Reclined Pigeon|יונה בשכיבה|Lie on your back;Bend one knee across;Hug the thigh in|שכב על הגב;כופף ברך אחת לרוחב;חבק את הירך|fig4
hp-pigeon-fold|🕊️|45|R then L|ימין ואז שמאל|Folded Pigeon|יונה מקופלת|From pigeon, fold forward;Rest on the forearms;Breathe into the hip|מיונה, התכופף קדימה;נח על האמות;נשום לירך|pigeon
hp-lizard|🦎|40|R then L|ימין ואז שמאל|Lizard Lunge|לאנג' לטאה|Deep lunge, hands inside the foot;Lower the hips;Press the knee out|לאנג' עמוק, ידיים בתוך הרגל;הורד אגן;דחוף ברך החוצה|runner
hp-low-lunge-twist|🦵|40|R then L|ימין ואז שמאל|Low Lunge Twist|לאנג' נמוך עם סיבוב|Low lunge;Rotate toward the front knee;Reach the top arm up|לאנג' נמוך;סובב לכיוון הברך הקדמית;הושט יד עליונה למעלה|wgs
hp-lunge-reach|🦵|35|R then L|ימין ואז שמאל|Lunge with Overhead Reach|לאנג' עם הושטה למעלה|Low lunge;Reach both arms up;Tuck the pelvis under|לאנג' נמוך;הושט שתי ידיים למעלה;הטה אגן פנימה|lunge
hp-hip-flexor-couch|🛋️|40|R then L|ימין ואז שמאל|Couch Stretch|מתיחת ספה|Back foot up on a couch or wall;Front foot forward;Lift the torso tall|כף רגל אחורית על ספה או קיר;רגל קדמית קדימה;הרם גו גבוה|hip-flexor
hp-hip-flexor-chair|🪑|35|R then L|ימין ואז שמאל|Chair Hip Flexor|מתיחת מכופף ירך בכיסא|Sit on the chair edge;Let one leg hang back;Sit tall|שב בקצה הכיסא;תן רגל אחת לתלות אחורה;שב זקוף|hip-flexor
hp-hip-flexor-bed|🛏️|40|R then L|ימין ואז שמאל|Bed-Edge Hip Flexor|מתיחת מכופף ירך בקצה מיטה|Lie at the bed edge;Hug one knee;Let the other leg hang|שכב בקצה המיטה;חבק ברך אחת;תן רגל שנייה לתלות|knee-chest
hp-kneeling-slide|🦵|35|R then L|ימין ואז שמאל|Kneeling Hip Slide|החלקת ירך בכריעה|Half-kneeling;Shift hips forward;Hold and breathe|כריעה חצי;הזז אגן קדימה;החזק ונשום|hip-flexor
hp-90-90-switch|📐|40|8 reps|8 חזרות|90/90 Switches|החלפות 90/90|Sit in 90/90;Rotate knees to the other side;Move smoothly|שב ב-90/90;סובב ברכיים לצד השני;נוע בחלקות|ninety
hp-90-90-lean|📐|45|R then L|ימין ואז שמאל|90/90 Forward Lean|90/90 עם הישענות קדימה|Sit in 90/90;Lean over the front shin;Spine long|שב ב-90/90;הישען על השוק הקדמית;עמוד שדרה ארוך|ninety
hp-butterfly-active|🦋|35|12 reps|12 חזרות|Butterfly Flaps|פרפר מתנפנף|Soles together;Flap the knees gently;Sit tall|כפות רגליים יחד;נפנף ברכיים בעדינות;שב זקוף|butterfly
hp-butterfly-fold|🦋|45|Hold|החזקה|Butterfly Fold|פרפר עם כפיפה|Soles together;Hinge forward;Let the head hang|כפות רגליים יחד;התכופף קדימה;תן לראש לתלות|butterfly
hp-reclined-butterfly|🦋|50|Hold|החזקה|Reclined Butterfly|פרפר שכוב|Lie back, soles together;Let the knees fall open;Breathe slowly|שכב אחורה, כפות רגליים יחד;תן לברכיים להיפתח;נשום לאט|savasana
hp-frog-forearms|🐸|45|Hold|החזקה|Frog on Forearms|צפרדע על אמות|Knees wide on all fours;Lower to the forearms;Rock hips back gently|ברכיים רחבות על ארבע;רד לאמות;נדנד אגן אחורה בעדינות|frog
hp-happy-hold|🧘|40|Hold|החזקה|Happy Baby Hold|החזקת תינוק מאושר|Hold the feet;Knees toward armpits;Relax the lower back|החזק כפות רגליים;ברכיים לבתי שחי;הרפה גב תחתון|happy
hp-deep-squat-hold|🧘|45|Hold|החזקה|Deep Squat Hold|החזקת כריעה עמוקה|Feet wide, toes out;Sink into a deep squat;Press elbows into the knees|רגליים רחבות, בהונות החוצה;שקע לכריעה עמוקה;לחץ מרפקים בברכיים|squat
hp-squat-rock|🧘|40|10 reps|10 חזרות|Squat Side Rock|נדנוד צדדי בכריעה|Deep squat;Shift weight side to side;Keep heels down|כריעה עמוקה;העבר משקל מצד לצד;עקבים למטה|squat
hp-squat-support|🧱|40|Hold|החזקה|Supported Squat|כריעה נתמכת|Hold a door frame;Sink into a squat;Chest tall|החזק משקוף;שקע לכריעה;חזה גבוה|squat
hp-hip-circles-stand|🔄|35|8 each way|8 לכל כיוון|Standing Hip Circles|עיגולי ירך בעמידה|Hold a support;Draw big knee circles;Switch direction|החזק משהו יציב;צייר עיגולי ברך גדולים;החלף כיוון|side-lunge
hp-fire-hydrant|🐕|35|10 each|10 לכל צד|Fire Hydrant|ברז כיבוי|On all fours;Lift one knee out to the side;Lower slowly|על ארבע;הרם ברך הצידה;הורד לאט|hip-circles
hp-donkey|🐴|35|10 each|10 לכל צד|Donkey Kick|בעיטת חמור|On all fours;Press one heel to the sky;Keep the hips level|על ארבע;דחוף עקב לשמיים;אגן ישר|donkey
hp-clamshell-hold|🐚|40|R then L|ימין ואז שמאל|Clamshell Hold|החזקת צדפה|Side-lying, knees bent;Open the top knee;Hold 3 seconds|שכב על הצד, ברכיים כפופות;פתח ברך עליונה;החזק 3 שניות|clamshell
hp-side-leg-raise|🛏️|35|10 each|10 לכל צד|Side Leg Raise|הרמת רגל לצד|Lie on your side;Lift the top leg;Lower slowly|שכב על הצד;הרם רגל עליונה;הורד לאט|clamshell
hp-glute-bridge-single|🌉|40|R then L|ימין ואז שמאל|Single-Leg Bridge|גשר ברגל אחת|Bridge position;Extend one leg;Keep the hips level|תנוחת גשר;הושט רגל אחת;אגן ישר|bridge
hp-glute-squeeze|🍑|30|10 reps|10 חזרות|Glute Squeeze|כיווץ ישבן|Lie or stand;Squeeze the glutes for 5 seconds;Release fully|שכב או עמוד;כווץ ישבן 5 שניות;שחרר לגמרי|bridge
hp-hip-abduct-stand|🧍|35|R then L|ימין ואז שמאל|Standing Leg Swing Side|נדנוד רגל לצד בעמידה|Hold a support;Swing one leg out to the side;Control the return|החזק משהו יציב;נדנד רגל לצד;שלוט בחזרה|side-lunge
hp-hip-swing-front|🧍|35|R then L|ימין ואז שמאל|Front-Back Leg Swing|נדנוד רגל קדימה ואחורה|Hold a support;Swing the leg forward and back;Stand tall|החזק משהו יציב;נדנד רגל קדימה ואחורה;עמוד זקוף|quad
hp-adductor-rock|🐸|40|10 reps|10 חזרות|Adductor Rock Back|נדנוד מתיחת מקרבים|On all fours, one leg out to the side;Rock the hips back;Keep the spine long|על ארבע, רגל אחת לצד;נדנד אגן אחורה;עמוד שדרה ארוך|frog
hp-side-lunge-slow|🦵|40|R then L|ימין ואז שמאל|Slow Side Lunge|לאנג' צד איטי|Feet wide;Sink to one side;Keep the other leg long|רגליים רחבות;שקע לצד אחד;רגל שנייה ארוכה|side-lunge
hp-cossack|🦵|40|R then L|ימין ואז שמאל|Cossack Squat|כריעה קוזאקית|Feet wide;Shift into a deep side squat;Heel stays down|רגליים רחבות;עבור לכריעה צדדית עמוקה;עקב למטה|side-lunge
hp-seated-fig4-hinge|🪑|40|R then L|ימין ואז שמאל|Seated Figure-4 Fold|דמות 4 בישיבה עם כפיפה|Sit tall, ankle over knee;Hinge forward;Spine long|שב זקוף, קרסול מעל ברך;התכופף קדימה;עמוד שדרה ארוך|fig4-seated
hp-seated-pigeon|🪑|40|R then L|ימין ואז שמאל|Chair Pigeon|יונה בכיסא|Ankle across the knee;Press the knee gently away;Lean forward|קרסול על הברך ההפוכה;דחוף ברך בעדינות;הישען קדימה|fig4-seated
hp-knee-to-chest-stand|🧍|30|R then L|ימין ואז שמאל|Standing Knee Hug|חיבוק ברך בעמידה|Hold a support;Hug one knee up;Stand tall|החזק משהו יציב;חבק ברך למעלה;עמוד זקוף|march
hp-hip-opener-flow|🌊|50|Flow|זרימה|Hip Opener Flow|זרימת פתיחת ירכיים|Lunge, then lizard;Shift back to a half split;Repeat on the other side|לאנג', ואז לטאה;עבור לחצי ספליט;חזור בצד השני|runner
hp-psoas-lying|🛏️|40|R then L|ימין ואז שמאל|Lying Psoas Stretch|מתיחת פסואס בשכיבה|Lie on your back;Hug one knee;Press the other thigh down|שכב על הגב;חבק ברך אחת;לחץ ירך שנייה למטה|knee-chest
hp-it-band|🛏️|40|R then L|ימין ואז שמאל|IT Band Stretch|מתיחת רצועת ה-IT|Cross one leg behind;Lean to the side;Hold and breathe|שלב רגל אחת מאחור;הטה לצד;החזק ונשום|side
hp-tfl-wall|🧱|35|R then L|ימין ואז שמאל|Wall Hip Lean|הישענות ירך בקיר|Stand sideways to the wall;Push the hip toward the wall;Keep the leg straight|עמוד בצד לקיר;דחוף ירך לקיר;רגל ישרה|side
hp-groin-kneel|🧎|40|Hold|החזקה|Kneeling Groin Stretch|מתיחת מפשעה בכריעה|Kneel, one leg out to the side;Sit back;Keep the foot flat|כרע, רגל אחת לצד;שב אחורה;כף רגל שטוחה|frog
hp-pelvic-lift-wall|🧱|35|10 reps|10 חזרות|Legs-on-Wall Pelvic Lift|הרמת אגן עם רגליים על הקיר|Legs up the wall;Lift the hips slightly;Lower slowly|רגליים על הקיר;הרם אגן מעט;הורד לאט|legs-wall
hp-wall-straddle|🧱|50|Hold|החזקה|Wall Straddle|פיסוק על הקיר|Lie with legs up the wall;Let them open wide;Breathe slowly|שכב עם רגליים על הקיר;תן להן להיפתח לרווחה;נשום לאט|legs-wall
hp-happy-rock|🧘|35|Rock|נדנוד|Happy Baby Side Rock|נדנוד תינוק לצדדים|Hold the feet;Rock side to side;Breathe slowly|החזק כפות רגליים;נדנד מצד לצד;נשום לאט|happy
hp-hip-hinge-reach|🧍|35|10 reps|10 חזרות|Hip Hinge Reach|ציר ירכיים עם הושטה|Feet hip-width;Hinge and reach forward;Squeeze glutes to return|רגליים ברוחב אגן;התכופף והושט קדימה;כווץ ישבן לחזרה|hinge
hp-spine-hip-wave|🌊|40|8 reps|8 חזרות|Hip and Spine Wave|גל ירכיים ועמוד שדרה|Stand tall;Roll the pelvis forward and back;Let the spine follow|עמוד זקוף;גלגל אגן קדימה ואחורה;עמוד השדרה עוקב|spine-wave
hp-lying-leg-circle|🛏️|35|R then L|ימין ואז שמאל|Lying Leg Circles|עיגולי רגל בשכיבה|Lie on your back;Lift one leg;Draw small circles|שכב על הגב;הרם רגל אחת;צייר עיגולים קטנים|ham-strap
`);
window.BANK.push(`
#hamstrings
hm-towel-lying|🧣|40|R then L|ימין ואז שמאל|Lying Towel Hamstring|מתיחת מסטרינג עם מגבת|Lie down, towel around the foot;Lift the leg, knee soft;Pull gently|שכב, מגבת סביב כף הרגל;הרם רגל, ברך רכה;משוך בעדינות|ham-strap
hm-doorframe|🚪|45|R then L|ימין ואז שמאל|Doorframe Hamstring|מסטרינג על משקוף|Lie with a leg up the door frame;Other leg through the door;Breathe|שכב עם רגל על המשקוף;רגל שנייה דרך הפתח;נשום|ham-strap
hm-chair-fold|🪑|35|R then L|ימין ואז שמאל|Chair Hamstring Stretch|מתיחת מסטרינג על כיסא|Heel on a chair, leg straight;Hinge forward;Spine long|עקב על כיסא, רגל ישרה;התכופף קדימה;עמוד שדרה ארוך|half-split
hm-standing-heel|🧍|35|R then L|ימין ואז שמאל|Heel-Up Hamstring|מסטרינג עם עקב מורם|Place one heel forward on a step;Hinge from the hip;Back flat|הנח עקב קדימה על מדרגה;התכופף מהירך;גב ישר|half-split
hm-half-split-fold|🦵|40|R then L|ימין ואז שמאל|Half Split Fold|חצי ספליט עם כפיפה|Half split;Fold over the front leg;Flex the toes back|חצי ספליט;התכופף מעל הרגל הקדמית;כופף בהונות אחורה|half-split
hm-pyramid|🔺|40|R then L|ימין ואז שמאל|Pyramid Pose|תנוחת פירמידה|Short stance, front leg straight;Hinge forward;Hands on blocks or floor|פסיעה קצרה, רגל קדמית ישרה;התכופף קדימה;ידיים על קוביות או רצפה|forward-fold
hm-wide-fold-reach|🌅|40|Hold|החזקה|Wide Fold Reach|כפיפה רחבה עם הושטה|Feet wide;Hinge and hold the ankles;Lengthen the spine|רגליים רחבות;התכופף והחזק קרסוליים;הארך עמוד שדרה|wide-fold
hm-wide-fold-twist|🌅|40|R then L|ימין ואז שמאל|Wide Fold Twist|כפיפה רחבה עם סיבוב|Wide fold, hands down;Reach one arm up;Rotate the chest|כפיפה רחבה, ידיים למטה;הושט יד אחת למעלה;סובב חזה|wide-fold
hm-wide-fold-walk|🌅|40|Flow|זרימה|Wide Fold Hand Walk|הליכת ידיים בכפיפה רחבה|Wide fold;Walk the hands to one side;Then to the other|כפיפה רחבה;הזז ידיים לצד אחד;ואז לצד השני|wide-fold
hm-ragdoll|🧸|40|Hold|החזקה|Ragdoll Fold|כפיפת בובת סמרטוט|Hold opposite elbows;Hang forward;Sway gently|החזק מרפקים מנוגדים;תלה קדימה;נדנד בעדינות|forward-fold
hm-forward-fold-bent|🌅|40|Hold|החזקה|Bent-Knee Fold|כפיפה עם ברכיים כפופות|Fold forward, knees bent;Belly rests on the thighs;Slowly straighten|התכופף קדימה, ברכיים כפופות;בטן על הירכיים;ישר לאט|forward-fold
hm-fold-heel-lift|🌅|40|Rock|נדנוד|Fold Heel Rock|נדנוד עקבים בכפיפה|Forward fold;Rock weight to the heels;Then to the toes|כפיפה קדימה;העבר משקל לעקבים;ואז לבהונות|forward-fold
hm-seated-single|🧘|40|R then L|ימין ואז שמאל|Seated Single Leg Reach|הושטה לרגל אחת בישיבה|One leg straight;Hinge toward the foot;Chest forward|רגל אחת ישרה;התכופף לכיוון כף הרגל;חזה קדימה|single-fold
hm-seated-both|🧘|45|Hold|החזקה|Seated Both-Leg Fold|כפיפה בישיבה לשתי רגליים|Legs straight;Hinge from the hips;Reach for the shins|רגליים ישרות;התכופף מהירכיים;הושט לשוקיים|seated-fold
hm-seated-strap|🎗️|40|Hold|החזקה|Seated Strap Fold|כפיפה בישיבה עם רצועה|Strap around the feet;Sit tall;Fold forward with a long spine|רצועה סביב כפות הרגליים;שב זקוף;התכופף קדימה בגב ארוך|seated-fold
hm-seated-toe-pull|🦶|35|R then L|ימין ואז שמאל|Seated Toe Pull|משיכת בהונות בישיבה|One leg out, heel down;Pull toes back;Lean forward slightly|רגל אחת קדימה, עקב למטה;משוך בהונות אחורה;הישען מעט קדימה|single-fold
hm-wall-legs|🧱|60|Hold|החזקה|Legs on Wall Hamstring|מסטרינג עם רגליים על הקיר|Hips near the wall;Legs straight up;Flex the feet|אגן ליד הקיר;רגליים ישרות למעלה;כופף כפות רגליים|legs-wall
hm-wall-scoot|🧱|50|Hold|החזקה|Wall Scoot Stretch|מתיחה עם התקרבות לקיר|Legs up the wall;Scoot closer;Hold at a mild stretch|רגליים על הקיר;התקרב לקיר;החזק במתיחה קלה|legs-wall
hm-scissor|✂️|35|10 reps|10 חזרות|Lying Scissor Stretch|מספריים בשכיבה|Lie on your back;Lift one leg, lower the other;Alternate smoothly|שכב על הגב;הרם רגל אחת והורד שנייה;התחלף בחלקות|ham-strap
hm-active-leg-lift|🛏️|35|10 each|10 לכל רגל|Active Straight Leg Raise|הרמת רגל ישרה אקטיבית|Lie on your back;Lift one straight leg;Lower slowly|שכב על הגב;הרם רגל ישרה;הורד לאט|slr
hm-bridge-walkout|🌉|40|8 reps|8 חזרות|Hamstring Bridge Walkout|הליכת גשר למסטרינג|Bridge position;Walk the feet out;Walk back in|תנוחת גשר;הרחק כפות רגליים;חזור פנימה|bridge
hm-heel-slide-bridge|🌉|40|10 reps|10 חזרות|Heel Drag Bridge|גשר עם גרירת עקב|Lie, knees bent;Drag heels out as you lift;Return slowly|שכב, ברכיים כפופות;גרור עקבים החוצה תוך הרמה;חזור לאט|bridge
hm-good-morning|🌅|35|10 reps|10 חזרות|Good Morning Hinge|ציר בוקר טוב|Hands behind the head;Hinge, back flat;Return by squeezing glutes|ידיים מאחורי הראש;התכופף, גב ישר;חזור בכיווץ ישבן|hinge
hm-rdl-light|🏋️|40|10 reps|10 חזרות|Light Romanian Hinge|ציר רומני קל|Soft knees;Slide hands down the thighs;Stand up tall|ברכיים רכות;החלק ידיים לאורך הירכיים;עמוד זקוף|hinge
hm-single-leg-hinge|🦩|40|R then L|ימין ואז שמאל|Single-Leg Hinge|ציר על רגל אחת|Stand on one leg;Hinge and reach the other back;Stay level|עמוד על רגל אחת;התכופף והושט רגל שנייה אחורה;שמור על קו ישר|hinge
hm-nerve-floss|〰️|40|10 each|10 לכל רגל|Hamstring Nerve Floss|החלקת עצב מסטרינג|Sit tall;Straighten the knee, look up;Bend the knee, look down|שב זקוף;ישר ברך והבט למעלה;כופף ברך והבט למטה|sciatic-slide
hm-calf-ham-wall|🧱|40|R then L|ימין ואז שמאל|Wall Calf and Hamstring|מתיחת שוק ומסטרינג בקיר|Heel on the wall edge;Lean forward;Keep the leg straight|עקב בקצה הקיר;הישען קדימה;רגל ישרה|calf-wall
hm-downdog-pedal|🧘|40|Flow|זרימה|Downward Dog Pedal|כלב מביט למטה עם דיווש|Downward dog;Bend one knee at a time;Press the other heel down|כלב מביט למטה;כופף ברך אחת בכל פעם;לחץ עקב שני למטה|downdog
hm-downdog-hold|🧘|40|Hold|החזקה|Downward Dog Hold|החזקת כלב מביט למטה|Hips high;Heels reach down;Lengthen the spine|אגן גבוה;עקבים למטה;הארך עמוד שדרה|downdog
hm-runner-hamstring|🏃|40|R then L|ימין ואז שמאל|Runner's Hamstring|מסטרינג לרצים|Back knee down, front leg straight;Hinge hips back;Toes up|ברך אחורית למטה, רגל קדמית ישרה;דחוף אגן אחורה;בהונות למעלה|half-split
hm-standing-split-lite|🦩|35|R then L|ימין ואז שמאל|Easy Standing Split|ספליט עמידה קל|Hands on a chair;Lift one leg back;Keep the hips level|ידיים על כיסא;הרם רגל אחורה;אגן ישר|hinge
hm-pigeon-ham|🕊️|40|R then L|ימין ואז שמאל|Lunge to Hamstring Rock|מלאנג' למסטרינג|Low lunge;Rock back, straighten the front leg;Return|לאנג' נמוך;נדנד אחורה וישר רגל קדמית;חזור|lunge
hm-seated-twist-ham|🧘|40|R then L|ימין ואז שמאל|Seated Twist with Leg Straight|סיבוב בישיבה עם רגל ישרה|One leg straight;Cross the other over;Turn toward the bent knee|רגל אחת ישרה;שלב רגל שנייה מעל;סובב לכיוון הברך|twist
hm-calf-seated|🦶|35|R then L|ימין ואז שמאל|Seated Calf and Hamstring|שוק ומסטרינג בישיבה|Sit, leg straight;Loop a towel on the foot;Pull gently|שב, רגל ישרה;לולאת מגבת על כף הרגל;משוך בעדינות|single-fold
hm-fold-sway|🌊|35|Flow|זרימה|Standing Fold Sway|נדנוד בכפיפה בעמידה|Fold forward, knees soft;Sway side to side;Let the head hang|התכופף קדימה, ברכיים רכות;נדנד מצד לצד;ראש תלוי|forward-fold
hm-diamond-fold|💎|40|Hold|החזקה|Diamond Fold|כפיפת יהלום|Seated, soles together;Hinge forward;Reach long|ישיבה, כפות רגליים יחד;התכופף קדימה;הושט ארוך|butterfly
hm-supported-fold|🪑|50|Hold|החזקה|Supported Forward Fold|כפיפה נתמכת|Hands on a chair seat;Hinge back;Long flat spine|ידיים על מושב כיסא;דחוף אגן אחורה;גב ארוך וישר|hinge
hm-crossed-fold|🌅|40|R then L|ימין ואז שמאל|Crossed-Leg Fold|כפיפה ברגליים שלובות|Cross one leg in front;Fold forward;Switch legs|שלב רגל אחת לפנים;התכופף קדימה;החלף רגליים|forward-fold
hm-hand-to-toe|🤲|35|R then L|ימין ואז שמאל|Lying Hand-to-Toe|יד לבהונות בשכיבה|Lie on your back;Reach for the raised foot;Keep the head down|שכב על הגב;הושט לכף הרגל המורמת;ראש למטה|ham-strap
hm-cat-hamstring|🐈|35|Flow|זרימה|Cat to Hamstring Reach|מחתול להושטת מסטרינג|All fours, tuck toes;Lift hips, straighten the legs;Return|על ארבע, כופף בהונות;הרם אגן, ישר רגליים;חזור|floor-cat
hm-posterior-chain|🌊|45|Flow|זרימה|Posterior Chain Flow|זרימת שרשרת אחורית|Fold, step back to dog;Pedal the heels;Walk forward and rise|כפיפה, צעד אחורה לכלב;דווש בעקבים;צעד קדימה וקום|downdog
`);
window.BANK.push(`
#hands
hd-thumb-stretch|👍|30|R then L|ימין ואז שמאל|Thumb Stretch|מתיחת אגודל|Hold the thumb gently;Pull it back and away;Hold, no pain|החזק את האגודל בעדינות;משוך אחורה והצידה;החזק, בלי כאב|wrist-flex
hd-thumb-opposition|👌|30|10 each|10 לכל יד|Thumb to Fingertips|אגודל לקצות האצבעות|Touch thumb to each fingertip;Make a round O;Move slowly|גע באגודל בכל קצה אצבע;צור עיגול O;נוע לאט|finger-fan
hd-thumb-circles|🔄|30|10 each way|10 לכל כיוון|Thumb Circles|עיגולי אגודל|Hand relaxed;Draw big circles with the thumb;Switch direction|יד רפויה;צייר עיגולים גדולים באגודל;החלף כיוון|wrist-circles
hd-finger-lift|☝️|30|10 reps|10 חזרות|Finger Lifts|הרמות אצבעות|Palm flat on a table;Lift one finger at a time;Lower gently|כף יד שטוחה על שולחן;הרם אצבע אחת בכל פעם;הורד בעדינות|finger-fan
hd-finger-spread-band|🎗️|30|12 reps|12 חזרות|Band Finger Spread|פתיחת אצבעות עם גומייה|Rubber band around the fingers;Spread against the band;Close slowly|גומייה סביב האצבעות;פתח נגד הגומייה;סגור לאט|finger-fan
hd-fist-open|✊|30|12 reps|12 חזרות|Fist Open and Close|פתיחה וסגירה של אגרוף|Make a soft fist;Open fingers wide;Repeat slowly|אגרוף רך;פתח אצבעות לרווחה;חזור לאט|tendon-glide
hd-hook-fist|🪝|30|10 reps|10 חזרות|Hook Fist|אגרוף קרס|Fingers straight;Bend only the top two joints;Return straight|אצבעות ישרות;כופף רק שתי חוליות עליונות;חזור לישר|tendon-glide
hd-tabletop|🤲|30|10 reps|10 חזרות|Tabletop Hand|יד שולחן|Fingers straight;Bend at the knuckles to a table shape;Return|אצבעות ישרות;כופף במפרקי האצבעות לצורת שולחן;חזור|tendon-glide
hd-finger-walk|🚶|30|8 reps|8 חזרות|Finger Walk|הליכת אצבעות|Palm up, hand open;Walk fingers into a fist one by one;Open again|כף יד למעלה, יד פתוחה;סגור אצבעות לאגרוף אחת אחת;פתח שוב|tendon-glide
hd-claw|🦅|30|10 reps|10 חזרות|Claw Stretch|מתיחת ציפורן|Make a claw shape;Hold 3 seconds;Open wide|צור צורת ציפורן;החזק 3 שניות;פתח לרווחה|finger-fan
hd-finger-pull|☝️|30|R then L|ימין ואז שמאל|Finger Pull Stretch|משיכת אצבעות|Gently pull each finger back;Hold 5 seconds;Do all fingers|משוך כל אצבע אחורה בעדינות;החזק 5 שניות;עשה את כל האצבעות|wrist-ext
hd-finger-curl|☝️|30|R then L|ימין ואז שמאל|Finger Curl Stretch|מתיחת כיפוף אצבעות|Hold the fingers with the other hand;Bend them gently down;Hold|החזק את האצבעות ביד השנייה;כופף בעדינות למטה;החזק|wrist-flex
hd-wrist-flex-seat|🪑|30|R then L|ימין ואז שמאל|Seated Wrist Flexor|מתיחת שורש כף יד בישיבה|Arm straight on the table, palm up;Press the fingers down;Hold|יד ישרה על שולחן, כף למעלה;לחץ אצבעות למטה;החזק|wrist-flex
hd-wrist-ext-seat|🪑|30|R then L|ימין ואז שמאל|Seated Wrist Extensor|מתיחת פשוטי שורש בישיבה|Arm on the table, palm down;Press the back of the hand down;Hold|יד על שולחן, כף למטה;לחץ גב היד למטה;החזק|wrist-ext
hd-wrist-side|↔️|30|R then L|ימין ואז שמאל|Wrist Side Bends|הטיות שורש כף יד לצדדים|Forearm on the table, hand off the edge;Tilt toward the thumb;Then toward the pinky|אמה על שולחן, יד מחוץ לקצה;הטה לכיוון האגודל;ואז לכיוון הזרת|wrist-circles
hd-wrist-lift|🏋️|35|12 reps|12 חזרות|Wrist Curls Light|כיפוף שורש עם משקל קל|Forearm on the table, palm up;Curl the wrist up;Lower slowly|אמה על שולחן, כף למעלה;כופף שורש למעלה;הורד לאט|ecc-wrist
hd-reverse-curl|🏋️|35|12 reps|12 חזרות|Reverse Wrist Curls|כיפוף שורש הפוך|Forearm on the table, palm down;Lift the back of the hand;Lower slowly|אמה על שולחן, כף למטה;הרם גב היד;הורד לאט|ecc-wrist
hd-hammer|🔨|35|10 reps|10 חזרות|Hammer Rotations|סיבובי פטיש|Hold a light hammer or bottle;Rotate the forearm;Stop at comfort|החזק פטיש קל או בקבוק;סובב אמה;עצור בנוחות|forearm-rot
hd-pronation|🔁|30|12 reps|12 חזרות|Pronation and Supination|סיבוב אמה פנימה והחוצה|Elbow at the side;Turn palm up then down;Slow and smooth|מרפק בצד;סובב כף למעלה ולמטה;לאט ובחלקות|forearm-rot
hd-grip-squeeze|✊|30|10 reps|10 חזרות|Soft Ball Squeeze|לחיצת כדור רך|Hold a soft ball;Squeeze gently 3 seconds;Release fully|החזק כדור רך;לחץ בעדינות 3 שניות;שחרר לגמרי|tendon-glide
hd-putty|🧽|35|10 reps|10 חזרות|Putty Pinch|צביטת פלסטלינה|Press putty with thumb and finger;Pinch softly;Release|לחץ פלסטלינה עם אגודל ואצבע;צבוט בעדינות;שחרר|hd-thumb-opposition
hd-towel-wring|🧣|35|8 reps|8 חזרות|Towel Wring|סחיטת מגבת|Hold a towel with both hands;Twist like wringing;Switch direction|החזק מגבת בשתי ידיים;סובב כמו סוחט;החלף כיוון|forearm-rot
hd-prayer-stand|🙏|30|Hold|החזקה|Standing Prayer Stretch|מתיחת תפילה בעמידה|Palms together at the chest;Lower the hands;Keep palms touching|כפות יחד בחזה;הורד ידיים;שמור על מגע בכפות|prayer
hd-reverse-prayer|🙏|30|Hold|החזקה|Reverse Prayer Wrists|שורשי כף יד בתפילה הפוכה|Backs of hands together;Point fingers down;Lift the elbows gently|גב הידיים יחד;אצבעות למטה;הרם מרפקים בעדינות|prayer
hd-table-press|🪑|30|Hold|החזקה|Table Palm Press|לחיצת כף יד על שולחן|Palms on the table, fingers toward you;Lean back gently;Keep the elbows straight|כפות על שולחן, אצבעות אליך;הישען אחורה בעדינות;מרפקים ישרים|wrist-ext
hd-floor-press|🤲|35|Hold|החזקה|Floor Palm Press|לחיצת כף יד על הרצפה|On all fours, fingers back;Sit back slowly;Stay in comfort|על ארבע, אצבעות אחורה;שב אחורה לאט;הישאר בנוחות|floor-cat
hd-wrist-rock-floor|🤲|35|10 reps|10 חזרות|Wrist Rocks on the Floor|נדנוד שורש על הרצפה|On all fours;Rock the weight forward and back;Keep it gentle|על ארבע;נדנד משקל קדימה ואחורה;בעדינות|floor-cat
hd-nerve-ulnar|〰️|35|R then L|ימין ואז שמאל|Ulnar Nerve Glide|החלקת עצב אולנרי|Make an O with thumb and finger;Bring the hand to the face like a mask;Release|צור O עם אגודל ואצבע;קרב יד לפנים כמו מסכה;שחרר|median-glide
hd-nerve-radial|〰️|35|R then L|ימין ואז שמאל|Radial Nerve Glide|החלקת עצב רדיאלי|Arm down, palm back, wrist bent;Tilt head away gently;Stop at tingling|יד למטה, כף אחורה, שורש כפוף;הטה ראש לצד בעדינות;עצור אם יש נימול|median-glide
hd-nerve-median-neck|〰️|35|R then L|ימין ואז שמאל|Median Glide with Head Tilt|החלקת מדיאני עם הטיית ראש|Arm out, palm up;Tilt the head to the same side;Then away, slowly|יד לצד, כף למעלה;הטה ראש לאותו צד;ואז לצד השני, לאט|median-glide
hd-elbow-flex|💪|30|10 reps|10 חזרות|Elbow Bends|כיפופי מרפק|Arm at the side;Bend the elbow slowly;Straighten fully|יד בצד;כופף מרפק לאט;ישר לגמרי|forearm-rot
hd-elbow-ext-stretch|💪|30|R then L|ימין ואז שמאל|Elbow Extension Stretch|מתיחת פשיטת מרפק|Arm straight, palm up;Press gently on the elbow;Hold|יד ישרה, כף למעלה;לחץ בעדינות על המרפק;החזק|wrist-flex
hd-tennis-stretch|🎾|35|R then L|ימין ואז שמאל|Tennis Elbow Stretch|מתיחה למרפק טניס|Arm straight, fist, palm down;Bend the wrist down;Hold gently|יד ישרה, אגרוף, כף למטה;כופף שורש למטה;החזק בעדינות|wrist-ext
hd-golfer-stretch|⛳|35|R then L|ימין ואז שמאל|Golfer's Elbow Stretch|מתיחה למרפק גולף|Arm straight, palm up;Pull the fingers back;Hold gently|יד ישרה, כף למעלה;משוך אצבעות אחורה;החזק בעדינות|wrist-flex
hd-eccentric-flex|🏋️|40|12 reps|12 חזרות|Slow Wrist Flexor Lowering|הורדה איטית למכופפי שורש|Palm up, light weight;Lift with the other hand;Lower over 3 seconds|כף למעלה, משקל קל;הרם עם היד השנייה;הורד תוך 3 שניות|ecc-wrist
hd-tyler-twist|🎗️|40|12 reps|12 חזרות|Flexbar Twist|סיבוב גמיש|Hold a flex bar;Twist and extend the wrist;Untwist slowly|החזק מוט גמיש;סובב ופשוט שורש;שחרר לאט|forearm-rot
hd-forearm-massage|🫳|40|R then L|ימין ואז שמאל|Forearm Self-Massage|עיסוי עצמי לאמה|Squeeze the forearm;Move from wrist to elbow;Light pressure only|לחץ על האמה;נוע משורש לכיוון המרפק;לחץ קל בלבד|wrist-flex
hd-palm-massage|🫳|35|R then L|ימין ואז שמאל|Palm Self-Massage|עיסוי עצמי לכף היד|Press the thumb into the palm;Make small circles;Cover the whole palm|לחץ באגודל בכף היד;עשה עיגולים קטנים;כסה את כל כף היד|finger-fan
hd-warm-water|♨️|45|Hold|החזקה|Warm Soak Mobility|תנועתיות בהשרייה חמה|Warm water, hands relaxed;Open and close slowly;Rest between rounds|מים חמימים, ידים רפויות;פתח וסגור לאט;נוח בין סבבים|tendon-glide
hd-shake-out|👋|30|Shake|ניעור|Hand Shake-Out|ניעור ידיים|Let the arms hang;Shake hands loosely;Breathe and relax|תן לידיים לתלות;נער ידיים בקלילות;נשום והרפה|wrist-circles
hd-desk-reset|🪑|35|Flow|זרימה|Desk Hand Reset|איפוס ידיים בשולחן|Wrist flexor stretch;Extensor stretch;Finger spreads|מתיחת מכופפים;מתיחת פשוטים;פתיחות אצבעות|wrist-flex
hd-typing-break|⌨️|35|Flow|זרימה|Typing Break Flow|זרימת הפסקת הקלדה|Arms forward, circle wrists;Make a fist, open wide;Shake out|ידיים קדימה, עיגולי שורש;אגרוף ופתיחה רחבה;ניעור|wrist-circles
hd-phone-thumb|📱|30|R then L|ימין ואז שמאל|Phone Thumb Stretch|מתיחת אגודל מהטלפון|Open the hand wide;Pull the thumb gently back;Hold 5 seconds|פתח יד לרווחה;משוך אגודל אחורה בעדינות;החזק 5 שניות|hd-thumb-stretch
hd-mouse-reset|🖱️|30|R then L|ימין ואז שמאל|Mouse Hand Reset|איפוס יד העכבר|Shake the hand out;Flex and extend the wrist;Spread the fingers|נער את היד;כופף ופשוט שורש;פתח אצבעות|wrist-flex
hd-grip-release|✊|30|8 reps|8 חזרות|Grip and Release|אחיזה ושחרור|Squeeze a fist hard 3 seconds;Open fully;Shake out|אגרוף חזק 3 שניות;פתח לגמרי;נער|tendon-glide
hd-arm-lift-glide|🙌|35|8 reps|8 חזרות|Arm Raise Nerve Glide|החלקת עצב עם הרמת יד|Arm out to the side;Wrist up and down;Slow rhythm|יד לצד;שורש למעלה ולמטה;קצב איטי|median-glide
hd-pinch-lift|🤏|30|10 reps|10 חזרות|Pinch Lift|הרמה בצביטה|Pinch a small object;Lift it;Place it down slowly|צבוט חפץ קטן;הרם אותו;הנח לאט|hd-thumb-opposition
hd-coin-flip|🪙|30|10 reps|10 חזרות|Coin Flip Dexterity|דקסטריות עם מטבע|Hold a coin;Flip it over with fingers;Slow and controlled|החזק מטבע;הפוך אותו עם האצבעות;לאט ובשליטה|hd-thumb-opposition
hd-wall-palm|🧱|30|R then L|ימין ואז שמאל|Wall Palm Stretch|מתיחת כף יד בקיר|Palm flat on the wall, fingers down;Turn the body away;Hold|כף שטוחה על הקיר, אצבעות למטה;סובב גוף הצידה;החזק|wrist-ext
hd-shoulder-hand|🤲|35|Flow|זרימה|Shoulder to Fingers Flow|זרימה מכתף לאצבעות|Roll shoulders;Circle wrists;Spread fingers|גלגל כתפיים;עיגולי שורש;פתח אצבעות|wrist-circles
`);
window.BANK.push(`
#legs
lg-calf-step|🪜|35|R then L|ימין ואז שמאל|Step Calf Stretch|מתיחת שוק על מדרגה|Ball of the foot on a step;Lower the heel gently;Hold a rail|כרית כף הרגל על מדרגה;הורד עקב בעדינות;החזק מעקה|calf-wall
lg-calf-dog|🐕|35|Hold|החזקה|Calf Stretch in Dog|מתיחת שוק בכלב|Downward dog;Press one heel down;Switch feet|כלב מביט למטה;לחץ עקב אחד למטה;החלף רגל|downdog
lg-calf-towel|🧣|35|R then L|ימין ואז שמאל|Seated Towel Calf|מתיחת שוק בישיבה עם מגבת|Sit, leg straight;Towel around the ball of foot;Pull gently|שב, רגל ישרה;מגבת סביב כרית כף הרגל;משוך בעדינות|single-fold
lg-soleus-seated|🪑|35|R then L|ימין ואז שמאל|Seated Soleus Stretch|מתיחת סוליאוס בישיבה|Sit, foot flat;Slide the knee forward;Heel stays down|שב, כף רגל שטוחה;דחוף ברך קדימה;עקב למטה|ankle-circles
lg-calf-raise-both|🧍|35|12 reps|12 חזרות|Double Calf Raise|הרמת עקבים כפולה|Hold a support;Rise onto the toes;Lower slowly|החזק משהו יציב;עלה על הבהונות;הורד לאט|calf-hold
lg-calf-raise-single|🦩|40|10 each|10 לכל רגל|Single Calf Raise|הרמת עקב ברגל אחת|Hold a support;Rise on one foot;Lower in 3 seconds|החזק משהו יציב;עלה על רגל אחת;הורד תוך 3 שניות|heel-drop
lg-calf-seated-raise|🪑|35|15 reps|15 חזרות|Seated Calf Raise|הרמת עקבים בישיבה|Sit, feet flat;Lift the heels;Lower slowly|שב, כפות רגליים שטוחות;הרם עקבים;הורד לאט|ankle-circles
lg-toe-raise|🦶|30|15 reps|15 חזרות|Toe Raises|הרמת בהונות|Stand with heels down;Lift the toes;Lower slowly|עמוד עם עקבים למטה;הרם בהונות;הורד לאט|calf-hold
lg-heel-walk|🚶|35|Walk|הליכה|Heel Walk|הליכה על עקבים|Walk with toes lifted;Small steps;Stay tall|לך עם בהונות מורמות;צעדים קטנים;עמוד זקוף|calf-hold
lg-toe-walk|🚶|35|Walk|הליכה|Toe Walk|הליכה על בהונות|Rise on the toes;Walk slowly;Stay tall|עלה על בהונות;לך לאט;עמוד זקוף|calf-hold
lg-ankle-alphabet|🔤|45|Each foot|לכל רגל|Ankle Alphabet|אלפבית בקרסול|Sit, lift one foot;Trace letters with the toes;Move from the ankle|שב, הרם רגל אחת;צייר אותיות עם הבהונות;נוע מהקרסול|ankle-circles
lg-ankle-pump|🦶|30|20 reps|20 חזרות|Ankle Pumps|משאבות קרסול|Lie or sit;Point and flex the foot;Move through the full range|שכב או שב;כוון וכופף כף רגל;נוע בטווח מלא|ankle-circles
lg-ankle-band-in|🎗️|35|12 each|12 לכל רגל|Band Ankle Inversion|היפוך קרסול עם גומייה|Sit, band around the foot;Turn the sole inward;Return slowly|שב, גומייה סביב כף הרגל;סובב כף פנימה;חזור לאט|ankle-circles
lg-ankle-band-out|🎗️|35|12 each|12 לכל רגל|Band Ankle Eversion|אברסיה בקרסול עם גומייה|Sit, band around the foot;Turn the sole outward;Return slowly|שב, גומייה סביב כף הרגל;סובב כף החוצה;חזור לאט|ankle-circles
lg-ankle-knee-wall|🧱|35|10 each|10 לכל רגל|Knee-to-Wall Ankle|ברך לקיר לקרסול|Foot a hand-length from the wall;Push the knee to the wall;Heel stays down|כף רגל במרחק יד מהקיר;דחוף ברך לקיר;עקב למטה|calf-wall
lg-single-leg-balance|🦩|35|R then L|ימין ואז שמאל|Single-Leg Balance|שיווי משקל על רגל אחת|Stand on one foot;Eyes forward;Hold steady|עמוד על רגל אחת;מבט קדימה;החזק יציב|march
lg-balance-eyes-closed|🦩|30|R then L|ימין ואז שמאל|Balance Eyes Closed|שיווי משקל בעיניים עצומות|Near a wall for safety;Stand on one foot;Close the eyes briefly|ליד קיר לביטחון;עמוד על רגל אחת;עצום עיניים לרגע|march
lg-tandem-stand|🧍|30|R then L|ימין ואז שמאל|Tandem Stand|עמידת עקב לבהונות|One foot in front of the other;Stand tall;Hold steady|רגל אחת לפני השנייה;עמוד זקוף;החזק יציב|calf-hold
lg-foot-short|🦶|35|10 reps|10 חזרות|Short Foot|כף רגל קצרה|Sit, foot flat;Draw the ball toward the heel;Lift the arch slightly|שב, כף רגל שטוחה;משוך כרית לכיוון העקב;הרם קשת מעט|towel-scrunch
lg-toe-spread|🦶|30|10 reps|10 חזרות|Toe Spread|פתיחת בהונות|Sit, foot flat;Spread the toes wide;Hold 3 seconds|שב, כף רגל שטוחה;פתח בהונות לרווחה;החזק 3 שניות|towel-scrunch
lg-big-toe-lift|🦶|30|10 reps|10 חזרות|Big Toe Lift|הרמת בוהן גדולה|Sit, foot flat;Lift only the big toe;Lower it slowly|שב, כף רגל שטוחה;הרם רק את הבוהן הגדולה;הורד לאט|towel-scrunch
lg-marble-pickup|🔮|40|10 reps|10 חזרות|Marble Pickup|הרמת גולות|Sit, marbles on the floor;Pick one with the toes;Drop it in a cup|שב, גולות על הרצפה;הרם אחת עם הבהונות;הפל לכוס|towel-scrunch
lg-toe-yoga|🦶|35|8 reps|8 חזרות|Toe Yoga|יוגה לבהונות|Lift the big toe, press the others;Switch;Move slowly|הרם בוהן גדולה ולחץ את האחרות;החלף;נוע לאט|towel-scrunch
lg-plantar-wall|🧱|35|R then L|ימין ואז שמאל|Wall Plantar Stretch|מתיחת כף רגל בקיר|Toes up the wall, heel down;Lean forward gently;Hold|בהונות על הקיר, עקב למטה;הישען קדימה בעדינות;החזק|calf-wall
lg-plantar-kneel|🧎|40|Hold|החזקה|Kneeling Toe Stretch|מתיחת בהונות בכריעה|Kneel with toes tucked;Sit back gently;Stop if painful|כרע עם בהונות כפופות;שב אחורה בעדינות;עצור אם כואב|child
lg-arch-roll|⚽|45|R then L|ימין ואז שמאל|Arch Ball Roll|גלגול כדור בקשת|Ball under the arch;Roll slowly;Light pressure|כדור מתחת לקשת;גלגל לאט;לחץ קל|ball-roll
lg-bottle-roll|🧴|45|R then L|ימין ואז שמאל|Frozen Bottle Roll|גלגול בקבוק קפוא|Sit, bottle under the foot;Roll from heel to toes;Keep pressure gentle|שב, בקבוק מתחת לכף הרגל;גלגל מהעקב לבהונות;לחץ עדין|ball-roll
lg-sole-massage|🫳|40|R then L|ימין ואז שמאל|Sole Self-Massage|עיסוי עצמי לכף הרגל|Sit, foot across the knee;Thumbs press the sole;Move heel to toe|שב, כף רגל על הברך;אגודלים לוחצים את כף הרגל;נוע מעקב לבהונות|plantar
lg-shin-stretch|🦵|35|R then L|ימין ואז שמאל|Shin Stretch|מתיחת שוק קדמית|Kneel, tops of the feet down;Sit gently back;Stay in comfort|כרע, גב כפות הרגליים למטה;שב אחורה בעדינות;הישאר בנוחות|child
lg-tib-wall|🧱|35|R then L|ימין ואז שמאל|Tibialis Wall Stretch|מתיחת שריר שוק קדמי בקיר|Stand a step from the wall;Toe on the floor behind;Press gently|עמוד צעד מהקיר;בהונות על הרצפה מאחור;לחץ בעדינות|calf-wall
lg-knee-extension|🪑|35|10 each|10 לכל רגל|Seated Knee Extension|פשיטת ברך בישיבה|Sit tall;Straighten one knee;Hold 3 seconds|שב זקוף;ישר ברך אחת;החזק 3 שניות|ankle-circles
lg-knee-flex-heel|🪑|35|10 each|10 לכל רגל|Seated Heel Slide|החלקת עקב בישיבה|Sit tall;Slide the heel back under the chair;Return|שב זקוף;החלק עקב אחורה מתחת לכיסא;חזור|ankle-circles
lg-terminal-ext|🎗️|35|12 reps|12 חזרות|Terminal Knee Extension|פשיטת ברך סופית|Band behind the knee;Straighten the knee;Squeeze the thigh|גומייה מאחורי הברך;ישר את הברך;כווץ ירך|calf-hold
lg-mini-squat|🧍|35|10 reps|10 חזרות|Mini Squat|כריעה קטנה|Hold a support;Bend the knees slightly;Stand tall|החזק משהו יציב;כופף ברכיים מעט;עמוד זקוף|wall-sit
lg-step-up|🪜|40|8 each|8 לכל רגל|Low Step-Up|עלייה על מדרגה נמוכה|Hold a rail;Step up with one foot;Lower slowly|החזק מעקה;עלה עם רגל אחת;רד לאט|march
lg-step-down|🪜|40|8 each|8 לכל רגל|Slow Step-Down|ירידה איטית ממדרגה|Stand on a low step;Lower the other heel slowly;Tap and return|עמוד על מדרגה נמוכה;הורד עקב שני לאט;גע וחזור|heel-drop
lg-quad-set|🦵|30|10 reps|10 חזרות|Quad Set|כיווץ ארבע-ראשי|Sit or lie, leg straight;Tighten the thigh;Hold 5 seconds|שב או שכב, רגל ישרה;כווץ ירך;החזק 5 שניות|slr
lg-slr-side|🛏️|35|10 each|10 לכל רגל|Side Lying Leg Raise|הרמת רגל בשכיבה צידית|Lie on your side;Lift the top leg;Lower slowly|שכב על הצד;הרם רגל עליונה;הורד לאט|clamshell
lg-slr-prone|🛏️|35|10 each|10 לכל רגל|Prone Leg Lift|הרמת רגל על הבטן|Lie face down;Lift one straight leg;Lower slowly|שכב על הבטן;הרם רגל ישרה;הורד לאט|cobra
lg-hamstring-curl-lie|🛏️|35|10 each|10 לכל רגל|Prone Heel to Glute|עקב לישבן בשכיבה|Lie face down;Bend the knee, heel to glute;Lower slowly|שכב על הבטן;כופף ברך, עקב לישבן;הורד לאט|cobra
lg-quad-stand|🧍|30|R then L|ימין ואז שמאל|Easy Quad Stretch|מתיחת ירך קדמית קלה|Hold a support;Heel to glute;Knees together|החזק משהו יציב;עקב לישבן;ברכיים קרובות|quad
lg-quad-lie|🛏️|35|R then L|ימין ואז שמאל|Side-Lying Quad|מתיחת ירך בשכיבה צידית|Lie on your side;Pull the heel to the glute;Hips stay stacked|שכב על הצד;משוך עקב לישבן;אגן ישר|quad
lg-wall-slide-knee|🧱|35|10 reps|10 חזרות|Wall Slide Squat|החלקת כריעה בקיר|Back on the wall;Slide down a little;Slide back up|גב על הקיר;החלק מעט למטה;חזור למעלה|wall-sit
lg-bridge-knee|🌉|35|10 reps|10 חזרות|Bridge for Knees|גשר לברכיים|Lie, knees bent;Lift the hips;Lower slowly|שכב, ברכיים כפופות;הרם אגן;הורד לאט|bridge
lg-patella-glide|🦵|35|R then L|ימין ואז שמאל|Kneecap Glide|החלקת פיקה|Sit, leg straight and relaxed;Gently move the kneecap side to side;Light touch|שב, רגל ישרה ורפויה;הזז פיקה בעדינות מצד לצד;מגע קל|slr
lg-foam-calf|🧻|40|R then L|ימין ואז שמאל|Calf Roll|גלגול שוק|Roll under the calf;Move slowly;Pause on tender spots|גלגל מתחת לשוק;נוע לאט;עצור בנקודות רגישות|ham-strap
lg-leg-swing-walk|🚶|35|Walk|הליכה|Gentle Walking Warm-Up|חימום הליכה עדין|Walk slowly;Lift the knees a little;Swing the arms|לך לאט;הרם ברכיים מעט;נדנד ידיים|quad
lg-ankle-rock-stand|🧍|35|10 reps|10 חזרות|Standing Ankle Rock|נדנוד קרסול בעמידה|Stand tall;Rock from heels to toes;Stay controlled|עמוד זקוף;נדנד מעקבים לבהונות;בשליטה|calf-hold
lg-circle-knee|🔄|35|8 each way|8 לכל כיוון|Knee Circles Standing|עיגולי ברכיים בעמידה|Feet together, hands on knees;Make small circles;Switch direction|רגליים יחד, ידיים על ברכיים;עיגולים קטנים;החלף כיוון|squat
lg-leg-routine|🌊|50|Flow|זרימה|Legs and Feet Flow|זרימת רגליים וכפות|Calf stretch;Ankle circles;Toe spreads|מתיחת שוק;עיגולי קרסול;פתיחת בהונות|calf-wall
`);
window.BANK.push(`
#full
fl-wake-up|🌅|45|Flow|זרימה|Wake-Up Flow|זרימת התעוררות|Reach up tall;Fold forward;Roll up slowly|הושט למעלה;התכופף קדימה;התגלגל למעלה לאט|reach
fl-sun-lite|☀️|50|Flow|זרימה|Easy Sun Flow|זרימת שמש קלה|Reach up;Fold;Step back to dog;Return|הושט למעלה;התכופף;צעד אחורה לכלב;חזור|downdog
fl-cat-cow-child|🐈|45|Flow|זרימה|Cat-Cow to Child|חתול-פרה לילד|Cat-cow 5 times;Sit back into child;Breathe|חתול-פרה 5 פעמים;שב אחורה לילד;נשום|catcow
fl-dog-cobra|🐕|45|Flow|זרימה|Dog to Cobra|כלב לקוברה|Downward dog;Lower to the floor;Lift into cobra|כלב מביט למטה;רד לרצפה;הרם לקוברה|cobra
fl-lunge-twist-flow|🦵|50|R then L|ימין ואז שמאל|Lunge Twist Flow|זרימת לאנג' וסיבוב|Low lunge;Twist open;Return|לאנג' נמוך;סובב החוצה;חזור|wgs
fl-wgs-short|🌍|50|R then L|ימין ואז שמאל|Short World's Greatest|הנמתחת הגדולה קצרה|Lunge, elbow down;Rotate and reach up;Switch|לאנג', מרפק למטה;סובב והושט למעלה;החלף|wgs
fl-squat-reach|🧘|40|8 reps|8 חזרות|Squat to Reach|כריעה והושטה|Deep squat;Stand and reach up;Repeat|כריעה עמוקה;קום והושט למעלה;חזור|squat
fl-fold-roll|🌅|40|6 reps|6 חזרות|Fold and Roll Up|כפיפה והתגלגלות|Hang forward;Roll up one vertebra at a time;Breathe|תלה קדימה;התגלגל חוליה חוליה;נשום|forward-fold
fl-side-reach-flow|🌙|40|R then L|ימין ואז שמאל|Side Reach Flow|זרימת הושטה לצד|Reach up;Lean to the side;Switch|הושט למעלה;הטה לצד;החלף|side
fl-arm-swing|👐|35|20 reps|20 חזרות|Arm Swings|נדנוד ידיים|Swing the arms across the chest;Open wide;Keep it easy|נדנד ידיים על החזה;פתח לרווחה;בקלילות|arm-circles
fl-hip-shoulder|🔄|45|Flow|זרימה|Hips and Shoulders|ירכיים וכתפיים|Shoulder rolls;Hip circles;Neck tilts|גלגול כתפיים;עיגולי אגן;הטיות צוואר|shoulder-roll
fl-office-reset|🪑|50|Flow|זרימה|Office Reset|איפוס משרדי|Seated twist;Neck tilt;Wrist stretch|סיבוב בישיבה;הטיית צוואר;מתיחת שורש יד|twist
fl-desk-break|💻|45|Flow|זרימה|Desk Break|הפסקה בשולחן|Stand and reach;Chest opener;Shoulder rolls|קום והושט;פתיחת חזה;גלגול כתפיים|chest
fl-evening-wind|🌙|60|Flow|זרימה|Evening Wind-Down|הרגעה לערב|Child pose;Supine twist;Legs on wall|תנוחת ילד;סיבוב שכוב;רגליים על קיר|child
fl-bed-stretch|🛏️|50|Flow|זרימה|Bed Stretch|מתיחה במיטה|Reach overhead lying down;Knee hug;Gentle twist|הושט מעל הראש בשכיבה;חיבוק ברך;סיבוב עדין|knee-chest
fl-bed-twist|🛏️|40|R then L|ימין ואז שמאל|Bed Twist|סיבוב במיטה|Knees bent;Drop both knees to one side;Switch|ברכיים כפופות;הפל שתי ברכיים לצד;החלף|supine-twist
fl-morning-spine|🌅|45|Flow|זרימה|Morning Spine|עמוד שדרה בבוקר|Cat-cow;Thread the needle;Child pose|חתול-פרה;השחלת מחט;תנוחת ילד|catcow
fl-post-run|🏃|60|Flow|זרימה|Post-Run Flow|זרימה אחרי ריצה|Quad stretch;Calf stretch;Hamstring fold|מתיחת ירך קדמית;מתיחת שוק;כפיפת מסטרינג|quad
fl-post-gym|🏋️|60|Flow|זרימה|Post-Gym Flow|זרימה אחרי חדר כושר|Chest stretch;Hip flexor;Hamstring|מתיחת חזה;מתיחת מכופף ירך;מסטרינג|chest
fl-post-walk|🚶|50|Flow|זרימה|Post-Walk Flow|זרימה אחרי הליכה|Calf;Quad;Hip flexor|שוק;ירך קדמית;מכופף ירך|calf-wall
fl-long-drive|🚗|50|Flow|זרימה|After a Long Drive|אחרי נסיעה ארוכה|Hip flexor lunge;Back extension;Neck rolls|לאנג' מכופף ירך;פשיטת גב;גלגול צוואר|lunge
fl-flight-reset|✈️|50|Flow|זרימה|Flight Reset|איפוס אחרי טיסה|Ankle circles;Seated twist;Standing fold|עיגולי קרסול;סיבוב בישיבה;כפיפה בעמידה|ankle-circles
fl-standing-flow|🧍|50|Flow|זרימה|Standing Full Flow|זרימה מלאה בעמידה|Reach;Side bend;Fold;Squat|הושטה;הטיה לצד;כפיפה;כריעה|reach
fl-floor-flow|🛏️|55|Flow|זרימה|Floor Full Flow|זרימה מלאה על הרצפה|Knee hug;Twist;Bridge;Child|חיבוק ברך;סיבוב;גשר;ילד|knee-chest
fl-pigeon-twist-flow|🕊️|50|R then L|ימין ואז שמאל|Pigeon to Twist|יונה לסיבוב|Pigeon;Lift the chest;Twist gently|יונה;הרם חזה;סובב בעדינות|pigeon
fl-dog-lunge|🐕|45|R then L|ימין ואז שמאל|Dog to Lunge|כלב ללאנג'|Downward dog;Step one foot forward;Settle into lunge|כלב מביט למטה;צעד רגל קדימה;שקע ללאנג'|runner
fl-frog-child|🐸|45|Flow|זרימה|Frog to Child|צפרדע לילד|Frog pose;Sit back;Rest in child|צפרדע;שב אחורה;נח בילד|frog
fl-bridge-twist|🌉|45|Flow|זרימה|Bridge and Twist|גשר וסיבוב|Bridge up;Lower;Drop knees to the side|גשר למעלה;הורד;הפל ברכיים לצד|bridge
fl-happy-twist|🧘|45|Flow|זרימה|Happy Baby to Twist|תינוק מאושר לסיבוב|Happy baby;Release the legs;Twist to a side|תינוק מאושר;שחרר רגליים;סובב לצד|happy
fl-open-book-flow|📖|45|R then L|ימין ואז שמאל|Open Book Flow|זרימת ספר פתוח|Side-lying;Open the top arm back;Return|שכב על הצד;פתח יד עליונה אחורה;חזור|open-book
fl-wall-flow|🧱|50|Flow|זרימה|Wall Flow|זרימה בקיר|Wall angels;Chest opener;Legs on wall|מלאכי קיר;פתיחת חזה;רגליים על קיר|wall-angel
fl-chair-flow|🪑|50|Flow|זרימה|Chair Full Flow|זרימה מלאה בכיסא|Seated cat-cow;Twist;Figure-4;Fold|חתול-פרה בישיבה;סיבוב;דמות 4;כפיפה|fig4-seated
fl-balance-flow|🦩|45|Flow|זרימה|Balance Flow|זרימת שיווי משקל|Stand on one foot;Hinge;Reach|עמוד על רגל אחת;התכופף;הושט|hinge
fl-core-stretch|🔥|40|Hold|החזקה|Core Stretch|מתיחת ליבה|Cobra;Lift the chest;Relax the belly|קוברה;הרם חזה;הרפה בטן|cobra
fl-sphinx|🦁|45|Hold|החזקה|Sphinx Hold|החזקת ספינקס|Lie on the belly;Rest on forearms;Breathe|שכב על הבטן;נח על האמות;נשום|cobra
fl-deep-breath|🌬️|60|Breath|נשימה|Deep Belly Breath|נשימת בטן עמוקה|Lie down;Breathe into the belly;Slow exhale|שכב;נשום לבטן;נשיפה איטית|breath
fl-box-breath|🌬️|60|Breath|נשימה|Box Breathing|נשימת קופסה|Inhale 4;Hold 4;Exhale 4;Hold 4|שאף 4;החזק 4;נשוף 4;החזק 4|breath
fl-body-scan|🧘|90|Rest|מנוחה|Body Scan Rest|סריקת גוף ומנוחה|Lie still;Relax each body part;Breathe slowly|שכב בשקט;הרפה כל חלק בגוף;נשום לאט|savasana
fl-legs-wall-rest|🧱|90|Rest|מנוחה|Legs-Up Rest|מנוחה עם רגליים למעלה|Legs up the wall;Arms open;Breathe|רגליים על הקיר;ידיים פתוחות;נשום|legs-wall
fl-child-long|🧒|60|Hold|החזקה|Long Child Pose|ילד ארוך|Knees wide;Arms forward;Rest|ברכיים רחבות;ידיים קדימה;נח|child
fl-seated-flow|🧘|50|Flow|זרימה|Seated Floor Flow|זרימה בישיבה על הרצפה|Butterfly;Fold;Twist|פרפר;כפיפה;סיבוב|butterfly
fl-neck-shoulder-quick|💆|40|Flow|זרימה|Quick Neck and Shoulders|צוואר וכתפיים מהיר|Neck tilt;Shoulder rolls;Chest opener|הטיית צוואר;גלגול כתפיים;פתיחת חזה|neck-roll
fl-back-quick|🔙|40|Flow|זרימה|Quick Back Relief|הקלה מהירה לגב|Knee hug;Twist;Cat-cow|חיבוק ברך;סיבוב;חתול-פרה|knee-chest
fl-hip-quick|🦴|40|Flow|זרימה|Quick Hip Release|שחרור מהיר לירכיים|Figure-4;Butterfly;Lunge|דמות 4;פרפר;לאנג'|fig4
fl-leg-quick|🦵|40|Flow|זרימה|Quick Leg Release|שחרור מהיר לרגליים|Calf;Quad;Hamstring|שוק;ירך קדמית;מסטרינג|quad
fl-mobility-5|⏱️|60|Flow|זרימה|5-Minute Mobility|תנועתיות 5 דקות|Joint circles;Squat;Reach and fold|עיגולי מפרקים;כריעה;הושטה וכפיפה|squat
fl-mobility-10|⏱️|60|Flow|זרימה|10-Minute Mobility|תנועתיות 10 דקות|Hips;Spine;Shoulders in sequence|ירכיים;עמוד שדרה;כתפיים ברצף|wgs
fl-full-stretch|🌍|60|Flow|זרימה|Head-to-Toe Stretch|מתיחה מהראש עד הרגליים|Neck;Shoulders;Back;Hips;Legs|צוואר;כתפיים;גב;ירכיים;רגליים|reach
fl-kids-play|🧒|40|Flow|זרימה|Playful Stretch|מתיחה משחקית|Reach like a tree;Fold like a ragdoll;Squat like a frog|הושט כמו עץ;התכופף כמו בובה;כרע כמו צפרדע|squat
fl-senior-gentle|🧓|45|Flow|זרימה|Gentle Seated Flow|זרימה עדינה בישיבה|Seated arm lifts;Gentle twist;Ankle circles|הרמת ידיים בישיבה;סיבוב עדין;עיגולי קרסול|twist
`);

window.BANK.push(`
#hamstrings
hs-standing-toe-reach|🦵|30|Hold|החזקה|Standing Toe Reach|הושטה לבהונות בעמידה|Stand with feet hip-width;Hinge forward with a soft knee;Hold and breathe, no bouncing|עמוד ברוחב ירכיים;התכופף קדימה עם ברך רכה;החזק ונשום, בלי קפיצות|forward-fold
hs-chair-fold|🪑|30|Hold|החזקה|Chair Hamstring Fold|כפיפת מסטרינג על כיסא|Sit at the edge of a chair;Extend one leg, heel on floor;Lean forward with a long spine|שב בקצה כיסא;ישר רגל אחת, עקב על הרצפה;התכופף קדימה בגב ארוך|seated-fold
hs-doorway-leg|🚪|40|R then L|ימין ואז שמאל|Doorway Leg Raise|הרמת רגל בפתח דלת|Lie by a doorway;Rest one heel up the frame;Let the leg relax and hold|שכב ליד פתח דלת;הנח עקב אחד על המשקוף;הרפה את הרגל והחזק|legs-wall
hs-towel-lift|🧣|30|R then L|ימין ואז שמאל|Towel Leg Lift|הרמת רגל עם מגבת|Lie on your back with a towel around the foot;Raise the leg gently;Hold, keep the other leg relaxed|שכב על הגב עם מגבת סביב כף הרגל;הרם את הרגל בעדינות;החזק, הרגל השנייה רפויה|ham-strap
hs-bent-knee-fold|🙇|30|Hold|החזקה|Bent-Knee Fold|כפיפה עם ברכיים כפופות|Stand with knees slightly bent;Fold forward and hang;Slowly straighten a little at a time|עמוד עם ברכיים מעט כפופות;התכופף קדימה ותלה;ישר את הברכיים מעט בכל פעם|forward-fold
hs-step-stretch|🪜|30|R then L|ימין ואז שמאל|Low Step Hamstring Stretch|מתיחת מסטרינג על מדרגה|Place one heel on a low step;Keep the leg straight;Hinge forward from the hips|הנח עקב אחד על מדרגה נמוכה;שמור על רגל ישרה;התכופף קדימה מהירכיים|single-fold
hs-wall-slide|🧱|40|Hold|החזקה|Wall Leg Slide|החלקת רגליים על הקיר|Lie with legs up the wall;Slide feet slightly apart;Breathe and let the backs of the legs soften|שכב עם רגליים על הקיר;הרחק את הרגליים מעט;נשום והרפה את גב הרגליים|legs-wall
hs-sit-wide-fold|🧘|40|Hold|החזקה|Seated Wide Fold|כפיפה בישיבה פסוקה|Sit with legs wide;Walk hands forward;Stay where it feels comfortable|שב עם רגליים פסוקות;הליכה עם הידיים קדימה;הישאר במקום נוח|wide-fold
hs-dynamic-sweep|🌬️|30|Flow|זרימה|Gentle Leg Swings|נדנוד רגל עדין|Hold a wall for support;Swing one leg forward and back;Keep it small and smooth|החזק קיר לתמיכה;נדנד רגל קדימה ואחורה;שמור על תנועה קטנה וחלקה|slr
#back
bk-wall-roll-down|🧱|40|Flow|זרימה|Wall Roll-Down|גלגול לאורך הקיר|Stand with back near a wall;Tuck chin and roll down slowly;Roll back up one vertebra at a time|עמוד עם הגב ליד קיר;קפל סנטר וגלגל למטה לאט;גלגל למעלה חוליה אחר חוליה|forward-fold
bk-seated-cat-cow|🐈|40|Flow|זרימה|Seated Cat-Cow|חתול-פרה בישיבה|Sit tall with hands on knees;Arch the back and look up;Round the back and look down|שב זקוף עם ידיים על הברכיים;קמר את הגב והבט למעלה;עגל את הגב והבט למטה|catcow
bk-knee-sway|🌊|40|Flow|זרימה|Knee Sway|נדנוד ברכיים|Lie on your back with knees bent;Let both knees sway to one side;Sway to the other side slowly|שכב על הגב עם ברכיים כפופות;הנח את הברכיים לצד אחד;עבור לצד השני לאט|both-knees
bk-childs-side-reach|🧒|30|R then L|ימין ואז שמאל|Child's Pose Side Reach|תנוחת ילד עם הושטה לצד|Start in child's pose;Walk both hands to one side;Breathe into the opposite ribs|התחל בתנוחת ילד;הליכה עם הידיים לצד אחד;נשום אל הצלעות בצד הנגדי|child
bk-prone-elbow-rock|🪑|30|Flow|זרימה|Prone Elbow Rock|נדנוד על המרפקים|Lie on your belly on forearms;Rock very gently forward and back;Keep the neck long and breathe|שכב על הבטן על האמות;נדנד בעדינות רבה קדימה ואחורה;שמור צוואר ארוך ונשום|cobra
bk-standing-side-bend|🌳|30|R then L|ימין ואז שמאל|Standing Side Bend|הטיה לצד בעמידה|Stand with feet hip-width;Reach one arm overhead;Bend gently to the side|עמוד ברוחב ירכיים;הושט יד אחת מעל הראש;התכופף לצד בעדינות|side
bk-reclined-twist-hug|🔄|40|R then L|ימין ואז שמאל|Reclined Twist and Hug|סיבוב שכיבה וחיבוק|Lie on your back;Draw one knee across the body;Hold the knee gently and breathe|שכב על הגב;משוך ברך אחת לרוחב הגוף;החזק את הברך בעדינות ונשום|supine-twist
#hips
hp-low-lunge-reach|🏃|40|R then L|ימין ואז שמאל|Low Lunge Reach|לאנג' נמוך עם הושטה|Step into a low lunge;Reach the arms overhead;Sink the hips forward gently|צעד ללאנג' נמוך;הושט ידיים מעל הראש;הנמך את הירכיים קדימה בעדינות|lunge
hp-seated-fig4-chair|🪑|40|R then L|ימין ואז שמאל|Chair Figure-4|דמות 4 על כיסא|Sit tall on a chair;Cross ankle over opposite knee;Lean forward until you feel a stretch|שב זקוף על כיסא;הצלב קרסול מעל הברך הנגדית;התכופף קדימה עד שתרגיש מתיחה|fig4-seated
hp-windshield-wipers|🚗|40|Flow|זרימה|Hip Windshield Wipers|מגבי שמשה לירכיים|Lie on your back, knees bent and feet wide;Drop both knees to one side;Sweep slowly to the other side|שכב על הגב, ברכיים כפופות ורגליים פסוקות;הפל שתי ברכיים לצד אחד;עבור לצד השני לאט|both-knees
hp-butterfly-pulse|🦋|40|Flow|זרימה|Butterfly Lean|פרפר עם הטיה|Sit with soles together;Hold the feet;Lean forward with a long spine|שב עם כפות רגליים צמודות;אחוז בכפות הרגליים;התכופף קדימה בגב ארוך|butterfly
hp-lying-fig4|🛌|40|R then L|ימין ואז שמאל|Lying Figure-4|דמות 4 בשכיבה|Lie on your back with knees bent;Cross one ankle over the other knee;Draw the legs toward you|שכב על הגב עם ברכיים כפופות;הצלב קרסול מעל הברך השנייה;משוך את הרגליים אליך|fig4
hp-frog-rock|🐸|40|Flow|זרימה|Frog Rock|נדנוד צפרדע|Come to hands and knees;Widen the knees;Rock hips back slowly|עבור לארבע;הרחב את הברכיים;נדנד את הירכיים אחורה לאט|frog
hp-ninety-ninety-switch|🔀|40|Flow|זרימה|90-90 Hip Switch|החלפת 90-90 בירכיים|Sit with both knees bent at 90 degrees;Rotate knees to the other side;Keep the spine tall as you switch|שב עם שתי ברכיים כפופות ב-90 מעלות;סובב ברכיים לצד השני;שמור גב זקוף בזמן ההחלפה|ninety
#neck
nk-chin-tuck-wall|🧱|20|Hold|החזקה|Wall Chin Tuck|משיכת סנטר מול קיר|Stand with head near a wall;Glide chin gently back;Hold and release|עמוד עם הראש ליד קיר;החלק את הסנטר אחורה בעדינות;החזק ושחרר|chin
nk-half-circles|🌙|30|Flow|זרימה|Neck Half Circles|חצאי עיגולים בצוואר|Sit tall;Roll ear to shoulder then chin to chest;Continue to the other ear slowly|שב זקוף;גלגל אוזן לכתף ואז סנטר לחזה;המשך לאוזן השנייה לאט|neck-roll
nk-look-over-shoulder|👀|30|R then L|ימין ואז שמאל|Look Over Shoulder|הבטה מעל הכתף|Sit tall;Turn head to look behind you;Hold gently, keep shoulders level|שב זקוף;סובב ראש להביט אחורה;החזק בעדינות, כתפיים ישרות|neck-rotate
nk-shoulder-drop-tilt|🪶|30|R then L|ימין ואז שמאל|Shoulder Drop Tilt|הטיה עם הורדת כתף|Sit tall;Let one hand reach toward the floor;Tilt the head to the opposite side|שב זקוף;תן יד אחת להימתח לכיוון הרצפה;הטה את הראש לצד הנגדי|side-neck
nk-upper-trap-hand|🖐️|30|R then L|ימין ואז שמאל|Hand-Assisted Trap Stretch|מתיחת טרפז בעזרת יד|Sit tall;Rest a hand lightly on the head;Let the weight of the hand ease the tilt|שב זקוף;הנח יד קלות על הראש;תן למשקל היד להקל על ההטיה|trap
nk-scalene-breathing|🌬️|40|Hold|החזקה|Scalene Breath Stretch|מתיחת סקאלן עם נשימה|Sit tall;Tilt head slightly away from one side;Breathe slowly into the upper chest|שב זקוף;הטה ראש מעט הרחק מצד אחד;נשום לאט אל החזה העליון|scalene
#hands
hd-prayer-wrist-press|🙏|30|Hold|החזקה|Prayer Wrist Press|לחיצת פרקי ידיים בתפילה|Press palms together at chest;Lower hands slowly;Hold when you feel a stretch|הצמד כפות ידיים בחזה;הורד ידיים לאט;החזק כשמרגישים מתיחה|wrist-flex
hd-reverse-prayer-gentle|🤲|30|Hold|החזקה|Reverse Prayer Wrists|פרקי ידיים בתפילה הפוכה|Place backs of hands together;Point fingers down;Raise elbows gently|הצמד גב כפות הידיים;כוון אצבעות מטה;הרם מרפקים בעדינות|wrist-ext
hd-desk-finger-press|⌨️|30|Flow|זרימה|Desk Finger Press|לחיצת אצבעות על שולחן|Place fingertips on a desk;Press gently and spread the fingers;Release and repeat|הנח קצות אצבעות על שולחן;לחץ בעדינות ופרוש אצבעות;שחרר וחזור|finger-fan
hd-thumb-tuck-fist|👍|30|R then L|ימין ואז שמאל|Thumb Tuck Fist|אגרוף עם אגודל פנימה|Tuck the thumb into a soft fist;Gently tilt the wrist toward the little finger;Release and shake out|הכנס אגודל לאגרוף רך;הטה את פרק היד בעדינות לכיוון הזרת;שחרר ונער|tendon-glide
hd-wrist-figure-eight|♾️|30|Flow|זרימה|Wrist Figure-Eights|שמיניות בפרק היד|Clasp hands together;Draw slow figure-eights;Keep elbows relaxed|שלב ידיים;צייר שמיניות איטיות;שמור מרפקים רפויים|wrist-circles
hd-forearm-table-stretch|🪵|30|R then L|ימין ואז שמאל|Table Forearm Stretch|מתיחת אמה על שולחן|Place palm on a table, fingers back;Straighten the elbow gently;Lean slightly into the stretch|הנח כף יד על שולחן, אצבעות אחורה;ישר מרפק בעדינות;הישען מעט אל המתיחה|forearm-rot
#legs
lg-toe-raise-lower|🦶|30|Flow|זרימה|Toe Raise and Lower|הרמת והורדת בהונות|Sit with feet flat;Lift only the toes, heels stay down;Lower slowly and repeat|שב עם כפות רגליים על הרצפה;הרם רק בהונות, עקבים נשארים למטה;הורד לאט וחזור|towel-scrunch
lg-seated-calf-pull|🪑|30|R then L|ימין ואז שמאל|Seated Calf Pull|משיכת שוק בישיבה|Sit with one leg extended;Loop a towel around the foot;Pull toes toward you gently|שב עם רגל אחת ישרה;העבר מגבת סביב כף הרגל;משוך בהונות אליך בעדינות|calf-hold
lg-heel-toe-rock|⚖️|30|Flow|זרימה|Heel-Toe Rock|נדנוד עקב-בהונות|Stand holding a wall;Rock weight back onto the heels;Rock forward onto the toes slowly|עמוד אחוז בקיר;העבר משקל לעקבים;העבר משקל לבהונות לאט|heel-drop
lg-deep-squat-hold|🏋️|30|Hold|החזקה|Supported Deep Squat|כריעה עמוקה בתמיכה|Hold a door frame or post;Lower into a comfortable squat;Breathe and keep heels down|אחוז במשקוף או עמוד;ירד לכריעה נוחה;נשום ושמור עקבים על הרצפה|squat
lg-wall-calf-bent|🧱|30|R then L|ימין ואז שמאל|Bent-Knee Wall Calf|שוק בקיר עם ברך כפופה|Place hands on a wall;Step one foot back;Bend the back knee slightly and press the heel down|הנח ידיים על קיר;צעד רגל אחת אחורה;כופף מעט את הברך האחורית ולחץ עקב למטה|calf-wall
lg-quad-wall|🦵|30|R then L|ימין ואז שמאל|Standing Quad Hold|החזקת ירך קדמית בעמידה|Hold a wall for balance;Bend one knee and hold the foot;Keep knees close together|החזק קיר לאיזון;כופף ברך אחת ואחוז בכף הרגל;שמור ברכיים קרובות|quad
#full
fb-sun-reach|☀️|40|Flow|זרימה|Sun Reach Flow|זרימת הושטה לשמש|Stand tall and inhale arms up;Exhale and fold forward;Inhale rise back up|עמוד זקוף ושאף עם ידיים למעלה;נשוף והתכופף קדימה;שאף וקום חזרה|reach
fb-downdog-pedal|🐕|40|Flow|זרימה|Downward Dog Pedal|כלב מביט מטה עם דיווש|Come into downward dog;Bend one knee at a time;Pedal the feet slowly|עבור לכלב מביט מטה;כופף ברך אחת בכל פעם;דווש עם הרגליים לאט|downdog
fb-hinge-reach|🔁|40|Flow|זרימה|Hinge and Reach|כפיפת ירכיים והושטה|Stand with soft knees;Hinge hips back;Reach arms forward then stand tall|עמוד עם ברכיים רכות;דחוף ירכיים אחורה;הושט ידיים קדימה וחזור לעמידה|hinge
fb-lunge-twist|🌀|40|R then L|ימין ואז שמאל|Lunge with Twist|לאנג' עם סיבוב|Step into a lunge;Place hands together at chest;Twist gently toward the front leg|צעד ללאנג';הצמד ידיים בחזה;סובב בעדינות לכיוון הרגל הקדמית|lunge
fb-breath-reset|🌿|60|Hold|החזקה|Standing Breath Reset|איפוס נשימה בעמידה|Stand with feet hip-width;Inhale and lift arms;Exhale and lower hands slowly|עמוד ברוחב ירכיים;שאף והרם ידיים;נשוף והורד ידיים לאט|breath
fb-rest-scan|😴|60|Hold|החזקה|Rest and Body Scan|מנוחה וסריקת גוף|Lie on your back;Soften each body part in turn;Breathe slowly and stay still|שכב על הגב;הרפה כל חלק בגוף בתורו;נשום לאט והישאר בשקט|savasana
#shoulders
sh-cow-face-arms|🐄|30|R then L|ימין ואז שמאל|Cow Face Arms|ידיים של פרה|Reach one arm overhead and bend it down;Reach the other arm up behind;Clasp fingers or hold a towel|הושט יד אחת מעל הראש וכופף אותה למטה;הושט את השנייה מאחור למעלה;שלב אצבעות או החזק מגבת|cactus
sh-shoulder-circle-wall|🧱|30|Flow|זרימה|Wall Arm Circles|עיגולי זרועות ליד קיר|Stand sideways near a wall;Make slow arm circles;Keep neck and shoulders relaxed|עמוד בצד ליד קיר;עשה עיגולי זרוע איטיים;שמור צוואר וכתפיים רפויים|arm-circles
sh-puppy-pose|🐶|40|Hold|החזקה|Puppy Pose|תנוחת גור|Start on hands and knees;Walk hands forward, hips stay up;Lower chest toward the floor gently|התחל על ארבע;הליכה עם הידיים קדימה, ירכיים נשארות למעלה;הנמך חזה לרצפה בעדינות|child
`);
window.BANK.push(`
#full
fl-easy-pose|🧘|60|Hold|החזקה|Easy Pose (Sukhasana)|ישיבה מזרחית|Sit cross-legged, hands on the knees;Lengthen the spine, soften the shoulders;Breathe slowly and fold slightly forward|שב בישיבה מזרחית, ידיים על הברכיים;הארך את עמוד השדרה, הרפה כתפיים;נשום לאט והתכופף מעט קדימה|easy
#legs
lg-hero-pose|🧎|50|Hold|החזקה|Hero Pose (Vajrasana)|תנוחת הגיבור|Kneel and sit back on the heels;Back tall, hands on the knees;Lean slightly forward, breathe|כרע ושב על העקבים;גב זקוף, ידיים על הברכיים;הישען מעט קדימה ונשום|hero
`);
window.BANK.push(`
#neck
neck-eye-lead-turn|👀|30|5 each side|5 לכל צד|Eye-Led Head Turn|סיבוב ראש מובל בעיניים|Sit tall and look to one side with your eyes only;Let the head follow slowly, only as far as is comfortable;Return to center and switch sides|שב זקוף והבט הצידה בעיניים בלבד;תן לראש לעקוב לאט, רק עד כמה שנוח;חזור למרכז והחלף צד|neck-rotate
neck-wall-ear-slide|🧱|30|R then L|ימין ואז שמאל|Wall Ear Slide|החלקת אוזן על הקיר|Stand with back and head near a wall;Slowly tilt the ear toward the shoulder;Keep the shoulders relaxed and return to center|עמוד עם הגב והראש קרוב לקיר;הטה לאט את האוזן לכיוון הכתף;שמור על כתפיים רפויות וחזור למרכז|side-neck
neck-eye-tracking|👁️|30|Slow|לאט|Eye Tracking Warm-Up|חימום בתנועות עיניים|Keep the head still and look far left, then far right;Look up, then down, slowly;Blink and relax the jaw between rounds|שמור את הראש במקום והבט שמאלה ואז ימינה;הבט למעלה ואז למטה, לאט;מצמץ והרפה את הלסת בין הסבבים|neck-rotate
neck-rest-in-hands|🙌|40|Hold|החזקה|Rest Head in Hands|מנוחת ראש בכפות הידיים|Sit at a table with elbows resting on it;Let the head settle into your hands;Breathe slowly and let the neck soften|שב ליד שולחן עם המרפקים נשענים עליו;תן לראש לנוח בכפות הידיים;נשום לאט ותן לצוואר להתרכך|neck-roll
neck-towel-rotate|🧣|30|R then L|ימין ואז שמאל|Towel-Assisted Turn|סיבוב בעזרת מגבת|Wrap a towel behind the head and hold both ends;Turn the head slowly to one side;Let the towel guide lightly and return|עטוף מגבת סביב הראש מאחור והחזק את שני הקצוות;סובב את הראש לאט הצידה;תן למגבת להנחות בקלילות וחזור|neck-rotate
neck-lying-side-tilt|🛏️|30|5 each side|5 לכל צד|Lying Side Tilt|הטיית צוואר בשכיבה|Lie on your back with knees bent;Tilt the head slowly toward one shoulder;Come back to center and switch sides|שכב על הגב עם ברכיים כפופות;הטה את הראש לאט לכיוון כתף אחת;חזור למרכז והחלף צד|side-neck
neck-opposite-reach-tilt|🤲|30|R then L|ימין ואז שמאל|Opposite Hand Reach Tilt|הטיה עם הושטת יד נגדית|Sit tall and reach one hand toward the floor;Tilt the head to the opposite side;Hold gently and breathe|שב זקוף והושט יד אחת לכיוון הרצפה;הטה את הראש לצד הנגדי;החזק בעדינות ונשום|trap
#hamstrings
hm-lying-toe-point-flex|🦶|40|10 each leg|10 לכל רגל|Lying Point and Flex|כיווץ והרחבה בשכיבה|Lie on your back and lift one leg, holding behind the thigh;Point the toes, then pull them back toward you;Move slowly and switch legs|שכב על הגב והרם רגל אחת, החזק מאחורי הירך;כוון את האצבעות קדימה ואז משוך אותן אליך;נע לאט והחלף רגל|ham-strap
hm-counter-hinge|🍳|40|Hold|החזקה|Counter Hinge|כפיפת ירך בעזרת משטח|Place hands on a counter and step back;Push hips back with a long, flat back;Hold with soft knees and breathe|הנח ידיים על משטח וצעד אחורה;דחוף את האגן אחורה עם גב ארוך ושטוח;החזק עם ברכיים רכות ונשום|hinge
hm-broomstick-hinge|🧹|40|8 slow reps|8 חזרות איטיות|Broomstick Hinge|כפיפת ירך עם מקל|Hold a stick along your spine, touching head and tailbone;Bend knees slightly and push hips back;Rise slowly while keeping the stick in contact|החזק מקל לאורך עמוד השדרה, נוגע בראש ובעצם הזנב;כופף ברכיים מעט ודחוף את האגן אחורה;עלה לאט כשהמקל נשאר במגע|hinge
hm-wall-v-spread|✌️|50|Hold|החזקה|Legs-Up V Spread|פיסוק רגליים בשכיבה על הקיר|Lie with legs resting up the wall;Let the legs open slowly into a V;Rest and breathe, bend the knees if needed|שכב עם הרגליים נשענות על הקיר;תן לרגליים להיפתח לאט לצורת V;נוח ונשום, כופף ברכיים אם צריך|legs-wall
hm-wall-knee-glide|🧱|40|8 each leg|8 לכל רגל|Wall Knee Glide|החלקת ברך על הקיר|Lie with legs up the wall;Slide one foot down the wall, bending the knee;Straighten it again slowly and switch legs|שכב עם הרגליים על הקיר;החלק כף רגל אחת למטה על הקיר וכופף ברך;ישר אותה שוב לאט והחלף רגל|legs-wall
hm-sit-bone-rock|🪑|40|10 rocks|10 נדנודים|Sit-Bone Rock|נדנוד על עצמות הישיבה|Sit on the floor with legs long and knees soft;Rock the pelvis forward, lengthening the spine;Rock back to upright and repeat gently|שב על הרצפה עם רגליים ארוכות וברכיים רכות;נדנד את האגן קדימה והארך את עמוד השדרה;חזור לזקיפות וחזור בעדינות|seated-fold
hm-contract-relax|💤|50|R then L|ימין ואז שמאל|Press and Release Fold|לחיצה והרפיה בקיפול|Sit with one leg extended and fold forward to a mild stretch;Press the heel lightly into the floor for 5 seconds;Relax and fold a little further|שב עם רגל אחת מושטת וקפל קדימה למתיחה קלה;לחץ את העקב קלות לרצפה למשך 5 שניות;הרפה וקפל מעט יותר|single-fold
hm-longsit-diagonal|↗️|40|R then L|ימין ואז שמאל|Long-Sit Diagonal Reach|הושטה באלכסון בישיבה|Sit with both legs long;Reach one hand toward the opposite foot;Hold briefly and switch sides|שב עם שתי רגליים ארוכות;הושט יד אחת לכף הרגל הנגדית;החזק קצר והחלף צד|single-fold
#back
bk-towel-roll-open|🌯|60|Hold|החזקה|Rolled Towel Chest Opener|פתיחת חזה על מגבת מגולגלת|Lie with a rolled towel lengthwise under your spine;Let the arms fall open to the sides;Breathe slowly and rest here|שכב עם מגבת מגולגלת לאורך עמוד השדרה;תן לזרועות ליפול לצדדים;נשום לאט ונוח כך|thoracic-ext
bk-side-lying-rib-breath|🌬️|40|R then L|ימין ואז שמאל|Side-Lying Rib Breathing|נשימת צלעות בשכיבה על הצד|Lie on your side with knees bent and a pillow under the head;Rest a hand on the top ribs;Breathe so the ribs widen under your hand|שכב על הצד עם ברכיים כפופות וכרית מתחת לראש;הנח יד על הצלעות העליונות;נשום כך שהצלעות מתרחבות מתחת ליד|breath
bk-lying-full-length-reach|🙆|30|Hold|החזקה|Lying Full-Length Reach|מתיחה ארוכה בשכיבה|Lie on your back with arms overhead;Reach the hands and heels away from each other;Hold, then release and breathe|שכב על הגב עם ידיים מעל הראש;הושט ידיים ועקבים בכיוונים מנוגדים;החזק ואז שחרר ונשום|reach
bk-hips-shift-tabletop|🐾|30|10 each side|10 לכל צד|Tabletop Hip Shift|הזזת אגן על ארבע|Start on hands and knees;Shift the hips gently toward one heel;Come back to center and switch sides|התחל על ארבע;הזז את האגן בעדינות לכיוון עקב אחד;חזור למרכז והחלף צד|floor-cat
bk-elbows-knees-hang|🪑|40|Hold|החזקה|Elbows-on-Knees Hang|תלייה עם מרפקים על הברכיים|Sit on a chair and rest elbows on your knees;Let the spine round and the head hang;Breathe slowly and then roll up gently|שב על כיסא והנח מרפקים על הברכיים;תן לעמוד השדרה להתעגל ולראש לשקוע;נשום לאט ואז התרומם בעדינות|seated-fold
bk-calves-chair-rest|🛋️|60|Hold|החזקה|Calves-on-Chair Rest|מנוחה עם שוקיים על כיסא|Lie on your back with calves resting on a chair seat;Let the lower back settle toward the floor;Breathe slowly and relax the shoulders|שכב על הגב עם שוקיים נשענות על מושב כיסא;תן לגב התחתון להשתכן לכיוון הרצפה;נשום לאט והרפה את הכתפיים|ninety
#hips
hp-knee-armpit-hug|🤗|30|R then L|ימין ואז שמאל|Knee-to-Armpit Hug|חיבוק ברך לכיוון בית השחי|Lie on your back and hold one knee;Draw it gently toward the armpit on the same side;Hold and breathe, then switch|שכב על הגב והחזק ברך אחת;משוך אותה בעדינות לכיוון בית השחי באותו צד;החזק ונשום ואז החלף|happy
hp-knee-fallout|🍃|30|8 each leg|8 לכל רגל|Lying Knee Fall-Out|פתיחת ברך הצידה בשכיבה|Lie on your back with knees bent and feet flat;Let one knee fall slowly outward;Bring it back and switch legs|שכב על הגב עם ברכיים כפופות וכפות רגליים על הרצפה;תן לברך אחת ליפול לאט החוצה;החזר אותה והחלף רגל|butterfly
hp-seated-knee-lift|🪑|40|10 each leg|10 לכל רגל|Seated Knee Lift|הרמת ברך בישיבה|Sit tall on a chair;Lift one knee slowly toward the chest;Lower it with control and switch legs|שב זקוף על כיסא;הרם ברך אחת לאט לכיוון החזה;הורד בשליטה והחלף רגל|march
hp-split-stance-tuck|🧍|40|R then L|ימין ואז שמאל|Split-Stance Pelvic Tuck|הטיית אגן בעמידת פסיעה|Stand with one foot stepped back;Tuck the tailbone under and press the hips forward;Hold a gentle stretch at the front of the back hip|עמוד עם רגל אחת צעד אחורה;הכנס את עצם הזנב פנימה ודחוף את האגן קדימה;החזק מתיחה עדינה בחזית הירך האחורית|hip-flexor
hp-bridge-pillow-squeeze|🛏️|40|10 reps|10 חזרות|Bridge with Pillow Squeeze|גשר עם לחיצת כרית|Lie on your back with a pillow between the knees;Lift the hips into a gentle bridge;Squeeze the pillow lightly and lower slowly|שכב על הגב עם כרית בין הברכיים;הרם את האגן לגשר עדין;לחץ את הכרית קלות והורד לאט|bridge
hp-leg-cradle|👶|40|R then L|ימין ואז שמאל|Standing Leg Cradle|עריסת רגל בעמידה|Stand tall holding a wall for balance;Lift one leg and cradle the shin with both hands;Hold and rock gently, then switch|עמוד זקוף ואחוז בקיר לשיווי משקל;הרם רגל אחת וחבק את השוק בשתי ידיים;החזק ונדנד בעדינות ואז החלף|fig4
#hands
hd-clasped-wrist-circles|🤝|30|10 each way|10 לכל כיוון|Clasped Wrist Circles|עיגולי שורש כף יד בשילוב אצבעות|Interlace the fingers in front of you;Draw slow circles with both wrists together;Switch direction halfway|שלב אצבעות לפניך;צייר עיגולים איטיים עם שני שורשי כף היד יחד;החלף כיוון באמצע|wrist-circles
hd-finger-waves|🌊|30|10 waves|10 גלים|Finger Waves|גלי אצבעות|Hold the hand open in front of you;Fold the fingers down one by one like a wave;Open them back out in the same order|החזק את היד פתוחה לפניך;קפל את האצבעות למטה אחת אחרי השנייה כמו גל;פתח אותן חזרה באותו סדר|finger-fan
hd-thumb-web-spread|🖐️|30|R then L|ימין ואז שמאל|Thumb Web Spread|פתיחת המרווח שבין האגודל לאצבע|Hold the hand open;Gently spread the thumb away from the index finger;Hold lightly with the other hand's help|החזק את היד פתוחה;הרחק בעדינות את האגודל מאצבע ההצבעה;החזק קלות בעזרת היד השנייה|wrist-ext
hd-pinky-pull|🤙|30|R then L|ימין ואז שמאל|Pinky Side Stretch|מתיחת צד האצבע הקטנה|Hold the hand open, palm facing you;Use the other hand to ease the little finger outward;Hold at a mild stretch and breathe|החזק את היד פתוחה, כף היד אליך;בעזרת היד השנייה הרחק בעדינות את הזרת החוצה;החזק במתיחה קלה ונשום|finger-fan
hd-steeple-press|🙏|30|8 presses|8 לחיצות|Fingertip Steeple Press|לחיצת קצות אצבעות|Touch the fingertips of both hands together;Press gently so the palms open like a dome;Release and repeat slowly|הצמד את קצות האצבעות של שתי הידיים;לחץ בעדינות כך שכפות הידיים נפתחות כמו כיפה;שחרר וחזור לאט|prayer
hd-hang-over-knee|🦵|30|10 each hand|10 לכל יד|Hand Hang Over Knee|תלית יד מעל הברך|Sit and rest the forearm on your thigh with the hand hanging off the knee;Let the hand drop down, then lift it up;Move slowly and switch hands|שב והנח אמה על הירך כשהיד תלויה מעבר לברך;תן ליד ליפול למטה ואז הרם אותה;נע לאט והחלף יד|wrist-flex
#shoulders
sh-elbow-circles|⭕|30|10 each way|10 לכל כיוון|Elbow Circles|עיגולי מרפקים|Place fingertips on your shoulders;Draw slow circles with the elbows;Switch direction and keep the neck relaxed|הנח קצות אצבעות על הכתפיים;צייר עיגולים איטיים עם המרפקים;החלף כיוון ושמור על צוואר רפוי|arm-circles
sh-scap-clock|🕐|40|2 rounds|2 סבבים|Shoulder Blade Clock|שעון שכמות|Stand or sit tall with arms relaxed;Move the shoulders to 12, 3, 6 and 9 o'clock;Go slowly around the clock then reverse|עמוד או שב זקוף עם זרועות רפויות;הזז את הכתפיים לשעות 12, 3, 6 ו-9;עבור לאט סביב השעון ואז הפוך כיוון|shoulder-roll
sh-desk-lean-chest|🖥️|40|Hold|החזקה|Desk Lean Chest Opener|פתיחת חזה על שולחן|Place hands on a desk and walk the feet back;Lean forward with a long back and arms straight;Let the chest sink and breathe|הנח ידיים על שולחן וצעד אחורה;התכופף קדימה עם גב ארוך וזרועות ישרות;תן לחזה לשקוע ונשום|wall-walk
sh-round-open-seated|🌀|40|8 reps|8 חזרות|Seated Round and Open|עיגול ופתיחה בישיבה|Sit tall and hug yourself, rounding the upper back;Open the arms wide and lift the chest;Move slowly with the breath|שב זקוף וחבק את עצמך, עגל את הגב העליון;פתח את הזרועות לרווחה והרם את החזה;נע לאט עם הנשימה|upperback
sh-elbow-wing-open|🪽|30|8 reps|8 חזרות|Elbow Wing Opener|פתיחת מרפקים כמו כנפיים|Place hands lightly behind your head;Draw the elbows back and open the chest;Bring the elbows forward and repeat gently|הנח ידיים בקלילות מאחורי הראש;משוך את המרפקים לאחור ופתח את החזה;הבא את המרפקים קדימה וחזור בעדינות|cactus
#legs
lg-crossed-ankle-circles|🦶|30|10 each way|10 לכל כיוון|Crossed-Leg Ankle Circles|עיגולי קרסול ברגליים משוכלות|Sit and rest one ankle on the opposite knee;Hold the shin and draw slow circles with the foot;Switch direction, then switch legs|שב והנח קרסול אחד על הברך הנגדית;החזק את השוק וצייר עיגולים איטיים עם כף הרגל;החלף כיוון ואז החלף רגל|ankle-circles
lg-easy-march|🚶|40|30 steps|30 צעדים|Easy March in Place|צעידה קלה במקום|Stand tall near a wall or chair for support;Lift the knees to a comfortable height;Swing the arms and keep a steady rhythm|עמוד זקוף ליד קיר או כיסא לתמיכה;הרם ברכיים לגובה נוח;נענע ידיים ושמור על קצב קבוע|march
lg-loose-leg-shake|🍂|30|Each leg|כל רגל|Loose Leg Shake|ניעור רגליים רפוי|Stand holding a wall for balance;Lift one foot slightly and shake the leg loosely;Let the knee and ankle stay soft, then switch|עמוד ואחוז בקיר לשיווי משקל;הרם כף רגל מעט וטלטל את הרגל ברפיון;השאר ברך וקרסול רכים ואז החלף|march
lg-small-reverse-lunge|🏃|40|8 each leg|8 לכל רגל|Small Reverse Lunge|פסיעה קטנה אחורה|Stand tall with hands on hips or a chair;Step one foot back a short distance and bend both knees slightly;Press through the front foot to return and switch|עמוד זקוף עם ידיים על המותניים או על כיסא;צעד רגל אחת אחורה מעט וכופף שתי ברכיים קלות;דחוף דרך כף הרגל הקדמית לחזרה והחלף|lunge
lg-foot-side-rock|🦶|30|10 each way|10 לכל כיוון|Foot Side Rock|נדנוד כף הרגל הצידה|Sit with feet flat on the floor;Roll the weight toward the outer edges, then the inner edges;Move slowly and keep the heels down|שב עם כפות רגליים שטוחות על הרצפה;גלגל את המשקל לשוליים החיצוניים ואז לפנימיים;נע לאט ושמור על העקבים למטה|ankle-circles
#full
fl-star-stretch|⭐|40|Hold|החזקה|Lying Star Stretch|מתיחת כוכב בשכיבה|Lie on your back with arms and legs open wide;Reach through the fingertips and heels;Hold, then release and breathe|שכב על הגב עם ידיים ורגליים פתוחות לרווחה;הושט דרך קצות האצבעות והעקבים;החזק ואז שחרר ונשום|savasana
fl-shake-down|🍃|30|Easy|קל|Gentle Shake-Out|ניעור עדין של הגוף|Stand with soft knees;Shake the hands, arms, then legs loosely;Slow down and take a deep breath|עמוד עם ברכיים רכות;נער את הידיים, הזרועות ואז הרגליים ברפיון;האט ונשום עמוק|reach
fl-cross-knee-taps|🔀|40|10 each side|10 לכל צד|Cross-Body Knee Taps|נגיעות ברך לאלכסון|Stand tall with hands behind the head;Lift one knee and bring the opposite elbow toward it;Alternate sides at an easy pace|עמוד זקוף עם ידיים מאחורי הראש;הרם ברך אחת והבא את המרפק הנגדי לעברה;התחלף בין הצדדים בקצב קל|march
fl-quad-reach-flow|🐕|50|6 each side|6 לכל צד|Hands-and-Knees Reach Flow|זרימת הושטה על ארבע|Start on hands and knees;Reach one arm forward and the opposite leg back;Return slowly and alternate sides|התחל על ארבע;הושט יד אחת קדימה ורגל הפוכה אחורה;חזור לאט והתחלף|bird-dog
fl-walking-lunge-reach|🚶|50|6 each leg|6 לכל רגל|Walking Lunge Reach|פסיעה והושטה|Step forward into a comfortable lunge;Reach both arms overhead and lift the chest;Step the feet together and switch legs|צעד קדימה לפסיעה נוחה;הושט שתי ידיים מעל הראש והרם את החזה;הבא את הרגליים יחד והחלף רגל|lunge
fl-walkout-flow|🧎|50|5 reps|5 חזרות|Walk-Out to Dog|הליכת ידיים לכלב מביט מטה|Fold forward and walk the hands out;Press the hips up into a gentle downward dog;Walk the hands back and roll up slowly|קפל קדימה והלך עם הידיים קדימה;דחוף את האגן למעלה לכלב מביט מטה עדין;הלך עם הידיים חזרה והתרומם לאט|downdog
fl-constructive-rest|😌|60|Rest|מנוחה|Constructive Rest|מנוחה מכוונת|Lie on your back with knees bent and feet flat;Let the knees lean together and arms rest on the floor;Breathe slowly and release the whole body|שכב על הגב עם ברכיים כפופות וכפות רגליים על הרצפה;תן לברכיים להישען זו על זו ולזרועות לנוח על הרצפה;נשום לאט ושחרר את כל הגוף|savasana
`);

window.BANK.push(`
#hamstrings
hm-seated-ankle-cross-fold|🪑|30|R then L|ימין ואז שמאל|Seated Ankle-Cross Fold|קיפול בישיבה עם רגל מוצלבת|Sit on a chair and cross one ankle over the opposite knee;Hinge forward with a long spine;Hold and breathe, then switch|שב על כיסא והנח קרסול אחד על הברך הנגדית;התקפל קדימה עם גב ארוך;החזק ונשום, ואז החלף|fig4-seated
hm-lying-strap-pulse|🎗️|40|R then L|ימין ואז שמאל|Lying Strap Pulses|פעימות עדינות עם רצועה בשכיבה|Lie on your back with a strap or towel around one foot;Lift the leg to a comfortable height;Pulse gently in small movements|שכב על הגב עם רצועה או מגבת סביב כף רגל אחת;הרם את הרגל לגובה נוח;בצע פעימות קטנות ועדינות|ham-strap
hm-kneeling-half-split-rock|🧎|30|R then L|ימין ואז שמאל|Kneeling Half-Split Rock|נדנוד חצי פיצול בכריעה|Kneel with one leg extended forward, heel down;Rock the hips back slowly;Rock forward and back with easy breathing|כרע עם רגל אחת ישרה קדימה והעקב על הרצפה;נדנד את האגן לאחור לאט;נדנד קדימה ואחורה בנשימה רגועה|half-split
hm-standing-heel-prop-hinge|🦵|30|R then L|ימין ואז שמאל|Heel-Prop Hinge|הטיית אגן עם עקב על מדרגה|Place one heel on a low step with a soft knee;Hinge from the hips with a flat back;Hold and return upright|הנח עקב אחד על מדרגה נמוכה עם ברך רכה;הטה את האגן קדימה עם גב ישר;החזק וחזור לעמידה|runner
hm-wide-seated-side-reach|🧘|30|R then L|ימין ואז שמאל|Wide-Leg Side Reach|הושטה לצד בישיבה רחבה|Sit with legs open in a comfortable V;Reach one arm over toward the opposite foot;Hold, keep both sit bones grounded|שב עם רגליים פתוחות ב-V נוח;הושט יד אחת מעל לכיוון כף הרגל ההפוכה;החזק, שני עצמות הישיבה על הרצפה|wide-fold
hm-bent-knee-fold-sway|🌊|40|Sway|נדנוד|Soft-Knee Fold Sway|נדנוד בקיפול עם ברכיים רכות|Stand and fold forward with soft knees;Sway gently side to side;Let the head hang heavy and breathe|עמוד והתקפל קדימה עם ברכיים רכות;התנדנד בעדינות מצד לצד;תן לראש להיתלות ונשום|forward-fold
hm-supine-leg-lower|🛏️|40|R then L|ימין ואז שמאל|Supine Leg Lowering|הורדת רגל מבוקרת בשכיבה|Lie on your back with one leg raised;Slowly lower it halfway, stay pain-free;Lift it back up and repeat|שכב על הגב עם רגל אחת מורמת;הורד אותה לאט עד חצי הדרך, בלי כאב;הרם חזרה וחזור על התנועה|slr
#back
bk-sphinx-side-sway|🐍|30|Sway|נדנוד|Sphinx Side Sway|נדנוד צדדי בספינקס|Lie on your belly propped on your forearms;Shift the ribs gently to one side;Alternate sides slowly|שכב על הבטן נשען על האמות;הסט את בית החזה בעדינות לצד אחד;החלף צדדים לאט|cobra
bk-wall-cat-cow|🧱|40|8 reps|8 חזרות|Wall Cat-Cow|חתול-פרה על הקיר|Stand facing a wall with hands on it;Round your back and tuck the chin;Arch gently and look slightly up|עמוד מול קיר עם הידיים עליו;עגל את הגב והורד סנטר;קמר בעדינות והבט מעט למעלה|catcow
bk-childs-pose-thread|🧎|40|R then L|ימין ואז שמאל|Child's Pose Thread|השחלה מתנוחת ילד|Start in child's pose;Slide one arm under the opposite arm;Rest the shoulder down and breathe|התחל בתנוחת ילד;החלק זרוע אחת מתחת לזרוע השנייה;הנח את הכתף ונשום|thread
bk-supine-knee-drop|🛏️|40|R then L|ימין ואז שמאל|Supine Knee Drop|הנחת ברכיים בשכיבה|Lie on your back with knees bent;Let both knees fall slowly to one side;Return to center and switch|שכב על הגב עם ברכיים כפופות;תן לשתי הברכיים ליפול לאט לצד אחד;חזור למרכז והחלף|supine-twist
bk-prone-pelvic-press|🧘|30|Hold|החזקה|Prone Pelvic Press|לחיצת אגן בשכיבה על הבטן|Lie face down with arms by your sides;Press the pelvis gently into the floor;Breathe and release|שכב על הבטן עם הידיים לצדדים;לחץ את האגן בעדינות לרצפה;נשום ושחרר|cobra
bk-seated-spine-wave|🌊|40|8 reps|8 חזרות|Seated Spine Wave|גל עמוד שדרה בישיבה|Sit tall with hands on the knees;Roll the spine forward vertebra by vertebra;Roll back up and lift the chest|שב זקוף עם הידיים על הברכיים;גלגל את עמוד השדרה קדימה חוליה אחר חוליה;גלגל חזרה והרם את החזה|spine-wave
bk-lying-knee-hug-rock|🤗|40|Rock|נדנוד|Knee-Hug Rock|נדנוד עם חיבוק ברכיים|Lie on your back and hug both knees;Rock gently side to side;Breathe slowly and relax the lower back|שכב על הגב וחבק את שתי הברכיים;התנדנד בעדינות מצד לצד;נשום לאט ורפה את הגב התחתון|knee-chest
#hips
hp-lying-hip-rotation|🛏️|40|R then L|ימין ואז שמאל|Lying Hip Rotations|סיבובי ירך בשכיבה|Lie on your back with knees bent;Let one knee fall outward slowly;Bring it back and repeat, then switch|שכב על הגב עם ברכיים כפופות;תן לברך אחת ליפול החוצה לאט;החזר וחזור על התנועה, ואז החלף|butterfly
hp-standing-fig4-lean|🧍|30|R then L|ימין ואז שמאל|Standing Figure-4 Lean|הישענות בעמידה בצורת 4|Stand holding a wall or chair;Cross one ankle over the opposite knee;Sit the hips back and hold|עמוד ואחוז בקיר או בכיסא;הנח קרסול אחד על הברך הנגדית;הורד את האגן אחורה והחזק|fig4
hp-deep-lunge-pulse|🏃|30|R then L|ימין ואז שמאל|Deep Lunge Pulses|פעימות בפסיעה עמוקה|Step into a comfortable lunge;Lower the hips a little deeper;Pulse gently in a small range|צעד לפסיעה נוחה;הורד את האגן מעט יותר;בצע פעימות עדינות בטווח קטן|lunge
hp-frog-hold-wide|🐸|40|Hold|החזקה|Wide Frog Hold|החזקת צפרדע רחבה|Start on hands and knees;Slide the knees wide with ankles in line;Sink the hips back and hold|התחל על ארבע;החלק את הברכיים לרוחב עם הקרסוליים בקו;הורד את האגן אחורה והחזק|frog
hp-happy-baby-sway|👶|40|Sway|נדנוד|Happy Baby Sway|נדנוד תינוק שמח|Lie on your back and hold the outsides of your feet;Open the knees toward the armpits;Sway gently side to side|שכב על הגב ואחוז בצדי כפות הרגליים;פתח את הברכיים לכיוון בתי השחי;התנדנד בעדינות מצד לצד|happy
hp-seated-butterfly-lean|🦋|40|Hold|החזקה|Seated Butterfly Lean|הישענות פרפר בישיבה|Sit with the soles of your feet together;Hold the ankles and lengthen your spine;Lean forward slightly and breathe|שב עם כפות הרגליים צמודות;אחוז בקרסוליים והארך את הגב;הישען מעט קדימה ונשום|butterfly
#hands
hd-wrist-prayer-flow|🙏|30|8 reps|8 חזרות|Prayer-to-Reverse Wrist Flow|זרימת שורש כף היד תפילה והפוך|Press palms together at chest height;Turn the fingers down and press gently;Return and repeat slowly|הצמד כפות ידיים בגובה החזה;סובב את האצבעות כלפי מטה ולחץ בעדינות;חזור וחזור לאט|prayer
hd-finger-extension-band|🖐️|30|R then L|ימין ואז שמאל|Finger Extension Spread|פתיחת אצבעות מורחבת|Wrap a loose rubber band around the fingers;Open the fingers slowly;Close with control and repeat|הנח גומייה רפויה סביב האצבעות;פתח את האצבעות לאט;סגור בשליטה וחזור|finger-fan
hd-wrist-table-slide|🪑|30|R then L|ימין ואז שמאל|Wrist Table Slide|החלקת שורש כף יד על שולחן|Rest the forearm on a table, palm up;Gently pull the fingers back with the other hand;Hold, then switch sides|הנח אמה על שולחן עם כף היד כלפי מעלה;משוך את האצבעות לאחור בעדינות עם היד השנייה;החזק, ואז החלף|wrist-ext
hd-tendon-glide-sequence|✋|40|5 reps|5 חזרות|Tendon Glide Sequence|רצף החלקת גידים|Start with fingers straight;Move through hook, fist and straight-fist shapes;Return to straight, slow and smooth|התחל עם אצבעות ישרות;עבור בין צורת וו, אגרוף ואגרוף ישר;חזור לאצבעות ישרות, לאט ובחלקות|tendon-glide
hd-forearm-rotation-light|🔄|30|R then L|ימין ואז שמאל|Light Forearm Rotation|סיבוב אמה קל|Hold a light object like a pen;Rotate the palm up and down slowly;Keep the elbow close to your side|החזק חפץ קל כמו עט;סובב את כף היד למעלה ולמטה לאט;שמור את המרפק קרוב לגוף|forearm-rot
hd-wrist-flexor-reach|🤲|30|R then L|ימין ואז שמאל|Wrist Flexor Reach|מתיחת כופפי שורש היד|Extend the arm forward, palm up;Gently draw the fingers down with the other hand;Hold with a soft elbow|הושט זרוע קדימה עם כף יד כלפי מעלה;משוך את האצבעות כלפי מטה בעדינות עם היד השנייה;החזק עם מרפק רך|wrist-flex
#legs
lg-calf-stretch-step-drop|🪜|30|R then L|ימין ואז שמאל|Step Calf Drop|הורדת עקב ממדרגה|Stand on a step holding a rail;Let one heel sink slowly below the step;Hold gently and switch|עמוד על מדרגה ואחוז במעקה;תן לעקב אחד לרדת לאט מתחת למדרגה;החזק בעדינות והחלף|heel-drop
lg-seated-ankle-rotation|🪑|30|R then L|ימין ואז שמאל|Seated Ankle Rotations|סיבובי קרסול בישיבה|Sit and lift one foot slightly;Draw slow circles with the toes;Reverse the direction|שב והרם כף רגל אחת מעט;צייר עיגולים איטיים עם האצבעות;הפוך כיוון|ankle-circles
lg-wall-sit-easy|🧱|30|Hold|החזקה|Easy Wall Sit|ישיבת קיר קלה|Lean your back against a wall;Slide down to a comfortable partial squat;Hold and breathe, then stand up slowly|הישען עם הגב על קיר;החלק למטה לחצי סקוואט נוח;החזק ונשום, ואז קום לאט|wall-sit
lg-quad-stand-hold|🦵|30|R then L|ימין ואז שמאל|Standing Quad Hold|החזקת ארבע ראשי בעמידה|Stand holding a wall for balance;Bend one knee and hold the foot behind you;Keep the knees close and hold|עמוד ואחוז בקיר לשיווי משקל;כופף ברך אחת ואחוז בכף הרגל מאחור;שמור על ברכיים קרובות והחזק|quad
lg-plantar-roll-ball|⚽|40|R then L|ימין ואז שמאל|Foot Arch Ball Roll|גלגול כף רגל על כדור|Sit and place a small ball under one foot;Roll slowly from heel to toes;Use light pressure and stay comfortable|שב והנח כדור קטן מתחת לכף רגל אחת;גלגל לאט מהעקב לאצבעות;השתמש בלחץ קל ושמור על נוחות|ball-roll
lg-single-leg-calf-wall|🧱|30|R then L|ימין ואז שמאל|Wall Calf Stretch|מתיחת תאומים בקיר|Place hands on a wall and step one foot back;Press the heel down with a straight back knee;Hold and breathe|הנח ידיים על קיר וצעד רגל אחת אחורה;לחץ את העקב למטה עם ברך אחורית ישרה;החזק ונשום|calf-wall
#neck
nk-seated-side-glide|🪑|30|R then L|ימין ואז שמאל|Seated Neck Side Glide|החלקת צוואר לצד בישיבה|Sit tall with shoulders relaxed;Glide the head sideways without tilting;Return to center and switch|שב זקוף עם כתפיים רפויות;החלק את הראש הצידה בלי להטות;חזור למרכז והחלף|neck-rotate
nk-chin-tuck-lying|🛏️|30|8 reps|8 חזרות|Lying Chin Tuck|משיכת סנטר בשכיבה|Lie on your back with a thin pillow;Gently draw the chin back, long neck;Hold two seconds and release|שכב על הגב עם כרית דקה;משוך את הסנטר לאחור בעדינות, צוואר ארוך;החזק שתי שניות ושחרר|chin
nk-shoulder-blade-neck-release|🧍|30|Hold|החזקה|Shoulder Blade Neck Release|שחרור צוואר עם שכמות|Stand tall and draw the shoulder blades down;Lengthen the back of the neck;Hold and breathe|עמוד זקוף ומשוך את השכמות מטה;הארך את עורף הצוואר;החזק ונשום|blade
nk-levator-stretch|📱|30|R then L|ימין ואז שמאל|Levator Neck Stretch|מתיחת שריר הרמת השכמה|Turn the head 45 degrees and look down;Rest a light hand on the back of the head;Hold gently without pulling hard|סובב את הראש 45 מעלות והבט למטה;הנח יד קלה על העורף;החזק בעדינות בלי למשוך חזק|trap
nk-neck-roll-half-slow|🔄|40|5 reps|5 חזרות|Slow Half Neck Roll|חצי סיבוב צוואר איטי|Sit tall and drop the chin gently;Roll the ear toward one shoulder;Return through center and switch|שב זקוף והנמך את הסנטר בעדינות;גלגל את האוזן לעבר כתף אחת;חזור דרך המרכז והחלף|neck-roll
nk-scalene-side-breath|😮‍💨|40|R then L|ימין ואז שמאל|Side Neck Breathing|נשימה בהטיית צוואר|Tilt the ear toward one shoulder;Breathe slowly into the side of the neck;Hold for several calm breaths|הטה את האוזן לכתף אחת;נשום לאט לצד הצוואר;החזק כמה נשימות רגועות|scalene
#full
fl-wake-up-reach-fold|🌅|50|5 reps|5 חזרות|Reach and Fold Wake-Up|התעוררות הושטה וקיפול|Stand tall and reach both arms overhead;Fold forward with soft knees;Roll up slowly and repeat|עמוד זקוף והושט שתי ידיים מעל הראש;התקפל קדימה עם ברכיים רכות;התרומם לאט וחזור|reach
fl-low-squat-reach|🧎|50|6 reps|6 חזרות|Squat and Reach Flow|זרימת סקוואט והושטה|Lower into a comfortable squat;Reach both arms forward;Stand up and reach overhead|רד לסקוואט נוח;הושט שתי ידיים קדימה;קום והושט מעל הראש|squat
fl-downdog-cobra-slow|🐕|60|5 reps|5 חזרות|Slow Dog to Cobra|כלב לקוברה איטי|Start in a gentle downward dog;Lower down and lift the chest into low cobra;Return to dog with slow breathing|התחל בכלב מביט מטה עדין;רד והרם את החזה לקוברה נמוכה;חזור לכלב בנשימה איטית|downdog
fl-side-reach-stand-flow|🌙|50|R then L|ימין ואז שמאל|Standing Side Reach Flow|זרימת הושטה לצד בעמידה|Stand with feet hip-width apart;Reach one arm overhead and lean sideways;Return to center and switch|עמוד ברגליים ברוחב האגן;הושט יד אחת מעל הראש והישען הצידה;חזור למרכז והחלף|side
fl-supine-full-stretch|🛌|50|Hold|החזקה|Supine Full-Body Stretch|מתיחת כל הגוף בשכיבה|Lie on your back with arms overhead;Reach fingers and toes in opposite directions;Hold, then release and rest|שכב על הגב עם ידיים מעל הראש;הושט אצבעות ידיים ורגליים בכיוונים מנוגדים;החזק, ואז שחרר ונוח|savasana
fl-breath-chest-open|🌬️|50|8 breaths|8 נשימות|Chest-Opening Breath Flow|זרימת נשימה לפתיחת החזה|Stand tall with arms by your sides;Open the arms wide as you inhale;Lower the arms as you exhale slowly|עמוד זקוף עם הידיים לצדדים;פתח את הזרועות לרוחב בשאיפה;הורד את הזרועות בנשיפה איטית|chest
#shoulders
sh-wall-chest-opener-low|🧱|30|R then L|ימין ואז שמאל|Low Wall Chest Opener|פתיחת חזה נמוכה בקיר|Place one forearm on a wall below shoulder height;Turn the body gently away;Hold and breathe|הנח אמה אחת על קיר מתחת לגובה הכתף;סובב את הגוף בעדינות הצידה;החזק ונשום|doorway
sh-cross-body-seated-hold|🪑|30|R then L|ימין ואז שמאל|Seated Cross-Body Hold|החזקת זרוע מוצלבת בישיבה|Sit tall and bring one arm across the chest;Support it with the other hand;Hold, keeping the shoulders down|שב זקוף והבא זרוע אחת לרוחב החזה;תמוך בה עם היד השנייה;החזק, הכתפיים נשארות למטה|cross-body
sh-pendulum-small-circles|🔔|40|R then L|ימין ואז שמאל|Small Pendulum Circles|עיגולי מטוטלת קטנים|Lean on a chair and let one arm hang;Draw small circles with the whole body;Reverse the direction|הישען על כיסא ותן לזרוע אחת להיתלות;צייר עיגולים קטנים עם כל הגוף;הפוך כיוון|pendulum
sh-shoulder-roll-slow-back|🔄|30|8 reps|8 חזרות|Slow Backward Shoulder Rolls|גלגול כתפיים איטי לאחור|Stand or sit tall;Roll both shoulders up and slowly back;Let them drop and relax each time|עמוד או שב זקוף;גלגל את שתי הכתפיים למעלה ולאחור לאט;תן להן לרדת ולהשתחרר בכל פעם|shoulder-roll
sh-cactus-arm-open|🌵|30|8 reps|8 חזרות|Cactus Arm Open|פתיחת זרועות קקטוס|Bend the elbows at shoulder height;Open the arms back gently;Close slowly in front of the chest|כופף מרפקים בגובה הכתף;פתח את הזרועות לאחור בעדינות;סגור לאט מול החזה|cactus
sh-wall-angel-slow|😇|40|8 reps|8 חזרות|Slow Wall Angels|מלאכי קיר איטיים|Stand with your back close to a wall;Slide the arms up like a snow angel;Lower slowly, keep it pain-free|עמוד עם הגב קרוב לקיר;החלק את הזרועות למעלה כמו מלאך שלג;רד לאט, בלי כאב|wall-angel
`);

window.BANK.push(`
#neck
nk-wall-chin-glide|🧱|30|8 reps|8 חזרות|Wall Chin Glides|גלישת סנטר על הקיר|Stand with your head close to a wall;Glide the chin straight back gently;Release slowly and repeat|עמוד עם הראש קרוב לקיר;החלק את הסנטר ישר אחורה בעדינות;שחרר לאט וחזור|chin
nk-hand-assist-side-tilt|🙆|30|R then L|ימין ואז שמאל|Hand-Assisted Side Tilt|הטיית צוואר לצד בסיוע יד|Sit tall and tilt the ear toward the shoulder;Rest the hand lightly on the head, no pulling;Hold and breathe|שב זקוף והטה את האוזן לכיוון הכתף;הנח את היד קלות על הראש, בלי למשוך;החזק ונשום|side-neck
nk-diagonal-armpit-look|↘️|30|R then L|ימין ואז שמאל|Diagonal Neck Stretch|מתיחת צוואר באלכסון|Turn the nose toward one armpit;Let the weight of the head deepen it gently;Hold, then switch sides|סובב את האף לכיוון בית השחי;תן למשקל הראש להעמיק בעדינות;החזק ואז החלף צד|trap
nk-slow-yes-nods|🙂|30|8 reps|8 חזרות|Slow Yes Nods|הנהוני כן איטיים|Sit tall and relax the jaw;Nod the head slowly as if saying yes;Keep the movement small and smooth|שב זקוף והרפה את הלסת;הנהן באיטיות כאילו אתה אומר כן;שמור על תנועה קטנה וחלקה|neck-roll
nk-slow-no-turns|🙅|30|8 reps|8 חזרות|Slow No Turns|סיבובי לא איטיים|Look straight ahead;Turn the head slowly to one side;Return to center and turn the other way|הבט ישר קדימה;סובב את הראש לאט לצד אחד;חזור למרכז וסובב לצד השני|neck-rotate
nk-shoulder-drop-breath|🌬️|40|6 breaths|6 נשימות|Shoulder Drop Breath|נשימה והורדת כתפיים|Inhale and lift the shoulders toward the ears;Exhale and let them drop heavy;Soften the neck each time|שאף והרם את הכתפיים לכיוון האוזניים;נשוף ותן להן ליפול בכבדות;הרפה את הצוואר בכל פעם|trap
nk-towel-rest-lying|🛏️|45|Hold|החזקה|Lying Neck Release|הרפיית צוואר בשכיבה|Lie on your back with knees bent;Rest the head on a small folded towel;Let the neck soften as you breathe|שכב על הגב עם ברכיים כפופות;הנח את הראש על מגבת קטנה מקופלת;תן לצוואר להתרכך עם הנשימה|savasana
#shoulders
sh-elbow-circles-fingertips|⭕|30|8 reps|8 חזרות|Fingertip Elbow Circles|עיגולי מרפקים עם קצות אצבעות|Place fingertips on your shoulders;Draw slow circles with the elbows;Reverse the direction halfway|הנח קצות אצבעות על הכתפיים;צייר עיגולים איטיים עם המרפקים;הפוך כיוון באמצע|arm-circles
sh-towel-behind-back|🧣|30|R then L|ימין ואז שמאל|Towel Behind the Back|מגבת מאחורי הגב|Hold a towel behind your back with both hands;Let the lower hand gently draw the top arm down;Hold, keep the ribs soft, then switch|החזק מגבת מאחורי הגב בשתי הידיים;תן ליד התחתונה למשוך בעדינות את העליונה למטה;החזק, שמור על צלעות רפויות ואז החלף|ext-rot
sh-seated-eagle-arms|🦅|30|R then L|ימין ואז שמאל|Seated Eagle Arms|זרועות נשר בישיבה|Sit tall and cross one elbow over the other;Wrap the forearms and lift the elbows slightly;Breathe into the upper back, then switch|שב זקוף והצלב מרפק אחד מעל השני;שלב את האמות והרם מעט את המרפקים;נשום אל הגב העליון ואז החלף|eagle
sh-slow-thread-needle|🧵|30|R then L|ימין ואז שמאל|Slow Thread the Needle|השחלת מחט איטית|Start on hands and knees;Slide one arm under the body along the floor;Rest the shoulder down and breathe, then switch|התחל על ארבע;החלק זרוע אחת מתחת לגוף לאורך הרצפה;הנח את הכתף למטה ונשום, ואז החלף|thread
sh-child-arm-reach|🙏|40|Hold|החזקה|Child's Pose Arm Reach|הושטת זרועות בתנוחת ילד|Sit back on your heels with arms stretched forward;Walk the fingers a little further;Let the chest sink and breathe|שב על העקבים עם זרועות מושטות קדימה;הלך באצבעות מעט רחוק יותר;תן לחזה לשקוע ונשום|child
sh-shrug-hold-release|🤷|30|6 reps|6 חזרות|Shrug, Hold, Release|משיכת כתפיים, החזקה ושחרור|Lift both shoulders toward the ears;Hold for three seconds;Let go with a long exhale|הרם את שתי הכתפיים לכיוון האוזניים;החזק שלוש שניות;שחרר עם נשיפה ארוכה|shoulder-roll
#back
bk-seated-cat-cow-slow|🐈|40|8 reps|8 חזרות|Slow Seated Cat-Cow|חתול-פרה איטי בישיבה|Sit with hands on your knees;Arch gently and lift the chest as you inhale;Round the back and drop the chin as you exhale|שב עם ידיים על הברכיים;קער בעדינות והרם את החזה בשאיפה;עגל את הגב והורד סנטר בנשיפה|catcow
bk-knee-sway-lying|🌊|40|8 reps|8 חזרות|Lying Knee Sway|נדנוד ברכיים בשכיבה|Lie on your back with knees bent and together;Let both knees sway slowly to one side;Return to center and sway to the other side|שכב על הגב עם ברכיים כפופות וצמודות;תן לשתי הברכיים להתנדנד לאט לצד אחד;חזור למרכז והתנדנד לצד השני|lumbar-rot
bk-low-sphinx-hold|🗿|40|Hold|החזקה|Low Sphinx Hold|ספינקס נמוך|Lie on your belly with elbows under shoulders;Lift the chest gently, keep the neck long;Hold and breathe, ease out if it pinches|שכב על הבטן עם מרפקים מתחת לכתפיים;הרם את החזה בעדינות, שמור צוואר ארוך;החזק ונשום, צא מהתנוחה אם יש צביטה|cobra
bk-hug-and-rock|🤗|40|8 rocks|8 נדנודים|Knee Hug and Rock|חיבוק ברכיים ונדנוד|Lie on your back and hug both knees;Rock gently forward and back;Let the lower back massage against the floor|שכב על הגב וחבק את שתי הברכיים;התנדנד בעדינות קדימה ואחורה;תן לגב התחתון להתעסות על הרצפה|both-knees
bk-chair-twist-tall|🪑|30|R then L|ימין ואז שמאל|Tall Chair Twist|סיבוב גבוה על כיסא|Sit tall with feet flat on the floor;Turn the chest toward one side, hand on the chair back;Hold and breathe, then switch|שב זקוף עם כפות רגליים על הרצפה;סובב את החזה לצד אחד, יד על משענת הכיסא;החזק ונשום ואז החלף|twist
bk-wall-hip-hinge|🧱|30|8 reps|8 חזרות|Wall Hip Hinge|כפיפת ירך מול קיר|Stand a step away from a wall, hands on it;Hinge at the hips with a long back;Return to standing slowly|עמוד במרחק צעד מקיר, ידיים עליו;התכופף מהירכיים עם גב ארוך;חזור לעמידה לאט|hinge
#hips
hp-chair-ankle-on-knee|🪑|40|R then L|ימין ואז שמאל|Chair Ankle-on-Knee|קרסול על הברך בכיסא|Sit tall and cross one ankle over the opposite knee;Keep the spine long and lean forward slightly;Hold and breathe, then switch|שב זקוף והנח קרסול אחד על הברך הנגדית;שמור גב ארוך והתכופף מעט קדימה;החזק ונשום ואז החלף|fig4-seated
hp-low-lunge-sink|🧎|40|R then L|ימין ואז שמאל|Low Lunge Hip Sink|שקיעת ירך בלאנג' נמוך|Kneel with one foot forward in a low lunge;Tuck the tailbone and shift forward gently;Hold, breathe, then switch|כרע עם רגל אחת קדימה בלאנג' נמוך;קפל את עצם הזנב והעבר משקל קדימה בעדינות;החזק, נשום ואז החלף|hip-flexor
hp-happy-baby-rock|👶|40|8 rocks|8 נדנודים|Happy Baby Rock|נדנוד תינוק שמח|Lie on your back and hold the outsides of the feet;Draw the knees toward the armpits;Rock gently side to side|שכב על הגב והחזק את חיצוני כפות הרגליים;משוך את הברכיים לכיוון בתי השחי;התנדנד בעדינות מצד לצד|happy
hp-butterfly-forward-lean|🦋|40|Hold|החזקה|Butterfly Forward Lean|פרפר עם הטיה קדימה|Sit with the soles of the feet together;Sit tall and lean forward from the hips;Hold and let the knees relax|שב עם כפות הרגליים צמודות;שב זקוף והטה קדימה מהירכיים;החזק ותן לברכיים להתרפות|butterfly
hp-ninety-ninety-sway|🔀|40|8 reps|8 חזרות|90/90 Gentle Sway|נדנוד עדין 90/90|Sit with both knees bent to one side;Slowly switch the knees to the other side;Use your hands for support and keep it easy|שב עם שתי הברכיים כפופות לצד אחד;העבר לאט את הברכיים לצד השני;השתמש בידיים לתמיכה ושמור על קלות|ninety
hp-standing-circles-wall|⭕|30|R then L|ימין ואז שמאל|Standing Hip Circles|עיגולי ירך בעמידה|Stand holding a wall or chair for balance;Draw slow circles with one knee;Switch direction, then switch legs|עמוד ואחוז בקיר או בכיסא לשיווי משקל;צייר עיגולים איטיים עם ברך אחת;החלף כיוון ואז החלף רגל|hip-circles
#hamstrings
hs-lying-slow-leg-raise|🛌|30|R then L|ימין ואז שמאל|Slow Lying Leg Raise|הרמת רגל איטית בשכיבה|Lie on your back with one knee bent;Raise the other leg straight up slowly;Lower with control, then switch|שכב על הגב עם ברך אחת כפופה;הרם את הרגל השנייה ישרה לאט;הורד בשליטה ואז החלף|slr
hs-seated-single-reach|🧘|30|R then L|ימין ואז שמאל|Seated Single-Leg Reach|הושטה לרגל אחת בישיבה|Sit with one leg straight and the other bent in;Reach toward the straight foot with a long spine;Hold, breathe, then switch|שב עם רגל אחת ישרה והשנייה מקופלת פנימה;הושט לכיוון כף הרגל הישרה עם גב ארוך;החזק, נשום ואז החלף|single-fold
hs-wide-stance-fold|🔻|40|Hold|החזקה|Wide Stance Fold|כפיפה בעמידה רחבה|Stand with feet wide and toes slightly in;Hinge forward with hands on the floor or shins;Let the head hang and breathe|עמוד עם רגליים רחבות ובהונות מעט פנימה;התכופף קדימה עם ידיים על הרצפה או השוקיים;תן לראש לתלות ונשום|wide-fold
hs-half-split-easy|🦵|30|R then L|ימין ואז שמאל|Easy Half Split|חצי פיצול קל|Kneel and extend one leg forward, heel down;Fold gently over the straight leg;Hold, keep the back long, then switch|כרע והושט רגל אחת קדימה, עקב על הרצפה;התכופף בעדינות מעל הרגל הישרה;החזק, שמור גב ארוך ואז החלף|half-split
hs-strap-bent-knee-hold|🧣|40|R then L|ימין ואז שמאל|Strap Bent-Knee Hold|החזקה עם רצועה וברך כפופה|Lie on your back with a strap or towel round one foot;Raise the leg with the knee slightly bent;Hold gently, then switch|שכב על הגב עם רצועה או מגבת סביב כף רגל אחת;הרם את הרגל עם ברך מעט כפופה;החזק בעדינות ואז החלף|ham-strap
hs-seated-nerve-slide|🪑|30|R then L|ימין ואז שמאל|Seated Leg Slide|החלקת רגל בישיבה|Sit tall on a chair;Slowly straighten one knee as the head tilts down;Bend the knee as the head lifts, keep it light|שב זקוף על כיסא;ישר לאט ברך אחת בזמן שהראש מוטה למטה;כופף את הברך כשהראש עולה, שמור על קלילות|sciatic-slide
hs-long-spine-seated-fold|📏|40|Hold|החזקה|Long-Spine Seated Fold|כפיפה בישיבה עם גב ארוך|Sit with both legs extended, knees soft;Lengthen the spine and fold from the hips;Hold, breathing slowly|שב עם שתי הרגליים מושטות וברכיים רכות;האריך את הגב והתכופף מהירכיים;החזק ונשום לאט|seated-fold
#hands
hd-prayer-palm-press|🙏|30|Hold|החזקה|Prayer Palm Press|לחיצת כפות בתפילה|Press the palms together in front of the chest;Lower the hands slowly toward the waist;Hold when you feel a gentle stretch|לחץ את כפות הידיים זו לזו מול החזה;הורד לאט את הידיים לכיוון המותניים;החזק כשאתה מרגיש מתיחה עדינה|prayer
hd-finger-spread-squeeze|🖐️|30|10 reps|10 חזרות|Finger Spread and Squeeze|פריסה וסגירת אצבעות|Spread the fingers wide and hold two seconds;Close into a soft fist;Repeat slowly with relaxed shoulders|פרוס את האצבעות לרווחה והחזק שתי שניות;סגור לאגרוף רך;חזור לאט עם כתפיים רפויות|finger-fan
hd-wall-palm-press|🧱|30|R then L|ימין ואז שמאל|Wall Palm Press|לחיצת כף יד על קיר|Place one palm on a wall, fingers pointing up;Turn the body slightly away;Hold gently, then switch hands|הנח כף יד אחת על קיר, אצבעות כלפי מעלה;סובב את הגוף מעט הצידה;החזק בעדינות ואז החלף יד|wrist-ext
hd-slow-tendon-glide|🤲|30|6 reps|6 חזרות|Slow Finger Glides|החלקת אצבעות איטית|Start with fingers straight;Bend to a hook, then a full fist, step by step;Open slowly and repeat|התחל עם אצבעות ישרות;כופף לוו, ואז לאגרוף מלא, שלב אחר שלב;פתח לאט וחזור|tendon-glide
hd-forearm-towel-twist|🧻|30|8 reps|8 חזרות|Forearm Towel Twist|סיבוב אמה עם מגבת|Hold a rolled towel with both hands;Twist in opposite directions like wringing it;Ease off gently and reverse|החזק מגבת מגולגלת בשתי הידיים;סובב בכיוונים מנוגדים כמו סחיטה;הרפה בעדינות והפוך כיוון|forearm-rot
hd-thumb-base-stretch|👍|30|R then L|ימין ואז שמאל|Thumb Base Stretch|מתיחת בסיס האגודל|Tuck the thumb across the palm;Wrap the fingers over it softly;Tilt the wrist gently away and hold|הכנס את האגודל לרוחב כף היד;עטוף עליו את האצבעות בעדינות;הטה את שורש היד הצידה בעדינות והחזק|hd-thumb-stretch
#legs
lg-seated-ankle-alphabet|🔤|40|R then L|ימין ואז שמאל|Ankle Alphabet|אלפבית בקרסול|Sit and lift one foot slightly;Trace the letters of the alphabet with the toes;Keep the movements small, then switch|שב והרם מעט כף רגל אחת;צייר את אותיות האלף-בית עם הבהונות;שמור על תנועות קטנות ואז החלף|ankle-circles
lg-step-heel-drop|🪜|30|8 reps|8 חזרות|Step Heel Drop|הורדת עקבים ממדרגה|Stand on a low step holding a rail;Let the heels sink slowly below the step;Rise up and repeat gently|עמוד על מדרגה נמוכה ואחוז במעקה;תן לעקבים לשקוע לאט מתחת למדרגה;עלה למעלה וחזור בעדינות|heel-drop
lg-standing-quad-chair|🦩|30|R then L|ימין ואז שמאל|Standing Quad with Chair|מתיחת רבע ראשי עם כיסא|Hold a chair for balance;Bend one knee and hold the ankle behind you;Keep the knees close, hold, then switch|אחוז בכיסא לשיווי משקל;כופף ברך אחת והחזק את הקרסול מאחור;שמור ברכיים קרובות, החזק ואז החלף|quad
lg-soft-ball-foot-roll|⚽|40|R then L|ימין ואז שמאל|Soft Ball Foot Roll|גלגול כף רגל על כדור רך|Sit with a soft ball under one foot;Roll slowly from heel to toes;Use light pressure and breathe, then switch|שב עם כדור רך מתחת לכף רגל אחת;גלגל לאט מהעקב עד הבהונות;השתמש בלחץ קל ונשום ואז החלף|ball-roll
lg-bent-knee-calf-wall|🧱|40|R then L|ימין ואז שמאל|Bent-Knee Calf Stretch|מתיחת שוק עם ברך כפופה|Stand facing a wall with one foot back;Bend the back knee slightly, heel down;Lean in gently and hold, then switch|עמוד מול קיר עם רגל אחת מאחור;כופף מעט את הברך האחורית, עקב למטה;הישען בעדינות והחזק ואז החלף|calf-hold
lg-seated-march|🚶|40|20 steps|20 צעדים|Seated March|צעידה בישיבה|Sit tall at the edge of a chair;March the knees up one at a time;Keep a steady easy rhythm|שב זקוף בקצה כיסא;צעד עם הברכיים למעלה אחת אחרי השנייה;שמור על קצב קבוע וקל|march
#full
fl-reach-fold-slow-flow|🌤️|50|5 reps|5 חזרות|Slow Reach and Fold|הושטה וקיפול איטיים|Inhale and reach both arms overhead;Exhale and fold forward with soft knees;Roll up slowly vertebra by vertebra|שאף והושט שתי ידיים מעל הראש;נשוף והתכופף קדימה עם ברכיים רכות;התרומם לאט חוליה אחרי חוליה|reach
fl-catcow-child-flow|🐱|50|5 reps|5 חזרות|Cat-Cow to Child|חתול-פרה לילד|Start on hands and knees and flow through cat-cow;Sit back into child's pose;Return to hands and knees slowly|התחל על ארבע וזרום בין חתול לפרה;שב לאחור לתנוחת ילד;חזור לארבע לאט|catcow
fl-lunge-open-twist-flow|🌀|50|R then L|ימין ואז שמאל|Lunge and Twist Flow|זרימת לאנג' וסיבוב|Step into a comfortable lunge;Place a hand down and twist the chest open;Return and switch sides|צעד ללאנג' נוח;הנח יד למטה וסובב את החזה לפתיחה;חזור והחלף צד|lunge
fl-wide-squat-sway|🏋️|50|8 reps|8 חזרות|Wide Squat Sway|נדנוד בסקוואט רחב|Stand with feet wide and toes turned out;Sink into a comfortable squat;Sway gently from side to side|עמוד עם רגליים רחבות ובהונות החוצה;שקע לסקוואט נוח;התנדנד בעדינות מצד לצד|squat
fl-bridge-lower-flow|🌉|50|6 reps|6 חזרות|Bridge and Lower Flow|זרימת גשר והורדה|Lie on your back with knees bent;Lift the hips slowly into a bridge;Lower down one vertebra at a time|שכב על הגב עם ברכיים כפופות;הרם לאט את האגן לגשר;רד חוליה אחרי חוליה|bridge
fl-body-scan-rest|🌙|60|Rest|מנוחה|Body Scan Rest|מנוחה עם סריקת גוף|Lie on your back with arms relaxed at your sides;Move attention slowly from head to toes;Soften each area with a long exhale|שכב על הגב עם ידיים רפויות לצדדים;העבר את תשומת הלב לאט מהראש עד הבהונות;הרפה כל אזור עם נשיפה ארוכה|savasana
`);

window.BANK.push(`
#neck
nk-nose-figure-eight|♾️|30|5 each way|5 לכל כיוון|Nose Figure-Eights|שמיניות עם האף|Sit tall with shoulders relaxed;Draw a tiny sideways figure-eight with your nose;Move slowly, then reverse direction|שב זקוף עם כתפיים רפויות;צייר באף שמינית קטנה לרוחב;זוז לאט ואז הפוך כיוון|neck-rotate
nk-allfours-head-turn|🐾|30|5 each side|5 לכל צד|All-Fours Head Turns|סיבובי ראש בעמידת שש|Start on hands and knees with a long neck;Turn your head slowly to look over one shoulder;Return to center and turn to the other side|עמוד על ארבע עם צוואר ארוך;סובב את הראש לאט להביט מעבר לכתף אחת;חזור למרכז וסובב לצד השני|catcow
nk-collarbone-anchor-lift|🫶|30|Hold|החזקה|Collarbone Anchor Stretch|מתיחה עם עוגן בעצמות הבריח|Rest both hands just below the collarbones;Lift the chin slightly while the hands stay heavy;Breathe slowly and return gently|הנח את שתי הידיים מתחת לעצמות הבריח;הרם מעט את הסנטר כשהידיים נשארות כבדות;נשום לאט וחזור בעדינות|chin
nk-sphinx-head-turn|🦁|30|4 each side|4 לכל צד|Sphinx Head Turns|סיבובי ראש בתנוחת ספינקס|Lie on your front resting on your forearms;Press the elbows down and lengthen the neck;Turn the head slowly side to side|שכב על הבטן בהשענה על האמות;לחץ את המרפקים מטה והאריך את הצוואר;סובב את הראש לאט מצד לצד|cobra
nk-eyes-closed-centering|🎯|30|4 reps|4 חזרות|Eyes-Closed Head Centering|מרכוז ראש בעיניים עצומות|Sit tall and close your eyes;Turn the head a little to one side;Return to where you feel center is and notice it|שב זקוף ועצום עיניים;סובב מעט את הראש לצד אחד;חזור למקום שמרגיש לך כמרכז ושים לב אליו|neck-rotate
nk-jaw-muscle-massage|💆|40|Both sides|שני הצדדים|Jaw Muscle Massage|עיסוי שרירי הלסת|Place fingertips on the muscles in front of the ears;Let the jaw hang loose;Make small slow circles with light pressure|הנח קצות אצבעות על השרירים שלפני האוזניים;תן ללסת להשתחרר;בצע עיגולים קטנים ואיטיים בלחץ קל|breath
nk-side-neck-fingertip-glide|👆|40|R then L|ימין ואז שמאל|Behind-Ear Fingertip Glide|החלקת אצבעות מאחורי האוזן|Place fingertips just behind one ear;Glide softly down toward the shoulder;Repeat lightly, then change sides|הנח קצות אצבעות מאחורי אוזן אחת;החלק ברכות מטה לכיוון הכתף;חזור בקלילות ואז החלף צד|side-neck
#back
bk-counter-hang-back|🧗|40|Hold|החזקה|Counter Hang-Back Stretch|מתיחת גב בתלייה מהשיש|Hold the edge of a sturdy counter;Step close, bend the knees and sit the hips back;Let the back lengthen and breathe|אחוז בקצה משטח יציב;עמוד קרוב, כופף ברכיים והורד את האגן לאחור;תן לגב להתארך ונשום|hinge
bk-standing-hands-arch|🌙|20|5 reps|5 חזרות|Standing Supported Back Arch|קשת גב בעמידה עם תמיכה|Stand with feet hip-width apart;Place your hands on the back of the pelvis;Arch gently, look forward and return|עמוד בפישוק ברוחב האגן;הנח ידיים על אחורי האגן;התקשת בעדינות, הבט קדימה וחזור|thoracic-ext
bk-allfours-tail-wag|🐕|30|8 each side|8 לכל צד|All-Fours Side Wag|נדנוד צידי בעמידת שש|Start on hands and knees;Bring one hip and the same-side shoulder toward each other;Return and flow to the other side|עמוד על ארבע;קרב ירך אחת וכתף באותו צד זו לזו;חזור וזרום לצד השני|catcow
bk-kneeling-chair-sink|🪑|40|Hold|החזקה|Kneeling Chair Chest Sink|שקיעת חזה על כיסא בכריעה|Kneel facing a stable chair on a soft mat;Rest your forearms on the seat;Move the hips back and let the chest sink gently|כרע מול כיסא יציב על מזרן רך;הנח אמות על המושב;הזז את האגן לאחור ותן לחזה לשקוע בעדינות|child
bk-floor-c-curve|🌜|30|5 reps|5 חזרות|Seated C-Curve Hold|החזקת קשת בישיבה|Sit with knees bent and hold behind your thighs;Tuck the pelvis and round the back into a C shape;Breathe, then sit tall again|שב עם ברכיים כפופות ואחוז מאחורי הירכיים;גלגל את האגן ועגל את הגב לצורת C;נשום ואז הזדקף שוב|seated-fold
bk-pillow-prone-rest|🛌|60|Rest|מנוחה|Prone Pillow Rest|מנוחה על הבטן עם כרית|Lie on your front with a thin pillow under the hips;Rest your forehead on your hands;Breathe into the lower back|שכב על הבטן עם כרית דקה מתחת לאגן;הנח את המצח על כפות הידיים;נשום אל הגב התחתון|savasana
#hips
hp-chair-side-foot-prop|🪑|40|R then L|ימין ואז שמאל|Side Chair Adductor Stretch|מתיחת מקרבים עם כיסא בצד|Stand side-on to a low stable chair;Rest the inner foot on the seat, holding a wall;Bend the standing knee a little and switch sides|עמוד עם הצד לכיסא נמוך ויציב;הנח את כף הרגל הפנימית על המושב ואחוז בקיר;כופף מעט את ברך העמידה והחלף צד|side-lunge
hp-sidelying-hip-circles|🔵|40|R then L|ימין ואז שמאל|Side-Lying Hip Circles|עיגולי ירך בשכיבה על הצד|Lie on your side with the bottom knee bent;Lift the top leg to a low height;Draw small slow circles, then change sides|שכב על הצד עם הברך התחתונה כפופה;הרם את הרגל העליונה לגובה נמוך;צייר עיגולים קטנים ואיטיים והחלף צד|clamshell
hp-prone-heel-sway|🦶|40|8 reps|8 חזרות|Prone Hip Rotation Sway|סיבובי ירך בשכיבה על הבטן|Lie on your front with knees bent to a right angle;Let the feet move apart slowly;Bring them back and cross gently|שכב על הבטן עם ברכיים כפופות בזווית ישרה;תן לכפות הרגליים להתרחק לאט;החזר אותן והצלב בעדינות|savasana
hp-cross-behind-hip-lean|💃|30|R then L|ימין ואז שמאל|Cross-Behind Hip Lean|הטיית אגן עם רגל מוצלבת מאחור|Stand near a wall for support;Cross one leg behind the other;Shift the hips to the back-leg side and switch|עמוד ליד קיר לתמיכה;הצלב רגל אחת מאחורי השנייה;הסט את האגן לצד הרגל האחורית והחלף|side
hp-step-hip-flexor|🪜|40|R then L|ימין ואז שמאל|Step-Up Hip Flexor Stretch|מתיחת כופפי ירך עם מדרגה|Place one foot on a low step, holding a rail;Tuck the pelvis and stay tall;Shift forward gently, then switch legs|הנח כף רגל אחת על מדרגה נמוכה ואחוז במעקה;גלגל את האגן והישאר זקוף;העבר משקל קדימה בעדינות והחלף רגל|hip-flexor
hp-seated-wide-knee-lean|🧘|40|Hold|החזקה|Wide-Knee Chair Lean|רכינה בכיסא בברכיים פשוקות|Sit on a chair with feet wide and knees out;Rest the forearms on the thighs;Hinge forward with a long back|שב על כיסא עם כפות רגליים רחבות וברכיים החוצה;הנח אמות על הירכיים;רכון קדימה עם גב ארוך|fig4-seated
hp-standing-hip-hike|⬆️|30|8 each side|8 לכל צד|Standing Hip Hikes|הרמות אגן בעמידה|Stand tall holding a wall;Lift one hip toward the ribs with a straight leg;Lower slowly below level, then switch sides|עמוד זקוף ואחוז בקיר;הרם צד אחד של האגן לכיוון הצלעות ברגל ישרה;הורד לאט מתחת לקו והחלף צד|hip-circles
#hamstrings
hs-seated-heel-dig|⛏️|30|5 holds|5 החזקות|Seated Heel Dig|נעיצת עקב בישיבה|Sit on a chair with one heel slightly forward;Press the heel into the floor as if pulling it back;Hold briefly, relax and switch legs|שב על כיסא עם עקב אחד מעט קדימה;לחץ את העקב לרצפה כאילו מושכים אותו לאחור;החזק קצרות, הרפה והחלף רגל|fig4-seated
hs-standing-heel-curl|🔄|30|8 each leg|8 לכל רגל|Standing Heel Curls|כפיפות ברך בעמידה|Stand holding the back of a chair;Bend one knee to bring the heel toward the seat;Lower slowly and alternate|עמוד ואחוז במשענת כיסא;כופף ברך אחת וקרב את העקב לישבן;הורד לאט והחלף לסירוגין|quad
hs-prone-slow-curl|🐢|40|8 reps|8 חזרות|Prone Slow Knee Curls|כפיפות ברך איטיות על הבטן|Lie on your front with forehead on your hands;Bend both knees slowly;Lower with control and keep the hips heavy|שכב על הבטן עם המצח על הידיים;כופף לאט את שתי הברכיים;הורד בשליטה והשאר את האגן כבד|savasana
hs-heels-on-chair-bridge|🌁|40|6 reps|6 חזרות|Heels-on-Chair Bridge|גשר עם עקבים על כיסא|Lie on your back with heels on a stable chair seat;Press the heels down and lift the hips a little;Lower slowly and repeat|שכב על הגב עם עקבים על מושב כיסא יציב;לחץ את העקבים והרם מעט את האגן;הורד לאט וחזור|bridge
hs-crossed-ankle-fold|✖️|30|R then L|ימין ואז שמאל|Crossed-Ankle Standing Fold|קיפול בעמידה בקרסוליים מוצלבים|Stand and cross one foot in front of the other;Hinge forward with soft knees;Roll up slowly and switch the front foot|עמוד והצלב כף רגל אחת לפני השנייה;התקפל קדימה עם ברכיים רכות;התגלגל למעלה לאט והחלף רגל קדמית|forward-fold
hs-chair-seat-hands-fold|🪑|40|Hold|החזקה|Hands-on-Seat Half Fold|חצי קיפול עם ידיים על מושב|Place both hands on a stable chair seat;Walk the feet back until the back is long;Slowly straighten the knees as far as is comfortable|הנח את שתי הידיים על מושב כיסא יציב;צעד לאחור עד שהגב ארוך;ישר ברכיים לאט עד כמה שנוח|hinge
hs-squat-to-fold-lift|🛗|40|5 reps|5 חזרות|Squat to Fold Lifts|מסקוואט לקיפול|Squat down and rest your hands on the floor or blocks;Lift the hips while keeping the hands down;Stop where comfortable and sink back|רד לסקוואט והנח ידיים על הרצפה או על בלוקים;הרם את האגן כשהידיים נשארות למטה;עצור במקום נוח ושקע חזרה|squat
hs-thigh-held-knee-extend|🦵|40|R then L|ימין ואז שמאל|Held-Thigh Knee Extensions|יישור ברך באחיזת הירך|Lie on your back and hold behind one thigh;Slowly straighten the knee toward the ceiling;Bend again, repeat and switch legs|שכב על הגב ואחוז מאחורי ירך אחת;ישר לאט את הברך לכיוון התקרה;כופף שוב, חזור והחלף רגל|sciatic-slide
#hands
hd-paper-ball-crumple|📄|30|Each hand|כל יד|One-Hand Paper Crumple|קימוט נייר ביד אחת|Hold a sheet of paper by one corner;Gather it into a ball using one hand only;Change hands with a new sheet|אחוז דף נייר בפינה אחת;אסוף אותו לכדור בעזרת יד אחת בלבד;החלף יד עם דף חדש|finger-fan
hd-paper-finger-scissor|✂️|30|Each gap|כל מרווח|Paper Finger Squeeze|לחיצת נייר בין אצבעות|Place a folded paper between two straight fingers;Squeeze while the other hand pulls lightly;Move to the next pair of fingers|הנח נייר מקופל בין שתי אצבעות ישרות;לחץ כשהיד השנייה מושכת בקלות;עבור לזוג האצבעות הבא|finger-fan
hd-finger-resisted-bend|🤏|40|Each finger|כל אצבע|Gentle Finger Resistance|התנגדות עדינה לאצבעות|Hold one fingertip with the other hand;Bend the finger lightly against that resistance;Hold briefly and move to the next finger|אחוז קצה אצבע ביד השנייה;כופף את האצבע בעדינות נגד ההתנגדות;החזק קצרות ועבור לאצבע הבאה|tendon-glide
hd-overhead-fist-pumps|🙌|30|10 reps|10 חזרות|Overhead Fist Pumps|פתיחה וסגירה מעל הראש|Raise both arms comfortably overhead;Open the hands wide, then close softly;Repeat and lower the arms to rest|הרם את שתי הידיים בנוחות מעל הראש;פתח כפות ידיים לרווחה וסגור ברכות;חזור והורד את הידיים למנוחה|reach
hd-thumb-web-massage|🫳|40|R then L|ימין ואז שמאל|Thumb Web Massage|עיסוי קרום האגודל|Hold the soft area between thumb and index finger;Make small circles with light pressure;Breathe and change hands|אחוז באזור הרך שבין האגודל לאצבע;בצע עיגולים קטנים בלחץ קל;נשום והחלף יד|hd-thumb-stretch
#shoulders
sh-table-towel-slide|🧽|40|8 reps|8 חזרות|Table Towel Slides|החלקת מגבת על שולחן|Sit by a table with both hands on a towel;Slide the arms forward as the chest lowers;Draw back slowly and repeat|שב ליד שולחן עם שתי ידיים על מגבת;החלק את הידיים קדימה כשהחזה יורד;משוך חזרה לאט וחזור|seated-fold
sh-wall-side-press|🧱|30|R then L|ימין ואז שמאל|Wall Side Press Hold|לחיצה צידית לקיר|Stand side-on to a wall with elbow bent;Press the back of the forearm gently into the wall;Hold with easy breathing, then switch|עמוד עם הצד לקיר ומרפק כפוף;לחץ בעדינות את גב האמה לקיר;החזק בנשימה רגועה והחלף צד|ext-rot
sh-overhead-towel-sway|🎏|30|6 each side|6 לכל צד|Overhead Towel Sway|נדנוד מגבת מעל הראש|Hold a towel wide with both hands overhead;Sway gently to one side;Pass through center to the other side|אחוז מגבת באחיזה רחבה מעל הראש;התנדנד בעדינות לצד אחד;עבור דרך המרכז לצד השני|side
sh-supine-ceiling-reach|☝️|30|10 reps|10 חזרות|Lying Ceiling Punches|הושטות לתקרה בשכיבה|Lie on your back with arms pointing up;Reach higher so the shoulder blades leave the floor;Relax them back down slowly|שכב על הגב עם ידיים מורמות לתקרה;הושט גבוה יותר עד שהשכמות מתרוממות מהרצפה;הרפה אותן חזרה לאט|savasana
sh-floor-blade-press|⬇️|30|8 reps|8 חזרות|Lying Shoulder Blade Press|לחיצת שכמות לרצפה|Lie on your back with arms by your sides;Press the back of the shoulders into the floor;Hold for a breath and release|שכב על הגב עם ידיים לצד הגוף;לחץ את אחורי הכתפיים לרצפה;החזק לנשימה ושחרר|savasana
#legs
lg-pillow-knee-squeeze|🛋️|30|8 reps|8 חזרות|Seated Pillow Squeeze|לחיצת כרית בין הברכיים|Sit tall with a pillow between the knees;Squeeze the knees gently together;Hold for a breath and relax|שב זקוף עם כרית בין הברכיים;לחץ בעדינות את הברכיים זו לזו;החזק לנשימה והרפה|fig4-seated
lg-towel-foot-sweep|🧹|40|R then L|ימין ואז שמאל|Foot Towel Sweeps|טאטוא מגבת בכף הרגל|Sit with one forefoot on a towel, heel down;Sweep the towel inward, then outward;Keep the knee still and switch feet|שב עם קדמת כף רגל על מגבת והעקב ברצפה;טאטא את המגבת פנימה ואז החוצה;השאר את הברך יציבה והחלף רגל|towel-scrunch
lg-slow-sit-to-stand|🪑|40|6 reps|6 חזרות|Slow Sit to Stand|קימה איטית מכיסא|Sit near the front of a stable chair;Lean forward and stand up slowly;Lower back to the seat with control|שב בקדמת כיסא יציב;הישען קדימה וקום לאט;חזור לשבת בשליטה|squat
lg-ankle-ball-calf-raise|🏐|30|8 reps|8 חזרות|Ball-Between-Ankles Raise|עליית עקבים עם כדור בין הקרסוליים|Hold a wall with a small ball between the ankles;Rise onto the balls of the feet while squeezing;Lower slowly|אחוז בקיר עם כדור קטן בין הקרסוליים;עלה על כריות כפות הרגליים תוך לחיצה;רד לאט|heel-drop
lg-slow-backward-walk|↩️|40|10 steps x2|10 צעדים פעמיים|Slow Backward Walk|הליכה איטית לאחור|Clear a path and stay beside a wall;Step back, placing toes then heel;Take small steps and return forward|פנה מסלול והישאר ליד קיר;צעד לאחור, בהונות ואז עקב;קח צעדים קטנים וחזור קדימה|march
#full
fl-gentle-log-roll|🪵|40|4 each way|4 לכל כיוון|Gentle Log Rolls|גלגולי גוף עדינים|Lie on your back on a clear soft floor;Roll slowly onto one side, then your front;Reverse the way back and repeat the other way|שכב על הגב על רצפה רכה ופנויה;התגלגל לאט לצד ואז לבטן;חזור באותה דרך וחזור לכיוון השני|savasana
fl-slow-wood-chop|🪓|40|6 each side|6 לכל צד|Slow Wood Chop|חטיבה איטית באלכסון|Stand wide with hands clasped above one shoulder;Sweep diagonally down toward the opposite knee;Return smoothly and change sides|עמוד בפישוק עם ידיים שלובות מעל כתף אחת;הנע באלכסון מטה לכיוון הברך הנגדית;חזור בתנועה חלקה והחלף צד|squat
fl-gate-side-flow|🚪|40|R then L|ימין ואז שמאל|Gate Pose Flow|זרימת תנוחת השער|Kneel and extend one leg out to the side;Reach the opposite arm over toward that leg;Rise on an inhale and change sides|כרע ושלח רגל אחת ישרה לצד;הושט את היד הנגדית בקשת לכיוון הרגל;התרומם בשאיפה והחלף צד|side
fl-child-to-cobra-glide|🌊|40|5 reps|5 חזרות|Child to Cobra Glide|גלישה מתנוחת ילד לקוברה|Start in child's pose;Glide the chest forward low into a gentle cobra;Push back through all fours to child|התחל בתנוחת ילד;החלק את החזה קדימה נמוך לקוברה עדינה;דחוף חזרה דרך עמידת שש לילד|cobra
fl-wall-push-away-flow|🤸|40|8 reps|8 חזרות|Wall Push-Away Flow|זרימת דחיקה מהקיר|Stand an arm's length from a wall, hands on it;Bend the elbows and bring the body closer in one line;Press away and rise onto your toes|עמוד במרחק זרוע מהקיר עם ידיים עליו;כופף מרפקים וקרב את הגוף בקו אחד;דחוף חזרה ועלה על הבהונות|calf-wall
fl-rainbow-arm-arcs|🌈|40|6 each side|6 לכל צד|Rainbow Weight Shifts|קשתות עם העברת משקל|Stand with feet wide and knees soft;Arc both arms overhead from one side to the other;Shift your weight along with the arms|עמוד בפישוק עם ברכיים רכות;העבר את הידיים בקשת מעל הראש מצד לצד;העבר את המשקל יחד עם הידיים|side-lunge
fl-tall-kneel-sitback-reach|🙇|40|6 reps|6 חזרות|Kneeling Sit-Back Reach|ישיבה לאחור והתרוממות בכריעה|Kneel tall on a soft mat;Sit the hips back as the arms sweep behind;Rise again and reach the arms up|כרע זקוף על מזרן רך;הורד את האגן לאחור כשהידיים נעות אחורה;התרומם והושט ידיים למעלה|hero
`);

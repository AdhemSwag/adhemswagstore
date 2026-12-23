/* AdhemSwag site language switcher: EN default, DZ and FR secondary. UI-only; no reward/auth logic. */
(function () {
  'use strict';
  const KEY = 'adhemswag-language-v2';
  const translations = {
    // Legacy Arabic dictionary retained internally only; DZ is the public RTL option.
    ar: {
      'Home':'الرئيسية','Dashboard':'لوحة التحكم','Profile':'الملف الشخصي','My Profile':'ملفي الشخصي','Settings':'الإعدادات',
      'Donate':'تبرّع','FAQ':'الأسئلة الشائعة','Admin':'الإدارة','Login':'تسجيل الدخول','Logout':'تسجيل الخروج',
      'Sign in':'تسجيل الدخول','Sign in with Twitch':'تسجيل الدخول عبر Twitch','Connect Twitch':'ربط Twitch',
      'Connect with Twitch':'الاتصال عبر Twitch','Back':'رجوع','Back to AdhemSwag':'العودة إلى AdhemSwag',
      'Save':'حفظ','Cancel':'إلغاء','Close':'إغلاق','Search':'بحث','Search...':'ابحث…','Loading...':'جارٍ التحميل…',
      'Loading':'جارٍ التحميل','Refresh':'تحديث','Submit':'إرسال','Confirm':'تأكيد','Yes':'نعم','No':'لا',
      'Name':'الاسم','Email':'البريد الإلكتروني','Password':'كلمة المرور','Username':'اسم المستخدم',
      'Level':'المستوى','Rank':'الرتبة','Points':'النقاط','XP':'الخبرة','FNC Points':'نقاط FNC',
      'Profile Requirements':'متطلبات الملف الشخصي','Required Details':'البيانات المطلوبة','Live Code':'رمز البث',
      'FNC Progression':'تقدّم FNC','Watching Now':'يشاهد الآن','Watch • Earn • Redeem':'شاهد • اجمع • استبدل',
      'Watch Live':'شاهد البث المباشر','Redeem':'استبدال','Rewards':'المكافآت','History':'السجل','Status':'الحالة',
      'Available':'متاح','Unavailable':'غير متاح','Ready to redeem':'جاهز للاستبدال','Promotion':'عرض ترويجي',
      'Active':'نشط','Inactive':'غير نشط','Online':'متصل','Offline':'غير متصل','Required':'مطلوب','Optional':'اختياري',
      'Profile Active':'الملف الشخصي نشط','Climb the ranks':'تقدّم في الترتيب','Global Ranking':'الترتيب العالمي',
      'Player Profile':'ملف اللاعب','Trade URL':'رابط التبادل','Steam Profile URL':'رابط ملف Steam',
      'Discord':'Discord','Twitch':'Twitch','Steam':'Steam','Language':'اللغة','English':'الإنجليزية','French':'الفرنسية','Arabic':'العربية',
      'There are no items to display.':'لا توجد عناصر لعرضها.','No results found':'لم يتم العثور على نتائج',
      'Copied!':'تم النسخ!','Copy':'نسخ','Watch time':'وقت المشاهدة','Daily streak':'سلسلة المشاهدة اليومية',
      'Points Earned':'النقاط المكتسبة','All rights reserved.':'جميع الحقوق محفوظة.','Contact':'اتصل بنا','Community':'المجتمع',
      'Only during live':'أثناء البث المباشر فقط','History':'السجل','Available':'متاح','Pending':'قيد الانتظار',
      'Sent':'تم الإرسال','Rejected':'مرفوض','Reward':'المكافأة','Cost':'التكلفة','Stock':'المخزون','Redeems':'عمليات الاستبدال',
      'FNC Spent':'نقاط FNC المستخدمة','Viewer':'المشاهد','Viewers':'المشاهدون','Transactions':'المعاملات',
      'System':'النظام','Media':'الوسائط','Operations':'العمليات','Date':'التاريخ','Type':'النوع','Source':'المصدر',
      'Platform':'المنصة','Total FNC':'إجمالي FNC','Minutes':'الدقائق','Tier':'الفئة','Message':'الرسالة',
      'Google Analytics':'Google Analytics','Community Voice':'صوت المجتمع','Daily Watch Check-in':'متابعة المشاهدة اليومية',
      'Daily Watch Streak':'سلسلة المشاهدة اليومية','Chat Regular':'عضو نشط في الدردشة','Weekly Regular':'متابع أسبوعي',
      'Weekly Watch Goal':'هدف المشاهدة الأسبوعي','WATCH + CHAT':'المشاهدة + الدردشة',
      'Save Changes':'حفظ التغييرات','SAVE CHANGES':'حفظ التغييرات','CANCEL':'إلغاء','CLOSE ✕':'إغلاق ✕',
      'MY PROFILE':'ملفي الشخصي','MISSIONS':'المهام','STORE':'المتجر','FACEIT':'FACEIT','PROFILE':'الملف الشخصي',
      'SETTINGS':'الإعدادات','DISCONNECT':'قطع الاتصال','LOGIN WITH TWITCH':'تسجيل الدخول عبر Twitch',
      'SUBSCRIBE ON TWITCH':'اشترك على Twitch','EDIT PROFILE':'تعديل الملف الشخصي','COMPLETE PROFILE':'أكمل ملفك الشخصي',
      'PROFILE STATUS':'حالة الملف الشخصي','FNC REWARDS':'مكافآت FNC','PROFILE REQUIREMENTS':'متطلبات الملف الشخصي',
      'MY MISSIONS':'مهامي','MY ACCESS CODES':'رموز الوصول الخاصة بي','BADGE COLLECTION':'مجموعة الشارات',
      'ACCOUNT SETTINGS':'إعدادات الحساب','ACCOUNT STATUS':'حالة الحساب','REDEEM REWARD':'استبدال المكافأة',
      'EXITLAG CODE — 7 DAYS':'رمز ExitLag — 7 أيام','REWARDING OUR COMMUNITY':'مكافأة مجتمعنا',
      'OFFLINE':'غير متصل','TODAY':'اليوم','WEEK':'الأسبوع','MONTH':'الشهر','ALL TIME':'كل الأوقات',
      'Top watchers':'أفضل المشاهدين','Top watchers':'أفضل المشاهدين','Search...':'ابحث…'
    },
    fr: {
      'Home':'Accueil','Dashboard':'Tableau de bord','Profile':'Profil','My Profile':'Mon profil','Settings':'Paramètres',
      'Donate':'Faire un don','Faceit':'FACEIT','FAQ':'FAQ','Admin':'Administration','Login':'Connexion','Logout':'Déconnexion',
      'Sign in':'Se connecter','Sign in with Twitch':'Se connecter avec Twitch','Connect Twitch':'Connecter Twitch',
      'Connect with Twitch':'Se connecter avec Twitch','Back':'Retour','Back to AdhemSwag':'Retour à AdhemSwag',
      'Save':'Enregistrer','Cancel':'Annuler','Close':'Fermer','Search':'Rechercher','Search...':'Rechercher…',
      'Loading...':'Chargement…','Loading':'Chargement','Refresh':'Actualiser','Submit':'Envoyer','Confirm':'Confirmer',
      'Yes':'Oui','No':'Non','Name':'Nom','Email':'E-mail','Password':'Mot de passe','Username':'Nom d’utilisateur',
      'Level':'Niveau','Rank':'Rang','Points':'Points','XP':'XP','FNC Points':'Points FNC','All-time FNC Earned':'Total FNC gagnés',
      'Profile Requirements':'Conditions du profil','Required Details':'Informations requises','Live Code':'Code live',
      'FNC Progression':'Progression FNC','Watching Now':'En train de regarder','Watch • Earn • Redeem':'Regarder • Gagner • Échanger',
      'Watch Live':'Regarder le live','Redeem':'Échanger','Rewards':'Récompenses','History':'Historique','Status':'Statut',
      'Available':'Disponible','Unavailable':'Indisponible','Ready to redeem':'Prêt à échanger','Promotion':'Promotion',
      'Active':'Actif','Inactive':'Inactif','Online':'En ligne','Offline':'Hors ligne','Required':'Requis','Optional':'Facultatif',
      'Profile Active':'Profil actif','Climb the ranks':'Grimpez dans le classement','Global Ranking':'Classement mondial',
      'Player Profile':'Profil du joueur','Trade URL':'URL d’échange','Steam Profile URL':'URL du profil Steam',
      'Discord':'Discord','Twitch':'Twitch','Steam':'Steam','Language':'Langue','English':'Anglais','French':'Français','Arabic':'Arabe',
      'Browser alerts enabled':'Alertes du navigateur activées','Notifications enabled':'Notifications activées',
      'There are no items to display.':'Aucun élément à afficher.','No results found':'Aucun résultat trouvé',
      'Copied!':'Copié !','Copy':'Copier','Watch time':'Temps de visionnage','Daily streak':'Série quotidienne',
      'Store unlocks at 10 min':'La boutique se débloque après 10 min','Points Earned':'Points gagnés',
      'All rights reserved.':'Tous droits réservés.','Contact':'Contact','Community':'Communauté',
      'Watch AdhemSwag live, earn points every minute, and redeem exclusive rewards directly — CS2 skins, gear, shoutouts, perks, and more, made for the community.':'Regardez AdhemSwag en direct, gagnez des points chaque minute et échangez-les contre des récompenses exclusives : skins CS2, équipements, dédicaces, avantages et plus encore, pour la communauté.',
      'Only during live':'Uniquement pendant le live','Choose a reward from the Store and track your FNC progress. Your existing FNC earning rules stay unchanged.':'Choisissez une récompense dans la boutique et suivez votre progression FNC. Les règles actuelles de gain FNC restent inchangées.',
      'Watch at least 10 verified active minutes during each consecutive AdhemSwag Twitch broadcast. Earn +25 XP at 3 lives, +50 XP at 5, +100 XP at 10, +250 XP at 20 and +500 XP at 30. Each milestone pays once; badges remain unlocked permanently if your streak resets. Missing a broadcast resets your current streak.':'Regardez au moins 10 minutes actives vérifiées pendant chaque live Twitch consécutif d’AdhemSwag. Gagnez +25 XP après 3 lives, +50 XP après 5, +100 XP après 10, +250 XP après 20 et +500 XP après 30. Chaque palier est récompensé une seule fois ; les badges gagnés restent acquis même si votre série est réinitialisée. Manquer un live réinitialise votre série actuelle.',
      'Visible only to the authenticated AdhemSwag owner/admin. Never shown on public viewer profiles.':'Visible uniquement pour le propriétaire/admin authentifié d’AdhemSwag. Jamais affiché sur les profils publics des spectateurs.',
      'Use your FNC Points to redeem available AdhemSwag rewards. Every redemption is checked securely on the server before FNC or stock is changed.':'Utilisez vos points FNC pour échanger les récompenses disponibles d’AdhemSwag. Chaque échange est vérifié de façon sécurisée sur le serveur avant toute modification des points FNC ou du stock.',
      'Keep your profile complete. Skin rewards may require your Steam Trade Link so the admin can process delivery. Your FNC is only deducted after the server accepts the redemption.':'Gardez votre profil complet. Les récompenses en skins peuvent nécessiter votre lien d’échange Steam afin que l’admin puisse effectuer la livraison. Vos points FNC ne sont déduits qu’après validation de l’échange par le serveur.',
      'Enter your Steam Trade Link for this reward. It is saved with the redemption for delivery.':'Saisissez votre lien d’échange Steam pour cette récompense. Il sera enregistré avec la demande d’échange pour la livraison.',
      'Everything I use in CS2 is listed here. Video, crosshair, viewmodel, radar, mouse settings, gear and PC specs.':'Tout ce que j’utilise dans CS2 est répertorié ici : vidéo, viseur, modèle de vue, radar, réglages de souris, équipement et caractéristiques du PC.',
      'Everything you need to know about FNC Points, XP, missions, earning and redeeming rewards.':'Tout ce qu’il faut savoir sur les points FNC, l’XP, les missions, les gains et l’échange de récompenses.',
      '⚠ TWITCH ONLY — FNC Points are earned from eligible activity on the live Twitch stream. Kick does not earn FNC Points.':'⚠ TWITCH UNIQUEMENT — Les points FNC sont gagnés grâce aux activités éligibles sur le live Twitch. Kick ne permet pas de gagner des points FNC.',
      'Base rate: 1 FNC every 1 minute. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.':'Taux de base : 1 FNC par minute. Multiplicateurs actifs : Tier 1 ×2, Tier 2 ×3 et Tier 3 ×4.',
      'Cheering: 100 FNC per 100 Bits':'Bits : 100 FNC pour 100 Bits','Subscribing: 500 FNC instantly when you subscribe':'Abonnement : 500 FNC immédiatement lors de l’abonnement',
      'Tipping: 100 FNC per $1 tipped (non-anonymous tips only)':'Pourboire : 100 FNC par dollar donné (dons non anonymes uniquement)','Raiding: 100 FNC for every raider':'Raid : 100 FNC pour chaque participant au raid',
      'Base rate: 1 XP. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.':'Taux de base : 1 XP. Multiplicateurs actifs : Tier 1 ×2, Tier 2 ×3 et Tier 3 ×4.',
      'Daily Watch Check-in — 30 verified minutes: 50 XP + 50 FNC':'Visionnage quotidien — 30 minutes vérifiées : 50 XP + 50 FNC',
      'Daily Watch Streak — 60 verified minutes: 75 XP + 75 FNC':'Série de visionnage quotidienne — 60 minutes vérifiées : 75 XP + 75 FNC',
      'Chat Regular — 5 qualifying chat messages: 50 XP + 50 FNC':'Habitué du chat — 5 messages valides : 50 XP + 50 FNC',
      'Weekly Regular — watch on 3 different days: 150 XP + 150 FNC':'Habitué hebdomadaire — regarder 3 jours différents : 150 XP + 150 FNC',
      'Weekly Watch Goal — 300 verified minutes (5 hours): 200 XP + 200 FNC':'Objectif hebdomadaire — 300 minutes vérifiées (5 heures) : 200 XP + 200 FNC',
      'Community Voice — 30 qualifying chat messages: 150 XP + 150 FNC':'Voix de la communauté — 30 messages valides : 150 XP + 150 FNC',
      'Daily Watch Check-in':'Visionnage quotidien',
      'Daily Watch Streak':'Série de visionnage quotidienne',
      'Chat Regular':'Habitué du chat',
      'Weekly Regular':'Habitué hebdomadaire',
      'Weekly Watch Goal':'Objectif de visionnage hebdomadaire',
      'Community Voice':'Voix de la communauté',
      'WATCH + CHAT':'VISIONNAGE + CHAT',
      'Complete daily and weekly Twitch watch goals. Click to join before you start watching.':'Accomplissez les objectifs quotidiens et hebdomadaires de visionnage et de chat sur Twitch. Rejoignez les missions avant de commencer.',
      'What counts as a valid chat message?':'Qu’est-ce qu’un message valide dans le chat ?',
      'Does watching or chatting on Kick count?':'Le visionnage ou le chat sur Kick comptent-ils ?',
      'Where can I check my mission progress?':'Où puis-je consulter ma progression dans les missions ?'
,
      'LIVE Codes':'Codes LIVE','Admin Logs':'Journaux admin','Redemptions':'Échanges','Viewers':'Spectateurs','Transactions':'Transactions',
      'System':'Système','FNC Points':'Points FNC','Users / Member Management':'Gestion des utilisateurs / membres','Media':'Médias',
      'Admin Access':'Accès admin','Reward Analytics':'Analyse des récompenses','FNC Economy':'Économie FNC','Security & Audit':'Sécurité et audit',
      'Operations':'Opérations','Stream Control Center':'Centre de contrôle du stream','ADMIN PANEL':'PANNEAU ADMIN',
      'Manage FNC rewards, viewers, redemptions and system controls from one place.':'Gérez les récompenses FNC, les spectateurs, les échanges et les commandes système depuis un seul endroit.',
      'LOGIN WITH TWITCH':'SE CONNECTER AVEC TWITCH','Mission ENROLLMENT':'INSCRIPTION AUX MISSIONS','REFRESH MISSION STATS':'ACTUALISER LES STATS DES MISSIONS',
      'Admin workflow':'Flux de travail admin','Member ANALYTICS':'ANALYSE DES MEMBRES','Live community overview from members and redemption data. Read-only.':'Vue de la communauté en direct à partir des membres et des échanges. Lecture seule.',
      'Reward ANALYTICS':'ANALYSE DES RÉCOMPENSES','Store performance from real redemption records. Read-only — no reward, stock or FNC changes.':'Performances de la boutique à partir des échanges enregistrés. Lecture seule — aucune modification des récompenses, stocks ou FNC.',
      'REFRESH ANALYTICS':'ACTUALISER LES ANALYSES','Reward PERFORMANCE':'PERFORMANCES DES RÉCOMPENSES','Redemption count, FNC spent, current stock and processing status for every reward.':'Nombre d’échanges, FNC dépensés, stock actuel et statut de traitement pour chaque récompense.',
      'Reward':'Récompense','Cost':'Coût','Stock':'Stock','Redeems':'Échanges','FNC Spent':'FNC dépensés','Pending':'En attente','Sent':'Envoyé','Rejected':'Rejeté','Not loaded.':'Non chargé.',
      'FNC ECONOMY':'ÉCONOMIE FNC','Read-only overview of FNC inflow, spending and refunds from recorded transactions.':'Aperçu en lecture seule des entrées, dépenses et remboursements FNC issus des transactions enregistrées.',
      'REFRESH FNC ANALYTICS':'ACTUALISER L’ANALYSE FNC','FNC FLOW':'FLUX FNC','Type':'Type','Source':'Source','Platform':'Plateforme','Total FNC':'Total FNC',
      'Twitch WATCH MONITOR':'MONITEUR DE SUIVI TWITCH','REFRESH WATCH MONITOR':'ACTUALISER LE MONITEUR','Active VIEWERS':'SPECTATEURS ACTIFS',
      'Viewer':'Spectateur','Joined':'A rejoint','Last Seen':'Vu pour la dernière fois','Last Activity':'Dernière activité','Minutes':'Minutes','Tier':'Niveau',
      'System OPERATIONS':'OPÉRATIONS SYSTÈME','REFRESH OPERATIONS':'ACTUALISER LES OPÉRATIONS','Automation STATUS':'ÉTAT DE L’AUTOMATISATION',
      'Job':'Tâche','Schedule':'Planning','Last Run':'Dernière exécution','Message':'Message','Security AUDIT':'AUDIT DE SÉCURITÉ',
      'Read-only operational view of admin activity.':'Vue opérationnelle de l’activité admin en lecture seule.','REFRESH AUDIT':'ACTUALISER L’AUDIT','Recent ACTIVITY':'ACTIVITÉ RÉCENTE','Date':'Date',
      'Partner Bonuses':'Bonus partenaires','ADHEMSWAG EXCLUSIVE':'EXCLUSIVITÉ ADHEMSWAG',
      '50% OFF':'50 % DE RÉDUCTION','+ 3 months free with code':'+ 3 mois gratuits avec le code','Use code AdhemSwag':'Utilisez le code AdhemSwag',
      'Lower your':'Réduisez votre','and boost':'et augmentez vos','instantly':'instantanément',
      'Use promo code':'Utilisez le code promo','on Tradeit.gg.':'sur Tradeit.gg.','PROMO CODE:':'CODE PROMO :',
      'Visit Tradeit.gg':'Visiter Tradeit.gg','Capture and share your best':'Capturez et partagez vos meilleurs','with Allstar.':'avec Allstar.',
      'ADHEMSWAG AFFILIATE LINK':'LIEN D’AFFILIATION ADHEMSWAG','Join Allstar':'Rejoindre Allstar',
      'Save':'Économisez','instantly + up to':'immédiatement et jusqu’à','40% OFF':'40 % DE RÉDUCTION','for new subscribers':'pour les nouveaux abonnés',
      'Get NoPing':'Obtenir NoPing','Join ESEA':'Rejoindre ESEA',
      'CS2 Config':'Configuration CS2','Support AdhemSwag':'Soutenir AdhemSwag','// choose your region or send skins directly':'// choisissez votre région ou envoyez directement des skins',
      'Donate — EU via Streamlabs':'Faire un don — UE via Streamlabs','Donate — DZ via Da3amni':'Faire un don — DZ via Da3amni',
      'Send Skins — CS2 via Steam Trade Offer':'Envoyer des skins — CS2 via une offre d’échange Steam',
      'Join my Faceit Club':'Rejoignez mon club FACEIT','// play CS2 with AdhemSwag and the community':'// jouez à CS2 avec AdhemSwag et la communauté',
      'Join the Club ElNahs CLUB (N7s) on Faceit':'Rejoindre le club ElNahs CLUB (N7s) sur FACEIT',
      'AdhemSwag Organizer Page on Faceit':'Page organisateur AdhemSwag sur FACEIT','Join the Discord find teammates & matches':'Rejoignez Discord pour trouver des coéquipiers et des matchs',
      'Back to Settings':'Retour aux paramètres','Viewer ⌄':'Spectateur ⌄','PROFILE':'PROFIL','SETTINGS':'PARAMÈTRES','DISCONNECT':'DÉCONNEXION',
      'SHOW OWNER DETAILS':'AFFICHER LES DÉTAILS DU PROPRIÉTAIRE','SIGN IN WITH TWITCH':'SE CONNECTER AVEC TWITCH'
,
      'Config':'Configuration','Menu':'Menu','My Profile':'Mon profil','MY PROFILE':'MON PROFIL','MISSIONS':'MISSIONS','STORE':'BOUTIQUE',
      'FACEIT':'FACEIT','Leader board':'Classement','FNC STORE':'BOUTIQUE FNC','FNC POINTS · CURRENT BALANCE':'POINTS FNC · SOLDE ACTUEL',
      'FNC available to spend in the store right now. Spending FNC lowers this balance.':'FNC disponibles à dépenser dans la boutique. Les dépenses réduisent ce solde.',
      'Top watchers':'Meilleurs spectateurs','TODAY':'AUJOURD’HUI','WEEK':'SEMAINE','MONTH':'MOIS','ALL TIME':'TOUTE LA PÉRIODE',
      'Turn watch time into real rewards':'Transformez votre temps de visionnage en vraies récompenses','▶ Watch Live':'▶ Regarder le live',
      '? VIEW FULL FAQ':'? VOIR LA FAQ COMPLÈTE','JOIN MISSIONS ↗':'REJOINDRE LES MISSIONS ↗','OFFLINE':'HORS LIGNE',
      'Follow Twitch':'Suivre sur Twitch','Subscribe Twitch':'S’abonner sur Twitch','Follow Kick':'Suivre sur Kick','Subscribe Kick':'S’abonner sur Kick',
      'LIVE CODES':'CODES LIVE','REDEEM CODE':'UTILISER LE CODE','CODE DROP':'DROP DE CODE','Choose your dream skin':'Choisissez votre skin idéal',
      'CHANGE SKIN / CODE':'CHANGER DE SKIN / CODE','CONNECT WITH TWITCH TO SAVE YOUR GOAL':'CONNECTEZ TWITCH POUR ENREGISTRER VOTRE OBJECTIF',
      'Choose a Store reward':'Choisissez une récompense de la boutique','CLOSE ✕':'FERMER ✕','Rewarding our community’s loyalty every day.':'Récompenser chaque jour la fidélité de notre communauté.',
      'Thousands of hours turned into real rewards.':'Des milliers d’heures transformées en vraies récompenses.','Partner Bonuses':'Bonus partenaires',
      'Join us on Discord':'Rejoignez-nous sur Discord','Go to page':'Accéder à la page','SHOW OWNER DETAILS':'AFFICHER LES DÉTAILS DU PROPRIÉTAIRE',
      'Your Twitch identity, progression and reward status — all in one place.':'Votre identité Twitch, votre progression et vos récompenses au même endroit.',
      'CHECKING':'VÉRIFICATION','PROFILE STATUS':'STATUT DU PROFIL','EDIT PROFILE':'MODIFIER LE PROFIL','Your profile status updates automatically.':'Le statut de votre profil se met à jour automatiquement.',
      'COMPLETE PROFILE':'COMPLÉTER LE PROFIL','FNC REWARDS':'RÉCOMPENSES FNC','FNC POINTS 0':'POINTS FNC 0','PROFILE REQUIREMENTS':'CONDITIONS DU PROFIL',
      'Connected / Optional':'Connecté / Facultatif','OWNER VERIFICATION — PRIVATE DETAILS':'VÉRIFICATION PROPRIÉTAIRE — DÉTAILS PRIVÉS',
      'Loading…':'Chargement…','Redeem a private winner code to receive FNC Points. Each winner code can be used once.':'Utilisez un code gagnant privé pour recevoir des points FNC. Chaque code ne peut être utilisé qu’une fois.',
      'MY ACCESS CODES':'MES CODES D’ACCÈS','Codes from your Store purchases appear here automatically. No email is required.':'Les codes de vos achats dans la boutique apparaissent ici automatiquement. Aucun e-mail requis.',
      'MY MISSIONS':'MES MISSIONS','CHECKING MISSION STATUS…':'VÉRIFICATION DES MISSIONS…','OPEN MISSIONS →':'OUVRIR LES MISSIONS →',
      'The viewer’s chosen Store reward.':'La récompense choisie par le spectateur dans la boutique.','HISTORY':'HISTORIQUE','BADGE COLLECTION':'COLLECTION DE BADGES',
      'SUBSCRIBE ON TWITCH':'S’ABONNER SUR TWITCH','COPY':'COPIER','ACCOUNT SETTINGS':'PARAMÈTRES DU COMPTE','ACCOUNT STATUS':'ÉTAT DU COMPTE',
      'Account':'Compte','Email REQUIRED':'E-mail REQUIS','Steam Profile URL REQUIRED':'URL DU PROFIL STEAM REQUISE',
      'Steam Trade URL REQUIRED Where to get Trade URL?':'URL D’ÉCHANGE STEAM REQUISE Où trouver l’URL d’échange ?','Discord ID REQUIRED':'ID DISCORD REQUIS',
      'SAVE CHANGES':'ENREGISTRER LES MODIFICATIONS','Before you redeem':'Avant d’échanger','Check My Settings':'Vérifier mes paramètres',
      'Steam Trade Link':'Lien d’échange Steam','CANCEL':'ANNULER','REDEEM REWARD':'ÉCHANGER LA RÉCOMPENSE','REDEEM':'ÉCHANGER',
      'EXITLAG CODE — 7 DAYS':'CODE EXITLAG — 7 JOURS','Get your 7-day access code with automatic delivery after a successful redemption.':'Obtenez un code d’accès de 7 jours livré automatiquement après validation de l’échange.',
      'CLAIM PROMOTION ↗':'PROFITER DE L’OFFRE ↗','REWARDS SYSTEM: STOPPED':'SYSTÈME DE RÉCOMPENSES : ARRÊTÉ',
      'TYPE ALL PRODUCTS SKINS / ITEMS DIGITAL CODES TWITCH SUB ONLY':'TYPE : TOUS LES PRODUITS, SKINS / OBJETS, CODES NUMÉRIQUES, ABONNEMENTS TWITCH',
      'SORT BY FEATURED NEWEST PRICE: LOW TO HIGH PRICE: HIGH TO LOW':'TRIER : EN VEDETTE, PLUS RÉCENTS, PRIX CROISSANT, PRIX DÉCROISSANT',
      'How do viewers earn points? +':'Comment les spectateurs gagnent-ils des points ? +','Do subscribers earn more? +':'Les abonnés gagnent-ils davantage ? +',
      'How much do Bits and Subs give me? +':'Combien rapportent les Bits et les abonnements ? +','Do tips and raids give points too? +':'Les dons et raids rapportent-ils aussi des points ? +',
      'Do I earn points if the stream is offline? +':'Est-ce que je gagne des points si le live est hors ligne ? +','How do viewers earn XP? +':'Comment les spectateurs gagnent-ils de l’XP ? +',
      'What are Daily and Weekly Missions? +':'Que sont les missions quotidiennes et hebdomadaires ? +','How do I start a mission? +':'Comment commencer une mission ? +',
      'Where can I check my FNC balance and rewards? +':'Où consulter mon solde FNC et mes récompenses ? +','Where do I redeem my points? +':'Où échanger mes points ? +',
      'PLAY YOUR PART. CLAIM YOUR PROGRESS.':'PARTICIPEZ. FAITES PROGRESSER VOTRE COMPTE.','YOUR ACTIVE MISSIONS':'VOS MISSIONS ACTIVES',
      'Daily: join every day • Weekly: join once each week':'Quotidien : rejoignez chaque jour • Hebdomadaire : rejoignez une fois par semaine',
      '01 / DAILY JOIN':'01 / PARTICIPATION QUOTIDIENNE','02 / WEEKLY JOIN':'02 / PARTICIPATION HEBDOMADAIRE','03 / TWITCH ONLY':'03 / TWITCH UNIQUEMENT',
      'CONNECT WITH TWITCH':'CONNECTER TWITCH','JOIN DAILY MISSIONS':'REJOINDRE LES MISSIONS QUOTIDIENNES','JOIN WEEKLY MISSIONS':'REJOINDRE LES MISSIONS HEBDOMADAIRES',
      'JOINED FOR TODAY':'REJOINT AUJOURD’HUI','JOIN REQUIRED TODAY':'PARTICIPATION REQUISE AUJOURD’HUI','JOINED THIS WEEK':'REJOINT CETTE SEMAINE',
      'JOIN REQUIRED THIS WEEK':'PARTICIPATION REQUISE CETTE SEMAINE',
      "// KNOWLEDGE BASE": "// BASE DE CONNAISSANCES",
      "FNC POINTS, XP & MISSIONS": "POINTS FNC, XP ET MISSIONS",
      "FNC Points are": "Les points FNC sont",
      "Twitch only": "Twitch uniquement",
      "Eligible watch rewards count only while watching": "Les récompenses de visionnage ne comptent que lorsque vous regardez",
      "AdhemSwag’s live Twitch stream": "le live Twitch d’AdhemSwag",
      "1 FNC per eligible minute": "1 FNC par minute éligible",
      "for a non-subscriber. Kick and other Twitch channels do not generate watch FNC.": "pour les non-abonnés. Kick et les autres chaînes Twitch ne génèrent pas de FNC de visionnage.",
      "Yes. Twitch subscribers earn a multiplier based on their subscription tier while watching live:": "Oui. Les abonnés Twitch bénéficient d’un multiplicateur selon leur niveau d’abonnement pendant le live :",
      "SUB": "ABONNÉ",
      "FNC / MIN": "FNC / MIN",
      "Non-sub": "Non-abonné",
      "1 FNC": "1 FNC",
      "Tier 1": "Niveau 1",
      "Tier 2": "Niveau 2",
      "Tier 3": "Niveau 3",
      "Cheering:": "Bits :",
      "Subscribing:": "Abonnement :",
      "Tipping:": "Pourboires :",
      "Raiding:": "Raid :",
      "No. FNC Points only accumulate while you're actively watching a": "Non. Les points FNC s’accumulent uniquement lorsque vous regardez activement un",
      "live Twitch": "live Twitch",
      "stream.": "en direct.",
      "XP System": "Système XP",
      "XP is earned from eligible watch activity on": "L’XP est gagnée grâce au visionnage éligible sur",
      ". A normal viewer receives the base": ". Un spectateur normal reçoit le taux de base",
      "1× XP": "1× XP",
      "rate, and subscriber multipliers match the FNC tiers. Kick and other Twitch channels do not generate watch XP.": "et les multiplicateurs des abonnés correspondent aux niveaux FNC. Kick et les autres chaînes Twitch ne génèrent pas d’XP de visionnage.",
      "XP RATE": "TAUX XP",
      "2× XP": "2× XP",
      "3× XP": "3× XP",
      "4× XP": "4× XP",
      "Does Kick give XP?": "Kick donne-t-il de l’XP ?",
      "No.": "Non.",
      "XP watch progression is Twitch-based. Watching on Kick does not generate XP.": "La progression XP du visionnage repose sur Twitch. Regarder sur Kick ne génère pas d’XP.",
      "How does the XP system work?": "Comment fonctionne le système XP ?",
      "Your XP is calculated from eligible Twitch watch activity and your verified Twitch subscription tier. The system applies the correct multiplier automatically:": "Votre XP est calculée selon votre activité de visionnage Twitch éligible et votre niveau d’abonnement Twitch vérifié. Le système applique automatiquement le bon multiplicateur :",
      "1× normal, 2× Tier 1, 3× Tier 2, 4× Tier 3": "1× normal, 2× niveau 1, 3× niveau 2, 4× niveau 3",
      ". XP is used for progression and is separate from your FNC balance.": ". L’XP sert à votre progression et est distincte de votre solde FNC.",
      "Daily & Weekly Missions": "Missions quotidiennes et hebdomadaires",
      "What are Daily and Weekly Missions?": "Que sont les missions quotidiennes et hebdomadaires ?",
      "// ADHEMSWAG REWARDS": "// RÉCOMPENSES ADHEMSWAG",
      "ADHEMSWAG PROMOTIONS": "PROMOTIONS ADHEMSWAG",
      "LIMITED DEAL • GAMING PERFORMANCE": "OFFRE LIMITÉE • PERFORMANCE GAMING",
      "FNC Points & XP are not being awarded or spent yet.": "Les points FNC et l’XP ne sont pas encore attribués ni dépensés.",
      "YOUR BALANCE:": "VOTRE SOLDE :",
      "VIEWER STATUS:": "STATUT DU SPECTATEUR :",
      "TYPE": "TYPE",
      "ALL PRODUCTS": "TOUS LES PRODUITS",
      "SKINS / ITEMS": "SKINS / OBJETS",
      "DIGITAL CODES": "CODES NUMÉRIQUES",
      "TWITCH SUB ONLY": "ABONNEMENT TWITCH UNIQUEMENT",
      "SORT BY": "TRIER PAR",
      "FEATURED": "À LA UNE",
      "NEWEST": "PLUS RÉCENTS",
      "PRICE: LOW TO HIGH": "PRIX CROISSANT",
      "PRICE: HIGH TO LOW": "PRIX DÉCROISSANT",
      "LOADING REWARDS…": "CHARGEMENT DES RÉCOMPENSES…",
      "Support": "Soutenir",
      "via Streamlabs": "via Streamlabs",
      "via Da3amni": "via Da3amni",
      "via Steam Trade Offer": "via une offre d’échange Steam",
      "Join my": "Rejoindre mon",
      "Faceit Club": "club FACEIT",
      "How to join": "Comment rejoindre",
      "Log in (or create your free account) on Faceit.": "Connectez-vous (ou créez un compte gratuit) sur FACEIT.",
      "Click": "Cliquez",
      "above to open ElNahs CLUB (N7s).": "ci-dessus pour ouvrir ElNahs CLUB (N7s).",
      "Hit the join button on the club page, then hop in our Discord to queue up together.": "Cliquez sur le bouton Rejoindre sur la page du club, puis rejoignez notre Discord pour jouer ensemble.",
      "Updated Today": "Mis à jour aujourd’hui",
      "Current settings used on stream": "Réglages actuellement utilisés en live",
      "Mouse": "Souris",
      "Zoom Sens Multiplier": "Multiplicateur de sensibilité du zoom",
      "Polling Rate": "Fréquence d’interrogation",
      "Aspect Ratio": "Format d’image",
      "Scaling Mode": "Mode de mise à l’échelle",
      "Display Mode": "Mode d’affichage",
      "Fullscreen Windowed": "Plein écran fenêtré",
      "Advanced Video": "Vidéo avancée",
      "V-Sync": "Synchronisation verticale",
      "Global Shadow Quality": "Qualité globale des ombres",
      "Model/Texture Detail": "Détail des modèles/textures",
      "Shader Detail": "Détail des shaders",
      "Particle Detail": "Détail des particules",
      "Anti-Aliasing": "Anticrénelage",
      "NVIDIA Reflex": "NVIDIA Reflex",
      "Enabled": "Activé",
      "Disabled": "Désactivé",
      "Low": "Faible",
      "Quality": "Qualité",
      "HUD / Radar": "HUD / Radar",
      "Key Binds": "Raccourcis clavier",
      "Forward / Back": "Avancer / Reculer",
      "Left / Right": "Gauche / Droite",
      "Walk": "Marcher",
      "Duck": "S’accroupir",
      "Jump": "Sauter",
      "Use": "Utiliser",
      "Reload": "Recharger",
      "Drop Weapon": "Jeter l’arme",
      "ADMIN PREVIEW • PUBLIC VIEW • VIEWER PROFILE": "APERÇU ADMIN • VUE PUBLIQUE • PROFIL SPECTATEUR",
      "OWNER MODE": "MODE PROPRIÉTAIRE",
      "// Viewer Account": "// Compte spectateur",
      "STATUS": "STATUT",
      "PROGRESSION": "PROGRESSION",
      "ROOKIE": "DÉBUTANT",
      "LEVEL": "NIVEAU",
      "WATCH TIME": "TEMPS DE VISIONNAGE",
      "STREAK": "SÉRIE",
      "TWITCH WATCH STREAK": "SÉRIE DE LIVES TWITCH",
      "STREAMS": "LIVES",
      "DAYS": "JOURS",
      "Email verified": "E-mail vérifié",
      "Steam ID": "ID Steam",
      "Verifying admin access…": "Vérification de l’accès admin…",
      "FNC Rewards are active for eligible viewers.": "Les récompenses FNC sont actives pour les spectateurs éligibles.",
      "No access codes yet.": "Aucun code d’accès pour le moment.",
      "No activity yet. Your FNC earnings, XP activity, redemptions and refunds will appear here.": "Aucune activité pour le moment. Vos gains FNC, votre activité XP, vos échanges et remboursements apparaîtront ici.",
      "PROFILE BADGES": "BADGES DU PROFIL",
      "Badges unlock from verified account events. Twitch Watch Streak badges are earned at 3, 5, 10, 20 and 30 consecutive AdhemSwag Twitch broadcasts with at least 10 active minutes watched per live. XP rewards are granted once per milestone, and earned badges stay unlocked permanently even if your streak resets. Twitch Subscriber, FNC Supporter and FNC VIP rules remain unchanged.":"Les badges se débloquent grâce à des événements de compte vérifiés. Les badges Twitch Watch Streak s’obtiennent après 3, 5, 10, 20 et 30 lives Twitch consécutifs d’AdhemSwag, avec au moins 10 minutes actives regardées par live. Les récompenses XP sont attribuées une seule fois par palier et les badges gagnés restent acquis même si la série est réinitialisée. Les règles Twitch Subscriber, FNC Supporter et FNC VIP restent inchangées.",
      "STREAK STARTER":"DÉBUTANT DE SÉRIE","STREAK BRONZE":"SÉRIE BRONZE","STREAK SILVER":"SÉRIE ARGENT","STREAK GOLD":"SÉRIE OR","STREAK LEGEND":"LÉGENDE DE SÉRIE",
      "EARNED · +25 XP":"OBTENU · +25 XP","EARNED · +50 XP":"OBTENU · +50 XP","EARNED · +100 XP":"OBTENU · +100 XP","EARNED · +250 XP":"OBTENU · +250 XP","EARNED · +500 XP":"OBTENU · +500 XP",
      "REACH 3 CONSECUTIVE LIVES":"ATTEINDRE 3 LIVES CONSÉCUTIFS","REACH 5 CONSECUTIVE LIVES":"ATTEINDRE 5 LIVES CONSÉCUTIFS","REACH 10 CONSECUTIVE LIVES":"ATTEINDRE 10 LIVES CONSÉCUTIFS","REACH 20 CONSECUTIVE LIVES":"ATTEINDRE 20 LIVES CONSÉCUTIFS","REACH 30 CONSECUTIVE LIVES":"ATTEINDRE 30 LIVES CONSÉCUTIFS",
      "UNLOCKED": "DÉBLOQUÉ",
      "MY REWARDS": "MES RÉCOMPENSES",
      "ACCOUNT": "COMPTE",
      "Secure profile": "Profil sécurisé",
      "Live": "En direct",
      "POINTS ACTIVE / STORE OFF": "POINTS ACTIFS / BOUTIQUE DÉSACTIVÉE",
      "Profile completion": "Complétion du profil",
      "Editable fields": "Champs modifiables",
      "Connect Twitch first.": "Connectez d’abord Twitch.",
      "COMING SOON": "BIENTÔT DISPONIBLE",
      "Twitch Only": "Twitch uniquement",
      "Verified Winner": "Gagnant vérifié",
      "// tracking watch time": "// suivi du temps de visionnage",
      "· earning rewards": "· gagnez des récompenses",
      "Turn watch time": "Transformez le temps de visionnage",
      "into": "en",
      "// TWITCH MISSIONS": "// MISSIONS TWITCH",
      "Join missions. Earn XP + FNC.": "Rejoignez les missions. Gagnez de l’XP + des FNC.",
      "Complete daily and weekly Twitch watch goals. Click to join before you start watching.": "Complétez les objectifs de visionnage Twitch quotidiens et hebdomadaires. Cliquez pour rejoindre avant de commencer à regarder.",
      "FNC / 1 min — viewers": "FNC / minute — spectateurs",
      "Twitch Sub — T1 · T2 · T3": "Abonnés Twitch — N1 · N2 · N3",
      "// LIVE CODES": "// CODES LIVE",
      "LIVE": "EN DIRECT",
      "CODES": "CODES",
      "// SKIN GOAL": "// OBJECTIF SKIN",
      "YOUR CURRENT GOAL": "VOTRE OBJECTIF ACTUEL",
      "CHOOSE A SKIN OR CODE": "CHOISIR UN SKIN OU UN CODE",
      "Click to browse Store rewards": "Cliquez pour parcourir les récompenses de la boutique",
      "Skins Delivered": "Skins livrés",
      "The competition continues!": "La compétition continue !",
      "For more information, join our Discord": "Pour plus d’informations, rejoignez notre Discord",
      "// FNC • XP • WATCH": "// FNC • XP • VISIONNAGE",
      "Leader": "Classement",
      "board": "des joueurs",
      "The competitive ranking for AdhemSwag viewers. Compare XP, available FNC and total FNC earned over time.": "Le classement compétitif des spectateurs d’AdhemSwag. Comparez l’XP, les FNC disponibles et le total de FNC gagnés.",
      "Loading top players…": "Chargement des meilleurs joueurs…",
      "Loading leaderboard…": "Chargement du classement…",
      "// WATCHERS": "// SPECTATEURS",
      "Top": "Meilleurs",
      "watchers": "spectateurs",
      "Only completed, non-blocked viewer profiles are shown. XP and FNC balances are server-protected.": "Seuls les profils de spectateurs complets et non bloqués sont affichés. Les soldes XP et FNC sont protégés côté serveur.",
      "TWITCH ACCOUNT ACCESS": "ACCÈS AU COMPTE TWITCH",
      "Connect your Twitch account to access your AdhemSwag profile, watch rewards, XP and community features.": "Connectez votre compte Twitch pour accéder à votre profil AdhemSwag, aux récompenses de visionnage, à l’XP et aux fonctions communautaires.",
      "← Back to AdhemSwag": "← Retour à AdhemSwag",
      "INITIALIZING ADMIN PANEL…": "INITIALISATION DU PANNEAU ADMIN…",
      "SECURE • TWITCH ADMIN • SUPABASE": "SÉCURISÉ • ADMIN TWITCH • SUPABASE",
      "// PRIVATE ADMIN AREA": "// ESPACE ADMIN PRIVÉ",
      "checking Twitch admin access…": "vérification de l’accès administrateur Twitch…",
      "Total Users": "Utilisateurs au total",
      "Active Rewards": "Récompenses actives",
      "Pending Redemptions": "Échanges en attente",
      "Stats load after secure Admin access is verified.": "Les statistiques se chargent après vérification sécurisée de l’accès admin.",
      "Current database structure already contains rewards, redemptions, users and transactions. FNC/XP remain disabled until the complete system is tested.": "La base de données contient déjà les récompenses, échanges, utilisateurs et transactions. FNC/XP restent désactivés jusqu’à ce que le système complet soit testé.",
      "AdhemSwag - The Home of your favorite streamer": "AdhemSwag - La maison de votre streamer préféré",
      "AdhemSwag — Sign in with Twitch": "AdhemSwag — Connexion avec Twitch",
      "AdhemSwag — Missions": "AdhemSwag — Missions",
    },
    dz: {
      'Home':'الرئيسية','Dashboard':'Dashboard','Profile':'البروفايل','My Profile':'البروفايل تاعي','Settings':'البارامترات',
      'Donate':'تبرّع','Faceit':'FACEIT','FAQ':'أسئلة شائعة','Admin':'الأدمن','Login':'دخول','Logout':'خروج',
      'Sign in':'دخول','Sign in with Twitch':'دخول بـ Twitch','Connect Twitch':'اربط Twitch',
      'Connect with Twitch':'اربط حسابك بـ Twitch','Back':'رجوع','Back to AdhemSwag':'ارجع لـ AdhemSwag',
      'Save':'حفظ','Cancel':'إلغاء','Close':'إغلاق','Search':'قلّب','Search...':'قلّب…','Loading...':'راه يحمّل…',
      'Loading':'راه يحمّل','Refresh':'عاود حدّث','Submit':'ابعث','Confirm':'أكد','Yes':'إيه','No':'لا','Name':'الاسم',
      'Email':'الإيميل','Password':'الموط دو باس','Username':'اسم المستخدم','Level':'Level','Rank':'الرتبة',
      'Points':'النقاط','XP':'XP','FNC Points':'FNC Points','All-time FNC Earned':'مجموع FNC اللي ربحتهم',
      'Profile Requirements':'واش لازم للبروفايل','Required Details':'المعلومات اللي لازم تدخلها','Live Code':'كود اللايف',
      'FNC Progression':'تقدّم FNC','Watching Now':'راه يتفرّج درك','Watch • Earn • Redeem':'تفرّج • اربح • بدّل',
      'Watch Live':'شوف اللايف','Redeem':'بدّل','Rewards':'الجوائز','History':'السجل','Status':'الحالة',
      'Available':'متوفر','Unavailable':'ماهوش متوفر','Ready to redeem':'تقدر تبدّلو','Promotion':'عرض',
      'Active':'خدام','Inactive':'ماهوش خدام','Online':'متصل','Offline':'أوفلاين','Required':'لازم','Optional':'اختياري',
      'Profile Active':'البروفايل راهو مفعّل','Climb the ranks':'اطلع في الترتيب','Global Ranking':'الترتيب العالمي',
      'Player Profile':'بروفايل اللاعب','Trade URL':'رابط التبادل','Steam Profile URL':'رابط بروفايل Steam',
      'Discord':'Discord','Twitch':'Twitch','Steam':'Steam','Language':'اللغة','English':'English','French':'Français','Arabic':'دارجة',
      'Browser alerts enabled':'تنبيهات المتصفح خدامين','Notifications enabled':'الإشعارات خدامين',
      'There are no items to display.':'ما كاين حتى حاجة باش تتعرض.','No results found':'ما لقينا حتى نتيجة',
      'Copied!':'تنسخ!','Copy':'انسخ','Watch time':'وقت الفرجة','Daily streak':'الستريك اليومي',
      'Store unlocks at 10 min':'الستور يتحلّ بعد 10 دقايق','Points Earned':'النقاط اللي ربحتهم',
      'All rights reserved.':'جميع الحقوق محفوظة.','Contact':'تواصل معانا','Community':'الكوميونتي',
      'Watch AdhemSwag live, earn points every minute, and redeem exclusive rewards directly — CS2 skins, gear, shoutouts, perks, and more, made for the community.':'تفرّج في لايف AdhemSwag، اربح نقاط كل دقيقة وبدّلهم بجوائز حصرية: Skins تاع CS2، معدات، Shoutouts ومزايا أخرى للمجتمع.',
      'Only during live':'غير وقت اللايف','Choose a reward from the Store and track your FNC progress. Your existing FNC earning rules stay unchanged.':'اختار جائزة من الستور وتابع FNC Points تاعك. قوانين ربح FNC يبقاو كيف كيف.',
      'Watch at least 10 verified active minutes during each consecutive AdhemSwag Twitch broadcast. Earn +25 XP at 3 lives, +50 XP at 5, +100 XP at 10, +250 XP at 20 and +500 XP at 30. Each milestone pays once; badges remain unlocked permanently if your streak resets. Missing a broadcast resets your current streak.':'لازم تتفرّج 10 دقايق على الأقل، ويتحسبو غير الدقايق المؤكدة في كل لايف متتابع تاع AdhemSwag على Twitch. تربح +25 XP بعد 3 لايفات، +50 XP بعد 5، +100 XP بعد 10، +250 XP بعد 20 و+500 XP بعد 30. كل مكافأة تربحها مرة وحدة، والبادجات يبقاو عندك حتى لو تقطع الستريك. كي تفوت لايف، الستريك الحالي يرجع للصفر.',
      'Visible only to the authenticated AdhemSwag owner/admin. Never shown on public viewer profiles.':'يشوفوه غير مالك AdhemSwag ولا الأدمن بعد التحقق. ما يبانش في بروفايلات المشاهدين العمومية.',
      'Use your FNC Points to redeem available AdhemSwag rewards. Every redemption is checked securely on the server before FNC or stock is changed.':'استعمل FNC Points باش تبدّل الجوائز المتوفرة في AdhemSwag. السيرفر يتحقق من كل طلب قبل ما تتبدل النقاط ولا الستوك.',
      'Keep your profile complete. Skin rewards may require your Steam Trade Link so the admin can process delivery. Your FNC is only deducted after the server accepts the redemption.':'كمّل البروفايل تاعك. بعض Skins يحتاجو Steam Trade Link باش الأدمن يبعثهملك. FNC ما يتنحاوش حتى يقبل السيرفر الطلب.',
      'Enter your Steam Trade Link for this reward. It is saved with the redemption for delivery.':'دخل Steam Trade Link تاع هذي الجائزة. يتحفظ مع الطلب باش نبعثوهالك.',
      'Everything I use in CS2 is listed here. Video, crosshair, viewmodel, radar, mouse settings, gear and PC specs.':'هنا تلقى كامل الإعدادات اللي نستعملهم في CS2: الفيديو، الكروس هير، Viewmodel، الرادار، الماوس، المعدات ومواصفات PC.',
      'Everything you need to know about FNC Points, XP, missions, earning and redeeming rewards.':'هنا تلقى واش لازم تعرف على FNC Points وXP والتحديات وكيفاش تربح وتبدّل الجوائز.',
      '⚠ TWITCH ONLY — FNC Points are earned from eligible activity on the live Twitch stream. Kick does not earn FNC Points.':'⚠ غير Twitch — تربح FNC Points من النشاط اللي يتحسب في لايف Twitch. Kick ما يعطيش FNC.',
      'Base rate: 1 FNC every 1 minute. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.':'الأساس 1 FNC كل دقيقة. المشتركين: Tier 1 ×2، Tier 2 ×3 وTier 3 ×4.',
      'Cheering: 100 FNC per 100 Bits':'Bits: ‏100 FNC لكل 100 Bits','Subscribing: 500 FNC instantly when you subscribe':'Sub: 500 FNC كي تشترك',
      'Tipping: 100 FNC per $1 tipped (non-anonymous tips only)':'Tips: 100 FNC على كل 1$ تبعثو (غير التبرعات اللي ماشي مجهولة)','Raiding: 100 FNC for every raider':'الغارة: ‏100 FNC لكل مشارك في الغارة',
      'Base rate: 1 XP. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.':'الأساس 1 XP. المشتركين: Tier 1 ×2، Tier 2 ×3 وTier 3 ×4.',
      'Quick Check-in — 15 verified minutes: 5 XP + 1 FNC':'Check-in سريع — 15 دقيقة مؤكدة: 5 XP + 1 FNC',
      'Daily Twitch Watch — 30 verified minutes: 10 XP + 1 FNC':'فرجة يومية في Twitch — 30 دقيقة مؤكدة: 10 XP + 1 FNC',
      'Daily Watch Streak — 60 verified minutes: 20 XP + 2 FNC':'ستريك الفرجة اليومي — 60 دقيقة مؤكدة: 20 XP + 2 FNC',
      'Weekly Warm-up — 120 verified minutes: 25 XP + 3 FNC':'تسخين أسبوعي — 120 دقيقة مؤكدة: 25 XP + 3 FNC',
      'Weekly Twitch Watch — 180 verified minutes: 50 XP + 5 FNC':'فرجة أسبوعية في Twitch — 180 دقيقة مؤكدة: 50 XP + 5 FNC',
      'Weekly Watch Streak — 300 verified minutes: 75 XP + 8 FNC':'ستريك الفرجة الأسبوعي — 300 دقيقة مؤكدة: 75 XP + 8 FNC'
,
      'LIVE Codes':'أكواد اللايف','Admin Logs':'Logs تاع الأدمن','Redemptions':'طلبات التبديل','Viewers':'المشاهدين','Transactions':'Transactions',
      'System':'السيستام','Users / Member Management':'تسيير المستخدمين والأعضاء','Media':'Media',
      'Admin Access':'صلاحيات الأدمن','Reward Analytics':'إحصائيات الجوائز','FNC Economy':'حركة FNC','Security & Audit':'الأمان والمراقبة',
      'Operations':'العمليات','Stream Control Center':'مركز التحكم في اللايف','ADMIN PANEL':'لوحة الأدمن',
      'Manage FNC rewards, viewers, redemptions and system controls from one place.':'سيّر جوائز FNC والمشاهدين وطلبات التبديل وإعدادات السيستام من بلاصة وحدة.',
      'LOGIN WITH TWITCH':'دخول بـ Twitch','Mission ENROLLMENT':'التسجيل في التحديات','REFRESH MISSION STATS':'حدّث إحصائيات التحديات',
      'Admin workflow':'خدمة الأدمن','Member ANALYTICS':'إحصائيات الأعضاء','Live community overview from members and redemption data. Read-only.':'نظرة عامة على الكوميونتي وطلبات التبديل. للعرض فقط.',
      'Reward ANALYTICS':'إحصائيات الجوائز','Store performance from real redemption records. Read-only — no reward, stock or FNC changes.':'أداء الستور حسب طلبات التبديل الحقيقية. للعرض فقط — ما يبدّل حتى جائزة ولا ستوك ولا FNC.',
      'REFRESH ANALYTICS':'حدّث الإحصائيات','Reward PERFORMANCE':'أداء الجوائز','Redemption count, FNC spent, current stock and processing status for every reward.':'عدد الطلبات، FNC اللي تصرفو، الستوك الحالي وحالة كل جائزة.',
      'Reward':'الجائزة','Cost':'السعر','Stock':'الستوك','Redeems':'طلبات التبديل','FNC Spent':'FNC اللي تصرفو','Pending':'يستنى','Sent':'تبعت','Rejected':'مرفوض','Not loaded.':'ما تحمّلش.',
      'FNC ECONOMY':'حركة FNC','Read-only overview of FNC inflow, spending and refunds from recorded transactions.':'عرض فقط لحركة FNC: واش دخل، واش تصرف وواش رجع حسب العمليات المسجلة.',
      'REFRESH FNC ANALYTICS':'حدّث إحصائيات FNC','FNC FLOW':'حركة FNC','Type':'النوع','Source':'المصدر','Platform':'البلاتفورم','Total FNC':'مجموع FNC',
      'Twitch WATCH MONITOR':'مراقبة الفرجة في Twitch','REFRESH WATCH MONITOR':'حدّث مراقبة الفرجة','Active VIEWERS':'المشاهدين النشطين',
      'Viewer':'المشاهد','Joined':'دخل','Last Seen':'آخر مرة بان','Last Activity':'آخر نشاط','Minutes':'الدقايق','Tier':'Tier',
      'System OPERATIONS':'عمليات السيستام','REFRESH OPERATIONS':'حدّث العمليات','Automation STATUS':'حالة الأتمتة',
      'Job':'المهمة','Schedule':'البرنامج','Last Run':'آخر مرة تخدم','Message':'الميساج','Security AUDIT':'مراقبة الأمان',
      'Read-only operational view of admin activity.':'عرض نشاط الأدمن فقط، بلا تعديل.','REFRESH AUDIT':'حدّث المراقبة','Recent ACTIVITY':'آخر نشاط','Date':'التاريخ',
      'ADHEMSWAG EXCLUSIVE':'عروض حصرية من ADHEMSWAG',
      '50% OFF':'ناقص 50%','+ 3 months free with code':'+ 3 شهور هدية بالكود','Use code AdhemSwag':'استعمل الكود AdhemSwag',
      'Lower your':'نقّص','and boost':'وزيد قوّي','instantly':'ديركت',
      'Use promo code':'استعمل كود العرض','on Tradeit.gg.':'في Tradeit.gg.','PROMO CODE:':'كود العرض:',
      'Visit Tradeit.gg':'روح لـ Tradeit.gg','Capture and share your best':'سجّل وشارك أحسن','with Allstar.':'مع Allstar.',
      'ADHEMSWAG AFFILIATE LINK':'لينك الشراكة ADHEMSWAG','Join Allstar':'انضم لـ Allstar',
      'Save':'وفّر','instantly + up to':'فورًا وحتى','40% OFF':'خصم 40%','for new subscribers':'للي يشتركو جداد',
      'Get NoPing':'جيب NoPing','Join ESEA':'انضم لـ ESEA',
      'CS2 Config':'Config تاع CS2','Support AdhemSwag':'عاون AdhemSwag','// choose your region or send skins directly':'// اختر منطقتك أو أرسل المظاهر مباشرة',
      'Donate — EU via Streamlabs':'تبرّع — أوروبا عبر Streamlabs','Donate — DZ via Da3amni':'تبرّع — الجزائر عبر Da3amni',
      'Send Skins — CS2 via Steam Trade Offer':'ابعث Skins تاع CS2 عبر Steam Trade Offer',
      'Join my Faceit Club':'انضم لـ FACEIT Club تاعي','// play CS2 with AdhemSwag and the community':'// العب CS2 مع AdhemSwag والمجتمع',
      'Join the Club ElNahs CLUB (N7s) on Faceit':'انضم لـ ElNahs CLUB (N7s) في FACEIT',
      'AdhemSwag Organizer Page on Faceit':'صفحة AdhemSwag كمنظّم في FACEIT','Join the Discord find teammates & matches':'ادخل لـ Discord تلقى تيم وماتشات',
      'Back to Settings':'ارجع للبارامترات','Viewer ⌄':'Viewer ⌄','PROFILE':'البروفايل','SETTINGS':'البارامترات','DISCONNECT':'افصل الحساب',
      'SHOW OWNER DETAILS':'ورّي معلومات المالك','SIGN IN WITH TWITCH':'دخول بـ Twitch'
,
      'Config':'البارامترات','Menu':'المينو','MY PROFILE':'البروفايل تاعي','MISSIONS':'التحديات','STORE':'الستور','FACEIT':'FACEIT',
      'Leader board':'الترتيب','FNC STORE':'ستور FNC','FNC POINTS · CURRENT BALANCE':'FNC Points · الرصيد الحالي',
      'FNC available to spend in the store right now. Spending FNC lowers this balance.':'هذي FNC Points اللي تقدر تصرفهم في الستور. كي تصرف، الرصيد ينقص.',
      'Top watchers':'أكثر ناس يتفرجو','TODAY':'اليوم','WEEK':'السيمانة','MONTH':'الشهر','ALL TIME':'من نهار بديت',
      'Turn watch time into real rewards':'بدّل وقت الفرجة تاعك بجوائز حقيقية','▶ Watch Live':'▶ شوف اللايف',
      '? VIEW FULL FAQ':'? شوف FAQ كاملة','JOIN MISSIONS ↗':'انضم للتحديات ↗','OFFLINE':'أوفلاين',
      'Follow Twitch':'تابع Twitch','Subscribe Twitch':'اشترك في Twitch','Follow Kick':'تابع Kick','Subscribe Kick':'اشترك في Kick',
      'LIVE CODES':'أكواد اللايف','REDEEM CODE':'استعمل الكود','CODE DROP':'كود جديد','Choose your dream skin':'اختار الـ Skin اللي حاب عليه',
      'CHANGE SKIN / CODE':'بدّل الـ Skin / الكود','CONNECT WITH TWITCH TO SAVE YOUR GOAL':'اربط Twitch باش يتحفظ الهدف تاعك',
      'Choose a Store reward':'اختار جائزة من الستور','CLOSE ✕':'سد ✕','Partner Bonuses':'مكافآت الشركاء',
      'Join us on Discord':'انضم لينا في Discord','Go to page':'روح للصفحة','SHOW OWNER DETAILS':'ورّي معلومات المالك',
      'Your Twitch identity, progression and reward status — all in one place.':'حساب Twitch تاعك، التقدّم والجوائز كامل في بلاصة وحدة.',
      'CHECKING':'راه يتحقق','PROFILE STATUS':'حالة البروفايل','EDIT PROFILE':'بدّل البروفايل','Your profile status updates automatically.':'حالة البروفايل تتحدّث وحدها.',
      'COMPLETE PROFILE':'كمّل البروفايل','FNC REWARDS':'جوائز FNC','FNC POINTS 0':'FNC Points 0','PROFILE REQUIREMENTS':'واش لازم للبروفايل',
      'Connected / Optional':'مربوط / اختياري','OWNER VERIFICATION — PRIVATE DETAILS':'تأكيد المالك — معلومات خاصة',
      'Loading…':'راه يحمّل…','Redeem a private winner code to receive FNC Points. Each winner code can be used once.':'دخل كود فوز خاص باش تتحصل على FNC Points. كل كود يتستعمل مرة وحدة.',
      'MY ACCESS CODES':'الأكواد تاعي','Codes from your Store purchases appear here automatically. No email is required.':'الأكواد اللي تشريهم من الستور يبانولك هنا وحدهم. ما تحتاجش إيميل.',
      'MY MISSIONS':'التحديات تاعي','CHECKING MISSION STATUS…':'راه يتحقق من حالة التحديات…','OPEN MISSIONS →':'افتح التحديات →',
      'The viewer’s chosen Store reward.':'الجائزة اللي اختارها المشاهد من الستور.','HISTORY':'السجل','BADGE COLLECTION':'مجموعة البادجات',
      'SUBSCRIBE ON TWITCH':'اشترك في TWITCH','COPY':'انسخ','ACCOUNT SETTINGS':'بارامترات الحساب','ACCOUNT STATUS':'حالة الحساب',
      'Account':'الحساب','Email REQUIRED':'الإيميل لازم','Steam Profile URL REQUIRED':'رابط بروفايل Steam لازم',
      'Steam Trade URL REQUIRED Where to get Trade URL?':'لازم Steam Trade URL. وين تلقاه؟','Discord ID REQUIRED':'Discord ID لازم',
      'SAVE CHANGES':'احفظ التغييرات','Before you redeem':'قبل ما تبدّل','Check My Settings':'شوف البارامترات تاعي',
      'Steam Trade Link':'Steam Trade Link','CANCEL':'إلغاء','REDEEM REWARD':'بدّل الجائزة','REDEEM':'بدّل',
      'EXITLAG CODE — 7 DAYS':'كود EXITLAG — 7 أيام','Get your 7-day access code with automatic delivery after a successful redemption.':'تحصل على كود صالح 7 أيام ويتبعثلك أوتوماتيك كي ينجح الطلب.',
      'CLAIM PROMOTION ↗':'استغل العرض ↗','REWARDS SYSTEM: STOPPED':'نظام الجوائز: راهو واقف',
      'TYPE ALL PRODUCTS SKINS / ITEMS DIGITAL CODES TWITCH SUB ONLY':'النوع: جميع المنتجات، المظاهر / العناصر، الرموز الرقمية، اشتراكات Twitch فقط',
      'SORT BY FEATURED NEWEST PRICE: LOW TO HIGH PRICE: HIGH TO LOW':'الترتيب: مميز، الأحدث، السعر من الأقل إلى الأعلى، السعر من الأعلى إلى الأقل',
      'How do viewers earn points? +':'كيفاش المشاهدين يربحو النقاط؟ +','Do subscribers earn more? +':'المشتركين يربحو أكثر؟ +',
      'How much do Bits and Subs give me? +':'قدّاه يعطيو Bits والاشتراكات؟ +','Do tips and raids give points too? +':'التبرعات والـ Raids يعطيو نقاط ثاني؟ +',
      'Do I earn points if the stream is offline? +':'نربح نقاط كي يكون اللايف أوفلاين؟ +','How do viewers earn XP? +':'كيفاش المشاهدين يربحو XP؟ +',
      'What are Daily and Weekly Missions? +':'واش هما تحديات اليوم والسيمانة؟ +','How do I start a mission? +':'كيفاش نبدا تحدّي؟ +',
      'Where can I check my FNC balance and rewards? +':'وين نشوف رصيد FNC والجوائز؟ +','Where do I redeem my points? +':'وين نبدّل النقاط تاعي؟ +',
      'PLAY YOUR PART. CLAIM YOUR PROGRESS.':'شارك وثبّت التقدّم تاعك.','YOUR ACTIVE MISSIONS':'التحديات اللي راك مشارك فيهم',
      'Daily: join every day • Weekly: join once each week':'اليومي: انضم كل نهار • الأسبوعي: انضم مرة في السيمانة',
      '01 / DAILY JOIN':'01 / انضم للتحدّي اليومي','02 / WEEKLY JOIN':'02 / انضم للتحدّي الأسبوعي','03 / TWITCH ONLY':'03 / Twitch برك',
      'CONNECT WITH TWITCH':'اربط Twitch','JOIN DAILY MISSIONS':'انضم للتحديات اليومية','JOIN WEEKLY MISSIONS':'انضم للتحديات الأسبوعية',
      'JOINED FOR TODAY':'راك منضم لليوم','JOIN REQUIRED TODAY':'لازم تنضم اليوم','JOINED THIS WEEK':'راك منضم هذي السيمانة',
      'JOIN REQUIRED THIS WEEK':'لازم تنضم هذي السيمانة',

      "// KNOWLEDGE BASE": "// قاعدة المعرفة",
      "FNC POINTS, XP & MISSIONS": "نقاط FNC وXP والمهام",
      "FNC Points are": "نقاط FNC هي",
      "Twitch only": "على Twitch فقط",
      "Eligible watch rewards count only while watching": "تُحتسب مكافآت المشاهدة فقط أثناء مشاهدة",
      "AdhemSwag’s live Twitch stream": "بث AdhemSwag المباشر على Twitch",
      "1 FNC per eligible minute": "نقطة FNC واحدة لكل دقيقة مؤهلة",
      "for a non-subscriber. Kick and other Twitch channels do not generate watch FNC.": "لغير المشتركين. لا يمنح Kick أو بثوث Twitch الأخرى نقاط FNC للمشاهدة.",
      "Yes. Twitch subscribers earn a multiplier based on their subscription tier while watching live:": "نعم. يحصل مشتركو Twitch على مضاعف حسب فئة الاشتراك أثناء مشاهدة البث:",
      "SUB": "مشترك",
      "FNC / MIN": "FNC / دقيقة",
      "Non-sub": "غير مشترك",
      "1 FNC": "1 FNC",
      "Tier 1": "الفئة 1",
      "Tier 2": "الفئة 2",
      "Tier 3": "الفئة 3",
      "Cheering:": "التشجيع:",
      "Subscribing:": "الاشتراك:",
      "Tipping:": "الإكراميات:",
      "Raiding:": "الغارات:",
      "No. FNC Points only accumulate while you're actively watching a": "لا. تتراكم نقاط FNC فقط عند مشاهدة",
      "live Twitch": "بث Twitch مباشر",
      "stream.": "بنشاط.",
      "XP System": "نظام XP",
      "XP is earned from eligible watch activity on": "يتم كسب XP من نشاط المشاهدة المؤهل على",
      ". A normal viewer receives the base": ". يحصل المشاهد العادي على المعدل الأساسي",
      "1× XP": "1× XP",
      "rate, and subscriber multipliers match the FNC tiers. Kick and other Twitch channels do not generate watch XP.": "وتتطابق مضاعفات المشتركين مع فئات FNC. لا يمنح Kick أو بثوث Twitch الأخرى XP للمشاهدة.",
      "XP RATE": "معدل XP",
      "2× XP": "2× XP",
      "3× XP": "3× XP",
      "4× XP": "4× XP",
      "Does Kick give XP?": "هل يمنح Kick نقاط XP؟",
      "No.": "لا.",
      "XP watch progression is Twitch-based. Watching on Kick does not generate XP.": "يعتمد تقدم XP للمشاهدة على Twitch. المشاهدة على Kick لا تمنح XP.",
      "How does the XP system work?": "كيف يعمل نظام XP؟",
      "Your XP is calculated from eligible Twitch watch activity and your verified Twitch subscription tier. The system applies the correct multiplier automatically:": "يتم حساب XP وفق نشاط المشاهدة المؤهل على Twitch وفئة اشتراكك المؤكدة. يطبق النظام المضاعف الصحيح تلقائيًا:",
      "1× normal, 2× Tier 1, 3× Tier 2, 4× Tier 3": "1× عادي، 2× الفئة 1، 3× الفئة 2، 4× الفئة 3",
      ". XP is used for progression and is separate from your FNC balance.": ". تُستخدم XP للتقدم وهي منفصلة عن رصيد FNC.",
      "Daily & Weekly Missions": "المهام اليومية والأسبوعية",
      "What are Daily and Weekly Missions?": "ما المهام اليومية والأسبوعية؟",
      "// ADHEMSWAG REWARDS": "// مكافآت ADHEMSWAG",
      "ADHEMSWAG PROMOTIONS": "عروض ADHEMSWAG",
      "LIMITED DEAL • GAMING PERFORMANCE": "عرض محدود • أداء الألعاب",
      "FNC Points & XP are not being awarded or spent yet.": "لم يبدأ منح أو إنفاق نقاط FNC وXP بعد.",
      "YOUR BALANCE:": "رصيدك:",
      "VIEWER STATUS:": "حالة المشاهد:",
      "TYPE": "النوع",
      "ALL PRODUCTS": "كل المنتجات",
      "SKINS / ITEMS": "مظاهر / عناصر",
      "DIGITAL CODES": "رموز رقمية",
      "TWITCH SUB ONLY": "اشتراك Twitch فقط",
      "SORT BY": "ترتيب حسب",
      "FEATURED": "مميز",
      "NEWEST": "الأحدث",
      "PRICE: LOW TO HIGH": "السعر: من الأقل إلى الأعلى",
      "PRICE: HIGH TO LOW": "السعر: من الأعلى إلى الأقل",
      "LOADING REWARDS…": "جارٍ تحميل المكافآت…",
      "Support": "الدعم",
      "via Streamlabs": "عبر Streamlabs",
      "via Da3amni": "عبر Da3amni",
      "via Steam Trade Offer": "عبر عرض تبادل Steam",
      "Join my": "انضم إلى",
      "Faceit Club": "نادي FACEIT",
      "How to join": "كيفية الانضمام",
      "Log in (or create your free account) on Faceit.": "سجّل الدخول (أو أنشئ حسابًا مجانيًا) على FACEIT.",
      "Click": "اضغط",
      "above to open ElNahs CLUB (N7s).": "أعلاه لفتح نادي ElNahs CLUB (N7s).",
      "Hit the join button on the club page, then hop in our Discord to queue up together.": "اضغط زر الانضمام في صفحة النادي، ثم انضم إلى Discord للعب معًا.",
      "Updated Today": "تم التحديث اليوم",
      "Current settings used on stream": "الإعدادات المستخدمة حاليًا في البث",
      "Mouse": "الماوس",
      "Zoom Sens Multiplier": "مضاعف حساسية التكبير",
      "Polling Rate": "معدل الاستجابة",
      "Aspect Ratio": "نسبة العرض إلى الارتفاع",
      "Scaling Mode": "وضع التحجيم",
      "Display Mode": "وضع العرض",
      "Fullscreen Windowed": "نافذة بملء الشاشة",
      "Advanced Video": "إعدادات الفيديو المتقدمة",
      "V-Sync": "المزامنة الرأسية",
      "Global Shadow Quality": "جودة الظلال العامة",
      "Model/Texture Detail": "تفاصيل النماذج/الخامات",
      "Shader Detail": "تفاصيل التظليل",
      "Particle Detail": "تفاصيل الجسيمات",
      "Anti-Aliasing": "مكافحة التعرج",
      "NVIDIA Reflex": "NVIDIA Reflex",
      "Enabled": "مفعّل",
      "Disabled": "معطّل",
      "Low": "منخفض",
      "Quality": "الجودة",
      "HUD / Radar": "واجهة العرض / الرادار",
      "Key Binds": "تعيين المفاتيح",
      "Forward / Back": "تقدم / تراجع",
      "Left / Right": "يسار / يمين",
      "Walk": "المشي",
      "Duck": "انحناء",
      "Jump": "القفز",
      "Use": "استخدام",
      "Reload": "إعادة التلقيم",
      "Drop Weapon": "إسقاط السلاح",
      "ADMIN PREVIEW • PUBLIC VIEW • VIEWER PROFILE": "معاينة الإدارة • العرض العام • ملف المشاهد",
      "OWNER MODE": "وضع المالك",
      "// Viewer Account": "// حساب المشاهد",
      "STATUS": "الحالة",
      "PROGRESSION": "التقدم",
      "ROOKIE": "مبتدئ",
      "LEVEL": "المستوى",
      "WATCH TIME": "وقت المشاهدة",
      "STREAK": "السلسلة",
      "TWITCH WATCH STREAK": "سلسلة بثوث Twitch",
      "STREAMS": "بثوث",
      "DAYS": "أيام",
      "Email verified": "تم التحقق من البريد الإلكتروني",
      "Steam ID": "معرّف Steam",
      "Verifying admin access…": "جارٍ التحقق من صلاحية الإدارة…",
      "FNC Rewards are active for eligible viewers.": "مكافآت FNC متاحة للمشاهدين المؤهلين.",
      "No access codes yet.": "لا توجد رموز وصول حتى الآن.",
      "No activity yet. Your FNC earnings, XP activity, redemptions and refunds will appear here.": "لا يوجد نشاط حتى الآن. ستظهر هنا نقاط FNC المكتسبة ونشاط XP وعمليات الاستبدال والاسترداد.",
      "PROFILE BADGES": "شارات الملف الشخصي",
      "Badges unlock from verified account events. Twitch Watch Streak badges are earned at 3, 5, 10, 20 and 30 consecutive AdhemSwag Twitch broadcasts with at least 10 active minutes watched per live. XP rewards are granted once per milestone, and earned badges stay unlocked permanently even if your streak resets. Twitch Subscriber, FNC Supporter and FNC VIP rules remain unchanged.":"تُفتح الشارات من خلال أحداث حساب موثقة. تُكتسب شارات سلسلة Twitch Watch Streak بعد 3 و5 و10 و20 و30 بثًا متتاليًا لـ AdhemSwag، مع مشاهدة 10 دقائق نشطة على الأقل في كل بث. تُمنح مكافآت XP مرة واحدة لكل مرحلة، وتبقى الشارات المكتسبة مفتوحة دائمًا حتى إذا انقطعت السلسلة. تبقى قواعد Twitch Subscriber وFNC Supporter وFNC VIP دون تغيير.",
      "STREAK STARTER":"بداية السلسلة","STREAK BRONZE":"سلسلة برونزية","STREAK SILVER":"سلسلة فضية","STREAK GOLD":"سلسلة ذهبية","STREAK LEGEND":"أسطورة السلسلة",
      "EARNED · +25 XP":"تم الحصول عليها · +25 XP","EARNED · +50 XP":"تم الحصول عليها · +50 XP","EARNED · +100 XP":"تم الحصول عليها · +100 XP","EARNED · +250 XP":"تم الحصول عليها · +250 XP","EARNED · +500 XP":"تم الحصول عليها · +500 XP",
      "REACH 3 CONSECUTIVE LIVES":"الوصول إلى 3 بثوث متتالية","REACH 5 CONSECUTIVE LIVES":"الوصول إلى 5 بثوث متتالية","REACH 10 CONSECUTIVE LIVES":"الوصول إلى 10 بثوث متتالية","REACH 20 CONSECUTIVE LIVES":"الوصول إلى 20 بثًا متتاليًا","REACH 30 CONSECUTIVE LIVES":"الوصول إلى 30 بثًا متتاليًا",
      "UNLOCKED": "تم الفتح",
      "MY REWARDS": "مكافآتي",
      "ACCOUNT": "الحساب",
      "Secure profile": "ملف آمن",
      "Live": "مباشر",
      "POINTS ACTIVE / STORE OFF": "النقاط مفعلة / المتجر متوقف",
      "Profile completion": "اكتمال الملف الشخصي",
      "Editable fields": "الحقول القابلة للتعديل",
      "Connect Twitch first.": "اربط Twitch أولًا.",
      "COMING SOON": "قريبًا",
      "Twitch Only": "Twitch فقط",
      "Verified Winner": "فائز مؤكد",
      "// tracking watch time": "// تتبع وقت المشاهدة",
      "· earning rewards": "· كسب المكافآت",
      "Turn watch time": "حوّل وقت المشاهدة",
      "into": "إلى",
      "// TWITCH MISSIONS": "// مهام Twitch",
      "Join missions. Earn XP + FNC.": "انضم إلى المهام واكسب XP وFNC.",
      "Complete daily and weekly Twitch watch goals. Click to join before you start watching.": "أكمل أهداف مشاهدة Twitch اليومية والأسبوعية. اضغط للانضمام قبل بدء المشاهدة.",
      "FNC / 1 min — viewers": "FNC / دقيقة — المشاهدون",
      "Twitch Sub — T1 · T2 · T3": "مشتركو Twitch — الفئة 1 · 2 · 3",
      "// LIVE CODES": "// رموز البث المباشر",
      "LIVE": "مباشر",
      "CODES": "الرموز",
      "// SKIN GOAL": "// هدف المظهر",
      "YOUR CURRENT GOAL": "هدفك الحالي",
      "CHOOSE A SKIN OR CODE": "اختر مظهرًا أو رمزًا",
      "Click to browse Store rewards": "اضغط لتصفح مكافآت المتجر",
      "Skins Delivered": "مظاهر تم تسليمها",
      "The competition continues!": "المنافسة مستمرة!",
      "For more information, join our Discord": "لمزيد من المعلومات، انضم إلى Discord",
      "// FNC • XP • WATCH": "// FNC • XP • المشاهدة",
      "Leader": "المتصدرون",
      "board": "لوحة",
      "The competitive ranking for AdhemSwag viewers. Compare XP, available FNC and total FNC earned over time.": "تصنيف تنافسي لمشاهدي AdhemSwag. قارن XP ونقاط FNC المتاحة وإجمالي النقاط المكتسبة.",
      "Loading top players…": "جارٍ تحميل أفضل اللاعبين…",
      "Loading leaderboard…": "جارٍ تحميل لوحة المتصدرين…",
      "// WATCHERS": "// المشاهدون",
      "Top": "أفضل",
      "watchers": "المشاهدين",
      "Only completed, non-blocked viewer profiles are shown. XP and FNC balances are server-protected.": "تظهر فقط ملفات المشاهدين المكتملة وغير المحظورة. أرصدة XP وFNC محمية على الخادم.",
      "TWITCH ACCOUNT ACCESS": "الوصول إلى حساب TWITCH",
      "Connect your Twitch account to access your AdhemSwag profile, watch rewards, XP and community features.": "اربط حساب Twitch للوصول إلى ملف AdhemSwag ومكافآت المشاهدة وXP وميزات المجتمع.",
      "← Back to AdhemSwag": "← العودة إلى AdhemSwag",
      "INITIALIZING ADMIN PANEL…": "جارٍ تهيئة لوحة الإدارة…",
      "SECURE • TWITCH ADMIN • SUPABASE": "آمن • إدارة Twitch • Supabase",
      "// PRIVATE ADMIN AREA": "// منطقة الإدارة الخاصة",
      "checking Twitch admin access…": "جارٍ التحقق من صلاحية إدارة Twitch…",
      "Total Users": "إجمالي المستخدمين",
      "Active Rewards": "المكافآت النشطة",
      "Pending Redemptions": "عمليات الاستبدال المعلقة",
      "Stats load after secure Admin access is verified.": "تُحمّل الإحصاءات بعد التحقق الآمن من صلاحية الإدارة.",
      "Current database structure already contains rewards, redemptions, users and transactions. FNC/XP remain disabled until the complete system is tested.": "تحتوي قاعدة البيانات الحالية على المكافآت وعمليات الاستبدال والمستخدمين والمعاملات. تظل FNC/XP معطلة حتى اختبار النظام بالكامل.",
      "AdhemSwag - The Home of your favorite streamer": "AdhemSwag - موطن صانع البث المفضل لديك",
      "AdhemSwag — Sign in with Twitch": "AdhemSwag — تسجيل الدخول عبر Twitch",
      "AdhemSwag — Missions": "AdhemSwag — المهام",
    }
  };

  // FAQ page copy: exact text-node translations for French and Arabic.
  Object.assign(translations.fr, {
    "// KNOWLEDGE BASE":"// BASE DE CONNAISSANCES",
    "FNC POINTS, XP & MISSIONS":"POINTS FNC, XP ET MISSIONS",
    "Everything you need to know about FNC Points, XP, missions, earning and redeeming rewards.":"Tout ce qu’il faut savoir sur les points FNC, l’XP, les missions, les gains et l’échange de récompenses.",
    "⚠ TWITCH ONLY — FNC Points are earned from eligible activity on the live Twitch stream. Kick does not earn FNC Points.":"⚠ TWITCH UNIQUEMENT — Les points FNC sont gagnés grâce aux activités éligibles sur le live Twitch. Kick ne rapporte aucun point FNC.",
    "Earning FNC Points":"Gagner des points FNC",
    "How do viewers earn points?":"Comment les spectateurs gagnent-ils des points ?",
    "FNC Points are":"Les points FNC sont",
    "Twitch only":"Réservés à Twitch",
    ". Eligible watch rewards count only while watching":". Les points de visionnage sont comptabilisés uniquement lorsque vous regardez",
    "AdhemSwag’s live Twitch stream":"le live Twitch d’AdhemSwag",
    "1 FNC per eligible minute":"1 FNC par minute éligible",
    "for a non-subscriber. Kick and other Twitch channels do not generate watch FNC.":"pour les non-abonnés. Kick et les autres chaînes Twitch ne génèrent pas de points FNC de visionnage.",
    "Do subscribers earn more?":"Les abonnés gagnent-ils davantage ?",
    "Yes. Twitch subscribers earn a multiplier based on their subscription tier while watching live:":"Oui. Les abonnés Twitch bénéficient d’un multiplicateur selon leur niveau d’abonnement pendant le live :",
    "FNC / MIN":"FNC / MIN",
    "Non-sub":"Non-abonné",
    "Base rate: 1 FNC every 1 minute. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.":"Taux de base : 1 FNC par minute. Les multiplicateurs actifs sont Tier 1 ×2, Tier 2 ×3 et Tier 3 ×4.",
    "Do I earn points if the stream is offline?":"Est-ce que je gagne des points si le live est hors ligne ?",
    "No. FNC Points only accumulate while you're actively watching a":"Non. Les points FNC sont cumulés uniquement lorsque vous regardez activement un",
    "live Twitch":"live Twitch",
    "stream.":"en direct.",
    "XP System":"Système XP",
    "How do viewers earn XP?":"Comment les spectateurs gagnent-ils de l’XP ?",
    "XP is earned from eligible watch activity on":"L’XP est gagnée grâce au visionnage éligible sur",
    ". A normal viewer receives the base":". Un spectateur normal reçoit le taux de base",
    "1× XP":"1× XP",
    "rate, and subscriber multipliers match the FNC tiers. Kick and other Twitch channels do not generate watch XP.":"et les multiplicateurs des abonnés correspondent aux niveaux FNC. Kick et les autres chaînes Twitch ne génèrent pas d’XP de visionnage.",
    "What are the XP subscriber multipliers?":"Quels sont les multiplicateurs XP des abonnés ?",
    "XP RATE":"TAUX XP",
    "Base rate: 1 XP. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.":"Taux de base : 1 XP. Les multiplicateurs actifs sont Tier 1 ×2, Tier 2 ×3 et Tier 3 ×4.",
    "Does Kick give XP?":"Kick rapporte-t-il de l’XP ?",
    "XP watch progression is Twitch-based. Watching on Kick does not generate XP.":"La progression XP du visionnage repose sur Twitch. Regarder sur Kick ne rapporte pas d’XP.",
    "How does the XP system work?":"Comment fonctionne le système XP ?",
    "Your XP is calculated from eligible Twitch watch activity and your verified Twitch subscription tier. The system applies the correct multiplier automatically:":"Votre XP est calculée selon votre activité de visionnage éligible sur Twitch et votre niveau d’abonnement Twitch vérifié. Le système applique automatiquement le bon multiplicateur :",
    "1× normal, 2× Tier 1, 3× Tier 2, 4× Tier 3":"1× normal, 2× Tier 1, 3× Tier 2, 4× Tier 3",
    ". XP is used for progression and is separate from your FNC balance.":". L’XP sert à votre progression et reste distincte de votre solde FNC.",
    "Daily & Weekly Missions":"Missions quotidiennes et hebdomadaires",
    "What are Daily and Weekly Missions?":"Que sont les missions quotidiennes et hebdomadaires ?",
    "Missions combine two types of activity on AdhemSwag’s live Twitch stream: verified watch time and qualifying chat participation. Daily missions reset at midnight and weekly missions reset every Monday, using Algeria time. You must join each period before its activity can count.":"Les missions combinent deux activités sur le live Twitch d’AdhemSwag : le temps de visionnage vérifié et la participation admissible au chat. Les missions quotidiennes sont réinitialisées à minuit et les missions hebdomadaires chaque lundi, selon l’heure algérienne. Vous devez rejoindre chaque période pour que votre activité soit comptabilisée.",
    "How do I start a mission?":"Comment commencer une mission ?",
    "Connect Twitch and complete your viewer profile. On the":"Connectez Twitch et complétez votre profil de spectateur. Sur la page",
    "Missions page":"Missions",
    ", press":", appuyez sur",
    "JOIN DAILY MISSIONS":"REJOINDRE LES MISSIONS QUOTIDIENNES",
    "each day and":"chaque jour et",
    "JOIN WEEKLY MISSIONS":"REJOINDRE LES MISSIONS HEBDOMADAIRES",
    "once each week. Only verified watch time and eligible chat activity after joining count; earlier activity is not added retroactively.":"une fois par semaine. Seuls le temps de visionnage vérifié et l’activité admissible dans le chat après l’inscription sont comptabilisés ; l’activité antérieure n’est pas ajoutée rétroactivement.",
    "What counts as a valid chat message?":"Qu’est-ce qu’un message valide dans le chat ?",
    "A message counts only when Twitch verifies it from an eligible, active viewer with a complete profile. Empty messages, known bots, duplicate messages and messages blocked by the existing anti-spam cooldown do not count. The mission uses the same accepted chat activity as the existing chat XP system; it does not award normal chat XP a second time.":"Un message est comptabilisé uniquement lorsque Twitch le valide pour un spectateur actif admissible ayant un profil complet. Les messages vides, les bots connus, les doublons et les messages bloqués par le délai anti-spam ne comptent pas. La mission utilise la même activité de chat que le système XP existant et ne crédite pas une deuxième fois l’XP normale du chat.",
    "Does watching or chatting on Kick count?":"Le visionnage ou le chat sur Kick sont-ils comptabilisés ?",
    "These missions are Twitch-only. Kick activity and simply visiting the website do not count.":"Ces missions sont réservées à Twitch. L’activité sur Kick et la simple visite du site ne comptent pas.",
    "How do mission rewards work?":"Comment fonctionnent les récompenses des missions ?",
    "Each mission shows its own objective and XP/FNC reward. Rewards are credited automatically once per mission and period. Normal watch XP/FNC and normal chat XP remain separate; mission bonuses do not change their rates. Existing global XP/FNC switches and the configured daily FNC cap still apply.":"Chaque mission affiche son objectif et sa récompense XP/FNC. Les récompenses sont créditées automatiquement une seule fois par mission et par période. Les gains normaux de visionnage XP/FNC et l’XP du chat restent séparés ; les bonus de mission ne modifient pas leurs taux. Les commandes globales XP/FNC et le plafond FNC quotidien configuré restent applicables.",
    "What are the current mission goals and rewards?":"Quels sont les objectifs et récompenses actuels des missions ?",
    "Daily missions":"Missions quotidiennes",
    "Daily Watch Check-in — 30 verified minutes:":"Présence quotidienne — 30 minutes vérifiées :",
    "Daily Watch Streak — 60 verified minutes:":"Série quotidienne de visionnage — 60 minutes vérifiées :",
    "Chat Regular — 5 qualifying chat messages:":"Habitué du chat — 5 messages admissibles :",
    "Weekly missions":"Missions hebdomadaires",
    "Weekly Regular — watch on 3 different days:":"Habitué hebdomadaire — regarder pendant 3 jours différents :",
    "Weekly Watch Goal — 300 verified minutes (5 hours):":"Objectif hebdomadaire — 300 minutes vérifiées (5 heures) :",
    "Community Voice — 30 qualifying chat messages:":"Voix de la communauté — 30 messages admissibles :",
    "Chat objectives use only Twitch chat activity accepted by the existing anti-spam and active-viewer checks. Check the":"Les objectifs de chat utilisent uniquement l’activité Twitch acceptée par les contrôles anti-spam et de spectateur actif. Consultez la page",
    "for your live progress.":"pour suivre votre progression en direct.",
    "Where can I check my mission progress?":"Où consulter ma progression dans les missions ?",
    "Open the":"Ouvrez la page",
    "or view the Missions Progress section on your viewer profile. Public viewer profiles show current progress without exposing private account information.":"ou consultez la section Progression des missions de votre profil. Les profils publics affichent la progression sans révéler d’informations privées.",
    "Do missions change the normal FNC and XP rates?":"Les missions modifient-elles les taux normaux de FNC et d’XP ?",
    "No. Normal watch rewards, chat XP and subscriber multipliers stay separate. Mission bonuses are additional rewards and do not change the standard earning rates.":"Non. Les récompenses normales de visionnage, l’XP du chat et les multiplicateurs des abonnés restent séparés. Les bonus de mission sont supplémentaires et ne modifient pas les taux de gain habituels.",
    "Where can I check my FNC balance and rewards?":"Où consulter mon solde FNC et mes récompenses ?",
    "Your FNC balance is shown in your profile. Visit the":"Votre solde FNC apparaît dans votre profil. Consultez la page",
    "Store":"Boutique",
    "to browse available rewards and their current costs.":"pour voir les récompenses disponibles et leur coût actuel.",
    "Redemption Rules":"Règles d’échange",
    "Can I use multiple accounts?":"Puis-je utiliser plusieurs comptes ?",
    "No, multi-accounting to farm extra points is":"Non, l’utilisation de plusieurs comptes pour accumuler des points supplémentaires est",
    "not allowed":"interdite",
    "and may result in disqualification.":"et peut entraîner une disqualification.",
    "Do I need to be active in chat?":"Dois-je être actif dans le chat ?",
    "Yes — you need to actually":"Oui — vous devez réellement",
    "type in chat":"écrire dans le chat",
    "during the stream, not just have the tab open. Passive viewing, muted tabs, or bots don't count toward points.":"pendant le live, et pas seulement laisser l’onglet ouvert. Le visionnage passif, les onglets muets ou les bots ne comptent pas pour les points.",
    "Can I transfer or sell my points?":"Puis-je transférer ou vendre mes points ?",
    "No, FNC Points are":"Non, les points FNC sont",
    "non-transferable":"non transférables",
    "between accounts and have no cash value.":"entre les comptes et n’ont aucune valeur monétaire.",
    "How long does delivery take?":"Combien de temps prend la livraison ?",
    "Redeemed rewards are delivered within":"Les récompenses échangées sont livrées sous",
    "1 week":"1 semaine",
    "of your order.":"après votre commande.",
    "My reward hasn't arrived after a week — what do I do?":"Ma récompense n’est pas arrivée après une semaine : que faire ?",
    "Reach out on Discord with your order details and it'll be sorted out as soon as possible.":"Contactez-nous sur Discord avec les détails de votre commande ; le problème sera réglé dès que possible.",
    "What should I check before redeeming a skin?":"Que dois-je vérifier avant d’échanger un skin ?",
    "Keep your viewer profile complete and, if the skin requires Steam delivery, provide a valid":"Gardez votre profil de spectateur complet et, si le skin nécessite une livraison Steam, fournissez un",
    "Steam Trade Link":"lien d’échange Steam",
    "in the Store form. Not every reward needs one. The":"dans le formulaire de la boutique. Toutes les récompenses n’en ont pas besoin. La page",
    "explains any required information before you redeem.":"explique les informations requises avant l’échange.",
    "Are my FNC deducted if a redemption is rejected?":"Mes FNC sont-ils déduits si un échange est refusé ?",
    "Your FNC are deducted only after the server accepts the redemption. If an order looks wrong, refresh your balance and contact":"Vos FNC sont déduits uniquement après acceptation de l’échange par le serveur. Si une commande semble incorrecte, actualisez votre solde et contactez",
    "Discord support":"l’assistance Discord",
    "with the order details.":"avec les détails de la commande.",
    "Head to the SWAG STORE linked on the site to browse and redeem rewards with your FNC Points balance.":"Rendez-vous dans la SWAG STORE depuis le site pour consulter les récompenses et les échanger avec votre solde de points FNC.",
    "Still need help? Join the":"Besoin d’aide ? Rejoignez le",
    "Discord":"Discord",
    "© 2026 AdhemSwag.com — All Rights Reserved":"© 2026 AdhemSwag.com — Tous droits réservés",
    "Collaboration:":"Contact :"
  });

  // Additional exact-copy coverage for the public DZ interface.
  Object.assign(translations.dz, {
    "Dashboard | AdhemSwag — CS2, FACEIT & FNC Rewards":"Dashboard | AdhemSwag — CS2، FACEIT وFNC Rewards",
    "Viewer Profile & Rewards | AdhemSwag":"بروفايل المشاهد والجوائز | AdhemSwag",
    "Twitch Missions & FNC Rewards | AdhemSwag":"تحديات Twitch وجوائز FNC | AdhemSwag",
    "Account Settings | AdhemSwag":"بارامترات الحساب | AdhemSwag",
    "CS2 Rewards & Skin Store | AdhemSwag":"جوائز CS2 وستور الـ Skins | AdhemSwag",
    "Admin Panel | AdhemSwag":"لوحة الأدمن | AdhemSwag",
    "real rewards":"جوائز حقيقية",
    "VIEW FULL FAQ":"شوف FAQ كاملة",
    "CHECKING…":"راه يتحقق…",
    "Checking…":"راه يتحقق…",
    "Checking your Twitch-linked profile…":"راه يتحقق من البروفايل المربوط بـ Twitch…",
    "Checking connection…":"راه يتحقق من الاتصال…",
    "Twitch and Kick are currently offline.":"Twitch وKick راهُم أوفلاين درك.",
    "Store access":"الدخول للستور",
    "Redeem private winner codes to receive":"بدّل كود الفائز باش تتحصل على",
    "FNC Points.":"FNC Points.",
    "Enter your live code above.":"دخل كود اللايف اللي فوق.",
    "Loading Store rewards…":"راه يحمّل جوائز الستور…",
    "Rewarding our community's loyalty every day.":"كل نهار نكافئو وفاء الكوميونتي تاعنا.",
    "Thousands of hours turned into real rewards.":"آلاف السوايع تاع الفرجة يتحوّلو لجوائز حقيقية.",
    "BUILT FOR THE CS2 COMMUNITY":"مصمّم لكوميونتي CS2",
    "DISCOVER THE CS2 SKINS APP":"اكتشف تطبيق Skins تاع CS2",
    "Skin inspection":"معاينة الـ Skin",
    "Search & filters":"قلّب واستعمل الفلاتر",
    "Daily skin rotation":"تبديل الـ Skins كل نهار",
    "EXPLORE CS2 SKINS":"اكتشف Skins تاع CS2",
    "SKIN COLLECTION":"مجموعة الـ Skins",
    "YOUR NEXT":"الـ Skin الجاية",
    "FAVORITE SKIN":"الـ Skin اللي تحبها",
    "SEARCH · INSPECT · DISCOVER":"قلّب · عاين · اكتشف",
    "ADHEMSWAG / SKINS":"ADHEMSWAG / SKINS",
    "ADHEMSWAG EXCLUSIVE BONUSES":"بونيس حصري من ADHEMSWAG",
    "PARTNER":"شريك",
    "BONUSES":"بونيس",
    "50% OFF +":"ناقص 50% +",
    "3 MONTHS FREE":"3 شهور هدية",
    "USE CODE ADHEMSWAG":"استعمل كود ADHEMSWAG",
    "LOWER YOUR PING AND":"نقّص الـ Ping تاعك و",
    "BOOST FPS":"زيد FPS",
    "CREATE AND SHARE YOUR":"صايب وشارك",
    "CS2 HIGHLIGHTS":"أحسن لقطات CS2",
    "JOIN ALLSTAR":"انضم لـ Allstar",
    "10% INSTANTLY":"10% ديركت",
    "+ UP TO 40% OFF":"+ حتى 40% تخفيض",
    "VIEW BONUS":"شوف البونيس",
    "TRADE CS2 SKINS WITH CODE":"بدّل Skins تاع CS2 بالكود",
    "© 2026 AdhemSwag.com — All Rights Reserved":"© 2026 AdhemSwag.com — جميع الحقوق محفوظة",
    "Collaboration:":"تواصل:",
    "FNC PROGRESSION":"تقدّم FNC",
    "FNC POINTS":"FNC Points",
    "0 STREAMS":"0 لايفات",
    "CAREER HIGHLIGHTS":"أهم إنجازاتك",
    "HISTORICAL RECORD":"السجل السابق",
    "Your best positions and permanent monthly podium titles across AdhemSwag leaderboards.":"أحسن المراتب والألقاب الشهرية اللي جبتهم في Leaderboard تاع AdhemSwag.",
    "HALL OF FAME TITLES":"ألقاب Hall of Fame",
    "No monthly podium titles yet.":"مازال ما عندك حتى لقب شهري.",
    "Steam trade URL":"Steam Trade URL",
    "Discord ID":"Discord ID",
    "Steam Trade URL":"Steam Trade URL",
    "Blocked":"محظور",
    "Each winner code can be used once.":"كل كود فوز تقدر تستعملو غير مرة وحدة.",
    "MISSIONS PROGRESS":"تقدّم التحديات",
    "Loading Skin Goal…":"راه يحمّل هدف الـ Skin…",
    "The viewer's chosen Store reward.":"الجائزة اللي اختارها المشاهد من الستور.",
    "TWITCH SUBSCRIBER":"مشترك Twitch",
    "AWAITING SECURE VERIFICATION":"يستنى التحقق الآمن",
    "FNC SUPPORTER":"داعِم FNC",
    "FIRST CONFIRMED DONATION REQUIRED":"لازم أول تبرّع يتأكد",
    "FNC VIP":"FNC VIP",
    "ADMIN ASSIGNMENT REQUIRED":"لازم الأدمن يعيّنها",
    "STREAM WATCH STREAK":"ستريك مشاهدة اللايف",
    "ADHEMSWAG REWARDS / MISSION CONTROL":"جوائز AdhemSwag / تسيير التحديات",
    "PLAY YOUR PART.":"شارك معانا.",
    "CLAIM YOUR PROGRESS.":"ثبّت التقدّم تاعك.",
    "TWITCH VERIFIED":"Twitch مؤكد",
    "WATCH + DAYS":"الفرجة + الأيام",
    "AUTO XP + FNC":"XP + FNC يتحسبو وحدهم",
    "DAILY & WEEKLY":"يومي وأسبوعي",
    "Join daily missions after the midnight reset. Only activity after joining counts.":"انضم للتحديات اليومية من بعد ما يتبدّل النهار في نص الليل. غير النشاط اللي تديرو من بعد الانضمام هو اللي يتحسب.",
    "Join weekly missions once per week. Progress resets every Monday, using Algeria time.":"انضم للتحديات الأسبوعية مرة في السيمانة. التقدّم يرجع للصفر كل نهار الاثنين بتوقيت الجزائر.",
    "03 / VERIFIED PROGRESS":"03 / التقدّم المؤكّد",
    "Read the Missions FAQ →":"شوف FAQ تاع التحديات →",
    "// Viewer Account / Control Panel":"// حساب المشاهد / لوحة التحكم",
    "FNC Rewards":"جوائز FNC",
    "REQUIRED":"لازم",
    "Where to get Trade URL?":"وين تلقى Trade URL؟",
    "Choose recharge amount":"اختار شحال تحب تشحن",
    "Choose mobile operator":"اختار المتعامل",
    "Select operator":"اختار المتعامل",
    "Djezzy — 07":"Djezzy — 07",
    "Mobilis — 06":"Mobilis — 06",
    "Ooredoo — 05":"Ooredoo — 05",
    "Mobile phone number":"رقم الهاتف",
    "CLOSE":"سد",
    "STREAM CONTROL":"التحكم في اللايف",
    "FNC Watch Monitoring":"مراقبة مشاهدة FNC",
    "PANEL":"لوحة",
    "SECURITY:":"الأمان:",
    "Mission":"التحدّي"
  });

  // Login, Steam callback, skins, community, partner and leaderboard page copy.
  Object.assign(translations.dz, {
    "Sign in with Twitch | AdhemSwag":"دخول بـ Twitch | AdhemSwag",
    "◉ SIGN IN WITH TWITCH":"◉ دخول بـ TWITCH",
    "Connecting Steam | AdhemSwag":"ربط Steam | AdhemSwag",
    "CONNECTING STEAM":"راه يربط Steam",
    "Verifying your Steam account securely…":"راه يتحقق من حساب Steam تاعك بأمان…",
    "CS2 Skins Catalogue | AdhemSwag":"كتالوج Skins تاع CS2 | AdhemSwag",
    "FIND YOUR NEXT":"قلّب على",
    "CS2 SKIN.":"Skin تاع CS2 الجاية.",
    "CS2 CATALOGUE":"كتالوج CS2",
    "INSTANT SEARCH":"بحث سريع",
    "3D INSPECTION":"معاينة 3D",
    "☆ FAVORITES 0":"☆ المفضلة 0",
    "SOURCE: CS2 ITEM DATABASE":"المصدر: قاعدة بيانات CS2",
    "RECENTLY VIEWED":"شفتهم مؤخراً",
    "YOUR LAST 8 SKINS":"آخر 8 Skins شفتهم",
    "LOAD MORE SKINS":"حمّل Skins أكثر",
    "All categories":"كل التصنيفات",
    "All weapons":"كل الأسلحة",
    "All rarities":"كل الندرات",
    "Daily rotation":"تبديل يومي",
    "Name A → Z":"الاسم من A لـ Z",
    "Name Z → A":"الاسم من Z لـ A",
    "Price: low to high":"السعر من الأقل للأكثر",
    "Price: high to low":"السعر من الأكثر للأقل",
    "Loading catalogue…":"راه يحمّل الكتالوج…",
    "CS2 SKIN DETAILS":"تفاصيل Skin تاع CS2",
    "INSPECT IN 3D":"عاين بـ 3D",
    "BUY":"اشري",
    "Tradeit affiliate link: purchases open with your AdhemSwag referral.":"لينك الشراكة تاع Tradeit: كي تشري يفتحلك لينك AdhemSwag.",
    "MARKET PRICES":"أسعار السوق",
    "CURRENCY":"العملة",
    "WEAR CONDITION · SELECT A ROW TO VIEW ITS PRICE HISTORY":"حالة الـ Wear · اختار سطر باش تشوف تاريخ السعر",
    "Loading marketplace data…":"راه يحمّل بيانات السوق…",
    "PRICE HISTORY · 30 DAYS":"تاريخ السعر · 30 يوم",
    "Waiting for history data…":"نستناو بيانات تاريخ الأسعار…",
    "Select a skin to load its available daily price history.":"اختار Skin باش يبانلك تاريخ الأسعار اليومي المتوفر.",
    "Support AdhemSwag | Donations":"عاون AdhemSwag | التبرعات",
    "Donate — EU":"تبرّع — أوروبا",
    "Donate — DZ":"تبرّع — الجزائر",
    "Send Skins — CS2":"ابعث Skins — CS2",
    "FACEIT Community & CS2 | AdhemSwag":"كوميونتي FACEIT وCS2 | AdhemSwag",
    "Join the Club":"انضم للنادي",
    "AdhemSwag Organizer Page":"صفحة AdhemSwag كمنظّم",
    "on Faceit":"في FACEIT",
    "Join the Discord":"ادخل لـ Discord",
    "find teammates & matches":"تلقى تيم وماتشات",
    "Configuration | AdhemSwag":"Config | AdhemSwag",
    "Partner Bonuses & Promo Codes | AdhemSwag":"بونيس الشركاء وكودات التخفيض | AdhemSwag",
    "+ 3 MONTHS FREE WITH CODE ADHEMSWAG":"+ 3 شهور هدية بكود ADHEMSWAG",
    "SAVE":"وفّر",
    "JOIN ESEA":"انضم لـ ESEA",
    "FNC Leaderboard & XP Rankings | AdhemSwag":"ترتيب FNC وXP | AdhemSwag",
    "ALL-TIME FNC EARNED":"مجموع FNC اللي ربحتهم",
    "Monthly champions archived permanently — Top 3 across all four rankings.":"أبطال كل شهر يبقاو محفوظين ديما — Top 3 في التصنيفات الأربعة.",
    "Loading champions archive…":"راه يحمّل أرشيف الأبطال…",
    "Loading watch stats…":"راه يحمّل إحصائيات الفرجة…"
  });
  Object.assign(translations.ar, {
    "// KNOWLEDGE BASE":"// مركز المعلومات",
    "FNC POINTS, XP & MISSIONS":"نقاط FNC وXP والمهام",
    "Everything you need to know about FNC Points, XP, missions, earning and redeeming rewards.":"كل ما تحتاج معرفته عن نقاط FNC وXP والمهام وكسب المكافآت واستبدالها.",
    "⚠ TWITCH ONLY — FNC Points are earned from eligible activity on the live Twitch stream. Kick does not earn FNC Points.":"⚠ TWITCH فقط — تُكتسب نقاط FNC من النشاط المؤهل أثناء البث المباشر على Twitch. لا يمنح Kick نقاط FNC.",
    "Earning FNC Points":"كسب نقاط FNC",
    "How do viewers earn points?":"كيف يكسب المشاهدون النقاط؟",
    "FNC Points are":"نقاط FNC",
    "Twitch only":"على Twitch فقط",
    ". Eligible watch rewards count only while watching":". تُحتسب مكافآت المشاهدة المؤهلة فقط أثناء مشاهدة",
    "AdhemSwag’s live Twitch stream":"بث AdhemSwag المباشر على Twitch",
    "1 FNC per eligible minute":"نقطة FNC واحدة لكل دقيقة مؤهلة",
    "for a non-subscriber. Kick and other Twitch channels do not generate watch FNC.":"لغير المشتركين. لا يمنح Kick أو أي قناة Twitch أخرى نقاط مشاهدة FNC.",
    "Do subscribers earn more?":"هل يكسب المشتركون نقاطاً أكثر؟",
    "Yes. Twitch subscribers earn a multiplier based on their subscription tier while watching live:":"نعم. يحصل مشتركو Twitch على مضاعف حسب مستوى الاشتراك أثناء مشاهدة البث:",
    "FNC / MIN":"FNC / دقيقة",
    "Non-sub":"غير مشترك",
    "Base rate: 1 FNC every 1 minute. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.":"المعدل الأساسي: نقطة FNC واحدة كل دقيقة. المضاعفات الفعالة: المستوى 1 ×2 والمستوى 2 ×3 والمستوى 3 ×4.",
    "Do I earn points if the stream is offline?":"هل أكسب نقاطاً عندما يكون البث غير متصل؟",
    "No. FNC Points only accumulate while you're actively watching a":"لا. تتراكم نقاط FNC فقط أثناء مشاهدة",
    "live Twitch":"بث Twitch مباشر",
    "stream.":"بنشاط.",
    "XP System":"نظام XP",
    "How do viewers earn XP?":"كيف يكسب المشاهدون XP؟",
    "XP is earned from eligible watch activity on":"يتم كسب XP من نشاط المشاهدة المؤهل على",
    ". A normal viewer receives the base":". يحصل المشاهد العادي على المعدل الأساسي",
    "1× XP":"XP بمعدل 1×",
    "rate, and subscriber multipliers match the FNC tiers. Kick and other Twitch channels do not generate watch XP.":"وتطابق مضاعفات المشتركين مستويات FNC. لا يمنح Kick أو قنوات Twitch الأخرى XP للمشاهدة.",
    "What are the XP subscriber multipliers?":"ما مضاعفات XP للمشتركين؟",
    "XP RATE":"معدل XP",
    "Base rate: 1 XP. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.":"المعدل الأساسي: 1 XP. المضاعفات الفعالة: المستوى 1 ×2 والمستوى 2 ×3 والمستوى 3 ×4.",
    "Does Kick give XP?":"هل يمنح Kick نقاط XP؟",
    "XP watch progression is Twitch-based. Watching on Kick does not generate XP.":"يعتمد تقدم XP للمشاهدة على Twitch. المشاهدة على Kick لا تمنح XP.",
    "How does the XP system work?":"كيف يعمل نظام XP؟",
    "Your XP is calculated from eligible Twitch watch activity and your verified Twitch subscription tier. The system applies the correct multiplier automatically:":"يتم احتساب XP من نشاط المشاهدة المؤهل على Twitch ومستوى اشتراكك المؤكد. يطبق النظام المضاعف الصحيح تلقائياً:",
    "1× normal, 2× Tier 1, 3× Tier 2, 4× Tier 3":"1× عادي، 2× للمستوى 1، 3× للمستوى 2، 4× للمستوى 3",
    ". XP is used for progression and is separate from your FNC balance.":". تُستخدم XP للتقدم وهي منفصلة عن رصيد FNC.",
    "Daily & Weekly Missions":"المهام اليومية والأسبوعية",
    "What are Daily and Weekly Missions?":"ما المهام اليومية والأسبوعية؟",
    "Missions combine two types of activity on AdhemSwag’s live Twitch stream: verified watch time and qualifying chat participation. Daily missions reset at midnight and weekly missions reset every Monday, using Algeria time. You must join each period before its activity can count.":"تجمع المهام بين نشاطين على بث AdhemSwag المباشر على Twitch: وقت مشاهدة موثّق والمشاركة المؤهلة في الدردشة. تُعاد المهام اليومية عند منتصف الليل والأسبوعية كل يوم اثنين حسب توقيت الجزائر. يجب الانضمام إلى كل فترة قبل احتساب النشاط.",
    "How do I start a mission?":"كيف أبدأ مهمة؟",
    "Connect Twitch and complete your viewer profile. On the":"اربط حساب Twitch وأكمل ملف المشاهد. في صفحة",
    "Missions page":"المهام",
    ", press":"، اضغط على",
    "JOIN DAILY MISSIONS":"الانضمام إلى المهام اليومية",
    "each day and":"كل يوم و",
    "JOIN WEEKLY MISSIONS":"الانضمام إلى المهام الأسبوعية",
    "once each week. Only verified watch time and eligible chat activity after joining count; earlier activity is not added retroactively.":"مرة كل أسبوع. يُحتسب وقت المشاهدة الموثق ونشاط الدردشة المؤهل بعد الانضمام فقط؛ ولا يُضاف النشاط السابق بأثر رجعي.",
    "What counts as a valid chat message?":"ما الرسالة التي تُعد صالحة في الدردشة؟",
    "A message counts only when Twitch verifies it from an eligible, active viewer with a complete profile. Empty messages, known bots, duplicate messages and messages blocked by the existing anti-spam cooldown do not count. The mission uses the same accepted chat activity as the existing chat XP system; it does not award normal chat XP a second time.":"تُحتسب الرسالة فقط عندما يتحقق Twitch من أنها صادرة عن مشاهد نشط ومؤهل وملفه مكتمل. لا تُحتسب الرسائل الفارغة أو الروبوتات المعروفة أو الرسائل المكررة أو الرسائل التي يمنعها تأخير مكافحة الإزعاج. تستخدم المهمة نشاط الدردشة المقبول نفسه في نظام XP الحالي ولا تمنح XP الدردشة العادي مرة ثانية.",
    "Does watching or chatting on Kick count?":"هل تُحتسب المشاهدة أو الدردشة على Kick؟",
    "These missions are Twitch-only. Kick activity and simply visiting the website do not count.":"هذه المهام مخصصة لـTwitch فقط. لا يُحتسب نشاط Kick أو مجرد زيارة الموقع.",
    "How do mission rewards work?":"كيف تعمل مكافآت المهام؟",
    "Each mission shows its own objective and XP/FNC reward. Rewards are credited automatically once per mission and period. Normal watch XP/FNC and normal chat XP remain separate; mission bonuses do not change their rates. Existing global XP/FNC switches and the configured daily FNC cap still apply.":"تعرض كل مهمة هدفها ومكافأة XP/FNC الخاصة بها. تُضاف المكافآت تلقائياً مرة واحدة لكل مهمة وفترة. تبقى مكافآت المشاهدة العادية XP/FNC وXP الدردشة منفصلة؛ ولا تغيّر مكافآت المهام معدلاتها. وتظل مفاتيح XP/FNC العامة والحد اليومي المحدد لـFNC سارية.",
    "What are the current mission goals and rewards?":"ما أهداف ومكافآت المهام الحالية؟",
    "Daily missions":"المهام اليومية",
    "Daily Watch Check-in — 30 verified minutes:":"تسجيل المشاهدة اليومي — 30 دقيقة موثقة:",
    "Daily Watch Streak — 60 verified minutes:":"سلسلة المشاهدة اليومية — 60 دقيقة موثقة:",
    "Chat Regular — 5 qualifying chat messages:":"مشارك الدردشة — 5 رسائل مؤهلة:",
    "Weekly missions":"المهام الأسبوعية",
    "Weekly Regular — watch on 3 different days:":"المشاهد الأسبوعي — المشاهدة في 3 أيام مختلفة:",
    "Weekly Watch Goal — 300 verified minutes (5 hours):":"هدف المشاهدة الأسبوعي — 300 دقيقة موثقة (5 ساعات):",
    "Community Voice — 30 qualifying chat messages:":"صوت المجتمع — 30 رسالة دردشة مؤهلة:",
    "Chat objectives use only Twitch chat activity accepted by the existing anti-spam and active-viewer checks. Check the":"تستخدم أهداف الدردشة نشاط Twitch المقبول وفق فحوصات مكافحة الإزعاج والمشاهد النشط. تحقق من صفحة",
    "for your live progress.":"لمتابعة تقدمك المباشر.",
    "Where can I check my mission progress?":"أين يمكنني متابعة تقدمي في المهام؟",
    "Open the":"افتح صفحة",
    "or view the Missions Progress section on your viewer profile. Public viewer profiles show current progress without exposing private account information.":"أو اعرض قسم تقدم المهام في ملف المشاهد. تعرض الملفات العامة التقدم الحالي دون كشف المعلومات الخاصة.",
    "Do missions change the normal FNC and XP rates?":"هل تغيّر المهام معدلات FNC وXP العادية؟",
    "No. Normal watch rewards, chat XP and subscriber multipliers stay separate. Mission bonuses are additional rewards and do not change the standard earning rates.":"لا. تبقى مكافآت المشاهدة العادية وXP الدردشة ومضاعفات المشتركين منفصلة. مكافآت المهام إضافية ولا تغيّر معدلات الكسب الأساسية.",
    "Where can I check my FNC balance and rewards?":"أين أتحقق من رصيد FNC والمكافآت؟",
    "Your FNC balance is shown in your profile. Visit the":"يظهر رصيد FNC في ملفك الشخصي. تفضل بزيارة",
    "Store":"المتجر",
    "to browse available rewards and their current costs.":"لاستعراض المكافآت المتاحة وتكلفتها الحالية.",
    "Redemption Rules":"قواعد الاستبدال",
    "Can I use multiple accounts?":"هل يمكنني استخدام عدة حسابات؟",
    "No, multi-accounting to farm extra points is":"لا، استخدام عدة حسابات لجمع نقاط إضافية أمر",
    "not allowed":"غير مسموح",
    "and may result in disqualification.":"وقد يؤدي إلى الاستبعاد.",
    "Do I need to be active in chat?":"هل يجب أن أكون نشطاً في الدردشة؟",
    "Yes — you need to actually":"نعم — يجب عليك فعلياً",
    "type in chat":"الكتابة في الدردشة",
    "during the stream, not just have the tab open. Passive viewing, muted tabs, or bots don't count toward points.":"أثناء البث، وليس مجرد إبقاء علامة التبويب مفتوحة. لا تُحتسب المشاهدة السلبية أو علامات التبويب الصامتة أو الروبوتات ضمن النقاط.",
    "Can I transfer or sell my points?":"هل يمكنني تحويل نقاطي أو بيعها؟",
    "No, FNC Points are":"لا، نقاط FNC",
    "non-transferable":"غير قابلة للتحويل",
    "between accounts and have no cash value.":"بين الحسابات وليس لها قيمة نقدية.",
    "How long does delivery take?":"كم يستغرق التسليم؟",
    "Redeemed rewards are delivered within":"يتم تسليم المكافآت المستبدلة خلال",
    "1 week":"أسبوع واحد",
    "of your order.":"من طلبك.",
    "My reward hasn't arrived after a week — what do I do?":"لم تصل مكافأتي بعد أسبوع، ماذا أفعل؟",
    "Reach out on Discord with your order details and it'll be sorted out as soon as possible.":"تواصل عبر Discord مع تفاصيل طلبك وسيتم حل المشكلة في أقرب وقت.",
    "What should I check before redeeming a skin?":"ما الذي يجب التحقق منه قبل استبدال سكن؟",
    "Keep your viewer profile complete and, if the skin requires Steam delivery, provide a valid":"أكمل ملف المشاهد، وإذا كان السكن يتطلب تسليماً عبر Steam، فقدم رابطاً صالحاً لـ",
    "Steam Trade Link":"رابط تبادل Steam",
    "in the Store form. Not every reward needs one. The":"في نموذج المتجر. ليست كل المكافآت بحاجة إليه. توضح صفحة",
    "explains any required information before you redeem.":"المتطلبات قبل الاستبدال.",
    "Are my FNC deducted if a redemption is rejected?":"هل تُخصم نقاط FNC إذا رُفض طلب الاستبدال؟",
    "Your FNC are deducted only after the server accepts the redemption. If an order looks wrong, refresh your balance and contact":"لا تُخصم نقاط FNC إلا بعد قبول الخادم لطلب الاستبدال. إذا بدا الطلب غير صحيح، حدّث رصيدك وتواصل مع",
    "Discord support":"دعم Discord",
    "with the order details.":"مع تفاصيل الطلب.",
    "Head to the SWAG STORE linked on the site to browse and redeem rewards with your FNC Points balance.":"انتقل إلى SWAG STORE عبر الموقع لاستعراض المكافآت واستبدالها باستخدام رصيد نقاط FNC.",
    "Still need help? Join the":"هل ما زلت بحاجة إلى مساعدة؟ انضم إلى",
    "Discord":"Discord",
    "© 2026 AdhemSwag.com — All Rights Reserved":"© 2026 AdhemSwag.com — جميع الحقوق محفوظة",
    "Collaboration:":"للتواصل:"
  });

  // Additional page labels found during the site-wide EN/FR/AR audit.
  Object.assign(translations.fr, {
    'WATCH TIME · ALL TIME':'TEMPS DE VISIONNAGE · TOTAL',
    'DAILY & WEEKLY':'QUOTIDIEN & HEBDOMADAIRE',
    'COUNTER-STRIKE 2 · SKIN EXPLORER':'COUNTER-STRIKE 2 · EXPLORATEUR DE SKINS',
    'All categories':'Toutes les catégories',
    'All weapons':'Toutes les armes',
    'Pistols':'Pistolets',
    'Rifles':'Fusils',
    'SMGs':'Mitraillettes',
    'Shotguns':'Fusils à pompe',
    'Machine guns':'Mitrailleuses',
    'Knives':'Couteaux',
    'Gloves':'Gants',
    'Agents':'Agents',
    'Stickers':'Autocollants',
    'Collections':'Collections',
    'Cases':'Caisses',
    'All rarities':'Toutes les raretés',
    'StatTrak only':'StatTrak uniquement',
    'Non-StatTrak':'Sans StatTrak',
    'Daily rotation':'Rotation quotidienne',
    'Name A → Z':'Nom A → Z',
    'Name Z → A':'Nom Z → A',
    'Loading catalogue…':'Chargement du catalogue…',
    'Loading CS2 skins…':'Chargement des skins CS2…',
    'Checking your Twitch-linked profile…':'Vérification de votre profil Twitch…',
    'Join daily missions after the midnight reset. Only activity after joining counts.':'Rejoignez les missions quotidiennes après la réinitialisation de minuit. Seule l’activité effectuée après votre inscription est comptabilisée.',
    'Join weekly missions once per week. Progress resets every Monday, using Algeria time.':'Rejoignez les missions hebdomadaires une fois par semaine. La progression est réinitialisée chaque lundi, selon l’heure algérienne.',
    'Read the Missions FAQ →':'Lire la FAQ des missions →',
    'Where do I redeem my points?':'Où puis-je échanger mes points ?',
    'Steam Trade URL':'Lien d’échange Steam',
    'Where to get Trade URL?':'Où trouver le lien d’échange ?',
    'Discord ID':'Identifiant Discord',
    'Choose recharge amount':'Choisissez le montant de recharge',
    'Choose mobile operator':'Choisissez votre opérateur mobile',
    'Select operator':'Sélectionner un opérateur',
    'Mobile phone number':'Numéro de téléphone mobile',
    'Enter the 10-digit Algerian number. The prefix must match the selected operator.':'Saisissez le numéro algérien à 10 chiffres. Le préfixe doit correspondre à l’opérateur sélectionné.'
  });
  Object.assign(translations.ar, {
    'WATCH TIME · ALL TIME':'إجمالي وقت المشاهدة',
    'DAILY & WEEKLY':'يومي وأسبوعي',
    'COUNTER-STRIKE 2 · SKIN EXPLORER':'COUNTER-STRIKE 2 · مستكشف السكنات',
    'All categories':'كل الفئات',
    'All weapons':'كل الأسلحة',
    'Pistols':'المسدسات',
    'Rifles':'البنادق',
    'SMGs':'الرشاشات الخفيفة',
    'Shotguns':'البنادق الخرطوشية',
    'Machine guns':'الرشاشات',
    'Knives':'السكاكين',
    'Gloves':'القفازات',
    'Agents':'الشخصيات',
    'Stickers':'الملصقات',
    'Collections':'المجموعات',
    'Cases':'الصناديق',
    'All rarities':'كل درجات الندرة',
    'StatTrak only':'StatTrak فقط',
    'Non-StatTrak':'بدون StatTrak',
    'Daily rotation':'التدوير اليومي',
    'Name A → Z':'الاسم A → Z',
    'Name Z → A':'الاسم Z → A',
    'Loading catalogue…':'جارٍ تحميل الكتالوج…',
    'Loading CS2 skins…':'جارٍ تحميل سكنات CS2…',
    'Checking your Twitch-linked profile…':'جارٍ التحقق من ملفك المرتبط بـ Twitch…',
    'Join daily missions after the midnight reset. Only activity after joining counts.':'انضم إلى المهام اليومية بعد إعادة التعيين عند منتصف الليل. يُحتسب النشاط بعد الانضمام فقط.',
    'Join weekly missions once per week. Progress resets every Monday, using Algeria time.':'انضم إلى المهام الأسبوعية مرة واحدة كل أسبوع. يُعاد ضبط التقدم كل يوم اثنين حسب توقيت الجزائر.',
    'Read the Missions FAQ →':'اقرأ الأسئلة الشائعة حول المهام →',
    'Where do I redeem my points?':'أين يمكنني استبدال نقاطي؟',
    'Steam Trade URL':'رابط تبادل Steam',
    'Where to get Trade URL?':'أين أجد رابط التبادل؟',
    'Discord ID':'معرّف Discord',
    'Choose recharge amount':'اختر مبلغ التعبئة',
    'Choose mobile operator':'اختر مشغل الهاتف',
    'Select operator':'اختر المشغل',
    'Mobile phone number':'رقم الهاتف المحمول',
    'Enter the 10-digit Algerian number. The prefix must match the selected operator.':'أدخل رقم الهاتف الجزائري المكوّن من 10 أرقام. يجب أن تتطابق البداية مع المشغل المحدد.'
  });

  // Algerian Darija: extend the existing dictionary without discarding earlier page translations.
  Object.assign(translations.dz, {
    'Home':'الرئيسية','Dashboard':'Dashboard','Profile':'البروفايل','My Profile':'البروفايل تاعي','Settings':'الإعدادات',
    'Donate':'دعم AdhemSwag','Faceit':'FACEIT','FAQ':'FAQ','Admin':'Admin','Login':'دخول','Logout':'خروج',
    'Sign in':'دير login','Sign in with Twitch':'دير login بـ Twitch','Connect Twitch':'اربط Twitch',
    'Connect with Twitch':'اربط حساب Twitch','Back':'رجوع','Back to AdhemSwag':'ارجع لـ AdhemSwag',
    'Save':'حفظ','Cancel':'إلغاء','Close':'غلق','Search':'قلب','Search...':'قلب هنا…',
    'Loading...':'راني نحمل…','Loading':'راني نحمل','Refresh':'عاود حدّث','Submit':'ابعث','Confirm':'أكد',
    'Yes':'إيه','No':'لا','Name':'الاسم','Email':'Email','Password':'كلمة السر','Username':'اسم المستخدم',
    'Level':'Level','Rank':'Rank','Points':'النقاط','XP':'XP','FNC Points':'نقاط FNC',
    'All-time FNC Earned':'مجموع FNC لي ربحتهم','Profile Requirements':'شروط البروفايل',
    'Required Details':'معلومات لازمة','Live Code':'كود اللايف','FNC Progression':'تقدم FNC',
    'Watching Now':'راه يتفرج دروك','Watch • Earn • Redeem':'تفرج • اربح • بدّل',
    'Watch Live':'شوف اللايف','Redeem':'بدّل','Rewards':'الجوائز','History':'السجل','Status':'الحالة',
    'Available':'متوفر','Unavailable':'ماهوش متوفر','Ready to redeem':'تقدر تبدّل دروك',
    'Promotion':'عرض','Active':'نشط','Inactive':'ماهوش نشط','Online':'Online','Offline':'Offline',
    'Required':'لازم','Optional':'اختياري','Profile Active':'البروفايل راهو نشط',
    'Climb the ranks':'طلع في الترتيب','Global Ranking':'الترتيب العام','Player Profile':'بروفايل اللاعب',
    'Trade URL':'رابط Trade','Steam Profile URL':'رابط بروفايل Steam','Language':'اللغة',
    'English':'English','French':'Français','Arabic':'Darija DZ',
    'Browser alerts enabled':'تنبيهات المتصفح مفعّلين','Notifications enabled':'الإشعارات مفعّلين',
    'There are no items to display.':'ما كاين حتى عنصر باش يبان.','No results found':'ما لقينا حتى نتيجة',
    'Copied!':'تنسخ!','Copy':'انسخ','Watch time':'وقت الفرجة','Daily streak':'السلسلة اليومية',
    'Store unlocks at 10 min':'المتجر يتحل بعد 10 دقايق','Points Earned':'النقاط لي ربحتهم',
    'All rights reserved.':'جميع الحقوق محفوظة.','Contact':'تواصل','Community':'المجتمع',
    'Only during live':'غير وقت اللايف','Rewards / Store':'الجوائز / المتجر','Sponsors':'الشركاء',
    'Redemptions':'طلبات التبديل','Viewers':'المشاهدين','Transactions':'العمليات',
    'System':'النظام','FNC Economy':'اقتصاد FNC','Security & Audit':'الأمان والمراقبة',
    'Operations':'العمليات','Stream Control Center':'مركز التحكم في اللايف','ADMIN PANEL':'لوحة Admin',
    'Reward':'الجائزة','Cost':'السعر','Stock':'الستوك','Redeems':'مرات التبديل',
    'FNC Spent':'FNC لي تصرفو','Pending':'يستنى','Sent':'تبعت','Rejected':'مرفوض',
    'Viewer':'المشاهد','Joined':'دخل','Last Seen':'آخر ظهور','Last Activity':'آخر نشاط',
    'Minutes':'الدقائق','Tier':'Tier','Job':'المهمة','Schedule':'البرنامج',
    'Last Run':'آخر تشغيل','Message':'الرسالة','Date':'التاريخ',
    'Partner Bonuses':'عروض الشركاء','Config':'الإعدادات','Menu':'القائمة',
    'Leader board':'الترتيب','FNC STORE':'متجر FNC','TODAY':'اليوم','WEEK':'السيمانة',
    'MONTH':'الشهر','ALL TIME':'كامل الوقت','OFFLINE':'OFFLINE',
    'Follow Twitch':'تابع Twitch','Subscribe Twitch':'اشترك في Twitch',
    'LIVE CODES':'أكواد LIVE','REDEEM CODE':'استعمل الكود','CODE DROP':'كود جديد',
    'Choose your dream skin':'اختار الـ skin لي حابو','CHANGE SKIN / CODE':'بدّل الـ skin / الكود',
    'PROFILE':'البروفايل','SETTINGS':'الإعدادات','DISCONNECT':'قطع الاتصال',
    'MY PROFILE':'البروفايل تاعي','MISSIONS':'المهام','STORE':'المتجر','FACEIT':'FACEIT',
    'FNC POINTS · CURRENT BALANCE':'نقاط FNC · الرصيد الحالي',
    'FNC available to spend in the store right now. Spending FNC lowers this balance.':'هاذو نقاط FNC لي تقدر تصرفهم في المتجر. كي تبدّل جائزة ينقص الرصيد.',
    'Top watchers':'أكثر ناس يتفرجو','Turn watch time into real rewards':'تفرج واربح جوائز حقيقية',
    '▶ Watch Live':'▶ شوف اللايف','JOIN MISSIONS ↗':'شارك في المهام ↗',
    'Your Twitch identity, progression and reward status — all in one place.':'حساب Twitch تاعك، التقدم والجوائز كامل تلقاهم هنا.',
    'CHECKING':'راني نتحقق','PROFILE STATUS':'حالة البروفايل','EDIT PROFILE':'بدّل البروفايل',
    'Your profile status updates automatically.':'حالة البروفايل تتحدّث وحدها.',
    'COMPLETE PROFILE':'كمّل البروفايل','FNC REWARDS':'جوائز FNC',
    'PROFILE REQUIREMENTS':'شروط البروفايل','SAVE CHANGES':'احفظ التغييرات',
    'ACCOUNT SETTINGS':'إعدادات الحساب','ACCOUNT STATUS':'حالة الحساب',
    'Steam Trade Link':'رابط Trade تاع Steam','CANCEL':'إلغاء','REDEEM REWARD':'بدّل الجائزة',
    'EXITLAG CODE — 7 DAYS':'كود EXITLAG — 7 أيام',
    'Get your 7-day access code with automatic delivery after a successful redemption.':'تحصل على كود دخول لمدة 7 أيام، يتبعثلك وحدو كي تنجح عملية التبديل.',
    'CLAIM PROMOTION ↗':'استفد من العرض ↗','REWARDS SYSTEM: STOPPED':'نظام الجوائز: موقف',
    'All categories':'كامل الفئات','All weapons':'كامل الأسلحة','Pistols':'Pistols',
    'Rifles':'Rifles','SMGs':'SMGs','Shotguns':'Shotguns','Machine guns':'Machine guns',
    'Knives':'Knives','Gloves':'Gloves','Agents':'Agents','Stickers':'Stickers',
    'Collections':'Collections','Cases':'Cases','All rarities':'كامل درجات الندرة',
    'StatTrak only':'StatTrak برك','Non-StatTrak':'بلا StatTrak','Daily rotation':'تدوير يومي',
    'Name A → Z':'الاسم A → Z','Name Z → A':'الاسم Z → A',
    'Loading catalogue…':'راني نحمل الكاتالوغ…','Loading CS2 skins…':'راني نحمل CS2 skins…',
    'Checking your Twitch-linked profile…':'راني نتحقق من البروفايل المربوط بـ Twitch…',
    'Choose recharge amount':'اختار مبلغ التعبئة','Choose mobile operator':'اختار المتعامل',
    'Select operator':'اختار المتعامل','Mobile phone number':'رقم الهاتف',
    'Enter the 10-digit Algerian number. The prefix must match the selected operator.':'دخل رقم جزائري فيه 10 أرقام، والبداية لازم توافق المتعامل لي اخترتو.'
    , // DarijaDZ quality pass: short, natural wording for the most-used UI labels.
    'Profile':'البروفايل','My Profile':'البروفايل تاعي','Store':'البوتيك',
    'Login':'دخول','Logout':'خروج','Sign in':'دخول','Sign in with Twitch':'ادخل بـ Twitch',
    'Connect with Twitch':'اربط حساب Twitch','Back':'ارجع','Save':'سجّل','Cancel':'حبس',
    'Close':'سدّ','Search':'قلّب','Search...':'قلّب...','Loading...':'راني نحمل...',
    'Loading':'راني نحمل','Refresh':'عاود حدّث','Submit':'ابعث','Confirm':'أكّد',
    'Username':'Username','Profile Requirements':'واش لازم للبروفايل',
    'Required Details':'معلومات لازم تعمّرهم','FNC Progression':'تقدّم FNC',
    'Watching Now':'راني نشوف دروك','Watch • Earn • Redeem':'WATCH • EARN • REDEEM',
    'Redeem':'بدّل نقاطك','Available':'كاين','Unavailable':'ماكانش',
    'Ready to redeem':'تقدر تبدّل دروك','Active':'خدام','Inactive':'ما راهوش خدام',
    'Required':'لازم','Profile Active':'البروفايل خدام',
    'Climb the ranks':'اطلع فالترتيب','Global Ranking':'الترتيب العالمي',
    'Player Profile':'بروفايل اللاعب','Browser alerts enabled':'تنبيهات المتصفح راهي خدامة',
    'Notifications enabled':'النوتيفيكاسيون راهي خدامة',
    'There are no items to display.':'ما كاين حتى حاجة تبان.',
    'No results found':'ما لقينا والو','Copied!':'تنسخ!','Copy':'انسخ',
    'Watch time':'وقت المشاهدة','Daily streak':'الستريك اليومي',
    'Store unlocks at 10 min':'Store يتحل بعد 10 دقايق',
    'Points Earned':'النقاط اللي ربحتهم','Contact':'تواصل معانا',
    'Community':'الكوميونوتي','Only during live':'وقت اللايف برك',
    'Twitch Only':'Twitch برك','All categories':'كامل الفئات',
    'All weapons':'كامل الأسلحة','All rarities':'كامل درجات الندرة',
    'Daily rotation':'تبديل يومي','Name A → Z':'الاسم A → Z','Name Z → A':'الاسم Z → A',
    'Choose recharge amount':'اختار شحال تحب تعمّر',
    'Mobile phone number':'رقم التيليفون',
    'Enter the 10-digit Algerian number. The prefix must match the selected operator.':'دخل رقم جزائري فيه 10 أرقام، ولازم البداية توافق المتعامل اللي اخترتو.',
    'Get your 7-day access code with automatic delivery after a successful redemption.':'كي تنجح عملية التبديل، كود الدخول تاع 7 أيام يوصلك وحدو.',
    'Only completed, non-blocked viewer profiles are shown. XP and FNC balances are server-protected.':'يبانو غير البروفايلات الكاملة واللي ماهمش محظورين. أرصدة XP وFNC محميين من السيرفر.',
    'Stats load after secure Admin access is verified.':'الإحصائيات يبانوا كي يتأكد الدخول الآمن للـ Admin.',
    'Connect your Twitch account to access your AdhemSwag profile, watch rewards, XP and community features.':'اربط حساب Twitch باش تدخل للبروفايل تاعك وتشوف جوائز المشاهدة وXP وميزات الكوميونوتي.',
    'Everything you need to know about FNC Points, XP, missions, earning and redeeming rewards.':'هنا تلقى كل واش تحتاج تعرف على FNC وXP والتحديات وكيفاش تربح وتبدّل الجوائز.',
    '⚠ TWITCH ONLY — FNC Points are earned from eligible activity on the live Twitch stream. Kick does not earn FNC Points.':'⚠ Twitch برك — تربح FNC من النشاط المؤهّل في اللايف تاع Twitch. Kick ما يعطيش FNC.',
    'Base rate: 1 FNC every 1 minute. Tier 1 ×2, Tier 2 ×3 and Tier 3 ×4 are active.':'المعدل الأساسي: 1 FNC كل دقيقة. Tier 1 ×2 وTier 2 ×3 وTier 3 ×4 خدامين.',
    'Loading top players…':'راني نحمل أفضل اللاعبين…','Loading leaderboard…':'راني نحمل الترتيب…',
    'The competition continues!':'المنافسة مازالها متواصلة!',
    'For more information, join our Discord':'باش تعرف أكثر، ادخل لـ Discord تاعنا',
    'Choose mobile operator':'اختار المتعامل','Select operator':'اختار المتعامل'

    , // Coverage pass: Dashboard, Store, Profile and Missions.
    'SIGN IN WITH TWITCH':'ادخل بـ Twitch',
    '// tracking watch time':'// رانا نتابعو وقت المشاهدة',
    '· earning rewards':'· وتربح الجوائز',
    'Turn watch time':'بدّل وقت المشاهدة',
    'into':'لـ',
    'real rewards':'جوائز حقيقية',
    '// need help':'// تحتاج مساعدة؟',
    'VIEW FULL FAQ':'شوف FAQ كامل',
    '//  TWITCH MISSIONS':'// تحديات Twitch',
    'Join missions. Earn XP + FNC.':'شارك في التحديات واربح XP وFNC.',
    'Complete daily and weekly Twitch watch and chat goals. Join each mission period before you start.':'كمّل أهداف المشاهدة والشات اليومية والأسبوعية في Twitch. لازم تنضم لكل تحدّي قبل ما تبدا.',
    'CHECKING…':'راني نتحقق…',
    'Twitch and Kick are currently offline.':'Twitch وKick ماهمش Live دروك.',
    'STATUS':'الحالة',
    'Follow Kick':'تابع Kick',
    'Subscribe Kick':'اشترك في Kick',
    'FNC / 1 min — viewers':'FNC / دقيقة — المشاهدين',
    'Store access':'الدخول للـ Store',
    '// LIVE CODES':'// أكواد اللايف',
    'CODES':'الأكواد',
    'Redeem private winner codes to receive':'بدّل كود الفوز الخاص باش توصلك',
    'FNC Points.':'نقاط FNC.',
    '// ADHEMSWAG REWARDS':'// جوائز AdhemSwag',
    'Use your FNC Points to redeem available AdhemSwag rewards. Every redemption is checked securely on the server before FNC or stock is changed.':'استعمل نقاط FNC تاعك باش تبدّل الجوائز المتوفرة في AdhemSwag. السيرفر يراجع كل طلب قبل ما تتبدل نقاط FNC ولا الستوك.',
    'FNC Points & XP are not being awarded or spent yet.':'ربح وصرف FNC وXP مازال ما تفعّلوش.',
    'YOUR BALANCE:':'الرصيد تاعك:',
    'VIEWER STATUS:':'حالة المشاهد:',
    'TYPE':'النوع',
    'ALL PRODUCTS':'كامل المنتجات',
    'DIGITAL CODES':'الأكواد الرقمية',
    'TWITCH SUB ONLY':'للمشتركين في Twitch برك',
    'SORT BY':'رتّب حسب',
    'FEATURED':'المميّز',
    'NEWEST':'الجديد',
    'PRICE: LOW TO HIGH':'السعر: من الأقل للأعلى',
    'PRICE: HIGH TO LOW':'السعر: من الأعلى للأقل',
    'LOADING REWARDS…':'راني نحمل الجوائز…',
    'Before you redeem':'قبل ما تبدّل',
    'Keep your profile complete. Skin rewards may require your Steam Trade Link so the admin can process delivery. Your FNC is only deducted after the server accepts the redemption.':'خلي البروفايل تاعك كامل. بعض جوائز الـ Skins تحتاج Steam Trade Link باش الـ Admin يقدر يبعثهالك. نقاط FNC ما يتنحاوش حتى يقبل السيرفر طلب التبديل.',
    'Check My Settings':'شوف Settings تاعي',
    'Enter your Steam Trade Link for this reward. It is saved with the redemption for delivery.':'دخل Steam Trade Link تاعك باش توصلك هذي الجائزة. يتحفظ مع طلب التبديل.',
    'ADMIN PREVIEW • PUBLIC VIEW • VIEWER PROFILE':'معاينة Admin • العرض العام • بروفايل المشاهد',
    'OWNER MODE':'وضع المالك',
    'SHOW OWNER DETAILS':'ورّي معلومات المالك',
    '// Viewer Account':'// حساب المشاهد',
    'Checking…':'راني نتحقق…',
    'PROGRESSION':'التقدّم',
    'FNC PROGRESSION':'تقدّم FNC',
    'ROOKIE':'بادي',
    'LEVEL':'Level',
    'FNC POINTS':'نقاط FNC',
    'WATCH TIME':'وقت المشاهدة',
    '0 STREAMS':'0 لايفات',
    'Watch at least 10 verified active minutes during each consecutive AdhemSwag Twitch broadcast. Earn +25 XP at 3 lives, +50 XP at 5, +100 XP at 10, +250 XP at 20 and +500 XP at 30. Each milestone pays once; badges remain unlocked permanently if your streak resets. Missing a broadcast resets your current streak.':'شوف 10 دقايق على الأقل، ويتحسبو غير الدقايق الموثّقة في كل لايف متتابع تاع AdhemSwag على Twitch. تربح +25 XP بعد 3 لايفات، +50 XP بعد 5، +100 XP بعد 10، +250 XP بعد 20 و+500 XP بعد 30. كل مكافأة تتحسب مرة وحدة، والـ badges يبقاو مفتوحين حتى لو الستريك تاعك تقطع. إذا فوت لايف، الستريك الحالي يرجع للصفر.',
    'CAREER HIGHLIGHTS':'أهم إنجازاتك',
    'HISTORICAL RECORD':'السجل القديم',
    'Your best positions and permanent monthly podium titles across AdhemSwag leaderboards.':'أحسن المراتب والألقاب الشهرية الدائمة اللي جبتهم في Leaderboard تاع AdhemSwag.',
    'HALL OF FAME TITLES':'ألقاب Hall of Fame',
    'No monthly podium titles yet.':'مازال ما ربحت حتى لقب شهري.',
    'Connected / Optional':'مربوط / اختياري',
    'Steam trade URL':'Steam Trade URL',
    'Discord ID':'Discord ID',
    'ADHEMSWAG REWARDS / MISSION CONTROL':'جوائز AdhemSwag / التحكم في التحديات',
    'PLAY YOUR PART.':'شارك معانا.',
    'CLAIM YOUR PROGRESS.':'وثبّت تقدّمك.',
    'Complete daily and weekly missions by watching AdhemSwag’s live Twitch stream. Join each period first. Only verified watch time and eligible live days count toward mission objectives.':'كمّل التحديات اليومية والأسبوعية بمشاهدة لايف AdhemSwag على Twitch. انضم لكل فترة قبل ما تبدا. غير وقت المشاهدة الموثّق وأيام اللايف المؤهّلة يتحسبو في التحديات.',
    'TWITCH VERIFIED':'Twitch موثّق',
    'WATCH + DAYS':'المشاهدة + الأيام',
    'AUTO XP + FNC':'XP + FNC يتحسبو وحدهم',
    'DAILY & WEEKLY':'يومي وأسبوعي',
    'YOUR ACTIVE MISSIONS':'التحديات اللي راك مشارك فيها',
    'Daily: join every day • Weekly: join once each week':'اليومي: انضم كل نهار • الأسبوعي: انضم مرة كل أسبوع',
    '01 / DAILY JOIN':'01 / انضم للتحدّي اليومي',
    'Join daily missions after the midnight reset. Only activity after joining counts.':'انضم للتحديات اليومية بعد تبديل النهار في نص الليل. غير النشاط اللي تديرو من بعد الانضمام هو اللي يتحسب.',
    '02 / WEEKLY JOIN':'02 / انضم للتحدّي الأسبوعي',
    'Join weekly missions once per week. Progress resets every Monday, using Algeria time.':'انضم للتحديات الأسبوعية مرة كل أسبوع. التقدّم يرجع للصفر كل نهار الاثنين حسب توقيت الجزائر.',
    '03 / VERIFIED PROGRESS':'03 / التقدّم الموثّق',
    'Watch minutes and eligible live days are verified by the server. Chat messages are not mission objectives.':'السيرفر هو اللي يتحقق من دقايق المشاهدة وأيام اللايف المؤهّلة. رسائل الشات ماشي من أهداف التحديات.',
    'Mission bonuses are separate from normal watch rewards and normal chat XP. They never change standard earning rates, and the existing global XP/FNC switches and daily FNC cap still apply. These missions count verified watch minutes and eligible live days only. Daily missions reset at midnight; weekly missions reset every Monday, using Algeria time.':'بونيس التحديات منفصل على جوائز المشاهدة العادية وXP تاع الشات. ما يبدّلش معدلات الربح العادية، والـ switches العامة تاع XP/FNC والحد اليومي لـ FNC يبقاو كيف كيف. هاد التحديات تحسب غير دقايق المشاهدة الموثّقة وأيام اللايف المؤهّلة. التحديات اليومية تتعاود في نص الليل، والأسبوعية كل نهار الاثنين بتوقيت الجزائر.',
    'Read the Missions FAQ →':'اقرا FAQ تاع التحديات →'

  });


  // Darija DZ site-wide coverage · Dec 2026
  // Keep platform names and CS2 terminology unchanged; translate the surrounding UI naturally.
  Object.assign(translations.dz, {
    'Home':'الرئيسية','Dashboard':'لوحة التحكم','Profile':'البروفايل','My Profile':'البروفايل تاعي',
    'Settings':'الإعدادات','Donate':'عاون AdhemSwag','Admin':'الأدمن','Login':'دخول','Logout':'خروج',
    'Sign in':'دخول','Sign in with Twitch':'ادخل بـ Twitch','Connect Twitch':'اربط Twitch',
    'Connect with Twitch':'اربط حساب Twitch','Back':'ارجع','Back to AdhemSwag':'ارجع لـ AdhemSwag',
    'Save':'سجّل','Save Changes':'سجّل التغييرات','Cancel':'إلغاء','Close':'سدّ','Search':'قلّب',
    'Search...':'قلّب هنا...','Loading...':'راني نحمل...','Loading':'راني نحمل','Refresh':'عاود حدّث',
    'Submit':'ابعث','Confirm':'أكد','Yes':'إيه','No':'لا','Name':'الاسم','Email':'البريد الإلكتروني',
    'Password':'كلمة السر','Username':'اسم المستخدم','Level':'Level','Rank':'الترتيب','Points':'النقاط',
    'FNC Points':'نقاط FNC','Profile Requirements':'واش لازم للبروفايل','Required Details':'معلومات لازم تعمّرها',
    'Live Code':'كود اللايف','FNC Progression':'تقدّم FNC','Watching Now':'راه يتفرّج دروك',
    'Watch • Earn • Redeem':'تفرّج • اربح • بدّل','Watch Live':'شوف اللايف','Redeem':'بدّل',
    'Rewards':'الجوائز','History':'السجل','Status':'الحالة','Available':'متوفر','Unavailable':'ماهوش متوفر',
    'Ready to redeem':'تقدر تبدّل دروك','Promotion':'عرض','Active':'خدام','Inactive':'ماهوش خدام',
    'Online':'Online','Offline':'Offline','Required':'لازم','Optional':'اختياري',
    'Profile Active':'البروفايل راهو خدام','Climb the ranks':'اطلع في الترتيب',
    'Global Ranking':'الترتيب العام','Player Profile':'بروفايل اللاعب','Trade URL':'رابط Trade',
    'Steam Profile URL':'رابط بروفايل Steam','Language':'اللغة','English':'English','French':'Français',
    'Arabic':'Darija DZ','There are no items to display.':'ما كاين حتى حاجة باش تبان.',
    'No results found':'ما لقينا حتى نتيجة','Copied!':'تنسخ!','Copy':'انسخ','Watch time':'وقت الفرجة',
    'Daily streak':'الستريك اليومي','Points Earned':'النقاط اللي ربحتهم','Contact':'تواصل معانا',
    'Community':'الكوميونتي','Only during live':'وقت اللايف برك','Rewards / Store':'الجوائز / المتجر',
    'Redemptions':'طلبات التبديل','Viewers':'المشاهدين','Transactions':'العمليات',
    'FNC Economy':'اقتصاد FNC','Security & Audit':'الأمان والمراقبة','Operations':'العمليات',
    'Reward':'الجائزة','Cost':'السعر','Stock':'الستوك','Redeems':'مرات التبديل',
    'Pending':'يستنى','Sent':'تبعت','Rejected':'مرفوض','Viewer':'المشاهد','Joined':'دخل',
    'Last Seen':'آخر مرة بان','Last Activity':'آخر نشاط','Minutes':'الدقائق','Job':'المهمة',
    'Schedule':'البرنامج','Last Run':'آخر تشغيل','Message':'الرسالة','Date':'التاريخ',
    'All categories':'كامل التصنيفات','All weapons':'كامل الأسلحة','Pistols':'Pistols',
    'Rifles':'Rifles','SMGs':'SMGs','Shotguns':'Shotguns','Machine guns':'Machine guns',
    'Knives':'Knives','Gloves':'Gloves','Agents':'Agents','Stickers':'Stickers',
    'Collections':'Collections','Cases':'Cases','All rarities':'كامل درجات الندرة',
    'StatTrak only':'StatTrak برك','Non-StatTrak':'بلا StatTrak','Daily rotation':'تبديل يومي',
    'Name A → Z':'الاسم من A حتى Z','Name Z → A':'الاسم من Z حتى A',
    'Price: low to high':'السعر من الأقل للأكثر','Price: high to low':'السعر من الأكثر للأقل',
    'Loading catalogue…':'راني نحمل الكتالوج...','Loading CS2 skins…':'راني نحمل Skins تاع CS2...',
    'Choose recharge amount':'اختار شحال تحب تعمّر','Choose mobile operator':'اختار المتعامل',
    'Select operator':'اختار المتعامل','Mobile phone number':'رقم الهاتف',
    'Enter the 10-digit Algerian number. The prefix must match the selected operator.':'دخل رقم جزائري فيه 10 أرقام، ولازم البداية توافق المتعامل اللي اخترتو.',
    'CS2 COMMUNITY GAME':'لعبة تاع كوميونتي CS2','CS2 BETTING':'توقعات ماتشات CS2',
    'PROFILE ACTIVE REQUIRED':'لازم البروفايل يكون مكمّل','LOCKS AT MATCH START':'التوقعات يتسدّو كي يبدا الماتش',
    'CS2 MATCHES':'ماتشات CS2','CS2 BETTING IS TEMPORARILY CLOSED.':'توقعات CS2 مسدودين مؤقتاً.',
    'UPCOMING':'القادمين','MATCHES':'الماتشات','Loading events…':'راني نحمل الأحداث...',
    'Loading CS2 matches…':'راني نحمل ماتشات CS2...','KNOW BEFORE YOU PLAY':'اقرا قبل ما تشارك',
    'PREDICTIONS':'التوقعات','FAQ':'FAQ','Free CS2 predictions. No FNC stakes, payouts or real-money betting.':'توقعات CS2 مجانية. ما كاين لا رهان بـ FNC، لا دفع جوائز، ولا دراهم حقيقية.',
    'How will CS2 predictions work?':'كيفاش تخدم توقعات CS2؟','Do I need to spend FNC?':'لازم نصرف FNC؟',
    'No. Predictions are free. No FNC will be deducted, wagered, awarded or paid out.':'لا. التوقعات مجانية. ما يتنحّى حتى FNC وما كاين لا رهان ولا جوائز مدفوعة.',
    'Can I change my prediction?':'نقدر نبدّل التوقع تاعي؟','When do predictions close?':'وقتاش يتسدّو التوقعات؟',
    'Who can participate?':'شكون يقدر يشارك؟','How are match results verified?':'كيفاش تتأكد نتيجة الماتش؟',
    'What happens if a match is postponed or cancelled?':'واش يصرا إذا تأجل الماتش ولا تلغى؟',
    'Will predictions award rewards?':'التوقعات يعطيو جوائز؟','When will the feature open?':'وقتاش تتفتح هذي الميزة؟',
    'COMING BACK SOON':'راجعين قريب','Temporarily unavailable':'ماهيش متوفرة مؤقتاً',
    'PICK. COMPETE.':'توقّع ونافس.','EARN.':'واربح.','Predict CS2 matches, climb the rankings and earn FNC rewards.':'توقّع نتائج ماتشات CS2، اطلع في الترتيب واربح جوائز FNC.',
    '● EVENT OPEN':'● الحدث مفتوح','CS2 EVENT':'حدث CS2','EVENT TIER':'مستوى الحدث',
    'ALL CS2 EVENTS':'كامل أحداث CS2','YOUR PICKS':'التوقعات تاعك','MATCH SCORING':'نقاط التوقعات',
    'CS2 Tournament':'بطولة CS2','Set the exact score · save all predictions together':'حط النتيجة بالضبط · واحفظ التوقعات كامل مع بعض',
    'EVENT SCHEDULE':'برنامج الحدث','SELECT EVENT':'اختار الحدث',
    'Loading event and your saved picks…':'راني نحمل الحدث والتوقعات اللي حفظتهم...',
    '0 predictions ready':'مازال 0 توقعات واجدين','Change your scores until each match starts. All changes are saved together.':'تقدر تبدّل النتائج حتى يبدا كل ماتش. التغييرات كامل يتحفظو مع بعض.',
    'SAVE MY PICKS':'احفظ التوقعات تاعي','Playoff':'الأدوار الإقصائية','Bracket':'جدول المواجهات',
    'Road to the trophy':'الطريق للكأس','Pick’em':'التوقعات','Live Leaderboard':'الترتيب المباشر',
    'One ranking · All event participants · Automatic FNC rewards':'ترتيب واحد · كامل المشاركين في الحدث · جوائز FNC أوتوماتيكياً',
    'LIVE RANKING':'الترتيب المباشر','Loading event ranking…':'راني نحمل ترتيب الحدث...',
    'Rules, scoring and rewards':'القوانين، حساب النقاط والجوائز','How it works':'كيفاش تخدم',
    'Fair-play rules':'قوانين اللعب النظيف','SIGN IN WITH TWITCH':'ادخل بـ Twitch',
    'Sign in with your Twitch account to participate.':'ادخل بحساب Twitch تاعك باش تشارك.',
    'We could not verify your profile right now.':'ما قدرناش نتحققو من البروفايل تاعك دروك.',
    'Your Twitch account is not linked to this AdhemSwag profile.':'حساب Twitch تاعك ما راهوش مربوط بهذا البروفايل تاع AdhemSwag.',
    'Complete your AdhemSwag profile to play.':'كمّل البروفايل تاع AdhemSwag باش تلعب.',
    'OPEN MY PROFILE':'افتح البروفايل تاعي','EXACT SCORE':'النتيجة بالضبط',
    'WINNER ONLY':'الفائز برك','WRONG PICK':'توقع غالط','THE RACE STARTS HERE':'المنافسة تبدا من هنا',
    'Complete your profile and submit your predictions to join this event leaderboard.':'كمّل البروفايل وابعث التوقعات تاعك باش تدخل لترتيب هذا الحدث.',
    'Current leaderboard · Top 10':'الترتيب الحالي · Top 10','Tournament history · Top 10 winners':'تاريخ البطولات · الفائزين Top 10',
    'Completed tournaments, final rankings and FNC payout status.':'البطولات اللي كملو، الترتيب النهائي وحالة توزيع FNC.',
    'MINIGAMES ADMIN':'أدمن الألعاب','/ MINIGAMES ADMIN':'/ أدمن الألعاب',
    'PUBLIC BETTING':'التوقعات للناس','CONTROL':'التحكم','Checking secure Admin access…':'راني نتحقق من دخول الأدمن بأمان...',
    'Create event':'صايب حدث','Event title':'اسم الحدث','Slug':'الرابط المختصر','Status':'الحالة',
    'Draft · hidden from viewers':'مسودة · ما تبانش للمشاهدين','Start time (Algeria)':'وقت البداية (الجزائر)',
    'End time (Algeria)':'وقت النهاية (الجزائر)','CREATE EVENT':'صايب الحدث','Add match':'زيد ماتش',
    'Event':'الحدث','Match label':'اسم الماتش','Team A':'الفريق A','Team B':'الفريق B',
    'Team A logo URL':'رابط شعار الفريق A','Team B logo URL':'رابط شعار الفريق B',
    'Match start (Algeria)':'بداية الماتش (الجزائر)','Lock time (Algeria)':'وقت غلق التوقعات (الجزائر)',
    'Display order':'ترتيب العرض','ADD MATCH':'زيد الماتش','DISCOVER CS2 TOURNAMENTS':'قلّب على بطولات CS2',
    'PandaScore · tournament discovery':'PandaScore · البحث على البطولات','PandaScore tournament':'بطولة PandaScore',
    'Run discovery first':'دير البحث الأول','INSPECT SELECTED TOURNAMENT':'راجع البطولة المختارة',
    'IMPORT FUTURE MATCHES TO DRAFT':'دخل الماتشات الجاية كمسودات','Manage events & matches':'سيّر الأحداث والماتشات',
    'EVENTS':'الأحداث','Selected event':'الحدث المختار','Loading events…':'راني نحمل الأحداث...',
    'Player statistics · live':'إحصائيات اللاعبين · مباشر','REFRESH STATS':'حدّث الإحصائيات',
    'REGISTERED PLAYERS':'اللاعبين المسجلين','ELIGIBLE PROFILES':'البروفايلات المؤهلة',
    'UNIQUE BETTORS':'المشاركين المختلفين','TOTAL PREDICTIONS':'مجموع التوقعات',
    'COMPLETED MATCHES':'الماتشات اللي كملو','SETTLED / PAID':'تصفّاو / تخلصو',
    'Top players':'أحسن اللاعبين','Loading player statistics…':'راني نحمل إحصائيات اللاعبين...',
    'Result entry':'إدخال النتيجة','Team A score':'نتيجة الفريق A','Team B score':'نتيجة الفريق B',
    'SAVE OFFICIAL RESULT':'احفظ النتيجة الرسمية','Admin audit trail':'سجل نشاط الأدمن',
    'Loading audit history…':'راني نحمل سجل النشاط...','Preview results':'نتائج المعاينة',
    'WINNER':'الفائز','STAKE':'المبلغ المحطوط','POOL SHARE':'حصة الصندوق','TOTAL PAYOUT':'المجموع المدفوع',
    'No events':'ما كاين حتى حدث','Create an event first.':'صايب حدث الأول.',
    'Tournament Manager · overview':'تسيير البطولات · نظرة عامة','Loading tournaments…':'راني نحمل البطولات...',
    'Tournament administration':'تسيير البطولة','CREATE TOURNAMENT':'صايب بطولة','Tournament name':'اسم البطولة',
    'URL slug':'الرابط المختصر','Major':'Major','Premier':'Premier','Mid':'متوسطة','Small':'صغيرة',
    'Organizer':'المنظّم','Start date':'تاريخ البداية','End date':'تاريخ النهاية','Description':'الوصف',
    'ARCHIVE TOURNAMENT':'أرشف البطولة','Select tournament':'اختار البطولة',
    'ARCHIVE SELECTED TOURNAMENT':'أرشف البطولة المختارة',
    'TOP 10 FNC REWARDS':'جوائز FNC تاع Top 10','SAVE TOP 10 REWARDS':'احفظ جوائز Top 10',
    'Configure rank 1–10. Saving never triggers a payout.':'حدّد المراتب من 1 حتى 10. الحفظ ما يبعث حتى جائزة.',
    'EDIT UPCOMING MATCH':'بدّل الماتش الجاي','Prediction lock':'غلق التوقعات','Points':'النقاط',
    'OFFICIAL TEAM LOGO LOOKUP':'قلّب على الشعار الرسمي للفريق','Team name to search':'اسم الفريق اللي تحوس عليه',
    'Apply logo to':'طبّق الشعار على','FIND OFFICIAL LOGO':'قلّب على الشعار الرسمي',
    'Pick’em Test Center':'مركز تجربة Pick’em','Simulate hypothetical picks locally. No predictions, results or FNC are changed.':'جرّب توقعات افتراضية هنا. ما يتبدّل حتى توقع حقيقي ولا نتيجة ولا FNC.',
    'RUN SIMULATION':'شغّل التجربة','AUTO MODE':'الوضع الأوتوماتيكي',
    'Everything is handled automatically.':'كلش يتسيّر وحدو.','Participation & match activity':'المشاركة ونشاط الماتشات',
    'Automatic statistics for the active tournament.':'إحصائيات أوتوماتيكية للبطولة النشطة.',
    'Loading match activity…':'راني نحمل نشاط الماتشات...','Loading current Major…':'راني نحمل Major الحالي...',
    'Loading leaderboard…':'راني نحمل الترتيب...','Loading tournament history…':'راني نحمل تاريخ البطولات...',
    'MAIN ADMIN DASHBOARD ↗':'لوحة الأدمن الرئيسية ↗','CS2 PICK’EM MANAGER':'تسيير Pick’em تاع CS2',
    'PUBLIC PICK’EM ↗':'Pick’em للناس ↗','QUICK LINKS':'روابط سريعة',
    'REWARDS / STORE / VIEWERS':'الجوائز / المتجر / المشاهدين','SYSTEM & OPERATIONS':'النظام والعمليات',
    'SECURE ADMIN AREA':'منطقة أدمن محمية','CS2 PICK’EM ADMIN':'أدمن Pick’em تاع CS2',
    'MAIN ADMIN':'الأدمن الرئيسي','VIEW PICK’EM':'شوف Pick’em','PICK’EM':'PICK’EM',
    'ADMIN':'الأدمن','Checking admin access…':'راني نتحقق من صلاحيات الأدمن...',
    'FIND CS2 TOURNAMENTS':'قلّب على بطولات CS2','Waiting for admin action.':'نستنى في أمر من الأدمن.',
    'PICK’EM DRAFT QUEUE':'قائمة مسودات Pick’em','Loading saved drafts…':'راني نحمل المسودات المحفوظة...',
    'LINK TO AN ADHEMSWAG TOURNAMENT':'اربط ببطولة AdhemSwag','Pick’em tournament':'بطولة Pick’em',
    'Inspect a PandaScore tournament first.':'راجع بطولة PandaScore الأول.',
    'CONFIRM MATCH LINKS':'أكد روابط الماتشات','No provider IDs have been linked.':'مازال ما تربط حتى ID تاع مزوّد البيانات.',
    'Automatic official logo check will run after Admin access is verified.':'البحث الأوتوماتيكي على الشعار الرسمي يبدا كي نتأكدو من صلاحيات الأدمن.',
    'Select a match in the Test Center above.':'اختار ماتش من مركز التجربة اللي فوق.',
    'SAVE MATCH CHANGES':'احفظ تغييرات الماتش','Choose a tournament and match to run a safe simulation.':'اختار بطولة وماتش باش تدير تجربة آمنة.',
    'Tournament history · Top 10 winners':'تاريخ البطولات · الفائزين Top 10',
    'FNC payouts and refunds remain zero until a separately approved settlement is implemented.':'توزيع FNC والاسترجاع يبقاو صفر حتى تتفعّل تسوية بموافقة منفصلة.'
  });

  // Explicit Darija labels for the six shared sidebar groups.
  Object.assign(translations.dz || (translations.dz = {}), {
    'GENERAL':'عام',
    'REWARDS':'المكافآت',
    'MINIGAMES':'ألعاب مصغّرة',
    'CS2':'CS2',
    'COMMUNITY':'المجتمع',
    'SOCIAL':'التواصل'
  });
  const labels = { dz: 'DZ', en: 'EN', fr: 'FR' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function getLang() {
    try { const v = localStorage.getItem(KEY); return ['en','dz','fr'].includes(v) ? v : 'en'; }
    catch (_) { return 'en'; }
  }
  const textNodeState = new WeakMap();
  function translateTextNode(node, lang) {
    if (!node || !node.parentElement || node.parentElement.closest('script,style,textarea,[data-no-translate],#adhemswag-language-switcher')) return;
    const raw = node.nodeValue;
    if (!raw.trim()) return;
    const previous = textNodeState.get(node);
    const originalRaw = !previous || raw !== previous.rendered ? raw : previous.original;
    const original = originalRaw.trim();
    const translated = lang === 'en' ? original : ((translations[lang] || {})[original] || original);
    const lead = originalRaw.match(/^\\s*/)?.[0] || '';
    const tail = originalRaw.match(/\\s*$/)?.[0] || '';
    const rendered = lead + translated + tail;
    textNodeState.set(node, { original: originalRaw, rendered });
    if (raw !== rendered) node.nodeValue = rendered;
  }
  function translateAttributes(root, lang) {
    const attrs = ['placeholder','title','aria-label','value'];
    const els = [root, ...(root.querySelectorAll ? root.querySelectorAll('*') : [])].filter(Boolean);
    for (const el of els) {
      if (el.id === 'adhemswag-language-switcher' || el.closest?.('#adhemswag-language-switcher')) continue;
      for (const attr of attrs) {
        if (!el.hasAttribute?.(attr)) continue;
        const suffix = attr.replace(/[^a-z0-9]/gi, '');
        const key = 'adhemOrig' + suffix;
        const renderedKey = 'adhemRendered' + suffix;
        const current = el.getAttribute(attr);
        if (!(key in el.dataset) || current !== el.dataset[renderedKey]) el.dataset[key] = current;
        const orig = el.dataset[key];
        const translated = lang === 'en' ? orig : ((translations[lang] || {})[orig] || orig);
        if (current !== translated) el.setAttribute(attr, translated);
        el.dataset[renderedKey] = translated;
      }
    }
  }
  function apply(lang) {
    if (!['en','dz','fr'].includes(lang)) lang = 'en';
    document.documentElement.lang = lang === 'dz' ? 'ar-DZ' : lang;
    document.documentElement.dir = lang === 'dz' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('adhem-lang-dz', lang === 'dz');
    document.body?.classList.toggle('adhem-lang-dz', lang === 'dz');
    const titleEl = document.querySelector('title');
    if (titleEl) {
      if (!titleEl.dataset.adhemOrigTitle) titleEl.dataset.adhemOrigTitle = titleEl.textContent;
      const originalTitle = titleEl.dataset.adhemOrigTitle;
      titleEl.textContent = lang === 'en' ? originalTitle : ((translations[lang] || {})[originalTitle] || originalTitle);
    }
    ensureDarijaInterfaceStyles();
    applySidebarDirection(lang);
    applyAdDirection(lang);
    const walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node, lang);
    translateAttributes(document.body || document.documentElement, lang);
    const select = document.querySelector('#adhemswag-language-switcher select');
    if (select) select.value = lang;
    try { localStorage.setItem(KEY, lang); } catch (_) {}
  }
  function ensureDarijaInterfaceStyles() {
    if (document.getElementById('adhem-dz-interface-styles')) return;
    const style = document.createElement('style');
    style.id = 'adhem-dz-interface-styles';
    style.textContent = `
      html.adhem-lang-dz { direction: rtl !important; overflow-y: scroll !important; }
      html.adhem-lang-dz body { direction: rtl !important; }
      html.adhem-lang-dz, html.adhem-lang-dz body { scrollbar-gutter: stable; }
      html.adhem-lang-dz { writing-mode: horizontal-tb; }
      html.adhem-lang-dz body { min-height: 100vh; }
      html.adhem-lang-dz .adhem-topbar,
      html.adhem-lang-dz header,
      html.adhem-lang-dz footer,
      html.adhem-lang-dz .footer-inner,
      html.adhem-lang-dz .footer-copy { direction: rtl; }
      html.adhem-lang-dz [role="alert"],
      html.adhem-lang-dz [aria-live],
      html.adhem-lang-dz .toast,
      html.adhem-lang-dz .toast-container,
      html.adhem-lang-dz .notification,
      html.adhem-lang-dz .notification-container,
      html.adhem-lang-dz .flash-message,
      html.adhem-lang-dz .alert,
      html.adhem-lang-dz .status-message { direction: rtl !important; text-align: right !important; }
      html.adhem-lang-dz [role="dialog"],
      html.adhem-lang-dz .modal,
      html.adhem-lang-dz .modal-content,
      html.adhem-lang-dz .dropdown-menu,
      html.adhem-lang-dz .popover,
      html.adhem-lang-dz .context-menu { direction: rtl; text-align: right; }
      html.adhem-lang-dz table { direction: rtl; }
      html.adhem-lang-dz th,
      html.adhem-lang-dz td { text-align: right; }
      html.adhem-lang-dz input:not([type="email"]):not([type="url"]):not([type="tel"]):not([type="number"]):not([type="password"]),
      html.adhem-lang-dz textarea,
      html.adhem-lang-dz select { direction: rtl; text-align: right; }
      html.adhem-lang-dz input[type="email"],
      html.adhem-lang-dz input[type="url"],
      html.adhem-lang-dz input[type="tel"],
      html.adhem-lang-dz input[type="number"],
      html.adhem-lang-dz input[type="password"],
      html.adhem-lang-dz code,
      html.adhem-lang-dz pre,
      html.adhem-lang-dz .mono,
      html.adhem-lang-dz .monospace { direction: ltr; text-align: left; }
      html.adhem-lang-dz .mobile-bottom-nav { direction: rtl !important; }
      /* Arabic/Darija typography: use a reliable Arabic-capable system font. */
      html.adhem-lang-dz body, html.adhem-lang-dz body :where(button,input,select,textarea),
      html.adhem-lang-dz :where(h1,h2,h3,h4,h5,h6,p,li,label,small,strong,summary) {
        font-family: Tahoma, Arial, sans-serif !important;
      }
      html.adhem-lang-dz body { line-height: 1.8 !important; }
      html.adhem-lang-dz :where(main,.main,.page,.page-content,.content,.dashboard-content,.admin-main,.panel,.card,.section,.section-card) { direction: rtl; text-align: right; }
      html.adhem-lang-dz :where(.sidebar,.admin-nav,.mobile-fallback-drawer) { direction: rtl !important; text-align: right !important; }
      html.adhem-lang-dz :where(.sidebar-link,.admin-nav .nav-btn,.sidebar-group,.sidebar-group .sidebar-link) { direction: rtl !important; text-align: right !important; justify-content: flex-start !important; }
      html.adhem-lang-dz :where(.sidebar-link,.admin-nav .nav-btn) svg, html.adhem-lang-dz :where(.sidebar-link,.admin-nav .nav-btn) img { flex: 0 0 auto; }
      html.adhem-lang-dz :where(.adhem-topbar,.site-header,.main-header,.missions-site-header) { direction: rtl !important; text-align: right !important; }
      html.adhem-lang-dz :where(.adhem-topbar,.site-header,.main-header) > * { min-width: 0; }
      html.adhem-lang-dz :where(footer,.site-footer,.footer-inner,.footer-copy,.footer-links) { direction: rtl !important; text-align: right !important; }
      html.adhem-lang-dz :where(footer,.site-footer) a { text-align: right; }
      html.adhem-lang-dz :where(footer,.site-footer) .footer-socials, html.adhem-lang-dz :where(footer,.site-footer) .social-links { direction: ltr !important; }
      html.adhem-lang-dz :where(form,.form-row,.form-group,.field,.field-row) { direction: rtl; }
      html.adhem-lang-dz :where(label,.form-label) { display: block; text-align: right !important; }
      html.adhem-lang-dz :where(.grid,.cards-grid,.stats-grid,.dashboard-grid) { direction: rtl; }
      html.adhem-lang-dz :where(th,td) { text-align: right !important; }
      html.adhem-lang-dz :where(code,pre,.mono,.monospace,.price,.amount,.numeric,[data-numeric]) { direction: ltr !important; unicode-bidi: isolate; text-align: left; }
      html.adhem-lang-dz :where(input[type=email],input[type=url],input[type=tel],input[type=number],input[type=password]) { direction: ltr !important; text-align: left !important; }
      @media (min-width:701px) { html.adhem-lang-dz #adhemswag-sponsor-rotation { left:14px !important; right:auto !important; } }
      @media (max-width:700px) { html.adhem-lang-dz footer .footer-inner { flex-direction:column !important; align-items:flex-end !important; text-align:right !important; } html.adhem-lang-dz .adhem-topbar { flex-wrap:wrap !important; gap:8px !important; } html.adhem-lang-dz #adhemswag-sponsor-rotation { display:none !important; } }
    `;
    (document.head || document.documentElement).appendChild(style);
  }
  function applySidebarDirection(lang) {
    const rtl = lang === 'dz';
    const mobile = window.matchMedia && window.matchMedia('(max-width:700px)').matches;
    const tabletAdminDrawer = window.matchMedia && window.matchMedia('(max-width:900px)').matches;
    document.querySelectorAll('.sidebar, .admin-nav, .mobile-fallback-drawer').forEach(el => {
      el.style.setProperty('left', rtl ? 'auto' : '0', 'important');
      el.style.setProperty('right', rtl ? '0' : 'auto', 'important');
      el.style.setProperty('border-right', rtl ? '0' : '1px solid rgba(17,217,247,.32)', 'important');
      el.style.setProperty('border-left', rtl ? '1px solid rgba(17,217,247,.32)' : '0', 'important');
      if (mobile || (el.classList.contains('admin-nav') && tabletAdminDrawer)) {
        const open = el.classList.contains('mobile-open');
        el.style.setProperty('transform', open ? 'translate3d(0,0,0)' : (rtl ? 'translate3d(110%,0,0)' : 'translate3d(-110%,0,0)'), 'important');
      } else {
        el.style.removeProperty('transform');
      }
    });
    document.querySelectorAll('.mobile-drawer-close').forEach(el => {
      if (rtl) { el.style.setProperty('right', 'auto', 'important'); el.style.setProperty('left', '13px', 'important'); }
      else { el.style.removeProperty('left'); el.style.removeProperty('right'); }
    });

    // Do not add a second 285px gutter here: page layouts already reserve their own sidebar space.
    // A duplicate forced margin caused a large empty strip on some page templates.
  }
  let sponsorPositionObserver = null;
  function applyAdDirection(lang) {
    const rtl = lang === 'dz';
    const placeSponsor = () => {
      const sponsor = document.getElementById('adhemswag-sponsor-rotation');
      if (!sponsor) return false;
      const mobile = window.matchMedia('(max-width:700px)').matches;
      const desired = {
        position: 'fixed',
        left: rtl ? (mobile ? '8px' : '14px') : 'auto',
        right: rtl ? 'auto' : (mobile ? '8px' : '14px')
      };
      for (const [property, value] of Object.entries(desired)) {
        if (sponsor.style.getPropertyValue(property) !== value ||
            sponsor.style.getPropertyPriority(property) !== 'important') {
          sponsor.style.setProperty(property, value, 'important');
        }
      }
      return true;
    };
    placeSponsor();
    // The sponsor is created asynchronously after its campaign request. Keep its
    // physical edge synchronized even if another script rewrites its inline styles.
    if (!sponsorPositionObserver && document.body) {
      sponsorPositionObserver = new MutationObserver(records => {
        const changedSponsor = records.some(record =>
          record.target?.id === 'adhemswag-sponsor-rotation' ||
          [...(record.addedNodes || [])].some(node =>
            node.nodeType === 1 && (node.id === 'adhemswag-sponsor-rotation' || node.querySelector?.('#adhemswag-sponsor-rotation'))
          )
        );
        if (changedSponsor) placeSponsor();
      });
      sponsorPositionObserver.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['style']});
    }
  }
  function addSelector() {
    if (document.getElementById('adhemswag-language-switcher')) return;
    const wrap = document.createElement('div');
    wrap.id = 'adhemswag-language-switcher';
    wrap.setAttribute('data-no-translate','');
    wrap.innerHTML = '<label for="adhem-language-select" class="adhem-language-label">LANG</label><select id="adhem-language-select" aria-label="Choose language"><option value="en">EN</option><option value="dz">DZ</option><option value="fr">FR</option></select>';
    const style = document.createElement('style');
    style.textContent = '#adhemswag-language-switcher{position:fixed;top:12px;right:14px;z-index:2147483005;display:flex;align-items:center;gap:5px;padding:5px 7px;background:rgba(5,10,14,.94);border:1px solid rgba(17,217,247,.42);border-radius:9px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:700 10px/1.2 Inter,Arial,sans-serif;color:#11d9f7;backdrop-filter:blur(12px)}#adhemswag-language-switcher .adhem-language-label{font:700 9px/1 JetBrains Mono,monospace;letter-spacing:.08em;color:#8ca4ac}#adhemswag-language-switcher select{appearance:auto;min-width:47px;padding:5px 4px;background:#0b151b;color:#e9fbff;border:1px solid rgba(17,217,247,.25);border-radius:5px;font:700 11px Inter,Arial,sans-serif;cursor:pointer;outline:none}#adhemswag-language-switcher select:focus{border-color:#11d9f7;box-shadow:0 0 0 2px rgba(17,217,247,.15)}html.adhem-lang-dz body{direction:rtl}html.adhem-lang-dz #adhemswag-language-switcher{right:auto;left:14px;direction:ltr}html.adhem-lang-dz #adhemswag-language-switcher .adhem-language-label{direction:ltr}#adhemswag-language-switcher.adhem-language-in-topbar{position:relative!important;top:auto!important;right:auto!important;left:auto!important;margin-left:auto!important;margin-right:8px!important;flex:none!important;box-shadow:none!important;backdrop-filter:none!important}#adhemswag-language-switcher.adhem-language-in-topbar .adhem-language-label{display:inline!important}#adhemswag-language-switcher.adhem-language-in-topbar + .adhem-account{margin-left:8px!important}@media(max-width:700px){#adhemswag-language-switcher{top:10px;right:10px;padding:4px 5px;gap:3px}#adhemswag-language-switcher select{min-width:42px;padding:4px 3px}#adhemswag-language-switcher.adhem-language-in-topbar{margin-right:6px!important;padding:4px!important}#adhemswag-language-switcher.adhem-language-in-topbar .adhem-language-label{display:none!important}html.adhem-lang-dz #adhemswag-language-switcher{left:10px;right:auto}}';
    style.textContent += 'html.adhem-lang-dz #adhemswag-language-switcher{left:14px;right:auto} @media(max-width:700px){html.adhem-lang-dz #adhemswag-language-switcher{left:8px;right:auto}}';
    document.head.appendChild(style);
    const rtlLayoutStyle = document.createElement('style');
    rtlLayoutStyle.id = 'adhemswag-dz-layout-fixes';
    rtlLayoutStyle.textContent = `
      html.adhem-lang-dz body { direction: rtl !important; }
      @media (min-width:701px) {
        html.adhem-lang-dz body:has(.sidebar) { padding-left: 0 !important; padding-right: 220px !important; }
      }
      html.adhem-lang-dz .adhem-topbar { direction: rtl !important;  text-align: right !important; }
      @media (min-width:701px) {
        html.adhem-lang-dz .admin-shell { direction: rtl !important; grid-template-columns: 264px minmax(0,1fr) !important; }
        html.adhem-lang-dz .admin-nav { grid-column: 1 !important; grid-row: 1 !important; width: auto !important; min-width: 0 !important; margin: 0 !important; border-right: 0 !important; border-left: 1px solid var(--line, rgba(17,217,247,.25)) !important; text-align: right !important; }
        html.adhem-lang-dz .admin-shell > .main { grid-column: 2 !important; grid-row: 1 !important; width: 100% !important; max-width: none !important; min-width: 0 !important; margin: 0 !important; direction: rtl !important; text-align: right !important; }
        html.adhem-lang-dz .admin-nav .nav-btn { direction: rtl !important; text-align: right !important; }
        html.adhem-lang-dz .admin-nav .brand { direction: rtl !important; }
      }
      html.adhem-lang-dz .adhem-topbar-left { direction: rtl !important; text-align: right !important; }
      html.adhem-lang-dz .adhem-topbar .adhem-account { margin-left: 0 !important; margin-right: 8px !important; }
      /* Account dropdowns sit under the account control, which moves to the left in RTL. */
      html.adhem-lang-dz .adhem-account { direction: rtl !important; }
      html.adhem-lang-dz .adhem-account-menu {
        left: 0 !important; right: auto !important;
        direction: rtl !important; text-align: right !important;
      }
      html.adhem-lang-dz .adhem-account-menu a,
      html.adhem-lang-dz .adhem-account-menu button {
        direction: rtl !important; text-align: right !important;
      }
      html.adhem-lang-dz header:not(.adhem-topbar), html.adhem-lang-dz .site-header, html.adhem-lang-dz .main-header, html.adhem-lang-dz .missions-site-header { direction: rtl !important; text-align: right !important; }
      html.adhem-lang-dz footer { direction: rtl !important; text-align: right !important; }
      html.adhem-lang-dz footer .footer-inner { direction: rtl !important;  text-align: right !important; }
      html.adhem-lang-dz footer .footer-socials { direction: ltr !important; }
      html.adhem-lang-dz footer .footer-inner > * { min-width: 0; }
      @media (max-width:700px) {
        html.adhem-lang-dz footer .footer-inner { flex-direction: column !important; align-items: flex-end !important; text-align: right !important; }
        html.adhem-lang-dz .adhem-topbar { flex-wrap: wrap !important; gap: 8px !important; }
      }
    `;
    document.head.appendChild(rtlLayoutStyle);
    document.body.appendChild(wrap);
    const topbar = document.querySelector('.adhem-topbar');
    const account = topbar?.querySelector('.adhem-account');
    if (topbar && account) {
      topbar.insertBefore(wrap, account);
      wrap.classList.add('adhem-language-in-topbar');
    }
    const select = wrap.querySelector('select');
    select.addEventListener('change', () => apply(select.value));
    select.value = getLang();
  }
  function init() {
    addSelector();
    apply(getLang());
    let queued = false;
    const observer = new MutationObserver(records => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        const lang = getLang();
        for (const rec of records) {
          if (rec.type === 'characterData') translateTextNode(rec.target, lang);
          for (const n of rec.addedNodes || []) {
            if (n.nodeType === Node.TEXT_NODE) translateTextNode(n, lang);
            else if (n.nodeType === Node.ELEMENT_NODE && !n.closest?.('#adhemswag-language-switcher')) {
              const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
              let t; while ((t = w.nextNode())) translateTextNode(t, lang);
              translateAttributes(n, lang);
            }
          }
        }
        if (lang === 'dz') {
          ensureDarijaInterfaceStyles();
          applyAdDirection(lang);
        }
      });
    });
    observer.observe(document.body, {subtree:true, childList:true, characterData:true});
    const sidebarObserver = new MutationObserver(records => {
      if (records.some(r => r.attributeName === 'class')) applySidebarDirection(getLang());
    });
    document.querySelectorAll('.sidebar, .admin-nav, .mobile-fallback-drawer').forEach(el => sidebarObserver.observe(el, {attributes:true, attributeFilter:['class']}));
    window.addEventListener('resize', () => {
      const lang = getLang();
      applySidebarDirection(lang);
      applyAdDirection(lang);
    });
    document.addEventListener('change', e => {
      if (e.target?.id === 'adhem-language-select') return;
      if (getLang() !== 'en') translateAttributes(e.target, getLang());
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();

  // Business contact page and dashboard partnership card.
  Object.assign(translations.fr, {
    'Business':'Business',
    'PARTNERSHIPS & SPONSORSHIPS':'PARTENARIATS & SPONSORING',
    'WORK WITH THE ADHEMSWAG BRAND':'COLLABOREZ AVEC LA MARQUE ADHEMSWAG',
    'For business inquiries, brand activations, stream sponsorships, social media campaigns, or esports events, get in touch directly via email.':'Pour toute demande commerciale, activation de marque, sponsoring de stream, campagne sur les réseaux sociaux ou événement esport, contactez-nous directement par e-mail.',
    'SEND BUSINESS EMAIL':'ENVOYER UN E-MAIL PROFESSIONNEL',
    'EMAIL COPIED':'E-MAIL COPIÉ',
    'COPY NOT AVAILABLE — USE THE EMAIL BUTTON':'COPIE INDISPONIBLE — UTILISEZ LE BOUTON E-MAIL'
  });
  Object.assign(translations.dz, {
    'Business':'Business',
    'PARTNERSHIPS & SPONSORSHIPS':'شراكات ورعاية',
    'WORK WITH THE ADHEMSWAG BRAND':'تعاون مع علامة ADHEMSWAG',
    'For business inquiries, brand activations, stream sponsorships, social media campaigns, or esports events, get in touch directly via email.':'للاستفسارات التجارية، الشراكات، رعاية البثوث، حملات السوشيال ميديا ولا أحداث الرياضات الإلكترونية، تواصل معانا مباشرة بالإيميل.',
    'SEND BUSINESS EMAIL':'ابعث إيميل للأعمال',
    'EMAIL COPIED':'تم نسخ الإيميل',
    'COPY NOT AVAILABLE — USE THE EMAIL BUTTON':'النسخ ما خدمش — استعمل زر الإيميل'
  });

})();

/* Shared CS2 Skins navigation entry — intentionally isolated from language logic. */
(function(){
  function loadAdhemSkinsNav(){
    if(document.querySelector('script[data-adhem-skins-nav-loader]')) return;
    var script=document.createElement('script');
    script.src='/assets/skins-nav.js?v=2';
    script.defer=true;
    script.setAttribute('data-adhem-skins-nav-loader','1');
    document.head.appendChild(script);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',loadAdhemSkinsNav,{once:true});
  else loadAdhemSkinsNav();
})();

/* Load the site-wide sponsor rotation on pages using the shared language script. */
(function(){if(document.querySelector('script[data-adhem-sponsor-rotation]'))return;var s=document.createElement('script');s.src='/assets/sponsor-rotation.js?v=6';s.defer=true;s.setAttribute('data-adhem-sponsor-rotation','1');document.head.appendChild(s);})();

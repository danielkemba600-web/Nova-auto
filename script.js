let menu = document.querySelector('#le-menus');
let navigation = document.querySelector('.navigation');

const traductionsSite = {
    en: {
        'Acceuil': 'Home', 'Vehicules': 'Vehicles', 'Services': 'Services',
        'A la une': 'Featured', 'Évaluations': 'Reviews', 'Contacts': 'Contact',
        'A propos': 'About us', 'Connexion': 'Sign in', 'Votre email': 'Your email',
        'Votre mot de passe': 'Your password', 'Mot de passe oublié ?': 'Forgot password?',
        'Cliquez ici': 'Click here', 'Se connecter': 'Sign in',
        'Ou se connecter avec': 'Or sign in with', 'Vous n’avez pas de compte ?': 'Don’t have an account?',
        "Vous n'avez pas de compte ?": 'Don’t have an account?', 'S’inscrire': 'Sign up',
        "S'inscrire": 'Sign up', "S'abonner": 'Subscribe', 'Créé Par': 'Created by',
        '| Tous Droits Réservés © 2026': '| All rights reserved © 2026',
        'Créé par Nova Auto tous droits reservés': 'Created by Nova Auto. All rights reserved.',
        'Trouvez votre voiture': 'Find your car', 'Explorer les voitures': 'Browse cars',
        'Branches': 'Locations', 'Voitures vendues': 'Cars sold',
        'Clients satisfaits': 'Happy customers', 'Nouvelles voitures': 'New cars',
        'Vehicules populaires': 'Popular vehicles', 'populaires': 'popular',
        'Rechercher un véhicule': 'Search vehicles', 'Rechercher une voiture...': 'Search for a car...',
        'Toutes les catégories': 'All categories', 'SUV et 4x4': 'SUVs and 4x4s',
        'Berlines': 'Sedans', 'Citadines': 'City cars',
        'Familiales et utilitaires': 'Family and utility vehicles',
        'Prix :': 'Price:', 'Détails': 'Details', 'Automatique': 'Automatic',
        'Essence': 'Petrol', 'Diesel': 'Diesel', 'Électrique': 'Electric',
        'Découvrir': 'Discover', 'Aucun véhicule ne correspond à votre recherche.': 'No vehicles match your search.',
        'Nos': 'Our', 'Vente de véhicules': 'Vehicle sales', 'Vente de pièces': 'Parts sales',
        'Réparation de véhicules': 'Vehicle repairs', 'Assurance auto': 'Car insurance',
        'Remplacement des batteries': 'Battery replacement', 'Changement d’huile': 'Oil change',
        "Changement d'huile": 'Oil change', 'Voir plus': 'Learn more',
        'Contactez': 'Contact', 'nous': 'us', 'Contactez-nous': 'Contact us',
        'Votre nom': 'Your name', 'Votre téléphone': 'Your phone',
        'Un message ?': 'Your message', 'Envoyer': 'Send', 'PAYS': 'COUNTRIES',
        'Navigation': 'Navigation', 'Nos contacts': 'Contact details', 'Nos réseaux': 'Social media',
        'À Propos': 'About', 'De Nous': 'Us', 'L’histoire de Nova Auto': 'The story of Nova Auto',
        "L'histoire de Nova Auto": 'The story of Nova Auto',
        'Découvrir Nos Véhicules': 'Discover our vehicles', 'Avis': 'Customer',
        'clients': 'reviews', 'Voitures': 'Cars', 'à la une': 'featured',
        'Restez informé de nos nouveautés': 'Stay up to date with our latest news',
        'Entrez votre email': 'Enter your email', 'Mode sombre': 'Dark mode',
        "Nous proposons une large gamme de véhicules neufs et d'occasion pour répondre à tous les besoins et budgets.": 'We offer a wide range of new and used vehicles to meet every need and budget.',
        "Découvrez notre sélection de pièces de rechange d'origine et de qualité supérieure pour garantir la fiabilité et la longévité de votre voiture.": 'Explore our selection of genuine, high-quality spare parts to keep your car reliable for longer.',
        'Confiez votre automobile à nos experts mécaniciens pour un diagnostic précis et des réparations rapides, conformes aux normes des constructeurs.': 'Trust our expert mechanics for accurate diagnostics and prompt repairs that meet manufacturer standards.',
        "Roulez l'esprit tranquille grâce à nos formules d'assurance sur mesure, offrant une couverture optimale et une assistance réactive en cas de pépin.": 'Drive with peace of mind with tailored insurance, comprehensive coverage, and responsive roadside assistance.',
        "Envie de changement ? Profitez de nos offres de reprise et de solutions de financement avantageuses pour repartir au volant d'un modèle plus récent.": 'Ready for a change? Trade in your car and explore flexible financing for a newer model.',
        'Préservez la puissance et la santé de votre moteur avec notre service de vidange complet, comprenant le remplacement des filtres et la mise à niveau des fluides.': 'Keep your engine running well with a full oil service, including filter replacement and fluid top-ups.',
        "Notre équipe de conseillers et d'assistance technique est à votre écoute à tout moment pour répondre à vos questions et vous dépanner en urgence.": 'Our customer and technical support teams are here around the clock to answer questions and help in an emergency.',
        "Fondée avec la passion de l'automobile et le désir d'offrir le meilleur service, Nova Auto s'impose comme la référence pour dénicher des véhicules d'exception. Que vous cherchiez une berline puissante, un SUV technologique ou une citadine fiable, nous vous accompagnons à chaque étape.": 'Founded on a passion for cars and a commitment to excellent service, Nova Auto helps you find exceptional vehicles. Whether you want a powerful sedan, a tech-equipped SUV, or a dependable city car, we are with you every step of the way.',
        "Notre engagement ? La transparence, la qualité, et la satisfaction absolue de nos conducteurs. Rejoignez l'expérience Nova Auto et roulez avec assurance.": 'Our promise? Transparency, quality, and customer satisfaction. Join Nova Auto and drive with confidence.',
        'Notre entreprise est un parc automobile spécialisé dans la vente de véhicules d\'occasion fiables à prix accessibles. Nous nous engageons à rendre la mobilité disponible à tous, en proposant des voitures rigoureusement révisées, idéales pour les jeunes conducteurs ou les budgets maîtrisés."': 'We specialize in reliable, affordable used cars. Our carefully inspected vehicles make mobility accessible to everyone, including new drivers and budget-conscious buyers.',
        'Mode clair': 'Light mode', 'Changer de langue': 'Change language',
        'Connecté ! (simulation) Aucune authentification réelle n’a été effectuée.': 'Signed in! (simulation) No real authentication took place.',
        'Connexion indisponible : le service d’authentification n’est pas encore configuré.': 'Sign-in unavailable: authentication has not been configured.'
    },
    es: {
        'Acceuil': 'Inicio', 'Vehicules': 'Vehículos', 'Services': 'Servicios',
        'A la une': 'Destacados', 'Évaluations': 'Reseñas', 'Contacts': 'Contacto',
        'A propos': 'Acerca de', 'Connexion': 'Iniciar sesión', 'Votre email': 'Tu correo electrónico',
        'Votre mot de passe': 'Tu contraseña', 'Mot de passe oublié ?': '¿Olvidaste tu contraseña?',
        'Cliquez ici': 'Haz clic aquí', 'Se connecter': 'Iniciar sesión',
        'Ou se connecter avec': 'O inicia sesión con', 'Vous n’avez pas de compte ?': '¿No tienes una cuenta?',
        "Vous n'avez pas de compte ?": '¿No tienes una cuenta?', 'S’inscrire': 'Registrarse',
        "S'inscrire": 'Registrarse', "S'abonner": 'Suscribirse', 'Créé Par': 'Creado por',
        '| Tous Droits Réservés © 2026': '| Todos los derechos reservados © 2026',
        'Créé par Nova Auto tous droits reservés': 'Creado por Nova Auto. Todos los derechos reservados.',
        'Trouvez votre voiture': 'Encuentra tu coche', 'Explorer les voitures': 'Ver vehículos',
        'Branches': 'Sucursales', 'Voitures vendues': 'Vehículos vendidos',
        'Clients satisfaits': 'Clientes satisfechos', 'Nouvelles voitures': 'Nuevos vehículos',
        'Vehicules populaires': 'Vehículos populares', 'populaires': 'populares',
        'Rechercher un véhicule': 'Buscar vehículos', 'Rechercher une voiture...': 'Buscar un coche...',
        'Toutes les catégories': 'Todas las categorías', 'SUV et 4x4': 'SUV y 4x4',
        'Berlines': 'Sedanes', 'Citadines': 'Coches urbanos',
        'Familiales et utilitaires': 'Familiares y utilitarios',
        'Prix :': 'Precio:', 'Détails': 'Detalles', 'Automatique': 'Automático',
        'Essence': 'Gasolina', 'Diesel': 'Diésel', 'Électrique': 'Eléctrico',
        'Découvrir': 'Descubrir', 'Aucun véhicule ne correspond à votre recherche.': 'Ningún vehículo coincide con tu búsqueda.',
        'Nos': 'Nuestros', 'Vente de véhicules': 'Venta de vehículos', 'Vente de pièces': 'Venta de repuestos',
        'Réparation de véhicules': 'Reparación de vehículos', 'Assurance auto': 'Seguro de automóvil',
        'Remplacement des batteries': 'Cambio de baterías', 'Changement d’huile': 'Cambio de aceite',
        "Changement d'huile": 'Cambio de aceite', 'Voir plus': 'Ver más',
        'Contactez': 'Contáctanos', 'nous': 'nosotros', 'Contactez-nous': 'Contáctanos',
        'Votre nom': 'Tu nombre', 'Votre téléphone': 'Tu teléfono',
        'Un message ?': '¿Un mensaje?', 'Envoyer': 'Enviar', 'PAYS': 'PAÍSES',
        'Navigation': 'Navegación', 'Nos contacts': 'Nuestros contactos', 'Nos réseaux': 'Redes sociales',
        'À Propos': 'Acerca', 'De Nous': 'de nosotros', 'L’histoire de Nova Auto': 'La historia de Nova Auto',
        "L'histoire de Nova Auto": 'La historia de Nova Auto',
        'Découvrir Nos Véhicules': 'Descubrir nuestros vehículos', 'Avis': 'Opiniones',
        'clients': 'de clientes', 'Voitures': 'Vehículos', 'à la une': 'destacados',
        'Restez informé de nos nouveautés': 'Entérate de nuestras novedades',
        'Entrez votre email': 'Introduce tu correo electrónico',
        "Nous proposons une large gamme de véhicules neufs et d'occasion pour répondre à tous les besoins et budgets.": 'Ofrecemos una amplia gama de vehículos nuevos y usados para satisfacer todas las necesidades y presupuestos.',
        "Découvrez notre sélection de pièces de rechange d'origine et de qualité supérieure pour garantir la fiabilité et la longévité de votre voiture.": 'Descubre nuestros repuestos originales y de alta calidad para garantizar la fiabilidad y durabilidad de tu coche.',
        'Confiez votre automobile à nos experts mécaniciens pour un diagnostic précis et des réparations rapides, conformes aux normes des constructeurs.': 'Confía tu vehículo a nuestros mecánicos expertos para obtener diagnósticos precisos y reparaciones rápidas según las normas del fabricante.',
        "Roulez l'esprit tranquille grâce à nos formules d'assurance sur mesure, offrant une couverture optimale et une assistance réactive en cas de pépin.": 'Conduce con tranquilidad gracias a nuestros seguros personalizados, con cobertura completa y asistencia rápida cuando la necesites.',
        "Envie de changement ? Profitez de nos offres de reprise et de solutions de financement avantageuses pour repartir au volant d'un modèle plus récent.": '¿Quieres cambiar? Aprovecha nuestras ofertas de intercambio y opciones de financiación para estrenar un modelo más reciente.',
        'Préservez la puissance et la santé de votre moteur avec notre service de vidange complet, comprenant le remplacement des filtres et la mise à niveau des fluides.': 'Cuida la potencia y el estado de tu motor con nuestro servicio de cambio de aceite, filtros y revisión de fluidos.',
        "Notre équipe de conseillers et d'assistance technique est à votre écoute à tout moment pour répondre à vos questions et vous dépanner en urgence.": 'Nuestro equipo de atención y soporte técnico está disponible para responder tus preguntas y ayudarte en caso de emergencia.',
        "Fondée avec la passion de l'automobile et le désir d'offrir le meilleur service, Nova Auto s'impose comme la référence pour dénicher des véhicules d'exception. Que vous cherchiez une berline puissante, un SUV technologique ou une citadine fiable, nous vous accompagnons à chaque étape.": 'Fundada por la pasión por los automóviles y el compromiso con un servicio excelente, Nova Auto te ayuda a encontrar vehículos excepcionales. Te acompañamos en cada paso, ya busques un sedán potente, un SUV tecnológico o un coche urbano fiable.',
        "Notre engagement ? La transparence, la qualité, et la satisfaction absolue de nos conducteurs. Rejoignez l'expérience Nova Auto et roulez avec assurance.": '¿Nuestro compromiso? Transparencia, calidad y la satisfacción de nuestros conductores. Únete a Nova Auto y conduce con confianza.',
        'Notre entreprise est un parc automobile spécialisé dans la vente de véhicules d\'occasion fiables à prix accessibles. Nous nous engageons à rendre la mobilité disponible à tous, en proposant des voitures rigoureusement révisées, idéales pour les jeunes conducteurs ou les budgets maîtrisés."': 'Somos una empresa especializada en vehículos usados fiables y asequibles. Ofrecemos coches cuidadosamente revisados para que la movilidad esté al alcance de todos, incluidos conductores nuevos y presupuestos ajustados.',
        'Mode sombre': 'Modo oscuro',
        'Mode clair': 'Modo claro', 'Changer de langue': 'Cambiar idioma',
        'Connecté ! (simulation) Aucune authentification réelle n’a été effectuée.': '¡Sesión iniciada! (simulación) No se realizó una autenticación real.',
        'Connexion indisponible : le service d’authentification n’est pas encore configuré.': 'Inicio de sesión no disponible: el servicio de autenticación aún no está configurado.'
    },
    ln: {
        'Acceuil': 'Ebandeli', 'Vehicules': 'Mituka', 'Services': 'Misala',
        'A la une': 'Mituka ya ntina', 'Évaluations': 'Bokanisi', 'Contacts': 'Bokutani',
        'A propos': 'Mpo na biso', 'Connexion': 'Kota', 'Votre email': 'Email na yo',
        'Votre mot de passe': 'Mot de passe na yo', 'Mot de passe oublié ?': 'Obosani mot de passe?',
        'Cliquez ici': 'Finá awa', 'Se connecter': 'Kota', 'Ou se connecter avec': 'To kota na',
        'Vous n’avez pas de compte ?': 'Ozali na compte te?', "Vous n'avez pas de compte ?": 'Ozali na compte te?',
        'S’inscrire': 'Fungola compte', "S'inscrire": 'Fungola compte', "S'abonner": 'Komisa kombo',
        'Créé Par': 'Esalemi na',         '| Tous Droits Réservés © 2026': '| Makoki nyonso ebatelami © 2026',
        'Créé par Nova Auto tous droits reservés': 'Esalemi na Nova Auto. Makoki nyonso ebatelami.',
        'Trouvez votre voiture': 'Luka motuka na yo', 'Explorer les voitures': 'Tala mituka',
        'Branches': 'Bafiliale', 'Voitures vendues': 'Mituka etekami',
        'Clients satisfaits': 'Bakiliya basepeli', 'Nouvelles voitures': 'Mituka ya sika',
        'Vehicules populaires': 'Mituka oyo eyebani', 'populaires': 'oyo eyebani',
        'Rechercher un véhicule': 'Luka motuka', 'Rechercher une voiture...': 'Luka motuka...',
        'Toutes les catégories': 'Biteni nyonso', 'SUV et 4x4': 'SUV mpe 4x4',
        'Berlines': 'Mituka minene', 'Citadines': 'Mituka ya engumba',
        'Familiales et utilitaires': 'Mituka ya libota mpe ya mosala',
        'Prix :': 'Ntalo:', 'Détails': 'Makambo', 'Automatique': 'Automatique',
        'Essence': 'Essansi', 'Diesel': 'Diesel', 'Électrique': 'Ya kura',
        'Découvrir': 'Mona', 'Aucun véhicule ne correspond à votre recherche.': 'Motuka moko te ezwami.',
        'Nos': 'Misala na biso', 'Vente de véhicules': 'Matekisi ya mituka', 'Vente de pièces': 'Matekisi ya biteni',
        'Réparation de véhicules': 'Bobongisi mituka', 'Assurance auto': 'Assurance ya motuka',
        'Remplacement des batteries': 'Bobongisi batri', 'Changement d’huile': 'Bobongisi mafuta',
        "Changement d'huile": 'Bobongisi mafuta', 'Voir plus': 'Tala lisusu',
        'Contactez': 'Solola na', 'nous': 'biso', 'Contactez-nous': 'Solola na biso',
        'Votre nom': 'Kombo na yo', 'Votre téléphone': 'Telefone na yo',
        'Un message ?': 'Nsango?', 'Envoyer': 'Tinda', 'PAYS': 'BIKELO',
        'Navigation': 'Kokende', 'Nos contacts': 'Bokutani na biso', 'Nos réseaux': 'Ba réseau na biso',
        'À Propos': 'Mpo na', 'De Nous': 'biso', 'L’histoire de Nova Auto': 'Lisolo ya Nova Auto',
        "L'histoire de Nova Auto": 'Lisolo ya Nova Auto',
        'Découvrir Nos Véhicules': 'Mona mituka na biso', 'Avis': 'Bokanisi ya',
        'clients': 'bakiliya', 'Voitures': 'Mituka', 'à la une': 'ya ntina',
        'Restez informé de nos nouveautés': 'Yeba sika na biso',
        'Entrez votre email': 'Koma email na yo',
        "Nous proposons une large gamme de véhicules neufs et d'occasion pour répondre à tous les besoins et budgets.": 'Tozali kopesa mituka mingi ya sika mpe oyo esalelamaki mpo na kokokisa bamposa ya bato mpe mbongo na bango.',
        "Découvrez notre sélection de pièces de rechange d'origine et de qualité supérieure pour garantir la fiabilité et la longévité de votre voiture.": 'Tala biteni na biso ya malamu mpo motuka na yo ezala ya kotyela motema mpe eumelaka.',
        'Confiez votre automobile à nos experts mécaniciens pour un diagnostic précis et des réparations rapides, conformes aux normes des constructeurs.': 'Tika bato na biso ya mayele batalela mpe babongisa motuka na yo noki mpe malamu.',
        "Roulez l'esprit tranquille grâce à nos formules d'assurance sur mesure, offrant une couverture optimale et une assistance réactive en cas de pépin.": 'Tambola na kimya na assurance oyo ebongi na yo mpe lisalisi ya lombangu soki likambo ebimi.',
        "Envie de changement ? Profitez de nos offres de reprise et de solutions de financement avantageuses pour repartir au volant d'un modèle plus récent.": 'Olingi motuka mosusu? Pesa motuka na yo ya kala mpe zwa lisalisi ya kofuta mpo na motuka ya sika.',
        'Préservez la puissance et la santé de votre moteur avec notre service de vidange complet, comprenant le remplacement des filtres et la mise à niveau des fluides.': 'Batelá nguya ya motɛ́lɛ na yo na kobongola mafuta, ba-filtre mpe mayi ya motuka.',
        "Notre équipe de conseillers et d'assistance technique est à votre écoute à tout moment pour répondre à vos questions et vous dépanner en urgence.": 'Ekipi na biso ezali wana ntango nyonso mpo na koyanola mituna mpe kosalisa yo noki.',
        "Fondée avec la passion de l'automobile et le désir d'offrir le meilleur service, Nova Auto s'impose comme la référence pour dénicher des véhicules d'exception. Que vous cherchiez une berline puissante, un SUV technologique ou une citadine fiable, nous vous accompagnons à chaque étape.": 'Nova Auto esalemi na bolingo ya mituka mpe mposa ya kopesa mosala malamu. Tolandaka yo mpo ozwa motuka ya malamu: berline, SUV to motuka ya engumba.',
        "Notre engagement ? La transparence, la qualité, et la satisfaction absolue de nos conducteurs. Rejoignez l'expérience Nova Auto et roulez avec assurance.": 'Tosalaka na polele, na lolenge ya malamu mpe mpo bakiliya basepela. Yaka na Nova Auto mpe tambola na motema ya kokita.',
        'Notre entreprise est un parc automobile spécialisé dans la vente de véhicules d\'occasion fiables à prix accessibles. Nous nous engageons à rendre la mobilité disponible à tous, en proposant des voitures rigoureusement révisées, idéales pour les jeunes conducteurs ou les budgets maîtrisés."': 'Nova Auto etekisaka mituka ya kala oyo ezali malamu na ntalo oyo ekoki kofutama. Mituka nyonso etalelami malamu mpo moto nyonso akoka kozwa oyo ebongi na ye.',
        'Mode sombre': 'Lolenge ya molili',
        'Mode clair': 'Lolenge ya pole', 'Changer de langue': 'Bongola lokota',
        'Connecté ! (simulation) Aucune authentification réelle n’a été effectuée.': 'Okoti! (ndakisa) Kokota ya solo esalemi te.',
        'Connexion indisponible : le service d’authentification n’est pas encore configuré.': 'Kokota ekoki te: service ya kokota ebongisami naino te.'
    },
    sw: {
        'Acceuil': 'Mwanzo', 'Vehicules': 'Magari', 'Services': 'Huduma',
        'A la une': 'Yaliyoangaziwa', 'Évaluations': 'Maoni', 'Contacts': 'Mawasiliano',
        'A propos': 'Kuhusu sisi', 'Connexion': 'Ingia', 'Votre email': 'Barua pepe yako',
        'Votre mot de passe': 'Nenosiri lako', 'Mot de passe oublié ?': 'Umesahau nenosiri?',
        'Cliquez ici': 'Bonyeza hapa', 'Se connecter': 'Ingia', 'Ou se connecter avec': 'Au ingia kwa',
        'Vous n’avez pas de compte ?': 'Huna akaunti?', "Vous n'avez pas de compte ?": 'Huna akaunti?',
        'S’inscrire': 'Jisajili', "S'inscrire": 'Jisajili', "S'abonner": 'Jiandikishe',
        'Créé Par': 'Imetengenezwa na',         '| Tous Droits Réservés © 2026': '| Haki zote zimehifadhiwa © 2026',
        'Créé par Nova Auto tous droits reservés': 'Imetengenezwa na Nova Auto. Haki zote zimehifadhiwa.',
        'Trouvez votre voiture': 'Pata gari lako', 'Explorer les voitures': 'Tazama magari',
        'Branches': 'Matawi', 'Voitures vendues': 'Magari yaliyouzwa',
        'Clients satisfaits': 'Wateja waliofurahia', 'Nouvelles voitures': 'Magari mapya',
        'Vehicules populaires': 'Magari maarufu', 'populaires': 'maarufu',
        'Rechercher un véhicule': 'Tafuta gari', 'Rechercher une voiture...': 'Tafuta gari...',
        'Toutes les catégories': 'Aina zote', 'SUV et 4x4': 'SUV na 4x4',
        'Berlines': 'Magari ya sedan', 'Citadines': 'Magari ya mjini',
        'Familiales et utilitaires': 'Magari ya familia na kazi',
        'Prix :': 'Bei:', 'Détails': 'Maelezo', 'Automatique': 'Otomatiki',
        'Essence': 'Petroli', 'Diesel': 'Dizeli', 'Électrique': 'Umeme',
        'Découvrir': 'Gundua', 'Aucun véhicule ne correspond à votre recherche.': 'Hakuna gari linalolingana na utafutaji wako.',
        'Nos': 'Zetu', 'Vente de véhicules': 'Uuzaji wa magari', 'Vente de pièces': 'Uuzaji wa vipuri',
        'Réparation de véhicules': 'Matengenezo ya magari', 'Assurance auto': 'Bima ya gari',
        'Remplacement des batteries': 'Kubadilisha betri', 'Changement d’huile': 'Kubadilisha mafuta',
        "Changement d'huile": 'Kubadilisha mafuta', 'Voir plus': 'Soma zaidi',
        'Contactez': 'Wasiliana na', 'nous': 'sisi', 'Contactez-nous': 'Wasiliana nasi',
        'Votre nom': 'Jina lako', 'Votre téléphone': 'Simu yako',
        'Un message ?': 'Ujumbe?', 'Envoyer': 'Tuma', 'PAYS': 'NCHI',
        'Navigation': 'Urambazaji', 'Nos contacts': 'Mawasiliano yetu', 'Nos réseaux': 'Mitandao yetu',
        'À Propos': 'Kuhusu', 'De Nous': 'sisi', 'L’histoire de Nova Auto': 'Historia ya Nova Auto',
        "L'histoire de Nova Auto": 'Historia ya Nova Auto',
        'Découvrir Nos Véhicules': 'Gundua magari yetu', 'Avis': 'Maoni ya',
        'clients': 'wateja', 'Voitures': 'Magari', 'à la une': 'yaliyoangaziwa',
        'Restez informé de nos nouveautés': 'Pata habari za mambo mapya',
        'Entrez votre email': 'Weka barua pepe yako',
        "Nous proposons une large gamme de véhicules neufs et d'occasion pour répondre à tous les besoins et budgets.": 'Tunatoa magari mapya na yaliyotumika kwa mahitaji na bajeti mbalimbali.',
        "Découvrez notre sélection de pièces de rechange d'origine et de qualité supérieure pour garantir la fiabilité et la longévité de votre voiture.": 'Angalia vipuri vyetu halisi na vya ubora vinavyosaidia gari lako kudumu na kufanya kazi vizuri.',
        'Confiez votre automobile à nos experts mécaniciens pour un diagnostic précis et des réparations rapides, conformes aux normes des constructeurs.': 'Waachie mafundi wetu wabobezi wakague gari lako na kulikarabati haraka kwa viwango vya mtengenezaji.',
        "Roulez l'esprit tranquille grâce à nos formules d'assurance sur mesure, offrant une couverture optimale et une assistance réactive en cas de pépin.": 'Endesha kwa utulivu kwa bima inayokufaa, yenye ulinzi mzuri na msaada wa haraka unapouhitaji.',
        "Envie de changement ? Profitez de nos offres de reprise et de solutions de financement avantageuses pour repartir au volant d'un modèle plus récent.": 'Unataka kubadilisha gari? Tumia ofa zetu za kubadilisha gari na mipango nafuu ya malipo upate modeli mpya zaidi.',
        'Préservez la puissance et la santé de votre moteur avec notre service de vidange complet, comprenant le remplacement des filtres et la mise à niveau des fluides.': 'Linda injini yako kwa huduma kamili ya kubadilisha mafuta, vichujio na kujaza vimiminika.',
        "Notre équipe de conseillers et d'assistance technique est à votre écoute à tout moment pour répondre à vos questions et vous dépanner en urgence.": 'Timu yetu ya huduma kwa wateja na msaada wa kiufundi iko tayari kujibu maswali na kukusaidia wakati wa dharura.',
        "Fondée avec la passion de l'automobile et le désir d'offrir le meilleur service, Nova Auto s'impose comme la référence pour dénicher des véhicules d'exception. Que vous cherchiez une berline puissante, un SUV technologique ou une citadine fiable, nous vous accompagnons à chaque étape.": 'Nova Auto ilianzishwa kutokana na upendo wa magari na dhamira ya kutoa huduma bora. Tunakuongoza kupata gari linalokufaa, iwe ni sedan, SUV au gari dogo la mjini.',
        "Notre engagement ? La transparence, la qualité, et la satisfaction absolue de nos conducteurs. Rejoignez l'expérience Nova Auto et roulez avec assurance.": 'Ahadi yetu ni uwazi, ubora na kuridhika kwa wateja. Jiunge na Nova Auto na uendeshe kwa kujiamini.',
        'Notre entreprise est un parc automobile spécialisé dans la vente de véhicules d\'occasion fiables à prix accessibles. Nous nous engageons à rendre la mobilité disponible à tous, en proposant des voitures rigoureusement révisées, idéales pour les jeunes conducteurs ou les budgets maîtrisés."': 'Tunauza magari yaliyotumika yaliyoaminika kwa bei nafuu. Magari yetu hukaguliwa kwa makini ili kila mtu, hata dereva mpya, apate usafiri unaolingana na bajeti yake.',
        'Mode sombre': 'Hali ya giza',
        'Mode clair': 'Hali ya mwanga', 'Changer de langue': 'Badilisha lugha',
        'Connecté ! (simulation) Aucune authentification réelle n’a été effectuée.': 'Umeingia! (mfano tu) Hakuna uthibitishaji halisi uliofanyika.',
        'Connexion indisponible : le service d’authentification n’est pas encore configuré.': 'Kuingia hakupatikani: huduma ya uthibitishaji haijasanidiwa.'
    },
    ar: {
        'Acceuil': 'الرئيسية', 'Vehicules': 'السيارات', 'Services': 'الخدمات',
        'A la une': 'مميزة', 'Évaluations': 'التقييمات', 'Contacts': 'اتصل بنا',
        'A propos': 'من نحن', 'Connexion': 'تسجيل الدخول', 'Votre email': 'بريدك الإلكتروني',
        'Votre mot de passe': 'كلمة المرور', 'Mot de passe oublié ?': 'هل نسيت كلمة المرور؟',
        'Cliquez ici': 'اضغط هنا', 'Se connecter': 'تسجيل الدخول', 'Ou se connecter avec': 'أو سجّل الدخول باستخدام',
        'Vous n’avez pas de compte ?': 'ليس لديك حساب؟', "Vous n'avez pas de compte ?": 'ليس لديك حساب؟',
        'S’inscrire': 'إنشاء حساب', "S'inscrire": 'إنشاء حساب', "S'abonner": 'اشترك',
        'Créé Par': 'أنشأه',         '| Tous Droits Réservés © 2026': '| جميع الحقوق محفوظة © 2026',
        'Créé par Nova Auto tous droits reservés': 'أنشأته نوفا أوتو. جميع الحقوق محفوظة.',
        'Trouvez votre voiture': 'اعثر على سيارتك', 'Explorer les voitures': 'استكشف السيارات',
        'Branches': 'الفروع', 'Voitures vendues': 'السيارات المباعة',
        'Clients satisfaits': 'العملاء الراضون', 'Nouvelles voitures': 'سيارات جديدة',
        'Vehicules populaires': 'سيارات شائعة', 'populaires': 'شائعة',
        'Rechercher un véhicule': 'ابحث عن سيارة', 'Rechercher une voiture...': 'ابحث عن سيارة...',
        'Toutes les catégories': 'كل الفئات', 'SUV et 4x4': 'دفع رباعي و4x4',
        'Berlines': 'سيدان', 'Citadines': 'سيارات المدينة',
        'Familiales et utilitaires': 'عائلية وتجارية',
        'Prix :': 'السعر:', 'Détails': 'التفاصيل', 'Automatique': 'أوتوماتيك',
        'Essence': 'بنزين', 'Diesel': 'ديزل', 'Électrique': 'كهربائية',
        'Découvrir': 'اكتشف', 'Aucun véhicule ne correspond à votre recherche.': 'لا توجد سيارات تطابق بحثك.',
        'Nos': 'خدماتنا', 'Vente de véhicules': 'بيع السيارات', 'Vente de pièces': 'بيع قطع الغيار',
        'Réparation de véhicules': 'إصلاح السيارات', 'Assurance auto': 'تأمين السيارات',
        'Remplacement des batteries': 'استبدال البطاريات', 'Changement d’huile': 'تغيير الزيت',
        "Changement d'huile": 'تغيير الزيت', 'Voir plus': 'اعرف المزيد',
        'Contactez': 'اتصل', 'nous': 'بنا', 'Contactez-nous': 'اتصل بنا',
        'Votre nom': 'اسمك', 'Votre téléphone': 'رقم هاتفك',
        'Un message ?': 'رسالتك؟', 'Envoyer': 'إرسال', 'PAYS': 'الدول',
        'Navigation': 'التنقل', 'Nos contacts': 'معلومات الاتصال', 'Nos réseaux': 'شبكاتنا',
        'À Propos': 'عن', 'De Nous': 'الشركة', 'L’histoire de Nova Auto': 'قصة نوفا أوتو',
        "L'histoire de Nova Auto": 'قصة نوفا أوتو',
        'Découvrir Nos Véhicules': 'اكتشف سياراتنا', 'Avis': 'آراء',
        'clients': 'العملاء', 'Voitures': 'سيارات', 'à la une': 'مميزة',
        'Restez informé de nos nouveautés': 'تابع آخر أخبارنا',
        'Entrez votre email': 'أدخل بريدك الإلكتروني',
        "Nous proposons une large gamme de véhicules neufs et d'occasion pour répondre à tous les besoins et budgets.": 'نقدم مجموعة واسعة من السيارات الجديدة والمستعملة لتلبية مختلف الاحتياجات والميزانيات.',
        "Découvrez notre sélection de pièces de rechange d'origine et de qualité supérieure pour garantir la fiabilité et la longévité de votre voiture.": 'اكتشف قطع الغيار الأصلية وعالية الجودة لضمان موثوقية سيارتك وعمرها الطويل.',
        'Confiez votre automobile à nos experts mécaniciens pour un diagnostic précis et des réparations rapides, conformes aux normes des constructeurs.': 'اترك سيارتك لخبرائنا لإجراء تشخيص دقيق وإصلاحات سريعة وفقًا لمعايير الشركات المصنعة.',
        "Roulez l'esprit tranquille grâce à nos formules d'assurance sur mesure, offrant une couverture optimale et une assistance réactive en cas de pépin.": 'قد بأمان مع خطط التأمين المصممة لك، والتغطية المناسبة والمساعدة السريعة عند الحاجة.',
        "Envie de changement ? Profitez de nos offres de reprise et de solutions de financement avantageuses pour repartir au volant d'un modèle plus récent.": 'هل ترغب في التغيير؟ استفد من عروض استبدال السيارات وخيارات التمويل المناسبة لقيادة طراز أحدث.',
        'Préservez la puissance et la santé de votre moteur avec notre service de vidange complet, comprenant le remplacement des filtres et la mise à niveau des fluides.': 'حافظ على أداء محركك بخدمة تغيير الزيت الكاملة، بما فيها استبدال المرشحات وفحص السوائل.',
        "Notre équipe de conseillers et d'assistance technique est à votre écoute à tout moment pour répondre à vos questions et vous dépanner en urgence.": 'فريق خدمة العملاء والدعم الفني جاهز للإجابة عن أسئلتك ومساعدتك في حالات الطوارئ.',
        "Fondée avec la passion de l'automobile et le désir d'offrir le meilleur service, Nova Auto s'impose comme la référence pour dénicher des véhicules d'exception. Que vous cherchiez une berline puissante, un SUV technologique ou une citadine fiable, nous vous accompagnons à chaque étape.": 'تأسست نوفا أوتو انطلاقًا من شغف السيارات والحرص على تقديم خدمة مميزة. نرافقك في كل خطوة لاختيار السيارة المناسبة، سواء كانت سيدان قوية أو SUV حديثة أو سيارة مدينة موثوقة.',
        "Notre engagement ? La transparence, la qualité, et la satisfaction absolue de nos conducteurs. Rejoignez l'expérience Nova Auto et roulez avec assurance.": 'ما التزامنا؟ الشفافية والجودة ورضا عملائنا. انضم إلى نوفا أوتو وقد بثقة.',
        'Notre entreprise est un parc automobile spécialisé dans la vente de véhicules d\'occasion fiables à prix accessibles. Nous nous engageons à rendre la mobilité disponible à tous, en proposant des voitures rigoureusement révisées, idéales pour les jeunes conducteurs ou les budgets maîtrisés."': 'نحن متخصصون في بيع السيارات المستعملة الموثوقة بأسعار مناسبة. نفحص سياراتنا بعناية لنجعل التنقل متاحًا للجميع، بما في ذلك السائقون الجدد وأصحاب الميزانيات المحدودة.',
        'Mode sombre': 'الوضع الداكن',
        'Mode clair': 'الوضع الفاتح', 'Changer de langue': 'تغيير اللغة',
        'Connecté ! (simulation) Aucune authentification réelle n’a été effectuée.': 'تم تسجيل الدخول! (محاكاة) لم يحدث تحقق حقيقي.',
        'Connexion indisponible : le service d’authentification n’est pas encore configuré.': 'تسجيل الدخول غير متاح: لم يتم إعداد خدمة المصادقة.'
    }
};

const textesAvis = {
    en: {'Demander un avis': 'Request advice'},
    es: {'Demander un avis': 'Solicitar asesoramiento'},
    ln: {'Demander un avis': 'Senga toli'},
    sw: {'Demander un avis': 'Omba ushauri'},
    ar: {'Demander un avis': 'اطلب المشورة'}
};

const contenuTutoriel = {
    fr: {
        bouton: 'Tuto', titre: 'Comment utiliser Nova Auto', fermer: 'Fermer le tutoriel',
        precedent: 'Précédent', suivant: 'Suivant', terminer: 'Terminer',
        progression: (etape, total) => `Étape ${etape} sur ${total}`,
        etapes: {
            navigation: 'Utilisez le menu en haut pour parcourir les rubriques du site.',
            preferences: 'Choisissez votre langue et basculez entre le mode clair et le mode sombre.',
            filtres: 'Recherchez un modèle ou choisissez une catégorie pour filtrer les véhicules.',
            vehicules: 'Parcourez les modèles, leurs prix et leurs caractéristiques.',
            avisWhatsApp: 'Cliquez ici pour demander conseil sur ce véhicule via WhatsApp.',
            services: 'Découvrez les services proposés par Nova Auto.',
            evaluations: 'Parcourez le carrousel pour lire les évaluations des clients.',
            contact: 'Utilisez le formulaire pour contacter l’équipe Nova Auto.'
        }
    },
    en: {
        bouton: 'Tutorial', titre: 'How to use Nova Auto', fermer: 'Close tutorial',
        precedent: 'Previous', suivant: 'Next', terminer: 'Finish',
        progression: (step, total) => `Step ${step} of ${total}`,
        etapes: {
            navigation: 'Use the menu at the top to browse the site sections.',
            preferences: 'Choose a language and switch between light and dark mode.',
            filtres: 'Search for a model or choose a category to filter vehicles.',
            vehicules: 'Browse vehicle models, prices, and features.',
            avisWhatsApp: 'Click here to ask Nova Auto about this vehicle on WhatsApp.',
            services: 'Explore the services offered by Nova Auto.',
            evaluations: 'Browse the carousel to read customer reviews.',
            contact: 'Use the form to contact the Nova Auto team.'
        }
    },
    es: {
        bouton: 'Tutorial', titre: 'Cómo usar Nova Auto', fermer: 'Cerrar tutorial',
        precedent: 'Anterior', suivant: 'Siguiente', terminer: 'Finalizar',
        progression: (etapa, total) => `Paso ${etapa} de ${total}`,
        etapes: {
            navigation: 'Usa el menú superior para recorrer las secciones del sitio.',
            preferences: 'Elige un idioma y cambia entre el modo claro y oscuro.',
            filtres: 'Busca un modelo o elige una categoría para filtrar los vehículos.',
            vehicules: 'Explora los modelos, sus precios y características.',
            avisWhatsApp: 'Haz clic aquí para consultar a Nova Auto sobre este vehículo por WhatsApp.',
            services: 'Descubre los servicios que ofrece Nova Auto.',
            evaluations: 'Desplázate por el carrusel para leer las opiniones de los clientes.',
            contact: 'Usa el formulario para contactar con el equipo de Nova Auto.'
        }
    },
    ln: {
        bouton: 'Tuto', titre: 'Ndenge ya kosalela Nova Auto', fermer: 'Kanga tuto',
        precedent: 'Oyo eleki', suivant: 'Oyo elandi', terminer: 'Silisa',
        progression: (etape, total) => `Etape ${etape} na ${total}`,
        etapes: {
            navigation: 'Salela menu ya likolo mpo na kotala biteni ya site.',
            preferences: 'Pona lokota na yo mpe bongola lolenge ya pole to ya molili.',
            filtres: 'Luka motuka na kombo na yango to pona lolenge ya mituka.',
            vehicules: 'Tala mituka, ntalo mpe makambo na yango.',
            avisWhatsApp: 'Finá awa mpo na kosenga toli ya Nova Auto na WhatsApp mpo na motuka oyo.',
            services: 'Tala misala oyo Nova Auto epesaka.',
            evaluations: 'Tala carrousel mpo na kotanga makanisi ya bakiliya.',
            contact: 'Salela form mpo na kotindela ekipi ya Nova Auto nsango.'
        }
    },
    sw: {
        bouton: 'Mafunzo', titre: 'Jinsi ya kutumia Nova Auto', fermer: 'Funga mafunzo',
        precedent: 'Iliyotangulia', suivant: 'Inayofuata', terminer: 'Maliza',
        progression: (hatua, jumla) => `Hatua ya ${hatua} kati ya ${jumla}`,
        etapes: {
            navigation: 'Tumia menyu ya juu kuvinjari sehemu za tovuti.',
            preferences: 'Chagua lugha na ubadilishe kati ya hali ya mwanga na giza.',
            filtres: 'Tafuta modeli au chagua aina ili kuchuja magari.',
            vehicules: 'Vinjari magari, bei zake na vipengele vyake.',
            avisWhatsApp: 'Bofya hapa kuuliza Nova Auto kuhusu gari hili kupitia WhatsApp.',
            services: 'Gundua huduma zinazotolewa na Nova Auto.',
            evaluations: 'Vinjari sehemu hii ili kusoma maoni ya wateja.',
            contact: 'Tumia fomu kuwasiliana na timu ya Nova Auto.'
        }
    },
    ar: {
        bouton: 'دليل', titre: 'كيفية استخدام نوفا أوتو', fermer: 'إغلاق الدليل',
        precedent: 'السابق', suivant: 'التالي', terminer: 'إنهاء',
        progression: (step, total) => `الخطوة ${step} من ${total}`,
        etapes: {
            navigation: 'استخدم القائمة في الأعلى للتنقل بين أقسام الموقع.',
            preferences: 'اختر اللغة وبدّل بين الوضع الفاتح والداكن.',
            filtres: 'ابحث عن طراز أو اختر فئة لتصفية السيارات.',
            vehicules: 'تصفح السيارات وأسعارها ومواصفاتها.',
            avisWhatsApp: 'اضغط هنا لطلب نصيحة من نوفا أوتو حول هذه السيارة عبر واتساب.',
            services: 'اكتشف الخدمات التي تقدمها نوفا أوتو.',
            evaluations: 'تصفح الشريط لقراءة آراء العملاء.',
            contact: 'استخدم النموذج للتواصل مع فريق نوفا أوتو.'
        }
    }
};

const nomsLangues = {
    fr: 'Français',
    en: 'English',
    es: 'Español',
    ln: 'Lingála',
    sw: 'Kiswahili',
    ar: 'العربية'
};
const languesDisponibles = Object.keys(nomsLangues);
const textesOriginaux = new WeakMap();
const attributsOriginaux = new WeakMap();
let langueActuelle = 'fr';

const textesConnexionDemo = {
    fr: {
        formTitle: 'Connexion', signIn: 'Connexion', connected: 'Connecté (démo)',
        signInLabel: 'Ouvrir la connexion',
        connectedLabel: 'Connecté — session locale de démonstration',
        welcomeTitle: 'Bienvenue !',
        demoNote: 'Mode démo : aucun compte n’est vérifié et votre mot de passe n’est ni envoyé ni enregistré.',
        welcomeMessage: 'Votre session de démonstration est active sur cet onglet. Aucune authentification réelle n’a eu lieu.',
        signOut: 'Se déconnecter'
    },
    en: {
        formTitle: 'Sign in', signIn: 'Sign in', connected: 'Signed in (demo)',
        signInLabel: 'Open sign-in',
        connectedLabel: 'Signed in — local demo session',
        welcomeTitle: 'Welcome!',
        demoNote: 'Demo mode: no account is verified, and your password is neither sent nor stored.',
        welcomeMessage: 'Your demo session is active in this tab. No real authentication took place.',
        signOut: 'Sign out'
    },
    es: {
        formTitle: 'Iniciar sesión', signIn: 'Iniciar sesión', connected: 'Conectado (demo)',
        signInLabel: 'Abrir inicio de sesión',
        connectedLabel: 'Conectado — sesión local de demostración',
        welcomeTitle: '¡Bienvenido!',
        demoNote: 'Modo de demostración: no se verifica ninguna cuenta y tu contraseña no se envía ni se guarda.',
        welcomeMessage: 'Tu sesión de demostración está activa en esta pestaña. No se realizó una autenticación real.',
        signOut: 'Cerrar sesión'
    },
    ln: {
        formTitle: 'Kota', signIn: 'Kota', connected: 'Okoti (demo)',
        signInLabel: 'Fungola esika ya kokota',
        connectedLabel: 'Okoti — session ya komeka na masini oyo',
        welcomeTitle: 'Boyei malamu!',
        demoNote: 'Lolenge ya komeka: compte etalelami te mpe mot de passe na yo etindami to ebombami te.',
        welcomeMessage: 'Session ya komeka ezali polele na onglet oyo. Authentification ya solo esalemi te.',
        signOut: 'Bima'
    },
    sw: {
        formTitle: 'Ingia', signIn: 'Ingia', connected: 'Umeingia (demo)',
        signInLabel: 'Fungua kuingia',
        connectedLabel: 'Umeingia — kipindi cha majaribio cha ndani',
        welcomeTitle: 'Karibu!',
        demoNote: 'Hali ya majaribio: akaunti haithibitishwi, na nenosiri lako halitumwi wala kuhifadhiwa.',
        welcomeMessage: 'Kipindi chako cha majaribio kinaendelea kwenye kichupo hiki. Uthibitishaji halisi haujafanyika.',
        signOut: 'Toka'
    },
    ar: {
        formTitle: 'تسجيل الدخول', signIn: 'دخول', connected: 'متصل (تجريبي)',
        signInLabel: 'فتح تسجيل الدخول',
        connectedLabel: 'متصل — جلسة تجريبية محلية',
        welcomeTitle: 'مرحبًا!',
        demoNote: 'وضع تجريبي: لا يتم التحقق من الحساب ولا يتم إرسال كلمة المرور أو حفظها.',
        welcomeMessage: 'جلستك التجريبية نشطة في علامة التبويب هذه. لم تتم مصادقة حقيقية.',
        signOut: 'تسجيل الخروج'
    }
};
const CLE_SESSION_DEMO = 'nova-auto-session-demo';
let sessionDemoActive = lireSessionDemo();

function lireSessionDemo() {
    try {
        return sessionStorage.getItem(CLE_SESSION_DEMO) === 'active';
    } catch (erreur) {
        console.warn('Impossible de lire la session de démonstration.', erreur);
        return false;
    }
}

function enregistrerSessionDemo() {
    try {
        sessionStorage.setItem(CLE_SESSION_DEMO, 'active');
    } catch (erreur) {
        console.warn('Impossible d’enregistrer la session de démonstration.', erreur);
    }
}

function supprimerSessionDemo() {
    try {
        sessionStorage.removeItem(CLE_SESSION_DEMO);
    } catch (erreur) {
        console.warn('Impossible de supprimer la session de démonstration.', erreur);
    }
}

function mettreAJourEtatConnexion() {
    const textes = textesConnexionDemo[langueActuelle] || textesConnexionDemo.fr;
    const boutonConnexion = document.querySelector('#connexion-boutton .boutton');
    const iconeConnexion = document.querySelector('#connexion-boutton i');

    if (boutonConnexion) {
        boutonConnexion.textContent = sessionDemoActive ? textes.connected : textes.signIn;
        boutonConnexion.setAttribute('aria-label', sessionDemoActive ? textes.connectedLabel : textes.signInLabel);
        boutonConnexion.title = sessionDemoActive ? textes.connectedLabel : textes.signInLabel;
    }
    if (iconeConnexion) {
        iconeConnexion.className = sessionDemoActive ? 'fas fa-user-check' : 'far fa-user';
        iconeConnexion.setAttribute('aria-label', sessionDemoActive ? textes.connectedLabel : textes.signInLabel);
    }
    document.querySelector('#connexion-boutton')?.classList.toggle('session-active', sessionDemoActive);

    const formulaire = document.querySelector('.dormulaire-conteneur form');
    if (!formulaire) {
        return;
    }

    formulaire.classList.toggle('session-active', sessionDemoActive);
    const titre = formulaire.querySelector('h3');
    const note = formulaire.querySelector('.notice-connexion-demo');
    const message = formulaire.querySelector('.message-connexion');
    const boutonDeconnexion = formulaire.querySelector('.deconnexion-session');
    if (titre) {
        titre.textContent = sessionDemoActive ? textes.welcomeTitle : textes.formTitle;
    }
    if (note) {
        note.textContent = textes.demoNote;
        note.hidden = sessionDemoActive;
    }
    if (message) {
        message.textContent = textes.welcomeMessage;
        message.hidden = !sessionDemoActive;
    }
    if (boutonDeconnexion) {
        boutonDeconnexion.textContent = textes.signOut;
        boutonDeconnexion.hidden = !sessionDemoActive;
    }
}

function lirePreference(cle, valeurParDefaut) {
    try {
        return localStorage.getItem(cle) || valeurParDefaut;
    } catch (erreur) {
        console.warn(`Impossible de lire la préférence « ${cle} ».`, erreur);
        return valeurParDefaut;
    }
}

function enregistrerPreference(cle, valeur) {
    try {
        localStorage.setItem(cle, valeur);
    } catch (erreur) {
        console.warn(`Impossible d’enregistrer la préférence « ${cle} ».`, erreur);
    }
}

function traduirePage(langue) {
    langueActuelle = langue;
    const dictionnaire = {
        ...(traductionsSite[langue] || {}),
        ...(textesAvis[langue] || {})
    };
    document.documentElement.lang = langue;
    document.documentElement.dir = langue === 'ar' ? 'rtl' : 'ltr';

    const parcours = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let noeud;
    while ((noeud = parcours.nextNode())) {
        if (!textesOriginaux.has(noeud)) {
            textesOriginaux.set(noeud, noeud.nodeValue);
        }

        const texteOriginal = textesOriginaux.get(noeud);
        const texte = texteOriginal.trim().replace(/\s+/g, ' ');
        const traduction = dictionnaire[texte];
        if (traduction) {
            const espacesAvant = texteOriginal.match(/^\s*/)[0];
            const espacesApres = texteOriginal.match(/\s*$/)[0];
            noeud.nodeValue = `${espacesAvant}${traduction}${espacesApres}`;
        } else {
            noeud.nodeValue = texteOriginal;
        }
    }

    const titreVehicules = document.querySelector('.vehicules .heading');
    if (titreVehicules && titreVehicules.querySelector('span')) {
        const titres = {
            fr: ['Vehicules', 'populaires'],
            en: ['Popular', 'vehicles'],
            es: ['Vehículos', 'populares'],
            ln: ['Mituka', 'oyo eyebani'],
            sw: ['Magari', 'maarufu'],
            ar: ['السيارات', 'الشائعة']
        };
        const partiesTitre = titres[langue] || titres.fr;
        titreVehicules.firstChild.nodeValue = `${partiesTitre[0]} `;
        titreVehicules.querySelector('span').firstChild.nodeValue = partiesTitre[1];
    }

    const titreEnVedette = document.querySelector('.fonction .heading');
    if (titreEnVedette && langue === 'en' && titreEnVedette.querySelector('span')) {
        titreEnVedette.firstChild.nodeValue = 'Featured ';
        titreEnVedette.querySelector('span').firstChild.nodeValue = 'cars';
        Array.from(titreEnVedette.childNodes).forEach(noeudTitre => {
            if (noeudTitre !== titreEnVedette.firstChild && noeudTitre.nodeType === Node.TEXT_NODE) {
                noeudTitre.nodeValue = '';
            }
        });
    }

    document.querySelectorAll('[placeholder], [aria-label], input[value]').forEach(element => {
        let originaux = attributsOriginaux.get(element);
        if (!originaux) {
            originaux = {};
            attributsOriginaux.set(element, originaux);
        }

        ['placeholder', 'aria-label', 'value'].forEach(attribut => {
            if (!element.hasAttribute(attribut)) {
                return;
            }
            if (originaux[attribut] === undefined) {
                originaux[attribut] = element.getAttribute(attribut);
            }
            const original = originaux[attribut];
            element.setAttribute(attribut, dictionnaire[original] || original);
        });
    });

    const boutonLangue = document.querySelector('#langue-site');
    if (boutonLangue) {
        boutonLangue.setAttribute('aria-label', dictionnaire['Changer de langue'] || 'Changer de langue');
    }
    const resultatVehicules = document.querySelector('#resultat-vehicules');
    if (resultatVehicules && resultatVehicules.textContent.trim()) {
        const nombre = document.querySelectorAll('.vehicules-slider .swiper-slide').length;
        resultatVehicules.textContent = nombre === 0
            ? dictionnaire['Aucun véhicule ne correspond à votre recherche.'] || 'Aucun véhicule ne correspond à votre recherche.'
            : texteResultatsVehicules(nombre);
    }
    const boutonTutoriel = document.querySelector('.bouton-tuto');
    if (boutonTutoriel) {
        const textes = contenuTutoriel[langue] || contenuTutoriel.fr;
        boutonTutoriel.textContent = textes.bouton;
        boutonTutoriel.setAttribute('aria-label', textes.bouton);
    }
    mettreAJourBoutonTheme();
    mettreAJourEtatConnexion();
    enregistrerPreference('nova-auto-langue', langue);
}

function texteResultatsVehicules(nombre) {
    const formats = {
        fr: valeur => `${valeur} véhicule${valeur > 1 ? 's' : ''} trouvé${valeur > 1 ? 's' : ''}.`,
        en: valeur => `${valeur} vehicle${valeur === 1 ? '' : 's'} found.`,
        es: valeur => `${valeur} vehículo${valeur === 1 ? '' : 's'} encontrado${valeur === 1 ? '' : 's'}.`,
        ln: valeur => `${valeur} motuka emonani.`,
        sw: valeur => `${valeur} ${valeur === 1 ? 'gari limepatikana' : 'magari yamepatikana'}.`,
        ar: valeur => `${valeur} سيارة متاحة.`
    };
    return formats[langueActuelle](nombre);
}

function mettreAJourBoutonTheme() {
    const bouton = document.querySelector('#mode-theme');
    if (!bouton) {
        return;
    }

    const estSombre = document.body.classList.contains('dark-mode');
    const textes = {
        fr: estSombre ? 'Mode clair' : 'Mode sombre',
        en: estSombre ? 'Light mode' : 'Dark mode',
        es: estSombre ? 'Modo claro' : 'Modo oscuro',
        ln: estSombre ? 'Lolenge ya pole' : 'Lolenge ya molili',
        sw: estSombre ? 'Hali ya mwanga' : 'Hali ya giza',
        ar: estSombre ? 'الوضع الفاتح' : 'الوضع الداكن'
    };
    const etiquette = textes[langueActuelle] || textes.fr;
    bouton.querySelector('span').textContent = etiquette;
    bouton.setAttribute('aria-label', etiquette);
    bouton.querySelector('i').className = `fas ${estSombre ? 'fa-sun' : 'fa-moon'}`;
}

function initialiserPreferencesSite() {
    const entete = document.querySelector('.header');
    const boutonConnexion = document.querySelector('#connexion-boutton');
    if (!entete || !boutonConnexion) {
        return;
    }

    const preferences = document.createElement('div');
    preferences.className = 'site-preferences';

    const selecteurLangue = document.createElement('select');
    selecteurLangue.id = 'langue-site';
    selecteurLangue.setAttribute('aria-label', 'Changer de langue');
    languesDisponibles.forEach(langue => {
        const option = document.createElement('option');
        option.value = langue;
        option.textContent = nomsLangues[langue];
        selecteurLangue.appendChild(option);
    });

    const boutonTheme = document.createElement('button');
    boutonTheme.id = 'mode-theme';
    boutonTheme.type = 'button';
    boutonTheme.className = 'preference-theme';
    boutonTheme.innerHTML = '<i class="fas fa-moon" aria-hidden="true"></i><span></span>';
    const boutonTutoriel = document.createElement('button');
    boutonTutoriel.type = 'button';
    boutonTutoriel.className = 'bouton-tuto';
    boutonTutoriel.textContent = 'Tuto';
    preferences.append(selecteurLangue, boutonTheme, boutonTutoriel);
    entete.insertBefore(preferences, boutonConnexion);

    const langueEnregistree = lirePreference('nova-auto-langue', 'fr');
    langueActuelle = languesDisponibles.includes(langueEnregistree) ? langueEnregistree : 'fr';
    selecteurLangue.value = langueActuelle;

    if (lirePreference('nova-auto-theme', 'light') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    selecteurLangue.addEventListener('change', () => traduirePage(selecteurLangue.value));
    boutonTheme.addEventListener('click', () => {
        const estSombre = document.body.classList.toggle('dark-mode');
        enregistrerPreference('nova-auto-theme', estSombre ? 'dark' : 'light');
        mettreAJourBoutonTheme();
    });

    traduirePage(langueActuelle);
}

initialiserPreferencesSite();

function initialiserTutoriel() {
    const bouton = document.querySelector('.bouton-tuto');
    if (!bouton) {
        return;
    }

    const tutoriel = document.createElement('div');
    tutoriel.className = 'tuto-overlay';
    tutoriel.hidden = true;
    tutoriel.setAttribute('aria-hidden', 'true');
    tutoriel.innerHTML = `
        <div class="tuto-fond" aria-hidden="true"></div>
        <section class="tuto-panneau" role="dialog" aria-modal="true" aria-labelledby="titre-tuto" aria-describedby="description-tuto">
            <button type="button" class="tuto-fermer" aria-label="Fermer le tutoriel">&times;</button>
            <p class="tuto-progression"></p>
            <h2 id="titre-tuto"></h2>
            <p id="description-tuto" aria-live="polite"></p>
            <div class="tuto-actions">
                <button type="button" class="tuto-precedent"></button>
                <button type="button" class="boutton tuto-suivant"></button>
            </div>
        </section>`;
    document.body.appendChild(tutoriel);

    const definitions = [
        {selecteur: '.header', cle: 'navigation'},
        {selecteur: '.site-preferences', cle: 'preferences'},
        {selecteur: '.vehicules-filtres', cle: 'filtres'},
        {selecteur: '.vehicules-slider .swiper-slide-active, .featured-slider .swiper-slide-active', cle: 'vehicules'},
        {selecteur: '.bouton-demande-avis', cle: 'avisWhatsApp'},
        {selecteur: '.services .box-conteneur .box', cle: 'services'},
        {selecteur: '.review-slider .swiper-slide-active', cle: 'evaluations'},
        {selecteur: '.contact .row form', cle: 'contact'}
    ];

    const progression = tutoriel.querySelector('.tuto-progression');
    const titre = tutoriel.querySelector('#titre-tuto');
    const description = tutoriel.querySelector('#description-tuto');
    const boutonFermer = tutoriel.querySelector('.tuto-fermer');
    const boutonPrecedent = tutoriel.querySelector('.tuto-precedent');
    const boutonSuivant = tutoriel.querySelector('.tuto-suivant');
    let etapes = [];
    let indexEtape = 0;
    let cibleMiseEnAvant = null;
    let cadreMisEnAvant = null;
    let elementAvantOuverture = null;

    const retirerMiseEnAvant = () => {
        cibleMiseEnAvant?.classList.remove('tuto-cible', 'tuto-positionne');
        cadreMisEnAvant?.classList.remove('tuto-eleve');
        cibleMiseEnAvant = null;
        cadreMisEnAvant = null;
    };

    const afficherEtape = () => {
        retirerMiseEnAvant();
        const etape = etapes[indexEtape];
        const textes = contenuTutoriel[langueActuelle] || contenuTutoriel.fr;
        const cible = etape.element;
        const cadre = cible.closest('.header, .swiper') || cible;

        cible.scrollIntoView({behavior: 'smooth', block: 'center'});
        cadre.classList.add('tuto-eleve');
        cible.classList.add('tuto-cible');
        if (getComputedStyle(cible).position === 'static') {
            cible.classList.add('tuto-positionne');
        }
        cibleMiseEnAvant = cible;
        cadreMisEnAvant = cadre;

        progression.textContent = textes.progression(indexEtape + 1, etapes.length);
        titre.textContent = textes.titre;
        description.textContent = textes.etapes[etape.cle];
        boutonFermer.setAttribute('aria-label', textes.fermer);
        boutonPrecedent.textContent = textes.precedent;
        boutonPrecedent.disabled = indexEtape === 0;
        boutonSuivant.textContent = indexEtape === etapes.length - 1 ? textes.terminer : textes.suivant;
    };

    const fermer = () => {
        retirerMiseEnAvant();
        tutoriel.classList.remove('visible');
        tutoriel.hidden = true;
        tutoriel.setAttribute('aria-hidden', 'true');
        if (elementAvantOuverture instanceof HTMLElement && elementAvantOuverture.isConnected) {
            elementAvantOuverture.focus();
        }
    };

    bouton.addEventListener('click', () => {
        etapes = definitions
            .map(etape => ({
                cle: etape.cle,
                element: document.querySelector(etape.selecteur)
            }))
            .filter(etape => etape.element && etape.element.getClientRects().length > 0);

        if (etapes.length === 0) {
            return;
        }

        indexEtape = 0;
        elementAvantOuverture = document.activeElement;
        tutoriel.hidden = false;
        tutoriel.setAttribute('aria-hidden', 'false');
        afficherEtape();
        requestAnimationFrame(() => tutoriel.classList.add('visible'));
        boutonFermer.focus();
    });

    boutonFermer.addEventListener('click', fermer);
    tutoriel.querySelector('.tuto-fond').addEventListener('click', fermer);
    boutonPrecedent.addEventListener('click', () => {
        if (indexEtape > 0) {
            indexEtape -= 1;
            afficherEtape();
        }
    });
    boutonSuivant.addEventListener('click', () => {
        if (indexEtape === etapes.length - 1) {
            fermer();
        } else {
            indexEtape += 1;
            afficherEtape();
        }
    });
    document.addEventListener('keydown', event => {
        if (tutoriel.hidden) {
            return;
        }
        if (event.key === 'Escape') {
            fermer();
        } else if (event.key === 'ArrowRight' && indexEtape < etapes.length - 1) {
            indexEtape += 1;
            afficherEtape();
        } else if (event.key === 'ArrowLeft' && indexEtape > 0) {
            indexEtape -= 1;
            afficherEtape();
        }
    });
}

initialiserTutoriel();

menu.onclick = () =>{
    menu.classList.toggle('fa-times');
    navigation.classList.toggle('active');
} 

function initialiserConnexion() {
    const boutonConteneur = document.querySelector('#connexion-boutton');
    const fenetre = document.querySelector('.dormulaire-conteneur');
    const formulaire = fenetre?.querySelector('form');
    const champEmail = formulaire?.querySelector('input[type="email"]');
    const champMotDePasse = formulaire?.querySelector('input[type="password"]');
    const boutonFermer = document.querySelector('#fermeture-dormulaire');
    const iconeConnexion = boutonConteneur?.querySelector('i');

    if (!boutonConteneur || !fenetre || !formulaire || !champEmail || !champMotDePasse || !boutonFermer) {
        console.error('Le formulaire de connexion est incomplet sur cette page.');
        return;
    }

    champEmail.required = true;
    champMotDePasse.required = true;

    const note = document.createElement('p');
    note.className = 'notice-connexion-demo';
    note.setAttribute('role', 'note');
    const message = document.createElement('p');
    message.className = 'message-connexion';
    message.setAttribute('role', 'status');
    message.setAttribute('aria-live', 'polite');
    message.hidden = true;
    formulaire.querySelector('h3').insertAdjacentElement('afterend', note);
    note.insertAdjacentElement('afterend', message);

    const boutonDeconnexion = document.createElement('button');
    boutonDeconnexion.className = 'boutton deconnexion-session';
    boutonDeconnexion.type = 'button';
    boutonDeconnexion.hidden = true;
    formulaire.appendChild(boutonDeconnexion);

    if (iconeConnexion) {
        iconeConnexion.setAttribute('role', 'button');
        iconeConnexion.setAttribute('tabindex', '0');
    }

    boutonConteneur.addEventListener('click', () => fenetre.classList.toggle('active'));
    iconeConnexion?.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            fenetre.classList.toggle('active');
        }
    });
    boutonFermer.addEventListener('click', () => fenetre.classList.remove('active'));
    formulaire.addEventListener('submit', event => {
        event.preventDefault();
        if (!formulaire.checkValidity()) {
            formulaire.reportValidity();
            return;
        }

        sessionDemoActive = true;
        enregistrerSessionDemo();
        champEmail.value = '';
        champMotDePasse.value = '';
        mettreAJourEtatConnexion();
    });
    boutonDeconnexion.addEventListener('click', () => {
        sessionDemoActive = false;
        supprimerSessionDemo();
        formulaire.reset();
        mettreAJourEtatConnexion();
    });

    mettreAJourEtatConnexion();
}

initialiserConnexion();


window.onscroll = () =>{ 

    if (window.scrollY > 0) {
        document.querySelector('.header').classList.add('active');
    } else {
        document.querySelector('.header').classList.remove('active');
    }

    menu.classList.remove('fa-times');
    navigation.classList.remove('active');
}


window.onload = () =>{

    if (window.scrollY > 0) {
        document.querySelector('.header').classList.add('active');
    } else {
        document.querySelector('.header').classList.remove('active');
    }

}

document.querySelectorAll('.acceuil').forEach(section => {
    section.onmousemove = (e) => {
        document.querySelectorAll('.acceuil-parallax').forEach(elm => {
            let speed = elm.getAttribute('data-speed');

            let x = (window.innerWidth - e.pageX * speed) / 90;
            let y = (window.innerHeight - e.pageY * speed) / 90;

            elm.style.transform = `translateX(${y}px) translateY(${x}px)`;
        });
    };

    section.onmouseleave = () => {
        document.querySelectorAll('.acceuil-parallax').forEach(elm => {
            elm.style.transform = `translateX(0px) translateY(0px)`;
        });
    };
});

var vehiculesSwiper = new Swiper (".vehicules-slider", {
    slidesPerView: 1, 
    spaceBetween: 20,
    loop: false,
    grabCursor: true,
    centeredSlides: true,
    autoplay: {
       delay: 2500,
       disableOnInteraction: false,
    }, 
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2, 
        },
        991: {
            slidesPerView: 3, 
        },
    },
})

const rechercheVehicule = document.querySelector('#recherche-vehicule');
const categorieVehicule = document.querySelector('#categorie-vehicule');
const resultatVehicules = document.querySelector('#resultat-vehicules');

if (rechercheVehicule && categorieVehicule && resultatVehicules) {
    const wrapperVehicules = document.querySelector('.vehicules-slider .swiper-wrapper');
    const toutesLesVoitures = Array.from(wrapperVehicules.querySelectorAll('.swiper-slide'));

    const filtrerVehicules = () => {
        const recherche = rechercheVehicule.value.trim().toLocaleLowerCase();
        const categorie = categorieVehicule.value;
        const voituresFiltrees = toutesLesVoitures.filter(voiture => {
            const contenu = voiture.querySelector('.contenus');
            const texteRecherche = contenu
                ? Array.from(contenu.querySelectorAll('h3, .price, p')).map(element => element.textContent).join(' ')
                : voiture.textContent;
            const correspondRecherche = texteRecherche.toLocaleLowerCase().includes(recherche);
            const correspondCategorie = categorie === 'toutes' || voiture.dataset.categorie === categorie;
            return correspondRecherche && correspondCategorie;
        });

        toutesLesVoitures.forEach(voiture => voiture.remove());
        voituresFiltrees.forEach(voiture => wrapperVehicules.appendChild(voiture));
        vehiculesSwiper.update();
        if (voituresFiltrees.length > 0) {
            vehiculesSwiper.slideTo(0, 0, false);
        }

        const messagesVehicules = traductionsSite[langueActuelle] || {};
        resultatVehicules.textContent = voituresFiltrees.length === 0
            ? messagesVehicules['Aucun véhicule ne correspond à votre recherche.'] || 'Aucun véhicule ne correspond à votre recherche.'
            : texteResultatsVehicules(voituresFiltrees.length);
    };

    rechercheVehicule.addEventListener('input', filtrerVehicules);
    categorieVehicule.addEventListener('change', filtrerVehicules);
}


var swiper = new Swiper (".featured-slider", {
    slidesPerView: 1, 
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
    centeredSlides: true,
    autoplay: {
       delay: 2500,
       disableOnInteraction: false,
    }, 
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: {
            slidesPerView: 1, 
        },
        768: {
            slidesPerView: 2, 
        },
        991: {
            slidesPerView: 3,
        },
    },
})




var swiper = new Swiper (".review-slider", {
    slidesPerView: 1, 
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
    centeredSlides: true,
    autoplay: {
       delay: 9500,
       disableOnInteraction: false,
    }, 
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        0: {
            slidesPerView: 1, 
        },
        768: {
            slidesPerView: 2, 
        },
        991: {
            slidesPerView: 3, 
        },
    },
})

function initialiserDemandesAvis() {
    const cartesVoitures = document.querySelectorAll(
        '.vehicules-slider .swiper-slide.box, .featured-slider .swiper-slide.box'
    );
    if (cartesVoitures.length === 0) {
        return;
    }

    cartesVoitures.forEach(carte => {
        if (carte.querySelector('[data-demande-avis]')) {
            return;
        }

        carte.querySelector('a.boutton')?.remove();
        const nom = carte.querySelector('h3')?.textContent.trim() || 'un véhicule';
        const prix = carte.querySelector('.price')?.textContent.trim();
        const message = `Bonjour Nova Auto, j'aimerais avoir votre avis concernant le véhicule ${nom}${prix ? ` (prix affiché : ${prix})` : ''}. Merci.`;
        const lienAvis = document.createElement('a');
        lienAvis.className = 'boutton bouton-demande-avis';
        lienAvis.dataset.demandeAvis = 'true';
        lienAvis.href = `https://wa.me/243980019343?text=${encodeURIComponent(message)}`;
        lienAvis.target = '_blank';
        lienAvis.rel = 'noopener noreferrer';
        lienAvis.textContent = 'Demander un avis';
        carte.appendChild(lienAvis);
    });

    traduirePage(langueActuelle);

    if (vehiculesSwiper) {
        vehiculesSwiper.update();
    }
    document.querySelectorAll('.featured-slider').forEach(slider => {
        if (slider.swiper) {
            slider.swiper.update();
        }
    });
}

initialiserDemandesAvis();
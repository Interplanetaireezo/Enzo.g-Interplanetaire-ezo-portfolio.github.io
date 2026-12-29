(function () {
    const translations = [
        ['Home', 'Accueil'],
        ['About', 'À propos'],
        ['About me', 'À propos de moi'],
        ['Commissions', 'Commissions'],
        ['Contact', 'Contact'],
        ['Portfolio', 'Portfolio'],
        ['Home page', 'Accueil'],
        ['Main navigation', 'Navigation principale'],
        ['Interplanétaire_ezo, home', 'Interplanétaire_ezo, accueil'],
        ['Interplanétaire, home', 'Interplanétaire, accueil'],
        ['Cover video', 'Vidéo de couverture'],
        ['Interplanétaire video banner', 'Bannière vidéo Interplanétaire'],
        ['Your browser does not support HTML5 video.', 'Votre navigateur ne prend pas en charge les vidéos HTML5.'],
        ['15-France-He/him', '15 ans — France — il/lui'],
        ['Multidisciplinary artist (video producer, 3D generalist, game writer / director / designer, 2D artist, etc.)', 'Artiste multidisciplinaire (réalisateur vidéo, artiste 3D, scénariste / réalisateur / concepteur de jeux, artiste 2D, etc.)'],
        ["Hi I'm Enzo.G alias Interplanétaire_ezo", 'Salut, je suis Enzo.G, alias Interplanétaire_ezo.'],
        ['Maybe you know me from the Mascot Massacre renders or from other creators.', 'Tu me connais peut-être grâce aux rendus pour Mascot Massacre ou pour d’autres créateurs.'],
        ['Or perhaps from my games, especially the one currently in production at Interssacre Games, where I serve as director.', 'Ou peut-être grâce à mes jeux, en particulier celui actuellement en production chez Interssacre Games, dont je suis le directeur.'],
        ["I've been passionate about horror and psychology since I was a kid. Mob Entertainment's Poppy Playtime really got me into gaming and led me to 3D.", "L'horreur et la psychologie me passionnent depuis l'enfance. Poppy Playtime, de Mob Entertainment, m'a vraiment donné le goût du jeu vidéo et m'a conduit vers la 3D."],
        ['Today, I create content through commissions, by developing my own video games and creating content for my account.', 'Aujourd’hui, je crée du contenu pour des commandes, développe mes propres jeux vidéo et publie des créations sur mes réseaux.'],
        ["I'm always trying to innovate and stand out by creating work that reflects current trends and people's interests, while offering an escape from today's world and drawing attention to its problems.", "J’essaie d’innover constamment et de me démarquer avec des créations qui reflètent les tendances et les envies actuelles, tout en offrant une échappatoire et en mettant en lumière les problèmes du monde d’aujourd’hui."],
        ['Learn more', 'En savoir plus'],
        ['Portrait of Sawyer', 'Portrait de Sawyer'],
        ['Blender / Unreal Engine 5 / Krita / After Effects / Photoshop /Adobe Audition', 'Blender / Unreal Engine 5 / Krita / After Effects / Photoshop / Adobe Audition'],
        ['PlayerintheGel banner', 'Bannière PlayerintheGel'],
        ['Character falling into a dark PlayerintheGel scene', 'Personnage tombant dans une scène sombre de PlayerintheGel'],
        ["Ashes, ashes; I’ll reduce you to ashes", 'Cendres, cendres ; je te réduirai en cendres'],
        ['Karma will bring you down to the ground', 'Le karma te fera tomber plus bas que terre'],
        ['Betrayal is futile; facing the consequences will be much more complicated… for you', 'La trahison ne sert à rien ; assumer les conséquences sera bien plus compliqué… pour toi'],
        ['More SOON ^^', 'Bientôt ^^'],
        ['You have a project ?', 'Tu as un projet ?'],
        ['Contact me :)', 'Contacte-moi :)'],
        ['Your name', 'Ton nom'],
        ["What's your name?", "Comment tu t'appelles ?"],
        ['Your email address', 'Ton adresse e-mail'],
        ['you@example.com', 'toi@exemple.fr'],
        ['Your message', 'Ton message'],
        ['Tell me about it...', 'Raconte-moi...'],
        ['Send message', 'Envoyer le message'],
        ['Remember to replace your-email@example.com with your email address.', 'Pense à remplacer ton-adresse@email.com par ton adresse e-mail.'],
        ['Find me on social media ↗', 'Retrouve-moi sur les réseaux ↗'],
        ['Made to order', 'Création sur demande'],
        ["Do you have an idea or project in mind but lack the skills needed for certain tasks?", "Tu as une idée ou un projet en tête mais tu n'as pas les qualifications nécessaires pour certaines tâches ?"],
        ['How it works', 'Comment ça marche'],
        ['The vast majority of the time, my services are free of charge; however, depending on the complexity and the time required, a fee may apply.', 'La plupart du temps, mes services sont gratuits. Toutefois, des frais peuvent s’appliquer selon la complexité et le temps nécessaire.'],
        ['In the case of formal employment, services may be provided without a direct monetary fee—depending on the hiring group—provided that the compensation in the form of exposure is commensurate with the work delivered.', 'Dans le cadre d’un emploi officiel, mes services peuvent être fournis sans rémunération directe, selon le groupe qui recrute, à condition que la visibilité offerte soit proportionnelle au travail réalisé.'],
        ['I am primarily open to opportunities in video game production or projects for content creators.', 'Je suis principalement ouvert aux opportunités dans la production de jeux vidéo et aux projets pour les créateurs de contenu.'],
        ['Please contact me for further details.', 'Contacte-moi pour en savoir plus.'],
        ['Types of commissions', 'Différents types de commandes'],
        ['PP & Banner', 'Photo de profil et bannière'],
        ['3D Model', 'Modèle 3D'],
        ['Looking for a new banner or profile picture for your account?', 'Tu cherches une nouvelle bannière ou photo de profil pour ton compte ?'],
        ['Price : Free', 'Prix : gratuit'],
        ['Price: Free', 'Prix : gratuit'],
        ['Price: Free*', 'Prix : gratuit*'],
        ['Want to bring your character to life?', 'Tu veux donner vie à ton personnage ?'],
        ['*Depending on complexity, or if a rig or animations are requested, there may be a charge; please contact me directly for more information.', '*Des frais peuvent s’appliquer selon la complexité ou si un rig ou des animations sont demandés. Contacte-moi pour en savoir plus.'],
        ['Small Render', 'Petit rendu'],
        ['Small render for thumbnails, posts, etc...', 'Petit rendu pour des miniatures, publications, etc.'],
        ['Big Render', 'Grand rendu'],
        ['Big render for an event, thumbnail, giveaway, poster, etc.', 'Grand rendu pour un événement, une miniature, un concours, une affiche, etc.'],
        ['*Depending on complexity and time required, there may be a charge; please contact me directly for more information.', '*Des frais peuvent s’appliquer selon la complexité et le temps nécessaire. Contacte-moi pour en savoir plus.'],
        ['Video production', 'Production vidéo'],
        ['Do you need 3D video and animations for your video?', 'Tu as besoin de vidéos et d’animations 3D pour tes projets ?'],
        ['Price : Free*', 'Prix : gratuit*'],
        ['*Example video coming soon*', '*Exemple vidéo à venir*'],
        ['Video Production Premium', 'Production vidéo premium'],
        ['SOON', 'BIENTÔT'],
        ['Price: ???', 'Prix : à définir'],
        ['Video Game', 'Jeu vidéo'],
        ['Are you a content creator looking to build your own narrative-driven game? Or perhaps a video game company in search of a game director, writer, or designer? I’m at your disposal!', 'Tu es créateur de contenu et tu souhaites créer ton propre jeu narratif ? Ou une entreprise de jeux vidéo à la recherche d’un directeur, scénariste ou concepteur ? Je suis à ta disposition !'],
        ['To find out the cost of the project, please contact me.', 'Pour connaître le coût du projet, contacte-moi.'],
        ['Teaser or Trailer ?', 'Teaser ou bande-annonce ?'],
        ['You need a teaser or a trailer for your game/show/video/project?', 'Tu as besoin d’un teaser ou d’une bande-annonce pour ton jeu, émission, vidéo ou projet ?'],
        ['Price: To be discussed based on quality, duration, content, ...', 'Prix : à discuter selon la qualité, la durée, le contenu, etc.'],
        ['Others ?', 'Autre chose ?'],
        ['You need something else for your project related to video games or 3D? Contact me!', 'Tu as besoin d’autre chose en lien avec les jeux vidéo ou la 3D ? Contacte-moi !'],
        ['Price: To be discussed', 'Prix : à discuter'],
        ['Other', 'Autre'],
        ['To discuss an idea or request a quote, visit the contact page.', "Pour discuter d'une idée ou demander un devis, passe par la page contact."],
        ['Contact me', 'Me contacter'],
        ['Enlarge image 14', 'Agrandir l’image 14'],
        ['Profile picture and banner example — image 14', 'Exemple de photo de profil et de bannière — image 14'],
        ['Enlarge Mr. Sculptor 3D model', 'Agrandir le modèle 3D de Mr. Sculptor'],
        ['Enlarge MM Harley plushie image', 'Agrandir l’image MM Harley plushie'],
        ['MM Harley plushie artwork', 'Visuel peluche Harley de MM'],
        ['Enlarge MM Giveaway image', 'Agrandir l’image MM Giveaway'],
        ['MM Giveaway artwork', 'Visuel du concours MM'],
        ['Enlarge video production image', 'Agrandir l’image de production vidéo'],
        ['Mr. Sculptor artwork — coming soon', 'Visuel de Mr. Sculptor — à venir'],
        ['Discover the Poppy Playtime Chapter 6 project', 'Découvrir le projet Poppy Playtime Chapter 6'],
        ['Poppy Playtime Chapter 6 teaser', 'Teaser de Poppy Playtime Chapter 6'],
        ['Image 14 full size', 'Image 14 en taille entière'],
        ['Image 14 enlarged', 'Image 14 agrandie'],
        ['Close enlarged image', 'Fermer l’image agrandie'],
        ['Your turn', 'À ton tour'],
        ['Have a question, an idea, or a project proposal? Get in touch.', 'Une question, une idée ou une proposition de projet ? Écris-moi.'],
        ['Subject', 'Objet'],
        ['The subject of your message', 'Le sujet de ton message'],
        ['Replace your-email@example.com in the code with your address. This form opens your email app.', "Remplace ton-adresse@email.com dans le code par ton adresse. Ce formulaire ouvre le logiciel de messagerie."],
        ['Elsewhere in the galaxy', 'Ailleurs dans la galaxie'],
        ['My social media', 'Mes réseaux'],
        ['Other social network', 'Autre réseau'],
        ['Other network ↗', 'Autre réseau ↗'],
        ['Replace these links with your profile URLs.', 'Remplace ces liens par les adresses de tes profils.'],
        ['Back to home ↗', "Retour à l'accueil ↗"],
        ['Animated portfolio banner', 'Bannière portfolio animée'],
        ['MY PORTFOLIO animated banner', 'Bannière animée MY PORTFOLIO'],
        ['My projects', 'Mes projets'],
        ['A glimpse of my work', 'Un aperçu de mon travail'],
        ['Collaborations', 'Collaborations'],
        ['Projects', 'Les projets'],
        ['Replace the blocks below with images and titles of your projects. We can then link them to dedicated project pages.', 'Remplace les blocs ci-dessous par les images de tes projets et leurs titres. Nous pourrons ensuite les relier à une page dédiée pour chaque projet.'],
        ['Have a project in mind? Contact me ↗', 'Un projet en tête ? Contacte-moi ↗'],
        ['Talk about your project ↗', 'Parlons de ton projet ↗'],
        ['My collaborations and work', 'Mes collaborations et travaux'],
        ['View the Mascot Massacre project', 'Voir le projet Mascot Massacre'],
        ['Mascot Massacre project artwork', 'Visuel du projet Mascot Massacre'],
        ['View the Mr. Sculptor project', 'Voir le projet Mr. Sculptor'],
        ['Mr. Sculptor project artwork', 'Visuel du projet Mr. Sculptor'],
        ['View the Poppy Playtime Chapter 6 project', 'Voir le projet Poppy Playtime Chapter 6'],
        ['Poppy Playtime Chapter 6: Our Better World thumbnail', 'Miniature Poppy Playtime Chapter 6: Our Better World'],
        ['View my work', 'Voir Mes travaux'],
        ['My work, image 10', 'Visuel Mes travaux, image 10'],
        ['A glimpse of my work.', 'Un aperçu de mon travail.'],
        ['My work', 'Mes travaux'],
        ['My work — image 10', 'Visuel Mes travaux — image 10'],
        ['Back to portfolio', 'Retour au portfolio'],
        ['Any use of my work without my permission is strictly prohibited.', 'Toute utilisation de mes travaux sans autorisation de ma part est strictement interdite.'],
        ['WrongSideOutRemake by Enzo.G video', 'Vidéo WrongSideOutRemake by Enzo.G'],
        ['My work gallery', 'Galerie Mes travaux'],
        ['My work — image 11', 'Mes travaux — image 11'],
        ['My work — image 12', 'Mes travaux — image 12'],
        ['My work — image 13', 'Mes travaux — image 13'],
        ['My work — image 14', 'Mes travaux — image 14'],
        ['My work — image 15', 'Mes travaux — image 15'],
        ['My work — image 16', 'Mes travaux — image 16'],
        ['My work — image 17', 'Mes travaux — image 17'],
        ['My work — image 18', 'Mes travaux — image 18'],
        ['My work videos', 'Vidéos Mes travaux'],
        ['Last image of my work', 'Dernière image Mes travaux'],
        ['My work — image 19', 'Mes travaux — image 19'],
        ['Main image of the Mascot Massacre project', 'Image principale du projet Mascot Massacre'],
        ['Mascot Massacre gallery', 'Galerie Mascot Massacre'],
        ['Working for Mascot Massacre since April 2026 as a 3D artist creating renders.', 'Travaillant pour Mascot Massacre depuis avril 2026 en tant qu’artiste 3D créant des rendus.'],
        ['An independent media outlet mainly covering mascot horror video game news.', 'Média indépendant couvrant principalement l’actualité des jeux vidéo mascot horror.'],
        ['Sawyer render', 'Rendu de Sawyer'],
        ['Giblet render', 'Rendu de Giblet'],
        ['Syringeon render', 'Rendu de Syringeon'],
        ['Mascot Massacre render 26', 'Rendu Mascot Massacre 26'],
        ['Mascot Massacre giveaway artwork', 'Visuel du giveaway Mascot Massacre'],
        ['Lilydoll render', 'Rendu de Lilydoll'],
        ['Factory explosion render', "Rendu de l'explosion de l'usine"],
        ['Harley Sawyer plush render', 'Rendu peluche Harley Sawyer'],
        ['Main image of the Mr. Sculptor project', 'Image principale du projet Mr. Sculptor'],
        ['Mr. Sculptor is a content creator covering mascot horror video games.', 'Mr. Sculptor est un créateur de contenu consacré aux jeux vidéo mascot horror.'],
        ['Partnered with Euphorics Brothers & Pichón Games.', 'En partenariat avec Euphorics Brothers & Pichón Games.'],
        ['Mr. Sculptor gallery', 'Galerie Mr. Sculptor'],
        ['Mr. Sculptor — Better Place artwork', 'Visuel Mr. Sculptor — Better Place'],
        ['Mr. Sculptor 3D model', 'Modèle 3D de Mr. Sculptor'],
        ['Mr. Sculptor with Opila Bird artwork', 'Visuel de Mr. Sculptor avec Opila Bird'],
        ['More Mr. Sculptor artwork coming soon', 'Autres visuels de Mr. Sculptor à venir'],
        ['Fangame by Interssacre Games (supported by Mascot Massacre)', 'Fan game by Interssacre Games (supported by Mascot Massacre)'],
        ['Poppy Playtime Chapter 6: Our Better World, fan game by Interssacre Games', 'Poppy Playtime Chapter 6: Our Better World, fangame par Interssacre Games'],
        ['A fangame', 'Un fangame'],
        ['I am personally leading the project and serve as co-director of Interssacre Games alongside KimFurrii', 'Je dirige le projet et suis codirecteur d’Interssacre Games aux côtés de KimFurrii.'],
        ['Interssacre Games is currently a team composed of 22 fans of the *Poppy Playtime* franchise.', 'Interssacre Games est actuellement une équipe de 22 fans de la franchise *Poppy Playtime*.'],
        ['I act as the game director, writer, and designer; I handle a wide range of tasks and oversee the entire production process.', 'Je suis directeur du jeu, scénariste et concepteur ; je m’occupe de nombreuses tâches et supervise toute la production.'],
        ['My primary focus is creating 3D models and managing the game’s development within Unreal Engine 5.', 'Je me concentre principalement sur la création de modèles 3D et le développement du jeu sous Unreal Engine 5.'],
        ["The fan game is still in production, so much of its content can't be shown yet. Stay tuned!", 'Le fangame est toujours en production et de nombreux éléments ne peuvent pas encore être dévoilés. Restez à l’écoute !'],
        ['Teaser 2', 'Teaser 2'],
        ['Poppy Playtime Chapter 6 — Our Better World: project video', 'Poppy Playtime Chapter 6 — Our Better World: vidéo du projet'],
        ['Open video on YouTube ↗', 'Ouvrir la vidéo sur YouTube ↗'],
        ['Teaser 2 - Screenshots', 'Teaser 2 — Captures d’écran'],
        ['Choose a project image', 'Choisir une image du projet'],
        ['View Screen 1 enlarged', 'Afficher Screen 1 en grand'],
        ['View Screen 2 enlarged', 'Afficher Screen 2 en grand'],
        ['View Screen 3 enlarged', 'Afficher Screen 3 en grand'],
        ['View Screen 4 enlarged', 'Afficher Screen 4 en grand'],
        ['View Screen 5 enlarged', 'Afficher Screen 5 en grand'],
        ['View We Are a Family enlarged', 'Afficher We Are a Family en grand'],
        ['Screenshot 1', "Capture d'écran 1"],
        ['Screenshot 2', "Capture d'écran 2"],
        ['Screenshot 3', "Capture d'écran 3"],
        ['Screenshot 4', "Capture d'écran 4"],
        ['Screenshot 5', "Capture d'écran 5"],
        ['This second teaser was created by me, and the music was composed by the talented member of our team, VALO.mp4', 'J’ai créé ce deuxième teaser et la musique a été composée par le talentueux membre de notre équipe, VALO.mp4.'],
        ['VALO.mp4’s portfolio: https://valomp4.netlify.app/index.html', 'Portfolio de VALO.mp4 : https://valomp4.netlify.app/index.html'],
        ['This teaser was featured during the Spooky Game Fest; an online video game event dedicated to the horror genre, with a particular focus on mascot horror and independent productions—which centers on the premiere of exclusive trailers and teasers.\nThe event was organized by Mascot Massacre, LumajusoTV, Kauflee, and SmacknPie.', 'Ce teaser a été présenté au Spooky Game Fest, un événement en ligne consacré aux jeux vidéo d’horreur, en particulier au mascot horror et aux productions indépendantes, avec des avant-premières de bandes-annonces et de teasers exclusifs.\nL’événement était organisé par Mascot Massacre, LumajusoTV, Kauflee et SmacknPie.'],
        ["I also contributed to the event's preparation by creating several render kits (see the Mascot Massacre page in my portfolio).", 'J’ai également contribué à la préparation de l’événement en créant plusieurs kits de rendu (voir la page Mascot Massacre de mon portfolio).'],
        ['Teaser 1', 'Teaser 1'],
        ['Poppy Playtime Chapter 6 — additional video', 'Poppy Playtime Chapter 6 — vidéo complémentaire'],
        ['Teaser 1 - Screenshots', 'Teaser 1 — Captures d’écran'],
        ['Choose another screenshot', 'Choisir une capture supplémentaire'],
        ['View teaser 1 enlarged', 'Afficher le teaser 1 en grand'],
        ['View teaser 2 enlarged', 'Afficher le teaser 2 en grand'],
        ['View teaser 3 enlarged', 'Afficher le teaser 3 en grand'],
        ['View YouTube banner enlarged', 'Afficher la bannière YouTube en grand'],
        ['Teaser 1 screenshot', 'Capture teaser 1'],
        ['Teaser 2 screenshot', 'Capture teaser 2'],
        ['Teaser 3 screenshot', 'Capture teaser 3'],
        ['Fan-made Poppy Playtime Chapter 6 YouTube banner', 'Bannière YouTube fanmade de Poppy Playtime Chapter 6'],
        ['The page is empty for now :(', 'La page est encore vide pour le moment :('],
        ['The content will be added soon ^^', 'Le contenu sera bientôt ajouté ^^'],
        ['Let’s get to know each other ↗', 'Faisons connaissance ↗'],
        ['Interplanétaire — Home', 'Interplanétaire — Accueil'],
        ['About — Interplanétaire', 'À propos — Interplanétaire'],
        ['Commissions — Interplanétaire', 'Commissions — Interplanétaire'],
        ['Contact — Interplanétaire', 'Contact — Interplanétaire'],
        ['Portfolio — Interplanétaire', 'Portfolio — Interplanétaire'],
        ['Portfolio — Interplanétaire_ezo', 'Portfolio — Interplanétaire_ezo'],
        ['My work — Interplanétaire_ezo', 'Mes travaux — Interplanétaire_ezo'],
        ['Mascot Massacre — Interplanétaire_ezo', 'Mascot Massacre — Interplanétaire_ezo'],
        ['Mr. Sculptor — Interplanétaire_ezo', 'Mr. Sculptor — Interplanétaire_ezo'],
        ['Poppy Playtime Chapter 6 — Interplanétaire_ezo', 'Poppy Playtime Chapter 6 — Interplanétaire_ezo'],
        ['Welcome to the universe of Interplanétaire.', 'Bienvenue dans l’univers d’Interplanétaire.']
    ];

    const englishToFrench = new Map();
    const frenchToEnglish = new Map();
    translations.forEach(function (pair) {
        englishToFrench.set(pair[0].replace(/\s+/g, ' ').trim(), pair[1]);
        frenchToEnglish.set(pair[1].replace(/\s+/g, ' ').trim(), pair[0]);
    });

    function normalize(value) {
        return value.replace(/\s+/g, ' ').trim();
    }

    function translate(value, language) {
        const key = normalize(value);
        if (language === 'fr') {
            return englishToFrench.get(key) || key;
        }
        return frenchToEnglish.get(key) || key;
    }

    function applyLanguage(language) {
        document.documentElement.lang = language;
        document.querySelectorAll('title').forEach(function (title) {
            title.textContent = translate(title.textContent, language);
        });

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) {
            if (!textNode.nodeValue.trim()) continue;
            const leading = textNode.nodeValue.match(/^\s*/)[0];
            const trailing = textNode.nodeValue.match(/\s*$/)[0];
            textNode.nodeValue = leading + translate(textNode.nodeValue, language) + trailing;
        }

        document.querySelectorAll('body *').forEach(function (element) {
            ['alt', 'aria-label', 'placeholder', 'title', 'content', 'data-image-alt', 'data-lightbox-caption'].forEach(function (attribute) {
                if (element.hasAttribute(attribute)) {
                    element.setAttribute(attribute, translate(element.getAttribute(attribute), language));
                }
            });
        });

        document.querySelectorAll('a[href]').forEach(function (link) {
            const href = link.getAttribute('href');
            if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return;
            const target = new URL(href, window.location.href);
            if (target.protocol !== window.location.protocol ||
                (target.protocol !== 'file:' && target.origin !== window.location.origin)) return;
            target.searchParams.set('lang', language);
            link.href = target.href;
        });

        const picker = document.querySelector('.language-picker');
        if (picker) {
            picker.value = language;
            picker.setAttribute('aria-label', language === 'fr' ? 'Choisir la langue' : 'Choose language');
        }
    }

    const header = document.querySelector('.site-header');
    if (!header) return;

    const picker = document.createElement('select');
    picker.className = 'language-picker';
    picker.setAttribute('aria-label', 'Choose language');
    picker.innerHTML = '<option value="en">English</option><option value="fr">Français</option>';
    header.appendChild(picker);

    const queryLanguage = new URLSearchParams(window.location.search).get('lang');
    const savedLanguage = localStorage.getItem('portfolio-language');
    let initialLanguage = 'en';
    if (queryLanguage === 'fr' || queryLanguage === 'en') {
        initialLanguage = queryLanguage;
    } else if (savedLanguage === 'fr' || savedLanguage === 'en') {
        initialLanguage = savedLanguage;
    }
    applyLanguage(initialLanguage);

    picker.addEventListener('change', function () {
        const language = picker.value;
        localStorage.setItem('portfolio-language', language);
        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set('lang', language);
        window.history.replaceState(null, '', currentUrl.href);
        applyLanguage(language);
    });
}());

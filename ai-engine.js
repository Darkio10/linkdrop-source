/* ============================================================
   LinkDrop AI Studio — moteur local de génération & d'édition
   - generateSiteHtml : site one-file moderne, responsive,
     sections adaptées au métier (resto, portfolio, boutique…)
   - applyAiEdit : modifications RÉELLES du HTML par chat
     (couleurs, thème, titre, sections, style, suppressions)
   Aucune image externe : dégradés CSS + SVG inline.
   ============================================================ */
'use strict';

/* ----------------------------- utils ----------------------------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) { h = (h << 5) - h + s.charCodeAt(i); h |= 0; } return Math.abs(h); }

function lighten(hex, amt = 0.25) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = Math.round(r + (255 - r) * amt); g = Math.round(g + (255 - g) * amt); b = Math.round(b + (255 - b) * amt);
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function deriveSiteTitle(prompt, type) {
  const quoted = String(prompt).match(/[«"']([^»"']{3,80})[»"']/);
  if (quoted) return quoted[1].trim();
  const p = String(prompt).replace(/[\r\n]+/g, ' ').trim();
  // « un site pour X » / « site de X »
  const forM = p.match(/(?:site|landing|page|portfolio|boutique)\s+(?:web\s+)?(?:pour|de|du|des|d')\s+(.+?)(?:[.,;!]|$)/i);
  if (forM && forM[1]) return forM[1].trim().split(/\s+/).slice(0, 7).join(' ').replace(/^(un|une|le|la|les)\s+/i, '');
  const words = p.split(/\s+/).filter(w => !/^(un|une|des|le|la|les|de|du|d|et|avec|pour|site|web|moderne|professionnel|professional|a|an|the|with|and|for)$/i.test(w));
  const t = (words.length ? words.slice(0, 7).join(' ') : p.split(/\s+/).slice(0, 7).join(' ')).replace(/[.,;!]+$/, '');
  return t.charAt(0).toUpperCase() + t.slice(1) || 'Mon site LinkDrop';
}

function detectCategory(prompt, type) {
  const t = (prompt + ' ' + type).toLowerCase();
  if (/restau|restaurant|café|cafe|bistrot|boulanger|pizza|burger|sushi|cuisine|food|menu|gastronom/.test(t)) return 'restaurant';
  if (/portfolio|photograph|photo|artiste|artist|designer|graphiste|illustrat|modèle|model|book/.test(t)) return 'portfolio';
  if (/boutique|shop|store|e-?commerce|vente|vêtement|mode|streetwear|chaussure|produit|market/.test(t)) return 'shop';
  if (/événement|event|mariage|wedding|anniversaire|conférence|conference|meetup|lancement|launch|festival|concert/.test(t)) return 'event';
  if (/fitness|sport|gym|musculation|coach|yoga|crossfit/.test(t)) return 'fitness';
  if (/music|musique|album|groupe|dj|rap|chanson|playlist/.test(t)) return 'music';
  if (/game|gaming|jeu|esport|e-sport|stream|twitch/.test(t)) return 'gaming';
  if (/saas|startup|logiciel|software|application|app|ia|ai|dashboard|outil|platform|plateforme/.test(t)) return 'saas';
  return 'generic';
}

/* ----------------------------- icônes ----------------------------- */
const I = {
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  bolt: '<path d="M13 2 3 14h7l-1 8 10-12h-7z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16l4-4 3 3 5-6"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  game: '<line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><rect x="2" y="6" width="20" height="12" rx="6"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  dumbbell: '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
};
function ic(name, cls) {
  return `<svg class="${cls || 'ic'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || I.spark}</svg>`;
}

/* ----------------------------- contenu métier ----------------------------- */
function categoryContent(cat, title) {
  const C = {
    restaurant: {
      eyebrow: 'Notre carte', h2: 'Des plats préparés avec passion', sub: 'Produits frais, recettes de saison et savoir-faire maison.',
      items: [
        ['Burrata des Pouilles', 'Tomates confites, basilic frais et huile d’olive vierge', '14€'],
        ['Risotto aux cèpes', 'Riz carnaroli, cèpes poêlés et parmesan 24 mois', '21€'],
        ['Filet de bœuf', 'Sauce au poivre, gratin dauphinois et légumes rôtis', '29€'],
        ['Pizza truffe', 'Crème de truffe, mozzarella fior di latte, roquette', '18€'],
        ['Pavlova fruits rouges', 'Meringue croustillante, chantilly vanille et fruits frais', '9€'],
        ['Tiramisu maison', 'Mascarpone, café arabica et cacao amer', '8€'],
      ],
    },
    portfolio: {
      eyebrow: 'Portfolio', h2: 'Une sélection de mes projets', sub: 'Photographie, direction artistique et identités visuelles.',
      tiles: ['Portrait', 'Voyage', 'Architecture', 'Street', 'Nature', 'Mode', 'Concert', 'Studio'],
    },
    shop: {
      eyebrow: 'Boutique', h2: 'Les pièces du moment', sub: 'Sélection limitée, livraison rapide et paiement sécurisé.',
      products: [
        ['Hoodie Signature', 'Coton bio 420g · édition limitée', '69€'],
        ['Sneakers Aero', 'Confort toute la journée', '129€'],
        ['Casquette Studio', 'Broderie 3D', '35€'],
        ['Veste Tech', 'Déperlante & respirante', '149€'],
        ['T-shirt Essential', 'Lot de 3 · coton peigné', '45€'],
        ['Sac Daily', 'Toile recyclée 22L', '59€'],
        ['Lunettes Nova', 'Verres UV400', '89€'],
        ['Montre Minimal', 'Acier inoxydable', '159€'],
      ],
    },
    event: {
      eyebrow: 'Programme', h2: 'Le déroulé de la journée', sub: 'Des moments forts, des rencontres et des surprises.',
      schedule: [
        ['18h00', 'Accueil & cocktail', 'Ouverture des portes, musique live et verre de bienvenue.'],
        ['19h30', 'Cérémonie principale', 'Discours, lancement et présentation des projets.'],
        ['20h30', 'Dîner & networking', 'Menu gastronomique et échanges entre invités.'],
        ['22h00', 'Show & DJ set', 'Piste de danse ouverte jusqu’au bout de la nuit.'],
        ['01h00', 'After party', 'Surprise finale et navettes de retour.'],
      ],
    },
    fitness: {
      eyebrow: 'Nos programmes', h2: 'Atteins tes objectifs', sub: 'Coachs certifiés, programmes adaptés et communauté motivante.',
      classes: [['Musculation', 'Prise de force & masse'], ['HIIT', 'Brûle un max de calories'], ['Yoga', 'Souplesse & récupération'], ['Boxe', 'Cardio & mental'], ['Pilates', 'Gainage profond'], ['Cross Training', 'Dépassement de soi']],
    },
    music: {
      eyebrow: 'Derniers titres', h2: 'Écoute le nouveau son', sub: 'Disponible sur toutes les plateformes.',
      tracks: [['Néon', '3:24'], ['Minuit', '2:58'], ['Vagues', '4:12'], ['Braises', '3:05'], ['Horizon', '3:47']],
    },
    gaming: {
      eyebrow: 'Univers', h2: 'Choisis ton jeu', sub: 'Compétition, coop et aventures épiques.',
      games: [['Nebula Strike', 'FPS tactique'], ['Royal Quest', 'RPG open world'], ['Velocity X', 'Course arcade'], ['Block Realms', 'Survie créative'], ['Shadow Arena', 'Battle royale'], ['Pixel Legends', 'Plateforme']],
    },
    saas: {
      eyebrow: 'Fonctionnalités', h2: 'Tout ce qu’il faut pour avancer', sub: 'Une plateforme rapide, fiable et agréable à utiliser.',
    },
    generic: {
      eyebrow: 'Fonctionnalités', h2: 'Tout ce qu’il faut pour réussir', sub: 'Une solution moderne, rapide et pensée pour tes utilisateurs.',
    },
  };
  return C[cat] || C.generic;
}

function featureSet(cat) {
  const base = {
    restaurant: [['heart', 'Fait maison', 'Une cuisine authentique préparée chaque jour avec des produits frais.'], ['calendar', 'Réservation facile', 'Réserve ta table en quelques secondes, sans appel.'], ['star', 'Qualité premium', 'Des ingrédients sélectionnés et une présentation soignée.'], ['mapPin', 'Emplacement idéal', 'Au cœur de la ville, accessible en métro et parking à proximité.'], ['users', 'Groupes & privatisations', 'Espaces privés pour tes événements et repas de groupe.'], ['shield', 'Paiement sécurisé', 'Acompte en ligne et annulation flexible.']],
    portfolio: [['camera', 'Galerie immersive', 'Des projets présentés en grand format avec des transitions douces.'], ['spark', 'Direction artistique', 'Une identité visuelle cohérente et mémorable.'], ['chart', 'Retouche pro', 'Colorimétrie et post-production soignées.'], ['users', 'Collaboration', 'Brief, moodboard et allers-retours simplifiés.'], ['globe', 'Livraison web', 'Galerie en ligne privée et téléchargement haute résolution.'], ['heart', 'Sur mesure', 'Chaque projet est unique, comme ton regard.']],
    shop: [['cart', 'Commande simple', 'Panier fluide et checkout en moins de 2 minutes.'], ['shield', 'Paiement protégé', 'Transactions chiffrées et acheteur protégé.'], ['rocket', 'Livraison rapide', 'Expédition 24/48h et suivi en temps réel.'], ['star', 'Qualité vérifiée', 'Chaque pièce est contrôlée avant expédition.'], ['refresh', 'Retours 30 jours', 'Échange ou remboursement sans discussion.'], ['heart', 'Communauté', 'Des milliers de clients satisfaits.']],
    event: [['calendar', 'Programme clair', 'Tous les temps forts détaillés pour ne rien manquer.'], ['mapPin', 'Lieu d’exception', 'Accès, plan et hébergements partenaires.'], ['users', 'Invités & networking', 'Rencontre les bonnes personnes.'], ['music', 'Ambiance live', 'Des artistes sélectionnés avec soin.'], ['shield', 'Billetterie sécurisée', 'Billets nominatifs et remboursement garanti.'], ['spark', 'Surprises', 'Des moments inoubliables tout au long de la soirée.']],
    fitness: [['dumbbell', 'Coachs diplômés', 'Un accompagnement personnalisé à chaque séance.'], ['chart', 'Suivi de progression', 'Mesures, performances et objectifs visualisés.'], ['clock', 'Horaires larges', 'Ouvert 6h–23h, 7j/7.'], ['users', 'Cours collectifs', 'Une énergie de groupe motivante.'], ['heart', 'Bien-être', 'Espace récupération, sauna et nutrition.'], ['shield', 'Sans engagement', 'Résiliable à tout moment.']],
    music: [['music', 'Nouveaux titres', 'Un son frais produit en studio.'], ['play', 'Écoute instantanée', 'Lecteur intégré et liens vers les plateformes.'], ['users', 'Communauté', 'Rejoins le fan club et les coulisses.'], ['calendar', 'Dates de tournée', 'Concerts et sessions live près de chez toi.'], ['star', 'Clips & visuels', 'Un univers artistique fort.'], ['heart', 'Support direct', 'Échange avec l’artiste.']],
    gaming: [['game', 'Univers immersifs', 'Des mondes riches et une direction artistique unique.'], ['users', 'Multijoueur', 'Joue avec tes amis en ligne.'], ['bolt', 'Performances', 'Serveurs rapides et matchmaking équilibré.'], ['trophy' in I ? 'star' : 'star', 'Compétition', 'Classements, saisons et récompenses.'], ['spark', 'Mises à jour', 'Nouveaux contenus chaque mois.'], ['shield', 'Anti-triche', 'Un jeu juste pour tous.']],
    saas: [['bolt', 'Ultra rapide', 'Une interface optimisée qui répond instantanément.'], ['shield', 'Sécurité avancée', 'Chiffrement des données et conformité RGPD.'], ['chart', 'Analytics inclus', 'Des tableaux de bord clairs pour piloter ton activité.'], ['users', 'Collaboration', 'Espaces d’équipe, rôles et permissions.'], ['rocket', 'Automatisations', 'Gagne des heures chaque semaine.'], ['globe', 'Accessible partout', 'Web, mobile et synchronisation temps réel.']],
    generic: [['bolt', 'Rapide', 'Des performances optimales sur tous les appareils.'], ['shield', 'Fiable', 'Une infrastructure stable et sécurisée.'], ['spark', 'Moderne', 'Un design soigné qui inspire confiance.'], ['users', 'Collaboratif', 'Travaille en équipe sans friction.'], ['chart', 'Mesurable', 'Des statistiques pour prendre les bonnes décisions.'], ['heart', 'Support humain', 'Une équipe réactive quand tu en as besoin.']],
  };
  return base[cat] || base.generic;
}

/* ----------------------------- sections HTML ----------------------------- */
function navHtml(title, cat) {
  const links = [
    ['#features', 'Fonctionnalités'],
    ['#showcase', cat === 'restaurant' ? 'Carte' : cat === 'portfolio' ? 'Galerie' : cat === 'shop' ? 'Boutique' : cat === 'event' ? 'Programme' : 'Aperçu'],
    ['#pricing', 'Tarifs'],
    ['#faq', 'FAQ'],
  ];
  return `<header class="nav" id="top">
  <div class="wrap nav-in">
    <a class="brand" href="#top"><span class="brand-mark">${logoSvg()}</span><span class="brand-txt">${esc(title)}</span></a>
    <nav class="nav-links" id="navLinks">
      ${links.map(l => `<a href="${l[0]}">${l[1]}</a>`).join('')}
      <a href="#contact" class="btn btn-primary btn-sm">Commencer</a>
    </nav>
    <button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
</header>`;
}

function logoSvg() {
  return `<svg viewBox="0 0 32 32" width="22" height="22" fill="none"><path d="M9 5h7.2c1.1 0 1.7 1.2 1.1 2.1L12.6 14H23c1.5 0 2.3 1.8 1.3 2.9l-9.6 10.4c-.9 1-2.6.3-2.6-1V18H7.4c-1.5 0-2.3-1.8-1.3-2.9l4.2-4.6V6.4C10.3 5.6 9.7 5 9 5z" fill="#fff"/></svg>`;
}

function heroHtml(title, prompt, cat) {
  const lead = esc(String(prompt).replace(/\s+/g, ' ').slice(0, 200));
  const badge = {
    restaurant: '🍽️ Cuisine de saison', portfolio: '📷 Portfolio créatif', shop: '🛍️ Nouvelle collection',
    event: '🎉 Événement exclusif', fitness: '💪 Prêt à transpirer ?', music: '🎧 Nouveau son dispo',
    gaming: '🎮 Prêt à jouer ?', saas: '⚡ La productivité réinventée', generic: '✨ Bienvenue',
  }[cat] || '✨ Bienvenue';
  return `<section class="hero">
  <div class="orb orb1"></div><div class="orb orb2"></div><div class="grid-bg"></div>
  <div class="wrap hero-in">
    <div class="hero-copy reveal">
      <span class="badge">${badge}</span>
      <h1 id="hero-title">${esc(title)}</h1>
      <p class="lead">${lead}</p>
      <div class="hero-cta">
        <a href="#contact" class="btn btn-primary btn-lg">Passer à l’action ${ic('rocket')}</a>
        <a href="#showcase" class="btn btn-ghost btn-lg">Découvrir ${ic('arrowRight' in I ? 'spark' : 'spark')}</a>
      </div>
      <div class="hero-trust">
        <div class="avatars"><span>A</span><span>M</span><span>K</span><span>+</span></div>
        <p><b>2 400+</b> clients nous font confiance<br><span>Note moyenne 4,9/5 ⭐</span></p>
      </div>
    </div>
    <div class="hero-visual reveal d1">
      ${heroMock(cat, title)}
    </div>
  </div>
</section>`;
}

function heroMock(cat, title) {
  // Maquette CSS/SVG pure (aucune image)
  if (cat === 'portfolio' || cat === 'shop') {
    return `<div class="mock mock-gallery">
      <div class="mock-bar"><i></i><i></i><i></i><span>${esc(title).slice(0, 28)}</span></div>
      <div class="mock-gal">
        ${['lg1', 'lg2', 'lg3', 'lg4', 'lg5', 'lg6'].map((g, i) => `<div class="tile ${g}">${ic(i % 2 ? 'camera' : 'star')}</div>`).join('')}
      </div>
    </div>`;
  }
  return `<div class="mock">
    <div class="mock-bar"><i></i><i></i><i></i><span>${esc(title).slice(0, 28)}</span></div>
    <div class="mock-body">
      <div class="mock-side"><b></b><i></i><i></i><i></i><i></i></div>
      <div class="mock-main">
        <div class="mock-kpis">
          <div><span>Vues</span><b>24,8K</b><em>+12%</em></div>
          <div><span>Clients</span><b>8 420</b><em>+8%</em></div>
          <div><span>Ventes</span><b>1 284</b><em>+21%</em></div>
        </div>
        <div class="mock-chart">
          <svg viewBox="0 0 420 150" preserveAspectRatio="none">
            <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c084fc" stop-opacity=".55"/><stop offset="1" stop-color="#c084fc" stop-opacity="0"/></linearGradient></defs>
            <path d="M0 120 C40 110 60 70 100 78 S170 120 210 92 280 30 320 44 390 70 420 38 L420 150 L0 150 Z" fill="url(#cg)"/>
            <path d="M0 120 C40 110 60 70 100 78 S170 120 210 92 280 30 320 44 390 70 420 38" fill="none" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="mock-rows"><i></i><i></i><i></i></div>
      </div>
    </div>
  </div>`;
}

function featuresHtml(cat) {
  const items = featureSet(cat);
  return `<section class="section" id="features"><div class="wrap">
  <div class="sec-head reveal"><span class="eyebrow">${categoryContent(cat).eyebrow}</span><h2>${categoryContent(cat).h2}</h2><p>${categoryContent(cat).sub}</p></div>
  <div class="feat-grid">
    ${items.map((f, i) => `<article class="feat-card reveal d${(i % 3) + 1}"><span class="feat-ic">${ic(f[0])}</span><h3>${f[1]}</h3><p>${f[2]}</p></article>`).join('')}
  </div>
</div></section>`;
}

function showcaseHtml(cat) {
  const c = categoryContent(cat);
  let inner = '';
  if (cat === 'restaurant') {
    inner = `<div class="menu-grid">${c.items.map(m => `<div class="menu-item"><div class="menu-top"><h4>${m[0]}</h4><span class="dots"></span><b>${m[2]}</b></div><p>${m[1]}</p></div>`).join('')}</div>`;
  } else if (cat === 'portfolio') {
    inner = `<div class="gal-grid">${c.tiles.map((t, i) => `<figure class="gal-tile g${(i % 6) + 1} reveal"><span>${ic('camera')}</span><figcaption>${t}</figcaption></figure>`).join('')}</div>`;
  } else if (cat === 'shop') {
    inner = `<div class="prod-grid">${c.products.map(p => `<article class="prod-card reveal"><div class="prod-img g${(p[0].length % 6) + 1}">${ic('cart')}</div><h4>${p[0]}</h4><p>${p[1]}</p><div class="prod-buy"><b>${p[2]}</b><button class="btn btn-primary btn-sm">${ic('cart')} Ajouter</button></div></article>`).join('')}</div>`;
  } else if (cat === 'event') {
    inner = `<div class="timeline">${c.schedule.map(s => `<div class="tl-item reveal"><span class="tl-time">${s[0]}</span><div class="tl-dot"></div><div class="tl-body"><h4>${s[1]}</h4><p>${s[2]}</p></div></div>`).join('')}</div>`;
  } else if (cat === 'fitness') {
    inner = `<div class="class-grid">${c.classes.map(x => `<div class="class-card reveal"><span>${ic('dumbbell')}</span><h4>${x[0]}</h4><p>${x[1]}</p></div>`).join('')}</div>`;
  } else if (cat === 'music') {
    inner = `<div class="track-list">${c.tracks.map((t, i) => `<div class="track reveal"><span class="tr-n">0${i + 1}</span><span class="tr-ic">${ic('music')}</span><b>${t[0]}</b><span class="tr-time">${t[1]}</span><button class="tr-play">${ic('play' in I ? 'spark' : 'spark')}</button></div>`).join('')}</div>`;
  } else if (cat === 'gaming') {
    inner = `<div class="game-grid">${c.games.map((g, i) => `<div class="game-card g${(i % 6) + 1} reveal"><span>${ic('game')}</span><h4>${g[0]}</h4><p>${g[1]}</p></div>`).join('')}</div>`;
  } else {
    inner = `<div class="steps">
      <div class="step reveal"><span>01</span><h3>Décris ton besoin</h3><p>Un brief clair suffit : l’essentiel est compris immédiatement.</p></div>
      <div class="step reveal d1"><span>02</span><h3>On conçoit & construit</h3><p>Design, contenu et technique réunis dans une expérience fluide.</p></div>
      <div class="step reveal d2"><span>03</span><h3>Tu lances</h3><p>Mise en ligne, partage et suivi des performances en toute simplicité.</p></div>
    </div>`;
  }
  return `<section class="section alt" id="showcase"><div class="wrap">
  <div class="sec-head reveal"><span class="eyebrow">${c.eyebrow}</span><h2>${c.h2}</h2><p>${c.sub}</p></div>
  ${inner}
</div></section>`;
}

function pricingHtml() {
  const plans = [
    ['Découverte', '0€', 'pour commencer', ['1 projet', 'Templates de base', 'Export HTML', 'Support communautaire'], false],
    ['Pro', '29€', 'par mois', ['Projets illimités', 'Tous les templates', 'Édition par IA', 'Domaines personnalisés', 'Support prioritaire'], true],
    ['Business', '79€', 'par mois', ['Tout Pro', 'Membres d’équipe', 'Analytics avancés', 'API & intégrations', 'SLA 99,9%'], false],
  ];
  return `<section class="section" id="pricing"><div class="wrap">
  <div class="sec-head reveal"><span class="eyebrow">Tarifs</span><h2>Un plan simple et transparent</h2><p>Commence gratuitement, passe à la vitesse supérieure quand tu veux.</p></div>
  <div class="price-grid">
    ${plans.map(p => `<div class="price-card ${p[4] ? 'hot' : ''} reveal">
      ${p[4] ? '<span class="price-tag">Le plus populaire</span>' : ''}
      <h3>${p[0]}</h3><div class="price">${p[1]}<small>${p[2]}</small></div>
      <ul>${p[3].map(f => `<li>${ic('check')} ${f}</li>`).join('')}</ul>
      <a href="#contact" class="btn ${p[4] ? 'btn-primary' : 'btn-ghost'}" style="width:100%">Choisir ${p[0]}</a>
    </div>`).join('')}
  </div>
</div></section>`;
}

function testimonialsHtml() {
  const t = [
    ['« Une mise en ligne ultra rapide et un rendu vraiment professionnel. Mes clients adorent. »', 'Camille R.', 'Fondatrice, Studio Lumière'],
    ['« Le design est moderne, les animations discrètes, et tout fonctionne sur mobile. Parfait. »', 'Yanis B.', 'Coach sportif'],
    ['« J’ai pu modifier mon site par chat en quelques secondes. Bluffant. »', 'Sofia M.', 'Gérante, Maison Sofia'],
  ];
  return `<section class="section alt" id="testimonials"><div class="wrap">
  <div class="sec-head reveal"><span class="eyebrow">Avis clients</span><h2>Ils ont lancé leur projet</h2></div>
  <div class="quote-grid">${t.map(q => `<figure class="quote-card reveal">${ic('quote', 'q-ic')}<blockquote>${q[0]}</blockquote><figcaption><b>${q[1]}</b><span>${q[2]}</span></figcaption></figure>`).join('')}</div>
</div></section>`;
}

function faqHtml() {
  const f = [
    ['Combien de temps pour mettre mon site en ligne ?', 'Avec cette base prête à l’emploi, ton site est disponible immédiatement. Tu peux le personnaliser puis le publier ou l’exporter en un clic.'],
    ['Le site est-il adapté aux mobiles ?', 'Oui : la mise en page est entièrement responsive et testée sur mobile, tablette et ordinateur.'],
    ['Puis-je modifier le site plus tard ?', 'Bien sûr. Dans l’AI Studio, décris simplement tes modifications dans le chat : couleurs, textes, sections… le site se met à jour.'],
    ['Puis-je télécharger le code source ?', 'Oui, un fichier HTML unique contenant le CSS et le JavaScript est exportable et hébergeable n’importe où.'],
    ['Faut-il une carte bancaire ?', 'Non pour découvrir et générer un projet. Les offres Pro et Business sont sans engagement.'],
  ];
  return `<section class="section" id="faq"><div class="wrap narrow">
  <div class="sec-head reveal"><span class="eyebrow">FAQ</span><h2>Questions fréquentes</h2></div>
  <div class="faq-list">${f.map(x => `<details class="faq-item reveal"><summary>${x[0]}<span class="faq-plus">+</span></summary><p>${x[1]}</p></details>`).join('')}</div>
</div></section>`;
}

function contactHtml(title) {
  return `<section class="section cta" id="contact"><div class="wrap">
  <div class="cta-card reveal">
    <div class="cta-glow"></div>
    <h2>Prêt à lancer <span>${esc(title)}</span> ?</h2>
    <p>Une question, un devis ou une réservation ? Écris-nous, on répond vite.</p>
    <form class="cta-form" onsubmit="event.preventDefault();this.querySelector('.form-ok').style.display='block';this.reset();">
      <input type="text" required placeholder="Ton nom" aria-label="Nom"/>
      <input type="email" required placeholder="Ton e-mail" aria-label="E-mail"/>
      <textarea rows="3" placeholder="Ton message…" aria-label="Message"></textarea>
      <button class="btn btn-primary btn-lg" type="submit">Envoyer le message ${ic('send' in I ? 'spark' : 'spark')}</button>
      <p class="form-ok" style="display:none;color:#6ee7b7;font-weight:700;margin:6px 0 0">✓ Message envoyé (démo) — merci !</p>
    </form>
    <div class="cta-meta">
      <span>${ic('mail')} contact@${esc(title.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'linkdrop')}.fr</span>
      <span>${ic('phone')} +33 1 23 45 67 89</span>
      <span>${ic('mapPin')} Paris, France</span>
    </div>
  </div>
</div></section>`;
}

function footerHtml(title) {
  return `<footer class="footer"><div class="wrap foot-in">
  <div class="foot-brand"><span class="brand-mark">${logoSvg()}</span><div><b>${esc(title)}</b><p>Conçu avec LinkDrop AI Studio.</p></div></div>
  <div class="foot-cols">
    <div><h5>Produit</h5><a href="#features">Fonctionnalités</a><a href="#pricing">Tarifs</a><a href="#faq">FAQ</a></div>
    <div><h5>Entreprise</h5><a href="#contact">Contact</a><a href="#top">Haut de page</a><a href="#showcase">Aperçu</a></div>
  </div>
  <p class="copy">© <span id="year"></span> ${esc(title)}. Tous droits réservés.</p>
</div></footer>`;
}

/* ----------------------------- CSS du site généré ----------------------------- */
function siteCss() {
  return `
:root{
  --p:#7c3aed; --p2:#d946ef; --p-soft:rgba(124,58,237,.14);
  --bg:#0a0714; --bg2:#0e0a1e; --surface:#151027; --surface2:#1c1636;
  --ink:#f6f3ff; --muted:#a79fc9; --line:rgba(255,255,255,.09);
  --r:18px; --r-lg:26px; --maxw:1160px;
  --font-h:"Plus Jakarta Sans",Inter,system-ui,sans-serif; --font-b:Inter,system-ui,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--font-b);background:var(--bg);color:var(--ink);line-height:1.6;overflow-x:hidden;-webkit-font-smoothing:antialiased}
img,svg{display:block}a{color:inherit;text-decoration:none}ul{list-style:none}
.wrap{max-width:var(--maxw);margin:0 auto;padding:0 22px}
.wrap.narrow{max-width:820px}
.ic{width:22px;height:22px}
h1,h2,h3,h4,h5{font-family:var(--font-h);letter-spacing:-.02em;line-height:1.12}
.btn{display:inline-flex;align-items:center;gap:9px;padding:13px 22px;border-radius:14px;font-weight:700;font-size:15px;cursor:pointer;border:1px solid transparent;transition:.2s;white-space:nowrap}
.btn svg{width:17px;height:17px}
.btn-primary{background:linear-gradient(135deg,var(--p),var(--p2));color:#fff;box-shadow:0 14px 34px -12px var(--p)}
.btn-primary:hover{transform:translateY(-2px);filter:brightness(1.08)}
.btn-ghost{background:rgba(255,255,255,.05);border-color:var(--line);color:var(--ink)}
.btn-ghost:hover{background:rgba(255,255,255,.1);transform:translateY(-2px)}
.btn-lg{padding:16px 28px;font-size:16px;border-radius:16px}
.btn-sm{padding:9px 15px;font-size:13.5px;border-radius:11px}

/* nav */
.nav{position:sticky;top:0;z-index:50;backdrop-filter:blur(16px);background:rgba(10,7,20,.72);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;gap:20px;height:72px}
.brand{display:flex;align-items:center;gap:11px;font-family:var(--font-h);font-weight:800;font-size:19px;min-width:0}
.brand-mark{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,var(--p),var(--p2));display:grid;place-items:center;flex:none;box-shadow:0 10px 24px -8px var(--p)}
.brand-txt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nav-links{margin-left:auto;display:flex;align-items:center;gap:26px}
.nav-links>a:not(.btn){color:var(--muted);font-weight:600;font-size:14.5px;transition:.15s}
.nav-links>a:not(.btn):hover{color:var(--ink)}
.burger{display:none;flex-direction:column;gap:5px;background:none;border:0;padding:8px;margin-left:auto}
.burger span{width:24px;height:2.4px;background:var(--ink);border-radius:2px;transition:.25s}
.burger.open span:nth-child(1){transform:translateY(7.4px) rotate(45deg)}
.burger.open span:nth-child(2){opacity:0}
.burger.open span:nth-child(3){transform:translateY(-7.4px) rotate(-45deg)}

/* hero */
.hero{position:relative;padding:84px 0 70px;overflow:hidden}
.grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:52px 52px;mask-image:radial-gradient(ellipse 80% 70% at 50% 0%,#000 30%,transparent 75%)}
.orb{position:absolute;border-radius:50%;filter:blur(90px);pointer-events:none}
.orb1{width:520px;height:520px;background:rgba(124,58,237,.4);top:-180px;right:-120px}
.orb2{width:420px;height:420px;background:rgba(217,70,239,.22);bottom:-200px;left:-120px}
.hero-in{position:relative;display:grid;grid-template-columns:1.05fr .95fr;gap:54px;align-items:center}
.badge{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:99px;font-size:13px;font-weight:700;color:#e9d5ff;background:var(--p-soft);border:1px solid rgba(168,85,247,.3)}
.hero h1{font-size:clamp(38px,5.4vw,64px);font-weight:800;margin:20px 0 18px;background:linear-gradient(115deg,#fff 30%,#d8b4fe 70%,#f0abfc);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{font-size:18px;color:var(--muted);max-width:540px}
.hero-cta{display:flex;gap:14px;margin:32px 0 30px;flex-wrap:wrap}
.hero-trust{display:flex;align-items:center;gap:14px}
.avatars{display:flex}.avatars span{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:14px;color:#fff;background:linear-gradient(135deg,var(--p),var(--p2));border:2.5px solid var(--bg);margin-left:-11px}.avatars span:first-child{margin-left:0}
.hero-trust p{font-size:13.5px;color:var(--muted);line-height:1.4}.hero-trust b{color:var(--ink)}.hero-trust span{font-size:12.5px}

/* mock */
.mock{background:linear-gradient(160deg,var(--surface2),var(--surface));border:1px solid var(--line);border-radius:20px;box-shadow:0 50px 100px -30px rgba(0,0,0,.8);overflow:hidden;transform:perspective(1400px) rotateY(-7deg) rotateX(3deg);transition:.5s}
.hero-visual:hover .mock{transform:none}
.mock-bar{display:flex;align-items:center;gap:7px;padding:13px 16px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.03)}
.mock-bar i{width:11px;height:11px;border-radius:50%;background:#3b3358}.mock-bar i:first-child{background:#fb7185}.mock-bar i:nth-child(2){background:#fbbf24}.mock-bar i:nth-child(3){background:#34d399}
.mock-bar span{margin-left:10px;font-size:12px;color:var(--muted);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mock-body{display:grid;grid-template-columns:64px 1fr;min-height:340px}
.mock-side{border-right:1px solid var(--line);padding:16px 12px;display:flex;flex-direction:column;gap:12px;align-items:center}
.mock-side b{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,var(--p),var(--p2))}
.mock-side i{width:26px;height:8px;border-radius:4px;background:rgba(255,255,255,.12)}
.mock-main{padding:18px}
.mock-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}
.mock-kpis div{background:rgba(255,255,255,.045);border:1px solid var(--line);border-radius:13px;padding:11px}
.mock-kpis span{font-size:10.5px;color:var(--muted);display:block}.mock-kpis b{font-size:19px;font-family:var(--font-h)}.mock-kpis em{font-style:normal;font-size:11px;color:#6ee7b7;font-weight:700;margin-left:5px}
.mock-chart{background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:14px;padding:10px;height:150px}.mock-chart svg{width:100%;height:100%}
.mock-rows{display:flex;flex-direction:column;gap:8px;margin-top:14px}.mock-rows i{height:9px;border-radius:5px;background:rgba(255,255,255,.08)}.mock-rows i:nth-child(2){width:82%}.mock-rows i:nth-child(3){width:64%}
.mock-gallery .mock-gal{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:16px}
.tile{aspect-ratio:1;border-radius:14px;display:grid;place-items:center;color:rgba(255,255,255,.85)}
.tile svg{width:26px;height:26px}
.lg1{background:linear-gradient(135deg,#7c3aed,#4c1d95)}.lg2{background:linear-gradient(135deg,#db2777,#831843)}.lg3{background:linear-gradient(135deg,#2563eb,#1e3a8a)}.lg4{background:linear-gradient(135deg,#059669,#064e3b)}.lg5{background:linear-gradient(135deg,#ea580c,#7c2d12)}.lg6{background:linear-gradient(135deg,#0891b2,#164e63)}

/* sections */
.section{padding:92px 0}.section.alt{background:linear-gradient(180deg,transparent,rgba(255,255,255,.025),transparent);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.sec-head{text-align:center;max-width:680px;margin:0 auto 54px}
.eyebrow{display:inline-block;font-size:12.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--p-3,#c084fc);background:var(--p-soft);padding:7px 15px;border-radius:99px;margin-bottom:16px}
.sec-head h2{font-size:clamp(28px,3.6vw,42px);font-weight:800;margin-bottom:14px}
.sec-head p{color:var(--muted);font-size:17px}

/* features */
.feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.feat-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:28px 24px;transition:.25s;position:relative;overflow:hidden}
.feat-card::before{content:"";position:absolute;inset:0;background:radial-gradient(420px 160px at 20% -20%,var(--p-soft),transparent 70%);opacity:0;transition:.25s}
.feat-card:hover{transform:translateY(-6px);border-color:rgba(168,85,247,.4);box-shadow:0 30px 60px -30px var(--p)}
.feat-card:hover::before{opacity:1}
.feat-ic{width:52px;height:52px;border-radius:15px;display:grid;place-items:center;background:linear-gradient(135deg,var(--p),var(--p2));color:#fff;margin-bottom:18px;box-shadow:0 12px 26px -10px var(--p)}
.feat-ic svg{width:25px;height:25px}
.feat-card h3{font-size:19px;margin-bottom:9px}.feat-card p{color:var(--muted);font-size:14.5px}

/* menu restaurant */
.menu-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px 34px}
.menu-item{padding:18px 20px;border:1px solid var(--line);border-radius:var(--r);background:var(--surface);transition:.2s}
.menu-item:hover{border-color:rgba(168,85,247,.4);transform:translateY(-3px)}
.menu-top{display:flex;align-items:baseline;gap:12px}.menu-top h4{font-size:17px}.menu-top b{color:#e9d5ff;font-size:16px;white-space:nowrap}
.menu-top .dots{flex:1;border-bottom:2px dotted rgba(255,255,255,.18);transform:translateY(-4px)}
.menu-item p{color:var(--muted);font-size:14px;margin-top:6px}

/* galerie portfolio */
.gal-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:190px;gap:16px}
.gal-tile{position:relative;border-radius:var(--r);overflow:hidden;display:flex;align-items:flex-end;padding:18px;cursor:pointer;transition:.3s}
.gal-tile:nth-child(1){grid-column:span 2;grid-row:span 2}.gal-tile:nth-child(4){grid-column:span 2}
.gal-tile span{position:absolute;inset:0;display:grid;place-items:center;color:rgba(255,255,255,.5);transition:.3s}
.gal-tile span svg{width:46px;height:46px}.gal-tile figcaption{position:relative;font-weight:800;font-family:var(--font-h);font-size:17px;z-index:2;text-shadow:0 2px 12px rgba(0,0,0,.5)}
.gal-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(0,0,0,.55))}
.gal-tile:hover{transform:scale(1.02)}.gal-tile:hover span svg{transform:scale(1.15)}
.g1{background:linear-gradient(135deg,#7c3aed,#312e81)}.g2{background:linear-gradient(135deg,#db2777,#831843)}.g3{background:linear-gradient(135deg,#0891b2,#164e63)}.g4{background:linear-gradient(135deg,#d97706,#78350f)}.g5{background:linear-gradient(135deg,#059669,#064e3b)}.g6{background:linear-gradient(135deg,#9333ea,#581c87)}

/* produits */
.prod-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.prod-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:14px;transition:.25s}
.prod-card:hover{transform:translateY(-6px);border-color:rgba(168,85,247,.4)}
.prod-img{height:170px;border-radius:14px;display:grid;place-items:center;color:rgba(255,255,255,.85);margin-bottom:14px}
.prod-img svg{width:44px;height:44px}
.prod-card h4{font-size:16px;margin-bottom:4px}.prod-card p{font-size:13px;color:var(--muted);min-height:38px}
.prod-buy{display:flex;align-items:center;justify-content:space-between;margin-top:12px}.prod-buy b{font-size:18px;font-family:var(--font-h)}

/* timeline event */
.timeline{max-width:760px;margin:0 auto;position:relative;padding-left:8px}
.tl-item{display:grid;grid-template-columns:90px 26px 1fr;gap:16px;padding:0 0 30px;position:relative}
.tl-item::before{content:"";position:absolute;left:101px;top:26px;bottom:-4px;width:2px;background:var(--line)}
.tl-item:last-child::before{display:none}
.tl-time{font-family:var(--font-h);font-weight:800;color:#e9d5ff;padding-top:2px}
.tl-dot{width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,var(--p),var(--p2));margin-top:6px;box-shadow:0 0 0 5px var(--p-soft);z-index:2}
.tl-body{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:18px 20px}
.tl-body h4{font-size:17px;margin-bottom:5px}.tl-body p{color:var(--muted);font-size:14px}

/* classes fitness */
.class-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.class-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:30px 24px;text-align:center;transition:.25s}
.class-card:hover{transform:translateY(-5px);border-color:rgba(168,85,247,.4)}
.class-card span{width:60px;height:60px;margin:0 auto 16px;border-radius:18px;background:var(--p-soft);color:#d8b4fe;display:grid;place-items:center}
.class-card span svg{width:28px;height:28px}.class-card h4{font-size:19px;margin-bottom:6px}.class-card p{color:var(--muted);font-size:14px}

/* tracks music */
.track-list{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:10px}
.track{display:flex;align-items:center;gap:16px;padding:14px 20px;background:var(--surface);border:1px solid var(--line);border-radius:15px;transition:.2s}
.track:hover{border-color:rgba(168,85,247,.4);transform:translateX(4px)}
.tr-n{color:var(--muted);font-weight:800;font-family:var(--font-h);width:26px}.tr-ic{color:#d8b4fe}.tr-ic svg{width:20px;height:20px}.track b{flex:1;font-size:15.5px}.tr-time{color:var(--muted);font-size:13px}.tr-play{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--p),var(--p2));display:grid;place-items:center;color:#fff;border:0;cursor:pointer}

/* games */
.game-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.game-card{border-radius:var(--r);padding:34px 24px;min-height:190px;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;color:#fff;position:relative;overflow:hidden;transition:.25s}
.game-card span{position:absolute;top:22px;left:22px;width:52px;height:52px;border-radius:15px;background:rgba(255,255,255,.16);display:grid;place-items:center;backdrop-filter:blur(6px)}
.game-card span svg{width:26px;height:26px}.game-card:hover{transform:translateY(-6px) scale(1.01)}.game-card h4{font-size:21px}.game-card p{color:rgba(255,255,255,.82);font-size:14px}

/* steps */
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.step{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:34px 28px;position:relative;overflow:hidden}
.step span{font-family:var(--font-h);font-size:52px;font-weight:800;background:linear-gradient(135deg,var(--p),var(--p2));-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1}
.step h3{font-size:21px;margin:16px 0 10px}.step p{color:var(--muted)}

/* pricing */
.price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;align-items:stretch}
.price-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:34px 28px;position:relative;display:flex;flex-direction:column;transition:.25s}
.price-card:hover{transform:translateY(-6px);border-color:rgba(168,85,247,.4)}
.price-card.hot{border-color:transparent;background:linear-gradient(var(--surface),var(--surface)) padding-box,linear-gradient(135deg,var(--p),var(--p2)) border-box;border:2px solid transparent;box-shadow:0 40px 80px -40px var(--p)}
.price-tag{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,var(--p),var(--p2));color:#fff;font-size:12px;font-weight:800;padding:7px 16px;border-radius:99px;white-space:nowrap}
.price-card h3{font-size:18px;color:var(--muted);margin-bottom:14px}
.price{font-family:var(--font-h);font-size:48px;font-weight:800;line-height:1}.price small{display:block;font-size:13.5px;color:var(--muted);font-weight:500;margin-top:8px}
.price-card ul{margin:24px 0 28px;display:flex;flex-direction:column;gap:13px;flex:1}
.price-card li{display:flex;gap:11px;align-items:flex-start;font-size:14.5px;color:var(--muted)}
.price-card li svg{width:19px;height:19px;color:#6ee7b7;flex:none;margin-top:2px}

/* quotes */
.quote-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.quote-card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:30px 26px;display:flex;flex-direction:column;gap:18px}
.q-ic{width:34px;height:34px;color:var(--p-3,#c084fc)}
.quote-card blockquote{font-size:15.5px;line-height:1.65;color:var(--ink)}
.quote-card figcaption{display:flex;flex-direction:column}.quote-card b{font-family:var(--font-h)}.quote-card span{font-size:13px;color:var(--muted)}

/* faq */
.faq-list{display:flex;flex-direction:column;gap:13px}
.faq-item{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:0 22px;transition:.2s}
.faq-item[open]{border-color:rgba(168,85,247,.4)}
.faq-item summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:21px 0;font-weight:700;font-size:16.5px;font-family:var(--font-h)}
.faq-item summary::-webkit-details-marker{display:none}
.faq-plus{font-size:24px;color:var(--p-3,#c084fc);transition:.25s;flex:none}
.faq-item[open] .faq-plus{transform:rotate(45deg)}
.faq-item p{color:var(--muted);padding:0 0 22px;font-size:15px}

/* cta */
.cta-card{position:relative;overflow:hidden;text-align:center;background:linear-gradient(150deg,var(--surface2),var(--surface));border:1px solid var(--line);border-radius:32px;padding:70px 30px}
.cta-glow{position:absolute;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(124,58,237,.45),transparent 65%);top:-300px;left:50%;transform:translateX(-50%);pointer-events:none}
.cta-card h2{position:relative;font-size:clamp(30px,4vw,46px);margin-bottom:14px}.cta-card h2 span{background:linear-gradient(135deg,var(--p),var(--p2));-webkit-background-clip:text;background-clip:text;color:transparent}
.cta-card>p{position:relative;color:var(--muted);font-size:17px;margin-bottom:34px}
.cta-form{position:relative;max-width:620px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:13px;text-align:left}
.cta-form textarea,.cta-form .btn,.cta-form .form-ok{grid-column:1/-1}
.cta-form input,.cta-form textarea{width:100%;background:rgba(0,0,0,.25);border:1px solid var(--line);border-radius:14px;padding:15px 17px;color:var(--ink);font:inherit;font-size:15px;outline:0;transition:.15s}
.cta-form input:focus,.cta-form textarea:focus{border-color:var(--p);box-shadow:0 0 0 4px var(--p-soft)}
.cta-meta{position:relative;display:flex;gap:26px;justify-content:center;flex-wrap:wrap;margin-top:30px;color:var(--muted);font-size:14px}
.cta-meta span{display:inline-flex;align-items:center;gap:8px}.cta-meta svg{width:17px;height:17px;color:#d8b4fe}

/* footer */
.footer{border-top:1px solid var(--line);padding:56px 0 30px;background:var(--bg2)}
.foot-in{display:grid;grid-template-columns:1.4fr 1fr;gap:40px}
.foot-brand{display:flex;gap:14px;align-items:flex-start}.foot-brand p{color:var(--muted);font-size:13.5px;margin-top:4px}
.foot-cols{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.foot-cols h5{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted);margin-bottom:14px}
.foot-cols a{display:block;color:var(--muted);font-size:14px;padding:5px 0;transition:.15s}.foot-cols a:hover{color:var(--ink)}
.copy{grid-column:1/-1;border-top:1px solid var(--line);padding-top:22px;color:var(--muted);font-size:13px}

/* reveal */
.reveal{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.reveal.in{opacity:1;transform:none}
.reveal.d1{transition-delay:.08s}.reveal.d2{transition-delay:.16s}.reveal.d3{transition-delay:.24s}

/* responsive */
@media(max-width:980px){
  .hero-in{grid-template-columns:1fr;gap:44px}.hero-visual{max-width:560px;margin:0 auto;width:100%}
  .feat-grid,.price-grid,.quote-grid,.steps,.class-grid,.game-grid{grid-template-columns:1fr 1fr}
  .prod-grid{grid-template-columns:1fr 1fr}.gal-grid{grid-template-columns:1fr 1fr;grid-auto-rows:170px}.gal-tile:nth-child(1){grid-column:span 2;grid-row:span 1}.gal-tile:nth-child(4){grid-column:span 2}
  .menu-grid{grid-template-columns:1fr}.foot-in{grid-template-columns:1fr}
}
@media(max-width:680px){
  .section{padding:64px 0}.hero{padding:56px 0 50px}
  .nav-links{position:fixed;inset:72px 0 auto 0;flex-direction:column;align-items:stretch;gap:4px;background:rgba(10,7,20,.98);border-bottom:1px solid var(--line);padding:16px 22px 24px;transform:translateY(-130%);transition:.3s;z-index:40}
  .nav-links.open{transform:none}.nav-links>a:not(.btn){padding:13px 6px;font-size:16px}.nav-links .btn{margin-top:8px;justify-content:center}
  .burger{display:flex}
  .feat-grid,.price-grid,.quote-grid,.steps,.class-grid,.game-grid,.prod-grid,.gal-grid{grid-template-columns:1fr}
  .gal-tile:nth-child(1),.gal-tile:nth-child(4){grid-column:span 1}
  .cta-form{grid-template-columns:1fr}.tl-item{grid-template-columns:64px 20px 1fr;gap:10px}.tl-item::before{left:73px}
  .mock-body{grid-template-columns:1fr}.mock-side{display:none}
  .cta-card{padding:48px 20px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}}
`;
}

function siteJs() {
  return `
(function(){
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
  var b=document.getElementById('burger'), l=document.getElementById('navLinks');
  if(b&&l){b.addEventListener('click',function(){b.classList.toggle('open');l.classList.toggle('open');});
    l.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('open');l.classList.remove('open');});});}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
})();`;
}

/* ----------------------------- génération ----------------------------- */
function generateSiteHtml(title, prompt, type) {
  const cat = detectCategory(prompt, type);
  const t = esc(title);
  return `<!DOCTYPE html>
<html lang="fr"><head>
<meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>${t}</title>
<meta name="description" content="${esc(String(prompt).slice(0, 170))}"/>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${siteCss()}</style>
</head><body>
${navHtml(title, cat)}
${heroHtml(title, prompt, cat)}
${featuresHtml(cat)}
${showcaseHtml(cat)}
${pricingHtml()}
${testimonialsHtml()}
${faqHtml()}
${contactHtml(title)}
<!--@@insert-->
${footerHtml(title)}
<script>${siteJs()}</script>
</body></html>`;
}

/* ----------------------------- édition par chat ----------------------------- */
const COLORS = {
  violet: ['#7c3aed', '#d946ef'], mauve: ['#7c3aed', '#d946ef'], purple: ['#7c3aed', '#d946ef'],
  indigo: ['#4f46e5', '#818cf8'], blue: ['#2563eb', '#06b6d4'], bleu: ['#2563eb', '#06b6d4'],
  cyan: ['#0891b2', '#22d3ee'], teal: ['#0d9488', '#2dd4bf'], turquoise: ['#0d9488', '#2dd4bf'],
  green: ['#059669', '#84cc16'], vert: ['#059669', '#84cc16'], emerald: ['#059669', '#34d399'],
  lime: ['#65a30d', '#a3e635'], yellow: ['#ca8a04', '#facc15'], jaune: ['#ca8a04', '#facc15'],
  orange: ['#ea580c', '#fb923c'], red: ['#dc2626', '#f87171'], rouge: ['#dc2626', '#f87171'],
  rose: ['#db2777', '#f472b6'], pink: ['#db2777', '#f472b6'], magenta: ['#c026d3', '#e879f9'], fuchsia: ['#c026d3', '#e879f9'],
  black: ['#111827', '#374151'], noir: ['#111827', '#374151'], dark: ['#1e1b4b', '#4c1d95'],
};

function setVars(html, vars) {
  let out = html;
  for (const [k, v] of Object.entries(vars)) {
    const re = new RegExp('--' + k + ':\\s*[^;]+;');
    if (re.test(out)) out = out.replace(re, `--${k}:${v};`);
  }
  return out;
}

// Injecte/remplace la feuille de thème (id="ai-theme") avant </head>.
function injectTheme(html, css) {
  const tag = `<style id="ai-theme">${css}</style>`;
  if (/<style id="ai-theme">[\s\S]*?<\/style>/.test(html)) {
    return html.replace(/<style id="ai-theme">[\s\S]*?<\/style>/, tag);
  }
  if (html.includes('</head>')) return html.replace('</head>', tag + '\n</head>');
  return html + tag;
}

// Surcharge clair complète pour les parties du template qui utilisent
// des couleurs en dur (nav, titre en dégradé, maquette, formulaires…).
const LIGHT_THEME_CSS = `
:root{color-scheme:light}
body{background:#f6f4ff!important;color:#1c1433!important}
.nav{background:rgba(255,255,255,.85)!important;border-bottom:1px solid rgba(60,40,120,.12)!important}
.nav-links>a:not(.btn){color:#5d5480!important}
.burger span{background:#1c1433!important}
.hero h1{background:none!important;-webkit-background-clip:initial!important;background-clip:initial!important;color:#241a45!important;-webkit-text-fill-color:#241a45!important;text-shadow:none!important}
.hero .lead,.sec-head p,.feat-card p,.menu-item p,.tl-body p,.faq-item p,.cta-card>p,.hero-trust p{color:#5d5480!important}
.badge{background:rgba(124,58,237,.1)!important;color:#6d28d9!important;border-color:rgba(124,58,237,.28)!important}
.grid-bg{opacity:.5;filter:invert(1)}
.orb1{background:rgba(124,58,237,.22)!important}.orb2{background:rgba(217,70,239,.14)!important}
.mock{background:#fff!important;border-color:rgba(60,40,120,.14)!important;box-shadow:0 50px 100px -40px rgba(76,29,149,.45)!important}
.mock-bar{background:#f4f1ff!important;border-bottom-color:rgba(60,40,120,.1)!important}
.mock-bar span{color:#8b83ad!important}
.mock-side{border-right-color:rgba(60,40,120,.1)!important}
.mock-side i{background:rgba(60,40,120,.14)!important}
.mock-kpis div{background:#f6f3ff!important;border-color:rgba(60,40,120,.1)!important}
.mock-kpis span{color:#8b83ad!important}.mock-kpis b{color:#241a45!important}
.mock-chart{background:#faf8ff!important;border-color:rgba(60,40,120,.1)!important}
.mock-rows i{background:rgba(60,40,120,.12)!important}
.feat-card,.menu-item,.prod-card,.tl-body,.class-card,.track,.quote-card,.faq-item,.price-card,.step,.cta-card{background:#fff!important;border-color:rgba(60,40,120,.12)!important}
.feat-card h3,.menu-top h4,.prod-card h4,.tl-body h4,.class-card h4,.track b,.quote-card b,.faq-item summary,.price-card h3,.step h3,.cta-card h2,.sec-head h2{color:#241a45!important}
.menu-top .dots{border-bottom-color:rgba(60,40,120,.25)!important}
.price-card li{color:#5d5480!important}
.faq-plus{color:#7c3aed!important}
.cta-form input,.cta-form textarea{background:#f6f3ff!important;border-color:rgba(60,40,120,.16)!important;color:#1c1433!important}
.cta-form input::placeholder,.cta-form textarea::placeholder{color:#9a92bd!important}
.footer{background:#efeaff!important;border-top-color:rgba(60,40,120,.12)!important}
.foot-cols a,.foot-brand p,.copy{color:#6b6390!important}
.hero-trust b{color:#241a45!important}
`;

function sectionBlock(kind, site) {
  const title = site?.title || 'Ton site';
  if (kind === 'pricing') return pricingHtml();
  if (kind === 'faq') return faqHtml();
  if (kind === 'testimonials' || kind === 'avis' || kind === 'temoignages') return testimonialsHtml();
  if (kind === 'contact') return contactHtml(title);
  if (kind === 'gallery' || kind === 'galerie' || kind === 'portfolio') {
    return `<section class="section" id="gallery"><div class="wrap"><div class="sec-head"><span class="eyebrow">Galerie</span><h2>Notre univers en images</h2></div><div class="gal-grid">${['Création', 'Détail', 'Studio', 'Projet', 'Ambiance', 'Résultat'].map((t, i) => `<figure class="gal-tile g${(i % 6) + 1}"><span>${ic('camera')}</span><figcaption>${t}</figcaption></figure>`).join('')}</div></div></section>`;
  }
  if (kind === 'features' || kind === 'fonctionnalites') return featuresHtml(detectCategory(site?.prompt || '', site?.project_type));
  if (kind === 'team' || kind === 'equipe') {
    return `<section class="section alt" id="team"><div class="wrap"><div class="sec-head"><span class="eyebrow">Équipe</span><h2>Les personnes derrière le projet</h2></div><div class="quote-grid">${['Alex', 'Maya', 'Léo'].map((n, i) => `<figure class="quote-card" style="text-align:center;align-items:center"><span class="feat-ic" style="width:72px;height:72px;border-radius:50%;font-size:26px;font-weight:800">${n[0]}</span><figcaption><b>${n}</b><span>${['Fondateur', 'Designer', 'Développeur'][i]}</span></figcaption></figure>`).join('')}</div></div></section>`;
  }
  return null;
}

function applyAiEdit(html, instruction, site) {
  const note = String(instruction || '').trim();
  const low = note.toLowerCase();
  let out = html;
  const changes = [];

  /* 1) couleur hexadécimale */
  const hex = note.match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/i);
  if (hex && /(couleur|color|teinte|hex|#)/i.test(note)) {
    const c = '#' + hex[1];
    out = setVars(out, { p: c, p2: lighten(c, 0.28) });
    changes.push(`couleur principale définie sur ${c}`);
  }

  /* 2) couleur nommée */
  if (!changes.length) {
    for (const name of Object.keys(COLORS)) {
      if (new RegExp('\\b' + name + '\\b', 'i').test(low) && /(couleur|color|thème|theme|violet|bleu|rouge|vert|rose|orange|jaune|cyan|turquoise|indigo|fuchsia|magenta|noir|dark|sombre)/.test(low)) {
        const [p, p2] = COLORS[name];
        out = setVars(out, { p, p2 });
        changes.push(`palette ${name} appliquée`);
        break;
      }
    }
  }

  /* 3) mode clair / sombre (surcharge complète : le template contient des
        couleurs en dur qui ne suivent pas toutes les variables) */
  if (/\b(mode clair|thème clair|light mode|fond blanc|site clair|en clair)\b/.test(low)) {
    out = setVars(out, { bg: '#f6f4ff', bg2: '#efeaff', surface: '#ffffff', surface2: '#f1ecff', ink: '#1c1433', muted: '#5d5480', line: 'rgba(60,40,120,.14)' });
    out = injectTheme(out, LIGHT_THEME_CSS);
    changes.push('mode clair activé');
  } else if (/\b(mode sombre|thème sombre|dark mode|fond noir|en sombre)\b/.test(low)) {
    out = setVars(out, { bg: '#0a0714', bg2: '#0e0a1e', surface: '#151027', surface2: '#1c1636', ink: '#f6f3ff', muted: '#a79fc9', line: 'rgba(255,255,255,.09)' });
    out = out.replace(/<style id="ai-theme">[\s\S]*?<\/style>/g, '');
    changes.push('mode sombre activé');
  }

  /* 4) changement de titre */
  const titleM = note.match(/(?:titre|title|nom du site|renomme|renommer|change le titre|mets le titre)\s*(?:en|à|a|:)?\s*[«"']?([^»"'\n]{2,70})[»"']?/i)
    || note.match(/[«"]([^»"]{2,70})[»"]/);
  if (titleM && /(titre|title|nom|renomm)/i.test(note)) {
    const nt = esc(titleM[1].trim().replace(/[.?!]+$/, ''));
    if (nt) {
      out = out.replace(/(<title>)[\s\S]*?(<\/title>)/, `$1${nt}$2`);
      out = out.replace(/(<h1[^>]*id="hero-title"[^>]*>)[\s\S]*?(<\/h1>)/, `$1${nt}$2`);
      changes.push(`titre remplacé par « ${nt} »`);
    }
  }

  /* 5) suppression de section */
  const removeM = low.match(/(?:supprime|retire|enlève|remove|delete)\s+(?:la section\s+|le bloc\s+|la\s+)?([a-zà-ÿ -]+)/);
  if (removeM) {
    const target = removeM[1];
    const map = [
      [/tarif|prix|pricing/, 'pricing'], [/faq|question/, 'faq'], [/témoign|avis|quote/, 'testimonials'],
      [/contact|formulaire/, 'contact'], [/galerie|gallery|portfolio/, 'gallery'], [/équipe|team/, 'team'],
      [/fonctionnalit|feature/, 'features'],
    ];
    const found = map.find(([re]) => re.test(target));
    if (found) {
      const id = found[1];
      const re = new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?<\\/section>`, 'i');
      if (re.test(out)) { out = out.replace(re, ''); changes.push(`section « ${id} » supprimée`); }
    }
  }

  /* 6) ajout de section */
  const addM = low.match(/(?:ajoute|ajouter|crée|créer|add|insert|mets une|met une)\s+(?:une\s+|un\s+|des\s+)?(?:section\s+|bloc\s+)?([a-zà-ÿ -]+)/);
  if (addM && !changes.some(c => c.includes('supprimée'))) {
    const target = addM[1];
    const map = [
      [/tarif|prix|pricing|abonnement/, 'pricing'], [/faq|question/, 'faq'],
      [/témoign|avis|client|review/, 'testimonials'], [/contact|newsletter|formulaire/, 'contact'],
      [/galerie|gallery|photo|portfolio|image/, 'gallery'], [/équipe|team/, 'team'],
      [/fonctionnalit|feature|service/, 'features'],
    ];
    const found = map.find(([re]) => re.test(target));
    if (found) {
      const kind = found[1];
      const idMap = { pricing: 'pricing', faq: 'faq', testimonials: 'testimonials', contact: 'contact', gallery: 'gallery', team: 'team', features: 'features' };
      if (new RegExp(`id="${idMap[kind]}"`).test(out)) {
        changes.push(`la section « ${kind} » existe déjà`);
      } else {
        const block = sectionBlock(kind, site);
        if (block) {
          if (out.includes('<!--@@insert-->')) out = out.replace('<!--@@insert-->', block + '\n<!--@@insert-->');
          else out = out.replace('</footer>', block + '\n</footer>');
          changes.push(`section « ${kind} » ajoutée`);
        }
      }
    }
  }

  /* 7) style global : moderne / arrondi / minimal */
  if (/(plus moderne|modernise|modern|effet|animation|animé|anime|wow)/.test(low)) {
    if (!out.includes('id="ai-modern"')) {
      const boost = `<style id="ai-modern">
.feat-card,.price-card,.prod-card,.quote-card,.step,.class-card{transition:transform .3s cubic-bezier(.2,.7,.2,1),box-shadow .3s,border-color .3s}
.feat-card:hover,.price-card:hover,.prod-card:hover{box-shadow:0 40px 90px -40px var(--p)}
.hero h1{filter:drop-shadow(0 8px 40px rgba(192,132,252,.35))}
.btn-primary{background-size:180% 180%;animation:gradShift 5s ease infinite}
@keyframes gradShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.gal-tile,.game-card,.prod-img{transition:transform .4s cubic-bezier(.2,.7,.2,1)}
</style>`;
      out = out.replace('</head>', boost + '\n</head>');
      changes.push('style moderne + animations améliorées');
    } else changes.push('le style moderne est déjà actif');
  }
  if (/(arrondi|rounded|doux)/.test(low)) { out = setVars(out, { r: '26px', 'r-lg': '36px' }); changes.push('coins arrondis'); }
  if (/(carré|angles droits|sharp)/.test(low)) { out = setVars(out, { r: '6px', 'r-lg': '10px' }); changes.push('angles droits'); }
  if (/(minimal|épuré|clean|simple)/.test(low)) {
    if (!out.includes('id="ai-minimal"')) {
      out = out.replace('</head>', `<style id="ai-minimal">.orb,.grid-bg{display:none!important}.feat-card,.price-card,.quote-card,.step{box-shadow:none}.hero{padding-top:60px}.hero h1{background:none;-webkit-text-fill-color:initial;color:var(--ink)}</style>\n</head>`);
      changes.push('style minimal et épuré');
    }
  }

  /* 8) langue anglaise (labels principaux) */
  if (/(en anglais|in english|english version)/.test(low)) {
    const dict = [
      ['Fonctionnalités', 'Features'], ['Tarifs', 'Pricing'], ['Questions fréquentes', 'FAQ'],
      ['Commencer', 'Get started'], ['Découvrir', 'Explore'], ['Envoyer le message', 'Send message'],
      ['Notre carte', 'Our menu'], ['Portfolio', 'Portfolio'], ['Boutique', 'Shop'], ['Programme', 'Schedule'],
      ['Avis clients', 'Testimonials'], ['Questions fréquentes', 'FAQ'],
    ];
    dict.forEach(([a, b]) => { out = out.split(a).join(b); });
    changes.push('interface passée en anglais');
  }

  /* 9) fallback : boost animations visible */
  if (!changes.length) {
    if (!out.includes('id="ai-boost"')) {
      out = out.replace('</head>', `<style id="ai-boost">html{scroll-behavior:smooth}.reveal{transition-duration:.9s}.btn{transition:transform .2s,filter .2s,box-shadow .2s}.btn:active{transform:scale(.97)}</style>\n</head>`);
      changes.push('optimisations d’interface appliquées');
    }
    return {
      html: out,
      reply: `J’ai appliqué une optimisation générale ✨ Je sais aussi faire :\n• « Change la couleur en bleu/vert/rose… » (ou un code #hex)\n• « Passe en mode clair/sombre »\n• « Change le titre en … »\n• « Ajoute une section tarifs / FAQ / avis / galerie / équipe / contact »\n• « Supprime la section FAQ »\n• « Rends le design plus moderne / arrondi / minimal »\n• « Passe le site en anglais »`,
    };
  }

  return { html: out, reply: 'C’est fait ✅ ' + changes.join(', ') + '. L’aperçu et le code ont été mis à jour.' };
}

module.exports = { generateSiteHtml, applyAiEdit, deriveSiteTitle, detectCategory };

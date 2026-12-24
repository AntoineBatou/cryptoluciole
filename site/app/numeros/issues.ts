// ===== Les données de tes numéros =====
// Chaque numéro est un objet rangé dans le tableau "issues".
// Pour ajouter le #2 plus tard : tu copies un objet et tu changes le contenu.
// L'affichage (les pages) lit ces données — il ne faut donc PAS toucher au design ici.

// Élément du corps d'une notion (format aéré, #2+) : paragraphe, sous-titre,
// ou encadré de définition (terme lié au glossaire).
export type NotionEl =
  | { type: "p"; texte: string }
  | { type: "st"; texte: string }
  | { type: "def"; terme: string; slug: string; texte: string }
  | { type: "liste"; items: string[] }
  | { type: "avis"; texte: string; items?: string[]; suite?: string[] }
  | { type: "image"; src: string; legende: string }
  // Tableau simple (#7+) : en-têtes + lignes de cellules (texte brut).
  | { type: "tableau"; entetes: string[]; lignes: string[][] };

// Le "type" décrit la forme d'un numéro (les garde-fous TypeScript).
export type Issue = {
  id: string; // identifiant dans l'URL, ex. "1" -> /numeros/1
  numero: number;
  date: string;
  titre: string;
  excerpt: string; // petit résumé affiché sur la carte
  vignette?: string; // logo du sujet principal, affiché sur les miniatures de l'accueil (fichier dans public/vignettes/)
  // notion : ancien format (blocs ⬡, #1) OU nouveau format aéré (corps, #2+).
  notion: { titre: string; blocs?: { label: string; texte: string }[]; corps?: NotionEl[] };
  // une actu peut porter des encadrés de définition (termes liés au glossaire).
  // avisItems (#7+) : « Notre avis » en puces, affichées sous `avis` (qui peut alors être vide).
  actus: { titre: string; texte?: string; corps?: NotionEl[]; avis: string; avisItems?: string[]; source: string; defs?: { terme: string; slug: string; texte: string }[]; lien?: { label: string; href: string } }[];
  // protocole : optionnel — un numéro peut ne pas avoir de SOUS LA LOUPE (ex. #6).
  protocole?: {
    nom: string;
    slug?: string; // -> /protocoles/<slug>
    bref: string;
    etapes: string[];
    rendement: string;
    // Cas simple (un seul produit, comme Lido au #1) : un badge unique.
    risqueNiveau?: string; // ex. "faible"
    risqueSens?: "faible" | "moyen" | "eleve";
    // Cas avancé (plusieurs produits/tranches, comme Re au #2) : plusieurs badges.
    badges?: { label: string; niveau: string; sens: "faible" | "moyen" | "eleve" }[];
    risques: string;
    importance: string;
    // Variantes riches (#7+), toutes optionnelles — les numéros 1-5 n'en ont pas besoin.
    etapesCorps?: NotionEl[]; // « Comment ça marche » en blocs (sous-titres, encadrés, listes)
    rendementLabel?: string; // libellé du bloc rendement (défaut « Le rendement »)
    rendementCorps?: NotionEl[]; // bloc rendement en plusieurs paragraphes / listes
    risquesItems?: string[]; // risques en puces, sous `risques`
    importanceSuite?: string[]; // paragraphes supplémentaires de « Pourquoi ça compte »
    // (#8+) : paragraphe affiché sous les puces de risques, et suite riche de
    // « Pourquoi ça compte » (listes, encadré « Notre avis »), sous importanceSuite.
    risquesFin?: string;
    // (#9+) : risques en blocs riches (paragraphes, image, encadrés), rendus sous risquesItems.
    risquesCorps?: NotionEl[];
    importanceCorps?: NotionEl[];
  };
  // point (#15+) : « LE POINT », un état des lieux en tableau après ÇA BRILLE, optionnel.
  point?: { titre: string; corps: NotionEl[] };
  // varRef / sensRef : 2e colonne de variation, optionnelle — utilisée quand l'écart
  // entre deux numéros dépasse ~2 semaines (ex. #4 : « depuis le #3 »). Libellé = coursRefLabel.
  cours: { actif: string; nom?: string; prix: string; var7j: string; sens: "up" | "down" | "flat"; varRef?: string; sensRef?: "up" | "down" | "flat" }[];
  // cours7jLabel (#7+) : remplace l'en-tête « 7 jours » quand l'écart réel diffère (ex. « Depuis notre n°6 (8 jours) »).
  cours7jLabel?: string;
  coursRefLabel?: string; // en-tête de la 2e colonne, ex. "Depuis le #3 (4 juillet)"
  coursHeure?: string; // heure de prise des cours (ex. "17h24")
  coursAvis?: string; // encadré « Notre avis » sous le tableau des cours
  coursAvisCorps?: NotionEl[]; // variante riche (puces, plusieurs paragraphes), ex. #6
  // data.corps : suite riche de ÇA BRILLE (graphiques, sous-titres, avis), rendue sous la carte (#6+).
  // data.def : encadré de définition affiché DANS la carte, sous le texte (#7+).
  data: { titre: string; texte: string; def?: { terme: string; slug: string; texte: string }; points?: string[]; texteFin?: string; corps?: NotionEl[] };
  // À toi de jouer (optionnel) : appel à répondre + sondage A/B.
  jeu?: { cta: string; question?: string; a?: string; b?: string }; // sondage optionnel (#9+)
  definitions: { terme: string; en?: string; def: string; avis?: string; slug?: string }[];
};

export const issues: Issue[] = [
  {
    id: "1",
    numero: 1,
    vignette: "/vignettes/lido.png",
    date: "Mercredi 3 juin 2026",
    titre: "Le staking, sans le jargon",
    excerpt:
      "C'est quoi le staking, Strategy vend du bitcoin, Hyperliquid lance les marchés de prédiction, et Lido décrypté.",
    notion: {
      titre: "Le staking, en clair",
      blocs: [
        {
          label: "Le principe",
          texte:
            "Tu acceptes de bloquer une partie de tes cryptos pour participer à la sécurisation d'une blockchain (par ex. des ethers pour Ethereum). En échange, le réseau te récompense. Ça ne fonctionne que sur les blockchains en Proof of Stake (preuve d'enjeu), comme Ethereum — pas sur celles en Proof of Work comme Bitcoin, où ce sont des mineurs avec des machines qui sécurisent le réseau. On ne peut donc pas staker de bitcoin.",
        },
        {
          label: "La métaphore",
          texte:
            "C'est comme déposer une caution pour devenir juré certifié dans un tribunal numérique. Tant que tu juges honnêtement, la collectivité te verse une prime. Si tu triches ou ne fais pas le travail, le tribunal saisit ta caution.",
        },
        {
          label: "La délégation",
          texte:
            "En pratique, la plupart des gens ne valident pas eux-mêmes. Ils délèguent leurs jetons à un acteur technique (Lido, Binance…) qui gère l'infrastructure à leur place, contre une commission.",
        },
        {
          label: "Combien ça rapporte",
          texte:
            "En général 2 % à 10 % par an, versés en jetons supplémentaires (tu stakes de l'ETH, tu reçois de l'ETH). Aujourd'hui : ~2,7 % net sur Ethereum et 6 à 7 % net sur Solana.",
        },
      ],
    },
    actus: [
      {
        titre: "Strategy vend du bitcoin — première fois depuis 2022",
        texte:
          "Strategy (ex-MicroStrategy) est la plus grosse DAT (Digital Asset Treasury — une entreprise dont le métier est de détenir des crypto-actifs en trésorerie). Elle accumule du bitcoin depuis des années avec une promesse : ne jamais en vendre. L'annonce d'une vente a donc créé des inquiétudes. Les faits : 32 BTC vendus pour ~2,5 M$ fin mai, pour financer les distributions versées sur ses actions de préférence (preferred stock).",
        avis:
          "Sur le même mois de mai, Strategy a acheté ~24 869 BTC (≈ 2 Mds$)… et n'en a vendu que 32. Sur un trésor de ~843 700 BTC, cette vente pèse 0,004 %. Autrement dit : une goutte d'eau. Plutôt sain de pouvoir mobiliser une miette de son trésor pour tenir ses engagements.",
        source: "CoinDesk, Phemex",
      },
      {
        titre: "Hyperliquid lance les marchés de prédiction (HIP-4)",
        texte:
          "Hyperliquid élargit encore sa plateforme. Après les futures perpétuels (qui permettent de parier avec levier sur la hausse ou la baisse d'un actif sans le détenir), le spot, puis les marchés déployables par des tiers et actions tokenisées, voici les marchés de prédiction (HIP-4) : des contrats qui parient sur le résultat d'un événement (inflation, sport, « le BTC touchera-t-il X$ ce mois-ci ? ») et se règlent entre 0 et 1 — soit oui, soit non. Premier marché le 25 mai (inflation US) ; 6 M de contrats en 24 h.",
        avis:
          "En plus de marcher sur le business des « paris » (comme ceux qu'on voit sur Polymarket), il y a un réel intérêt trading : pouvoir se couvrir. Par ex. un trader exposé à la hausse du Bitcoin via un future perp sur Hyperliquid peut acheter un contrat NON sur « le BTC clôturera au-dessus de 110 000 $ vendredi » afin de se couvrir à court terme dans le cas où le BTC baisserait (une partie de sa perte serait compensée par le gain sur ce marché prédictif), sans fermer son exposition principale, et même à partir du même collatéral. De nombreux cas d'usage qui restent dans le spectre d'Hyperliquid.",
        source: "CoinGecko, CryptoBriefing",
      },
    ],
    protocole: {
      nom: "Lido",
      bref:
        "Lido te permet de staker tes ethers sans les immobiliser : tu gardes un jeton qui représente tes ethers stakés et leurs récompenses.",
      etapes: [
        "Tu déposes tes ethers dans Lido (en connectant ton wallet via leur application).",
        "Lido te remet un jeton, le stETH, qui représente tes ethers stakés et accumule les récompenses.",
        "Ce stETH est reconnu partout dans la DeFi : tu peux le garder, le transférer, ou t'en servir comme garantie pour emprunter des dollars — pendant que tes ethers continuent de te rapporter.",
      ],
      rendement:
        "Aujourd'hui, environ 2,6 % par an (versé en stETH). Sur les 12 derniers mois, il a oscillé entre ~2,5 % et 3,5 % : ce n'est pas un taux fixe garanti, il dépend de l'activité du réseau Ethereum.",
      risqueNiveau: "faible",
      risqueSens: "faible",
      risques:
        "À notre avis, l'un des risques les plus faibles de la DeFi : stETH est le jeton de staking liquide le plus ancien et le plus éprouvé, audité plusieurs fois, avec la plus grosse TVL et une liquidité profonde. Les risques résiduels restent réels mais limités : un bug de smart contract (faible, jamais nul), un léger décrochage temporaire du stETH face à l'ETH, et la concentration (Lido gère une grande part du staking d'Ethereum).",
      importance:
        "Lido a rendu le staking liquide : tes fonds sécurisent Ethereum tout en restant utilisables ailleurs. C'est le n°1 du staking liquide, avec une TVL d'environ 38 Mds$ (~73 % du marché).",
    },
    cours: [
      { actif: "BTC", nom: "Bitcoin", prix: "~67 562 $", var7j: "▼ -5,5 %", sens: "down" },
      { actif: "ETH", nom: "Ethereum", prix: "~1 925 $", var7j: "▼ -3,0 %", sens: "down" },
      { actif: "SOL", nom: "Solana", prix: "~77,0 $", var7j: "▼ -4,5 %", sens: "down" },
      { actif: "HYPE", nom: "Hyperliquid", prix: "~72,2 $", var7j: "▲ +11,6 %", sens: "up" },
      { actif: "BNB", prix: "~665 $", var7j: "▼ -3,0 %", sens: "down" },
    ],
    data: {
      titre: "HYPE : +142 % depuis janvier",
      texte:
        "Pendant qu'ETH et SOL stagnent, HYPE a dépassé Dogecoin et est entré dans le top 10. Avec le lancement des marchés de prédiction (6 M de contrats en 24 h), Hyperliquid grignote tous les segments à la fois. À surveiller.",
    },
    definitions: [
      {
        terme: "DAT",
        en: "Digital Asset Treasury",
        def: "Une entreprise dont l'activité est de détenir des crypto-actifs en trésorerie. Ex. : Strategy, qui accumule du bitcoin.",
      },
      {
        terme: "TVL",
        en: "Total Value Locked",
        def: "Le montant total des fonds déposés dans un protocole DeFi. Ex. : Lido affiche ~38 Mds$, surtout des ethers stakés.",
      },
    ],
  },
  {
    id: "2",
    numero: 2,
    vignette: "/vignettes/eigenlayer.jpg",
    date: "Mercredi 24 juin 2026",
    titre: "Le restaking, décrypté",
    excerpt:
      "C'est quoi le restaking, Backpack lance les vraies actions tokenisées, Binance face au compte à rebours MiCA, et un protocole qui fait travailler tes stablecoins dans l'assurance.",
    notion: {
      titre: "Le restaking, en clair",
      corps: [
        { type: "p", texte: "Pour comprendre le restaking, il faut d'abord se rappeler le staking." },
        { type: "def", terme: "Staking", slug: "staking", texte: "Sur Ethereum, on « bloque » ses ethers pour aider à sécuriser le réseau. En échange, on touche une récompense (~2,6 % par an aujourd'hui chez Lido), un peu comme un livret d'épargne. Ceux qui font ce travail sont les validateurs." },
        { type: "p", texte: "Le restaking, c'est aller un cran plus loin : reprendre des ethers déjà mis en staking et les réutiliser pour sécuriser, en plus, d'autres services. Le même capital sert donc deux fois, d'où un rendement supplémentaire. Le protocole leader est EigenLayer (~94 % du marché)." },
        { type: "def", terme: "AVS (Actively Validated Service)", slug: "avs", texte: "Des services tiers (ponts entre blockchains, oracles, couches de données…) qui ont besoin d'un gardien fiable mais n'ont pas les moyens de bâtir leur propre armée de validateurs. Ils « louent » la sécurité d'Ethereum." },
        { type: "st", texte: "En pratique, comment ça marche ?" },
        { type: "p", texte: "1. Tu stakes tes ethers via un protocole de liquid staking comme Lido. Tu reçois un jeton liquide (un LST), chez Lido le stETH." },
        { type: "def", terme: "LST (Liquid Staking Token)", slug: "lst", texte: "Un jeton qui prouve que tu as des ethers en staking (ex. stETH). Il rapporte le rendement du staking et peut circuler librement : le reçu est lui-même un actif." },
        { type: "p", texte: "2. Tu déposes ce stETH dans EigenLayer (l'opération de restaking) : ton capital sert alors aussi à sécuriser des AVS, contre une prime." },
        { type: "p", texte: "3. Souvent, tu passes par un protocole de restaking (ether.fi, Renzo, Kelp…) qui fait le dépôt pour toi et te remet encore un nouveau jeton." },
        { type: "def", terme: "LRT (Liquid Restaking Token)", slug: "lrt", texte: "Le reçu de ta position de restaking (ex. eETH, ~3 % aujourd'hui). Comme le LST, il reste liquide : tu peux le replacer ailleurs en DeFi." },
        { type: "p", texte: "Le même ether de départ porte donc deux étages de rendement empilés : staking → restaking. Et comme le LRT reste liquide, tu peux en plus l'employer ailleurs en DeFi — par exemple le prêter contre un rendement, ou le bloquer en garantie pour emprunter contre lui et faire du levier. C'est cette superposition qui fait l'attrait… et le danger : à chaque étage, un jeton est dérivé d'un autre, et un problème à la base se répercute sur tous les étages au-dessus." },
        { type: "st", texte: "Combien ça rapporte ?" },
        { type: "p", texte: "En théorie : ~2,6 % de base + 1 à 3 % de prime de restaking, soit ~4 à 6 %. En pratique, l'écart est minime : un jeton de restaking comme l'eETH tourne autour de 3 %, à peine au-dessus du simple staking (~0,3 point). La prime promise existe surtout sur le papier, et elle est souvent versée en points ou en jetons plutôt qu'en vrais revenus." },
        { type: "st", texte: "Les risques" },
        { type: "p", texte: "Le principal est le slashing." },
        { type: "def", terme: "Slashing", slug: "slashing", texte: "La sanction d'un validateur (l'opérateur technique) qui se comporte mal ou tombe en panne : une partie des fonds est confisquée. Tu ne fais pas tourner de validateur toi-même, tu délègues à un opérateur — tu n'as rien à gérer, le risque c'est que cet opérateur fasse n'importe quoi. Avec le restaking, tu t'exposes en plus aux règles de pénalité de chaque AVS." },
        { type: "p", texte: "En pratique, ce risque est-il réel ? Oui en théorie, mais à ce jour quasi inexistant : le slashing n'a été activé sur EigenLayer qu'en avril 2025, et aucun cas n'a été recensé chez les opérateurs sérieux depuis. Pas nul, mais jamais matérialisé pour l'instant." },
        { type: "p", texte: "S'ajoutent l'empilement de risques (chaque étage dérive un jeton d'un autre) et l'immaturité du secteur : la TVL du restaking a fondu d'environ 15-20 Md$ en début d'année à ~5 Md$ à la mi-2026." },
        { type: "st", texte: "Notre avis" },
        { type: "p", texte: "Pour le moment, le restaking ne vaut pas le coup : ~0,3 point de mieux ne justifie pas un risque plus élevé et bien plus difficile à évaluer qu'un simple staking. C'est un pari sur l'avenir — quand les AVS seront assez nombreux et rentables pour payer une vraie prime. En revanche, le staking simple, lui, vaut le coup : peu risqué et éprouvé, il rapporte un rendement natif sur tes ethers à moindre risque. Si tu débutes, commence par là." },
      ],
    },
    actus: [
      {
        titre: "Backpack lance les premières vraies actions tokenisées — et rafle la mise",
        texte:
          "Tout part de l'IPO de SpaceX. Lancée à 135 $, l'action a flambé jusqu'à 225 $ le 16 juin, propulsant brièvement l'entreprise au rang de 5e valorisation mondiale, devant Amazon ; depuis, elle est retombée autour de 160 $. La frénésie a débordé sur la blockchain : les volumes d'actions tokenisées ont explosé sur Solana. Backpack a capté 74 % du volume le 16 juin, avec plus de 105 M$ à elle seule. Mais l'exploit, c'est la nature du produit : là où xStocks ou Ondo ne proposaient que des emballages synthétiques, Backpack offre une vraie propriété de l'action, encadrée par le droit de l'État de New York (le même cadre que Robinhood ou Fidelity). Concrètement : tu touches de vrais dividendes (versés en stablecoin), tu peux transférer tes actions vers un vrai courtier, et les échanger 1:1 contre la vraie action (la « redemption »), via un partenariat avec Sunrise (un produit de Wormhole).",
        defs: [
          { terme: "IPO (introduction en bourse)", slug: "ipo", texte: "La première mise en vente publique des actions d'une entreprise." },
          { terme: "Action tokenisée", slug: "action-tokenisee", texte: "Une action classique (Apple, SpaceX…) représentée par un jeton sur une blockchain, qu'on peut donc échanger 24h/24 sans passer par un courtier traditionnel." },
        ],
        avis:
          "C'est un vrai jalon, pas un coup de buzz. La grande objection aux actions sur blockchain — pourquoi acheter ici plutôt que chez un courtier régulé ? — trouve enfin une réponse : on possède réellement l'action, pas une copie synthétique. C'est ce qui pourrait, un jour, faire basculer des milliers de milliards de dollars sur la blockchain. En revanche, nous ne recommandons pas d'investir dans SpaceX à ce stade : sa valorisation est déjà très élevée et la baisse amorcée (de 225 $ à ~160 $) pourrait se poursuivre à court terme.",
        source: "CoinAcademy, The Block, The DeFi Investor",
      },
      {
        titre: "Binance quitte la France : ce qui change pour tes cryptos",
        texte:
          "C'est désormais officiel : Binance n'obtiendra pas l'agrément MiCA et cessera de proposer ses services crypto en France à partir du 1er juillet 2026 — plus de nouveaux utilisateurs, et services progressivement restreints. (Rappel : MiCA est le règlement européen ; sans agrément, une plateforme ne peut plus, légalement, servir les résidents de l'UE.) Point rassurant, et Binance le confirme : aucun gel soudain. Tu pourras retirer tes actifs à tout moment, en crypto comme en euros, y compris après le 1er juillet ; passé cette date, les opérations se limiteront à réduire tes positions et retirer tes fonds. Deux échéances à retenir : le 1er juillet (arrêt du trading Spot et des nouveaux ordres) et le 1er octobre (liquidation des positions sur marge et des prêts encore ouverts).",
        avis:
          "Pas de panique : cette fois Binance le confirme noir sur blanc — aucun gel, tes retraits restent ouverts même après le 1er juillet. Mais comme la plateforme ferme en France, tu devras de toute façon déplacer tes cryptos. Deux options propres : les transférer vers ton propre portefeuille auto-géré (un Ledger par exemple — tu détiens toi-même tes clés, plus sûr mais plus responsabilisant), ou vers une autre plateforme déjà agréée MiCA.",
        lien: {
          label: "Voir la liste officielle des plateformes agréées (AMF)",
          href: "https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-blanches",
        },
        source: "Communication officielle Binance France (e-mail aux utilisateurs)",
      },
    ],
    protocole: {
      nom: "Re Protocol (reUSD & reUSDe)",
      slug: "re",
      bref:
        "Re est un réassureur sur blockchain : ton argent sert à financer de vraies compagnies d'assurance, et en échange tu touches une partie des primes payées par leurs clients.",
      etapes: [
        "La réassurance, c'est « l'assurance des assureurs » : une compagnie d'assurance encaisse des primes mais redoute les mauvaises années ; pour ne pas couler, elle transfère une partie de son risque (et des primes) à un réassureur.",
        "Avec Re, c'est toi le réassureur : tu déposes des dollars numériques (un stablecoin comme l'USDC), et ton dépôt sert de réserve de sécurité pour de vraies assurances (auto, responsabilité d'entreprises…). En attendant d'être mobilisé, il génère du rendement.",
        "Tu peux investir de deux façons selon le jeton choisi : reUSD (prudent, capital protégé en priorité) ou reUSDe (risqué, premier à éponger les pertes mais bien mieux payé). En coulisses, ce sont deux « tranches » (voir Définitions).",
      ],
      rendement:
        "reUSD : ~6,7 % par an. reUSDe : ~12 % par an (variable). Ce rendement plus élevé n'est pas magique : c'est la rémunération du risque de sinistre. Tant qu'il n'y a pas trop de sinistres, reUSDe paie davantage ; une mauvaise année, il absorbe les pertes.",
      badges: [
        { label: "reUSD", niveau: "moyen", sens: "moyen" },
        { label: "reUSDe", niveau: "élevé", sens: "eleve" },
      ],
      risques:
        "Si les assureurs doivent indemniser beaucoup de sinistres d'un coup (une année à nombreux accidents ou dégâts), la réserve doit payer — et une partie de ton dépôt peut y passer. En cas de sinistre, ce sont d'abord les détenteurs de reUSDe qui perdent ; si la perte est trop grosse, on rabote ensuite les détenteurs de reUSD. Et comme pour tout protocole DeFi, le risque de hack reste inhérent au secteur.",
      importance:
        "Ici, l'argent vient d'une vraie activité économique : l'assurance. À notre avis, Re peut être une bonne piste de diversification pour faire travailler ses stablecoins au-delà des stratégies classiques (prêt, staking de stablecoins) : son rendement dépend de la sinistralité des assurances, pas des mêmes facteurs que le reste de la DeFi, ce qui répartit les risques. À doser, surtout pour reUSDe : un rendement de 12 % n'est jamais un cadeau, c'est le prix d'un risque.",
    },
    cours: [
      { actif: "BTC", nom: "Bitcoin", prix: "~60 981 $", var7j: "▼ -6,6 %", sens: "down" },
      { actif: "ETH", nom: "Ethereum", prix: "~1 646 $", var7j: "▼ -6,5 %", sens: "down" },
      { actif: "SOL", nom: "Solana", prix: "~68,4 $", var7j: "▼ -6,0 %", sens: "down" },
      { actif: "HYPE", nom: "Hyperliquid", prix: "~60,6 $", var7j: "▼ -16,1 %", sens: "down" },
      { actif: "BNB", prix: "~568 $", var7j: "▼ -5,7 %", sens: "down" },
    ],
    coursHeure: "17h24",
    coursAvis:
      "La crypto, vue comme un actif risqué, suit le décrochage des marchés actions (surtout la tech), dans un climat de défiance « risk-off ». En cause : la banque centrale américaine (la Fed), qui a douché les espoirs de baisse de taux face à une inflation tenace, poussant les investisseurs à fuir les placements risqués.",
    data: {
      titre: "80 % des plateformes crypto pourraient disparaître avec MiCA",
      texte:
        "C'est l'estimation d'Erald Ghoos, patron d'OKX Europe — et elle colle aux faits : seules ~200 plateformes ont décroché leur agrément MiCA, sur plus de 1 000 qui opéraient en Europe. Au programme, sans doute en même temps :",
      points: [
        "fermetures des petits acteurs ;",
        "rachats et consolidation ;",
        "repli géographique pour ceux qui n'obtiennent pas leur licence.",
      ],
      texteFin: "L'ESMA a exclu tout délai : moins d'acteurs, mieux régulés.",
    },
    definitions: [
      {
        terme: "Tranching",
        slug: "tranching",
        en: "découpage en tranches",
        def: "Découper un même investissement en plusieurs niveaux de risque (les « tranches »), classés par priorité face aux pertes. La tranche junior (risquée) encaisse les premières pertes et est mieux payée ; la senior (prudente) n'est touchée qu'en dernier. Chez Re : reUSDe = junior, reUSD = senior.",
        avis: "Depuis quelques mois, de plus en plus de protocoles adoptent ce modèle de tranches — et c'est intéressant, car il te permet de t'exposer à une même stratégie avec plus ou moins de risque selon la tranche choisie. Le hic : ils précisent rarement les règles exactes de répartition des pertes, donc tu ne sais pas toujours combien tu perdrais ni à partir de quand. L'impact dépend aussi de la taille de chaque tranche : sur 100 € de pertes, si la tranche risquée ne contient que 60 €, elle est vidée et les 40 € restants rognent la tranche prudente ; si elle en contient 300 €, la prudente n'est pas touchée. D'où le réflexe : regarder la TVL de chaque tranche avant de déposer.",
      },
    ],
  },
  {
    id: "3",
    numero: 3,
    vignette: "/vignettes/ethena.png",
    date: "Samedi 4 juillet 2026",
    titre: "La guerre des stablecoins",
    excerpt:
      "D'où vient l'argent des stablecoins, Open USD (le stablecoin des géants), Strategy s'autorise à vendre du bitcoin, et Ethena débarque chez BlackRock.",
    notion: {
      titre: "Un stablecoin, d'où vient l'argent qu'il rapporte ?",
      corps: [
        { type: "p", texte: "Cette semaine, tout le monde se bat pour lancer son stablecoin — Visa, Stripe, BlackRock… Pour comprendre pourquoi c'est devenu un tel enjeu, il faut regarder une chose : ce que peuvent rapporter les stablecoins, et qui empoche ces gains." },
        { type: "def", terme: "Rappel : les stablecoins (USDT / USDC / etc.)", slug: "stablecoin", texte: "conservent une valeur stable (celle d'une monnaie de référence), presque toujours le dollar. 1 USDC ≈ 1 $, en permanence. C'est le « cash » de la crypto." },
        { type: "st", texte: "Un jeton = un dollar bien réel quelque part" },
        { type: "p", texte: "Les stablecoins classiques fonctionnent comme un reçu : tu donnes 1 $ à l'émetteur (Tether pour l'USDT, Circle pour l'USDC), il te remet 1 jeton qui vaut 1 $, remboursable à tout moment. Pour que le système tienne, il faut que l'émetteur conserve le dollar qui a été apporté (ce sont les réserves), et qu'il ne crée pas plus de jetons (n'imprime pas plus de reçus) qu'il n'a de dollars en réserve." },
        { type: "p", texte: "Ces réserves ne dorment pas : elles sont placées." },
        { type: "st", texte: "D'où vient le rendement" },
        { type: "p", texte: "Un émetteur ne laisse pas des milliards de dollars sans les faire travailler. Il les place dans l'actif le plus sûr qui existe : les bons du Trésor américain, qui rapportent aujourd'hui autour de 3,75 % par an." },
        { type: "def", terme: "Bons du Trésor US", slug: "bons-du-tresor", texte: "des reconnaissances de dette de l'État américain. Le placement « sans risque » de référence en finance : on prête son argent au gouvernement, il verse un intérêt." },
        { type: "p", texte: "Sur des montants pareils, ça change tout. Un exemple concret :" },
        { type: "liste", items: [
          "l'USDT (Tether) pèse environ 185 milliards de dollars ;",
          "placés à ~3,75 %, ça produit de l'ordre de 7 milliards de dollars par an — c'est exactement ce que Tether a tiré de ses bons du Trésor en 2024 ;",
          "le tout avec une équipe minuscule et quasiment aucun coût.",
        ] },
        { type: "p", texte: "Résultat : sur l'ensemble de 2024, Tether a dégagé plus de 13 milliards de dollars de profit (le reste venant de l'or et du Bitcoin qu'il détient aussi) — l'un des bénéfices par salarié les plus élevés du monde." },
        { type: "st", texte: "Qui empoche ce rendement ?" },
        { type: "p", texte: "Toi, tu détiens le jeton ; l'émetteur détient ton dollar et touche les intérêts. Aujourd'hui, avec l'USDT et l'USDC, tout ce rendement va dans la poche de l'émetteur. Tu as un dollar stable, pratique — mais tu ne vois pas un centime de ce qu'il rapporte." },
        { type: "p", texte: "Ce n'est pourtant pas une fatalité : toute une génération de stablecoins reverse déjà tout ou partie de ce rendement aux détenteurs — l'USDe (Ethena), l'USD0 (Usual), l'USDY (Ondo)… Mais ils restent une petite fraction du marché et n'ont pas détrôné le duopole. Pourquoi ce succès limité ? Trois raisons :" },
        { type: "liste", items: [
          "Réglementaire — partager le rendement fait courir le risque d'être requalifié en titre financier (« security »). Résultat : accès restreint (souvent hors-US ou investisseurs qualifiés), donc mauvaise « monnaie du quotidien ».",
          "Effet de réseau / liquidité — l'USDT et l'USDC sont LA paire de base partout (exchanges, marchands, DeFi). Un jeton qui rapporte est un mauvais moyen d'échange → il reste un produit de placement, pas un « cash ».",
          "Complexité / risque — il faut souvent staker ses jetons (les bloquer : sUSDe, USD0++) pour toucher le rendement, celui-ci peut être spéculatif (parfois payé dans un token maison), et certains ont déjà dépeggé (perdu leur ancrage à 1 $) — l'USD0++ de Usual, sans oublier le krach de l'UST en 2022.",
        ] },
        { type: "avis", texte: "c'est LE modèle économique du secteur, et il est très rentable. Émettre un stablecoin, c'est encaisser les intérêts d'un placement fait avec l'argent des autres. On comprend que tant de géants de la finance veuillent leur part — et la nouveauté de la semaine, c'est justement qui débarque pour bousculer cette rente. On en parle juste en dessous." },
        { type: "st", texte: "Et les modèles plus compliqués ?" },
        { type: "p", texte: "Tous ne se valent pas côté risque. L'USDe d'Ethena, qu'on vient de citer, tire par exemple son rendement d'une stratégie de marché plutôt que de simples bons du Trésor — plus rémunérateur, mais aussi plus risqué. On le creuse plus loin (c'est notre protocole Sous la loupe) : retiens juste que la source du rendement change tout, et le risque avec." },
      ],
    },
    actus: [
      {
        titre: "Un stablecoin des géants de la finance pour concurrencer Tether et Circle",
        corps: [
          { type: "p", texte: "Une alliance de plus de 140 poids lourds de la finance traditionnelle — Visa, Mastercard, Stripe, BlackRock, BNY Mellon — lance son propre stablecoin, Open USD (projet « Open Standard »). Objectif affiché : casser le duopole de l'USDT (Tether) et de l'USDC (Circle)." },
          { type: "p", texte: "Le point qui nous intéresse, c'est son modèle de partage des revenus. On l'a vu juste au-dessus : les réserves d'un stablecoin sont placées en bons du Trésor et rapportent, et aujourd'hui Tether et Circle gardent l'intégralité de ce rendement. Open USD prend le contre-pied : les plateformes et protocoles qui l'intègrent touchent une part des revenus des réserves, moins une petite commission de gestion. Frapper et racheter des Open USD se fait par ailleurs sans frais." },
          { type: "p", texte: "Des stablecoins qui partagent leur rendement, il en existe pourtant déjà (USDe, USD0…) — et aucun n'a détrôné le duopole, faute de distribution. C'est là qu'Open USD peut changer la donne : Visa, Stripe ou Mastercard peuvent l'intégrer directement dans leurs produits, auprès de millions de commerçants et d'utilisateurs, à une échelle qu'aucun challenger crypto n'atteint. Le nerf de la guerre n'est plus la technologie, mais la puissance de déploiement." },
          { type: "def", terme: "Mint / frapper", slug: "mint", texte: "créer de nouveaux jetons. Pour un stablecoin, tu déposes des dollars et le protocole « frappe » l'équivalent en jetons ; à l'inverse, quand tu les rends, il les « rachète » (redeem) et te rend tes dollars." },
        ],
        avis:
          "l'important n'est pas qu'Open USD gagne, mais qu'il force Tether et Circle à partager le rendement qu'ils empochent seuls jusqu'ici. Rien que la concurrence peut suffire à faire bouger les lignes — et les gagnants seraient alors les plateformes et protocoles DeFi qui détiennent de gros dépôts en stablecoins (Aave, par exemple), avec au bout de la chaîne des rendements potentiellement meilleurs pour l'utilisateur. Beaucoup de ces géants ont longtemps combattu la crypto, et les voir débarquer en émetteurs a de quoi rendre méfiant. L'idéal ne serait pas qu'un mastodonte de la TradFi rafle la mise, mais qu'un émetteur né dans la crypto (Sky, Ethena, ou le GHO d'Aave) s'impose.",
        source: "joinopenstandard.com, The DeFi Investor",
      },
      {
        titre: "Le plus gros détenteur de bitcoin au monde s'autorise à en vendre",
        corps: [
          { type: "p", texte: "Strategy (ex-MicroStrategy, dirigée par Michael Saylor) est la plus grande DAT du monde : une société cotée en bourse qui, depuis 2020, lève des capitaux à une seule fin — accumuler du bitcoin. Elle en détient aujourd'hui environ 847 000, soit près de 52 milliards de dollars au cours actuel." },
          { type: "p", texte: "Le 29 juin, Strategy officialise un cadre qui l'autorise à vendre jusqu'à 1,25 milliard de dollars de bitcoin (~2,5 % de son stock). Ça te dit quelque chose ? On en parlait déjà dans notre tout premier numéro : fin mai, Strategy cédait 32 bitcoins (~2,5 M$) pour honorer un paiement — une goutte d'eau, disions-nous. La nouveauté n'est donc pas la vente en soi, mais qu'elle devienne une politique permanente, votée par le conseil, au plafond ~500 fois plus élevé." },
          { type: "p", texte: "Pourquoi maintenant ? Son moteur historique tournait tant que son action valait, en Bourse, bien plus cher que les bitcoins qu'elle détient. Cet écart a un nom : le mNAV — le rapport entre la valeur boursière de Strategy et celle de son trésor. Tant qu'il dépasse largement 1, l'entreprise peut émettre des actions « à prime » pour racheter encore plus de BTC : chaque levée crée de la valeur. Sauf que ce mNAV est aujourd'hui retombé autour de 1, et le moteur cale : autrement dit, Strategy vaut désormais en Bourse à peu près ce que valent ses bitcoins — la prime qui faisait toute la magie a disparu." },
          { type: "p", texte: "Pendant ce temps, Strategy doit verser chaque année environ 1,8 milliard de dollars de dividendes et d'intérêts sur ses actions préférentielles (dont les fameuses STRC, qui ont beaucoup fait parler ces dernières semaines). D'où le filet de sécurité annoncé :" },
          { type: "liste", items: [
            "une réserve en dollars (plus de 12 mois de dividendes d'avance) ;",
            "et, si besoin, la possibilité de vendre un peu de bitcoin.",
          ] },
          { type: "def", terme: "DAT (Digital Asset Treasury)", slug: "dat", texte: "littéralement « trésorerie d'actifs numériques ». Une société cotée en bourse dont la trésorerie est massivement investie en crypto-actifs (le plus souvent du bitcoin), au point d'en faire le cœur de son activité. Acheter son action revient à s'exposer indirectement à sa réserve." },
        ],
        avis:
          "faiblesse ou maturité ? Plutôt une maturation qu'une capitulation. Strategy ne renie pas le bitcoin — elle le réaffirme comme actif de réserve principal ; elle passe simplement d'un modèle « accumuler à tout prix » à un modèle « gérer son bilan sur la durée ». C'est plus sain : ça réduit le risque d'une vente forcée en catastrophe le jour où le marché baisse. Mais l'annonce révèle aussi les limites du modèle : il n'est invincible que tant que le bitcoin monte et que la prime tient. Dans un prochain article, on décortiquera en détail comment Strategy a fait évoluer ses méthodes pour lever des fonds — et quels indicateurs surveiller pour juger une DAT, à commencer par le mNAV.",
        source: "communiqué Strategy du 29 juin 2026 + dépôt 8-K (SEC) ; CoinDesk, The Block, Bitcoin Magazine",
      },
    ],
    protocole: {
      nom: "Ethena (USDe & sUSDe)",
      slug: "ethena",
      bref:
        "Ethena émet l'USDe, un « dollar synthétique » qui vaut environ 1 $. Contrairement aux stablecoins classiques (adossés à du vrai cash ou des bons du Trésor), l'USDe n'est pas garanti par des dollars en banque : il tient sa valeur grâce à une stratégie de marché.",
      etapes: [
        "Le protocole détient de l'ETH et, en même temps, parie à la baisse sur l'ETH pour le même montant (une position « short » sur des contrats à terme).",
        "Résultat : si le prix de l'ETH monte, il gagne d'un côté et perd de l'autre ; s'il baisse, l'inverse. Les deux se neutralisent, et la valeur reste stable — c'est la stratégie dite « delta-neutre ».",
      ],
      rendement:
        "En stakant ton USDe, tu reçois du sUSDe — c'est lui qui capte le rendement. Celui-ci vient de deux sources : les intérêts que paient les traders qui parient à la hausse sur l'ETH (ce qu'on appelle le funding), et le rendement du staking de l'ETH détenu. Le sUSDe rapporte actuellement ~3,8 % par an — un niveau bas, cohérent avec la correction de marché du moment. Ce rendement suit le sentiment du marché : il grimpe quand tout le monde est haussier (beaucoup de traders paient pour parier à la hausse). Historiquement, il a été beaucoup plus élevé en période de hausse des marchés.",
      risqueNiveau: "moyen",
      risqueSens: "moyen",
      risques:
        "Trois risques principaux. Funding négatif : en marché baissier durable, le funding peut devenir négatif — le rendement s'effondre, voire coûte au protocole (un fonds de réserve d'environ 1 % de la taille amortit ce genre de passage, mais seulement de façon temporaire). Dépendance aux plateformes : les positions sont ouvertes sur des plateformes d'échange ; si l'une fait défaut, une partie du dispositif est menacée. Dépeg : en cas de stress extrême, l'USDe peut décrocher de son dollar. Pourquoi « moyen » et pas « élevé » ? L'USDe n'est pas un stablecoin algorithmique bancal : il est réellement collatéralisé, c'est l'un des plus gros du secteur, il a traversé plusieurs cycles sans casser son ancrage et dispose d'un fonds de réserve. Ce qui l'empêche d'être « faible », c'est surtout sa dépendance à des plateformes d'échange centralisées et à un funding qui peut se tarir. Bref : une stratégie de marché, pas un dollar dormant à la banque — un risque réel, mais maîtrisé.",
      importance:
        "Cette semaine, l'USDe est désormais intégré chez BlackRock, via Aladdin, sa plateforme de gestion d'actifs (plus de 20 000 milliards de dollars d'actifs suivis), avec son fonds tokenisé BUIDL comme collatéral.",
    },
    cours: [
      { actif: "BTC", nom: "Bitcoin", prix: "~63 370 $", var7j: "▲ +5,0 %", sens: "up" },
      { actif: "ETH", nom: "Ethereum", prix: "~1 791 $", var7j: "▲ +13,3 %", sens: "up" },
      { actif: "SOL", nom: "Solana", prix: "~82,0 $", var7j: "▲ +14,9 %", sens: "up" },
      { actif: "HYPE", nom: "Hyperliquid", prix: "~70,1 $", var7j: "▲ +11,9 %", sens: "up" },
      { actif: "BNB", prix: "~574 $", var7j: "▲ +2,2 %", sens: "up" },
    ],
    coursAvis:
      "rebond quasi général cette semaine, porté surtout par la Fed — un rapport sur l'emploi américain décevant a éloigné la menace d'une hausse des taux. Côté ETF Bitcoin, prudence : après un mois de juin de sorties massives, les flux ne font que commencer à se stabiliser, rien de plus. Les « alts » (ETH, SOL, HYPE) rebondissent plus fort que le bitcoin, comme souvent quand l'appétit pour le risque revient. Attention toutefois : ça ne suffit pas à décréter la fin du marché baissier — un juillet haussier pourrait très bien précéder un nouveau point bas cet été avant une reprise à l'automne.",
    data: {
      titre: "ETF Bitcoin US : −4 milliards de dollars en juin 2026",
      texte:
        "C'est le pire mois de sorties depuis le lancement de ces ETF (janvier 2024). Les flux nets mensuels des ETF Bitcoin spot US en 2026 :",
      points: [
        "Janvier : −1,6 Md$",
        "Février : −0,2 Md$",
        "Mars : +1,3 Md$",
        "Avril : +2,4 Md$",
        "Mai : −3,2 Md$",
        "Juin : −4,1 Md$",
      ],
      texteFin:
        "Le printemps encore positif (mars-avril) s'est brutalement inversé en mai-juin. Notre avis : depuis leur pic, ces ETF ont rendu près de 10 Md$ — environ 15 % de tout ce qu'ils avaient accumulé. Ce niveau de capitulation s'observe souvent à l'approche d'un point bas de marché, et nous pensons que nous en sommes proches.",
    },
    definitions: [
      {
        terme: "Dépeg",
        slug: "depeg",
        def: "quand un stablecoin décroche de sa valeur cible : un jeton censé valoir 1 $ qui tombe, par exemple, à 0,95 $. Signe d'une perte de confiance ou d'un problème sur les réserves — et rien ne garantit le retour à 1 $. Cas célèbres : l'UST de Terra effondré à zéro en 2022, ou l'USDC brièvement tombé à 0,87 $ en 2023.",
      },
      {
        terme: "mNAV",
        slug: "mnav",
        def: "pour une DAT (comme Strategy), le rapport entre sa valeur en Bourse et la valeur totale des cryptos qu'elle détient. Au-dessus de 1 : l'entreprise vaut plus que ses bitcoins — elle peut émettre des actions « chères » et les convertir en bitcoin « au prix réel », donc lever des fonds crée de la valeur. À 1 : elle vaut pile ses bitcoins. En dessous de 1 : elle vaut moins que son trésor, et émettre des actions détruit alors de la valeur (autant acheter le bitcoin en direct).",
      },
    ],
  },
  {
    id: "4",
    numero: 4,
    vignette: "/vignettes/hyperliquid.png",
    date: "Vendredi 28 août 2026",
    titre: "Les perps, décryptés",
    excerpt:
      "Le contrat perpétuel expliqué simplement, Revolut lance son stablecoin euro pendant que Tether quitte l'Europe, la SEC écrit ses propres règles, et comment encaisser le funding sans s'exposer au prix du bitcoin.",
    notion: {
      titre: "Le contrat perpétuel : parier sur un prix sans jamais posséder l'actif",
      corps: [
        { type: "p", texte: "À l'inverse d'un investissement classique où on achète un jeton, une action ou un actif, avec un contrat perpétuel — un « perp » —, tu ne détiens rien du tout : tu passes un accord dont le gain ou la perte dépend uniquement du mouvement d'un prix, mais ni l'acheteur ni le vendeur ne détient l'actif en question." },
        { type: "def", terme: "Contrat perpétuel (« perp »)", slug: "contrat-perpetuel", texte: "Un contrat qui suit le prix d'un actif (bitcoin, ether…) sans qu'on le possède. On choisit un sens : à la hausse (long) ou à la baisse (short). Si le prix va dans ton sens, tu gagnes la différence ; sinon tu la perds. Particularité : il n'a pas de date d'expiration — d'où « perpétuel » — et surtout il n'y a pas de sous-jacent réel : lorsqu'on parie sur la hausse du BTC, on ne détient pas de BTC." },
        { type: "p", texte: "Le mécanisme n'est pas une invention de la crypto : en Bourse, un contrat à terme (future) sur le pétrole ou le blé fait la même chose depuis toujours — deux parties fixent un prix de référence et, à l'échéance, ne se règlent que l'écart entre ce prix et le prix réel. Ce qui distingue le perp, c'est justement l'absence d'échéance : un future classique expire à une date connue et doit être renouvelé, là où un perp reste ouvert indéfiniment." },
        { type: "st", texte: "Alors d'où sort l'argent gagné ?" },
        { type: "p", texte: "Puisque personne ne détient de bitcoin, il faut bien que les gains viennent de quelque part. Ils viennent de la poche d'un autre parieur. Chaque contrat a deux côtés : un parieur à la hausse, un parieur à la baisse. Et les deux camps s'équilibrent toujours exactement, par construction — pour payer une position gagnante, il faut quelqu'un d'autre en face dans une position inverse." },
        { type: "p", texte: "Si le bitcoin monte, l'acheteur gagne ce que le vendeur perd. Rien n'est créé, rien ne disparaît." },
        { type: "st", texte: "En pratique : le levier" },
        { type: "p", texte: "Tu n'as pas besoin d'avancer la totalité de la somme. Tu déposes une garantie — la marge — et la plateforme te laisse contrôler une position bien plus grosse." },
        { type: "def", terme: "Levier", slug: "levier", texte: "Le rapport entre la taille de ta position et l'argent que tu as réellement déposé. Avec 100 € de garantie et un levier de 20×, tu pilotes une position de 2 000 € (100 € × 20 = 2 000 €)." },
        { type: "p", texte: "Les gains comme les pertes se calculent sur les 2 000 €, pas sur tes 100 €. Un mouvement de 5 % dans le bon sens te fait gagner 100 € — tu doubles ta mise de base. Le même mouvement de 5 % dans le mauvais sens te fait perdre la totalité de ta mise." },
        { type: "liste", items: ["40× au maximum sur le bitcoin, chez Hyperliquid", "25× sur l'ether", "20× sur Solana"] },
        { type: "p", texte: "Plus l'actif est volatil, plus le levier autorisé est bas." },
        { type: "st", texte: "Là où ça casse : la liquidation" },
        { type: "p", texte: "Ta marge sert d'amortisseur : quand ce qu'il en reste passe sous un seuil minimum, la plateforme ferme la position d'office. C'est la liquidation." },
        { type: "def", terme: "Liquidation", slug: "liquidation", texte: "Fermeture forcée d'une position par la plateforme quand la marge ne couvre plus suffisamment la perte. Elle est automatique : personne ne t'appelle, il n'y a rien à valider, et l'essentiel de ta mise est perdu." },
        { type: "p", texte: "La règle à retenir tient en une division : 100 ÷ ton levier. Le résultat, c'est le mouvement de prix — en pourcentage, et dans le mauvais sens — qui suffit à effacer ta mise." },
        { type: "liste", items: ["à 5×, il faut une baisse de 20 %", "à 20×, 5 % suffisent", "à 40×, 2,5 % suffisent"] },
        { type: "p", texte: "En pratique, tu seras liquidé un peu avant d'atteindre ce niveau : Hyperliquid t'oblige à conserver en permanence un petit reliquat. Dans l'exemple à 20×, la fermeture intervient plutôt vers 3,75 % de baisse, et il te restera une vingtaine d'euros sur ton compte." },
        { type: "p", texte: "Conséquence : le prix peut te donner raison quand même — s'il baisse de 5 % puis remonte, peu importe : la position a été fermée au passage, tu n'es plus dedans." },
        { type: "st", texte: "Le funding rate : ce qui tient le prix en place" },
        { type: "p", texte: "Comme personne ne détient l'actif, comment s'assurer que le prix du perp colle à celui de l'actif ? Sur Hyperliquid, le prix du perp est fixé par l'offre et la demande entre les utilisateurs : le carnet d'ordres fonctionne comme celui d'une plateforme d'échange classique, à ceci près qu'il est entièrement inscrit sur la blockchain." },
        { type: "p", texte: "Or rien ne relie mécaniquement les deux prix. Imagine que le bitcoin vaille 80 000 $ et que tout le monde se précipite pour acheter le contrat à la hausse : le perp va rapidement coûter bien plus cher que le bitcoin lui-même. Il a donc fallu inventer un système pour recréer l'équilibre : le funding rate." },
        { type: "def", terme: "Funding rate", slug: "funding-rate", texte: "Un paiement récurrent entre les deux camps du marché : le camp majoritaire paie l'autre. Ce n'est jamais la plateforme qui l'encaisse, l'argent circule d'un utilisateur à l'autre. Chez Hyperliquid, il est prélevé toutes les heures ; ailleurs, le standard est toutes les 8 heures." },
        { type: "p", texte: "S'il y a beaucoup de demande à la hausse sur le bitcoin, le prix du contrat monte au-dessus du prix réel (une référence reconstituée à partir des grandes plateformes d'échange — Binance, OKX, Kraken, Huobi — et republiée toutes les 3 secondes). Le funding devient alors positif et les parieurs à la hausse paient une sorte de « taxe » aux parieurs à la baisse, toutes les heures tant que la position est ouverte." },
        { type: "p", texte: "Parier à la hausse coûte donc de l'argent en continu, tandis que parier à la baisse en rapporte. Ce qui décourage les premiers, attire les seconds, et ramène mécaniquement les deux prix l'un vers l'autre. Voilà comment un contrat qui ne repose sur rien de tangible reste malgré tout collé au prix réel du bitcoin." },
        { type: "st", texte: "Pourquoi ça compte maintenant" },
        { type: "p", texte: "Les perps sont devenus le produit le plus utilisé de la crypto, très loin devant l'achat de jetons au comptant : on peut y gagner à la baisse, et il n'y a rien à détenir ni à stocker. Ce succès produit deux flux bien réels — les frais de transaction payés à chaque ordre, et le funding que le camp majoritaire verse à l'autre." },
        { type: "avis", texte: "Le levier ne pardonne pas. À 40×, un mouvement contraire de 2,5 % suffit à effacer la mise — et le bitcoin franchit ce seuil environ cinq fois par mois. Ce n'est pas un outil pour investir sur la durée, mais pour tenter des coups courts, avec tout l'aléa que ça suppose. Le funding, lui, ouvre une piste nettement plus intéressante : encaisser un rendement sans s'exposer aux variations du bitcoin." },
      ],
    },
    actus: [
      {
        titre: "Tether quitte l'Europe, Revolut en profite pour lancer son stablecoin euro",
        corps: [
          { type: "p", texte: "Pour être proposé aux clients européens, un stablecoin doit avoir un agrément MiCA. Tether, l'émetteur de l'USDT — le plus gros stablecoin du monde — a fait savoir qu'il ne le demanderait pas : ses dirigeants jugent les exigences européennes incompatibles avec leur modèle." },
          { type: "p", texte: "Depuis, les plateformes régulées en Europe retirent l'USDT une par une. Coinbase avait ouvert le bal dès décembre 2024, et le mouvement était pratiquement terminé au 1er juillet 2026, la date limite fixée par le règlement." },
          { type: "p", texte: "Revolut ferme la marche : le 31 août, l'USDT disparaît de son application pour les clients européens." },
          { type: "p", texte: "Et cinq jours avant cette échéance, la fintech a lancé son propre stablecoin : EURR, adossé à l'euro (1 EURR = 1 €). Elle ne l'émet pas elle-même — c'est Bridge, la société d'infrastructure rachetée par Stripe, qui l'émet depuis le Luxembourg et gère les réserves sous le régime MiCA." },
          { type: "p", texte: "Le déploiement commence par des clients sélectionnés au Danemark, en Pologne et au Portugal, avant le reste de l'Espace économique européen, annoncé pour plus tard cette année." },
          { type: "st", texte: "Si tu détiens des USDT chez Revolut" },
          { type: "liste", items: ["les transférer vers ton propre portefeuille", "les échanger contre des euros ou un autre stablecoin agréé", "ne rien faire — Revolut les convertira automatiquement dans la devise de ton compte après le 31 août"] },
        ],
        defs: [{ terme: "MiCA", slug: "mica", texte: "Le règlement européen qui encadre les crypto-actifs. Pour émettre un stablecoin dans l'Union, il impose un agrément, des réserves cantonnées et un droit au remboursement à tout moment. Sans agrément, un stablecoin ne peut plus être proposé aux clients européens." }],
        avis: "Revolut ne fait pas que se mettre en règle : émettre un stablecoin, c'est placer l'argent déposé et en encaisser les intérêts — on expliquait ce modèle dans le numéro #3. Avec quelque 75 millions de clients déjà à l'aise avec ce type d'outils, la fintech a les moyens de devenir un acteur qui compte dans la crypto européenne.",
        source: "PYMNTS, CoinDesk, Cointelegraph, crypto.news, Yahoo Finance",
      },
      {
        titre: "La SEC a cessé d'attendre le Congrès et a écrit ses propres règles",
        corps: [
          { type: "p", texte: "Aux États-Unis, deux voies très différentes permettent d'encadrer la crypto : une loi doit être votée par le Congrès — la Chambre, puis le Sénat ; un règlement est écrit par une agence, ici la SEC (le gendarme de la Bourse américaine), sans passer par le moindre vote parlementaire." },
          { type: "p", texte: "La loi attendue, c'est le Clarity Act : elle tranche qui surveille quoi entre la SEC et la CFTC (l'autorité des marchés de matières premières). Adoptée par la Chambre, passée en commission au Sénat, elle n'a pas été votée avant l'été. Un vote est programmé le 15 septembre, mais ce n'est pas le vote final : seulement l'autorisation d'ouvrir le débat, et elle exige 60 voix." },
          { type: "p", texte: "Ce qui bloque est précis : le texte interdirait aux responsables fédéraux, président compris, d'émettre ou de parrainer un crypto-actif. Or Donald Trump a tiré plus de 1,4 milliard de dollars de la crypto en 2025 — près des deux tiers de ses revenus — notamment via World Liberty Financial, la société cofondée par des membres de sa famille. Des élus démocrates jugent la clause trop permissive : elle expirerait en 2029 et laisse, selon eux, assez d'échappatoires pour que rien ne change vraiment." },
          { type: "p", texte: "Le marché n'y croit plus : sur Polymarket, la probabilité d'une signature en 2026 est tombée à environ 15 %." },
          { type: "p", texte: "D'où la manœuvre du 18 août : la SEC a proposé seule « Regulation Crypto Assets », sa première grande réglementation crypto depuis dix ans." },
          { type: "liste", items: ["une exemption de levée de fonds — un projet peut lever jusqu'à 75 M$ par période de 12 mois sans la procédure complète imposée aux titres financiers", "un safe harbor — passé un certain stade, la SEC s'engage à ne plus traiter le jeton d'un projet comme un titre financier"] },
        ],
        defs: [{ terme: "Safe harbor", slug: "safe-harbor", texte: "Littéralement « port d'abri ». Vendre un titre financier aux États-Unis impose des obligations lourdes (prospectus, enregistrement, rapports), et la SEC considérait jusqu'ici que la plupart des jetons en relevaient. Le safe harbor fixe le moment où ça s'arrête : dès que le projet tourne sans dépendre du travail de son équipe fondatrice, son jeton cesse d'être traité comme un titre financier." }],
        avis: "Le secteur obtient enfin des repères écrits, et c'est la vraie nouvelle : les projets américains pourront lever des fonds sans être traités d'office comme des titres financiers — donc davantage de jetons accessibles, dans un cadre plus lisible, y compris depuis l'Europe. Mais un règlement d'agence n'a pas le poids d'une loi : il est plus rapide à obtenir, et tout aussi rapide à défaire. La clarté existe donc, mais elle reste réversible.",
        source: "SEC.gov (proposition du 18 août 2026) ; CoinDesk ; Latham & Watkins ; Troutman ; Quartz ; Polymarket",
      },
    ],
    protocole: {
      nom: "La stratégie delta-neutre sur Hyperliquid",
      slug: "hyperliquid",
      bref: "Sur les perp DEX qui fonctionnent avec des funding fees, comme Hyperliquid, dès que la demande penche d'un côté, le camp majoritaire verse un funding à l'autre. Comme les acheteurs sont majoritaires la plupart du temps, ce sont généralement eux qui paient. D'où l'idée : se placer du côté qui encaisse, sans s'exposer à l'évolution du prix. Hyperliquid est la plus grosse plateforme de contrats perpétuels — 8,3 Md$ échangés en 24 h, près de 10 Md$ de positions ouvertes — et son carnet d'ordres est entièrement inscrit sur la blockchain.",
      etapes: [
        "Quand le marché s'emballe, le funding grimpe : jusqu'à 33 % par an sur le bitcoin ces six derniers mois, et jusqu'à 73 % sur l'ether. À ces niveaux, être vendeur rapporte gros — mais signifie normalement parier contre le bitcoin.",
        "Sauf si on annule ce risque : on ouvre une position vendeuse (short) sur le perp bitcoin chez Hyperliquid, ET on achète le même montant de bitcoin au comptant sur une plateforme d'échange (Kraken, Binance…).",
        "Si le bitcoin monte, le short perd exactement ce que le comptant gagne. S'il baisse, l'inverse. Les deux jambes s'annulent : on n'est plus exposé au prix. C'est ce qu'on appelle être delta-neutre.",
        "Ce qui n'est pas annulé, c'est le funding : il continue de tomber sur la jambe vendeuse, quoi qu'il arrive au prix.",
        "Exemple chiffré : 10 000 $ de bitcoin au comptant + 2 000 $ de marge chez Hyperliquid pour un short de 10 000 $ (levier 5×) = 12 000 $ engagés. Le levier ne sert pas à amplifier le gain — déjà annulé par la jambe au comptant — mais à éviter d'immobiliser 10 000 $ de plus : le funding se calcule sur la taille de la position, pas sur la marge déposée.",
        "En contrepartie, à 5×, une hausse de 20 % du bitcoin liquide la position vendeuse.",
      ],
      rendement:
        "Avec un funding à 30 % par an, la position de 10 000 $ rapporte 3 000 $ sur un an, soit environ 25 % des 12 000 $ réellement immobilisés. Sauf que ces niveaux ne durent pas : sur les six derniers mois, le funding du bitcoin chez Hyperliquid a rapporté 4,2 % par an en moyenne, et il est resté négatif un quart du temps — c'est-à-dire que le vendeur payait au lieu d'encaisser. Le rendement existe vraiment, mais il est irrégulier : c'est une stratégie d'opportunité, à ouvrir quand le funding est haut. Certains actifs offrent un funding plus stable que d'autres, et les taux varient fortement d'une plateforme à l'autre.",
      risqueNiveau: "moyen",
      risqueSens: "moyen",
      risques:
        "Pourquoi « moyen » et pas « élevé » ? Parce que le risque principal en crypto — celui du prix — est justement neutralisé. Même le pire scénario reste amorti : si le short est liquidé parce que le bitcoin s'envole, on perd sa marge, mais le bitcoin au comptant a gagné autant en face. On ne perd pas son capital, on perd sa couverture. Ce qui l'empêche d'être « faible », c'est le reste : neutraliser le prix ne neutralise ni les plateformes, ni le rendement. Et ce niveau suppose une exécution correcte : deux jambes strictement de même taille, ouvertes en même temps, et une marge surveillée — sinon il ne reste qu'une position à levier ordinaire. Trois risques concrets : le funding peut s'inverser (c'est alors toi qui paies) ; la jambe vendeuse peut être liquidée, et comme les deux jambes sont sur deux plateformes différentes, le gain sur le comptant ne renfloue pas automatiquement la marge du short — on se retrouve alors avec du bitcoin non couvert sans s'en rendre compte ; enfin, les fonds sont exposés à deux plateformes à la fois.",
      importance:
        "C'est exactement la stratégie qu'on a présentée dans le numéro #3 avec Ethena : détenir l'actif au comptant, le shorter en perp, encaisser le funding. Ethena n'a rien inventé — elle a industrialisé l'opération à grande échelle et emballé le résultat dans un jeton, l'USDe. Le funding est la matière première d'un des plus gros protocoles du secteur.",
    },
    cours: [
      { actif: "BTC", nom: "Bitcoin", prix: "~79 415 $", var7j: "▲ +2,2 %", sens: "up", varRef: "▲ +25 %", sensRef: "up" },
      { actif: "ETH", nom: "Ethereum", prix: "~2 491 $", var7j: "▲ +4,2 %", sens: "up", varRef: "▲ +39 %", sensRef: "up" },
      { actif: "SOL", nom: "Solana", prix: "~106,5 $", var7j: "▲ +16,8 %", sens: "up", varRef: "▲ +30 %", sensRef: "up" },
      { actif: "HYPE", nom: "Hyperliquid", prix: "~83,3 $", var7j: "▲ +12,8 %", sens: "up", varRef: "▲ +19 %", sensRef: "up" },
      { actif: "BNB", prix: "~705 $", var7j: "▲ +5,0 %", sens: "up", varRef: "▲ +23 %", sensRef: "up" },
    ],
    coursRefLabel: "Depuis le #3 (4 juillet)",
    coursAvis:
      "Deux lectures très différentes selon la colonne. Sur sept jours, le bitcoin ne fait que consolider : le gros du mouvement date de la semaine précédente, quand la SEC a publié ses propres règles le 18 août. Solana et Hyperliquid, eux, continuent de grimper — signe classique d'un appétit pour le risque qui se déplace vers les actifs plus nerveux. Mais c'est la colonne de droite qui raconte l'été : tout est en hausse de 19 à 39 % depuis notre dernier numéro.",
    data: {
      titre: "Sur 5 dollars qui entrent dans un ETF Ethereum, 4 vont chez BlackRock",
      texte:
        "Les ETF Ethereum américains viennent d'enchaîner 9 séances positives d'affilée. La dernière, mercredi, a été la plus forte du mois : 234 millions de dollars en une journée. Sur l'ensemble d'août, ces fonds ont attiré 1,66 milliard de dollars.",
      points: [
        "Le 24 août, sur 116 M$ entrés dans l'ensemble des ETF Ethereum, 90,9 M$ sont allés dans un seul fonds : l'ETHA de BlackRock. Soit près de 80 %.",
        "Même schéma sur la semaine du 17 au 21 août : 697 M$ d'entrées, dont 537 M$ pour BlackRock.",
      ],
      texteFin:
        "Ce flux a alimenté la remontée de l'ether cet été. Mais il dit aussi autre chose : l'argent institutionnel qui arrive sur l'ethereum ne se répartit pas entre une dizaine d'acteurs. Il se concentre chez un seul gestionnaire, qui devient mécaniquement l'un des plus gros détenteurs d'ether de la planète.",
    },
    definitions: [
      { terme: "Open interest", en: "positions ouvertes", slug: "open-interest", def: "Le montant total des paris encore ouverts sur un marché, à un instant donné. À ne pas confondre avec le volume : le volume dit combien on a échangé sur la journée, l'open interest dit combien d'argent est toujours engagé. Un volume élevé avec un open interest qui baisse signale que les traders soldent leurs positions ; un open interest qui grimpe signale au contraire que de l'argent frais entre — et que les liquidations potentielles grossissent d'autant." },
      { terme: "Oracle", slug: "oracle", def: "Le mécanisme qui apporte à une blockchain une information qu'elle ne peut pas connaître seule, à commencer par le prix d'un actif. Une blockchain ne « voit » pas le cours du bitcoin : il faut le lui livrer. Les principaux fournisseurs sont Chainlink, de loin le plus utilisé — il alimente Aave, Compound et l'essentiel de la DeFi —, Pyth, spécialisé dans les mises à jour en moins d'une seconde, ce qui en fait la référence des plateformes de perps, ainsi que RedStone et Chronicle." },
    ],
  },
  {
    id: "5",
    numero: 5,
    vignette: "/vignettes/liquity.png",
    date: "Jeudi 10 septembre 2026",
    titre: "Emprunter contre ses cryptos",
    excerpt: "Le CDP expliqué simplement, Strategy vend bas et rachète haut, le pétrole pousse la Fed vers une hausse des taux, et Liquity V2 — le protocole où c'est toi qui fixes ton taux.",
    notion: {
      titre: "Le CDP : emprunter contre ses cryptos au lieu de les vendre",
      corps: [
        {
          type: "p",
          texte: "Au #4, on expliquait comment parier sur le prix du bitcoin sans jamais le détenir. Cette semaine, l'inverse : comment te servir des cryptos que tu détiens comme garantie pour emprunter."
        },
        {
          type: "st",
          texte: "Le principe"
        },
        {
          type: "p",
          texte: "Tu bloques des cryptos que tu possèdes pour obtenir un prêt. Le protocole garde tes bitcoins ou tes ethers, et te prête en échange des stablecoins, que tu peux dépenser librement. Il est certain d'être remboursé pour une raison simple : il te prête toujours moins, en valeur, que ce que tu as déposé. Le jour où tu rembourses, tu récupères ton dépôt."
        },
        {
          type: "def",
          terme: "CDP",
          slug: "cdp",
          texte: "Une position de dette garantie par un dépôt. Ton dépôt n'est pas prêté à quelqu'un d'autre : il reste à toi, simplement immobilisé jusqu'au remboursement."
        },
        {
          type: "p",
          texte: "L'équivalent existe depuis longtemps en banque privée française : le crédit lombard. Tu nantis ton portefeuille de titres auprès de ta banque, elle te consent une ligne de liquidités, et tu n'as rien vendu. Même logique — et, comme en banque, l'établissement peut vendre les titres si leur valeur passe sous un seuil."
        },
        {
          type: "st",
          texte: "Comment ça marche, étape par étape"
        },
        {
          type: "p",
          texte: "Prenons un exemple : tu déposes 100 $ de bitcoin sur un protocole de CDP. Ta crypto devient ta garantie, on appelle cela ton collatéral."
        },
        {
          type: "def",
          terme: "Collatéral",
          slug: "collateral",
          texte: "L'actif que tu bloques en garantie de ton emprunt. Tu ne peux plus y toucher tant que la dette n'est pas remboursée."
        },
        {
          type: "p",
          texte: "Tu choisis ensuite combien tu empruntes. Le rapport entre ce que tu empruntes et ce que tu as déposé s'appelle le LTV. Chaque protocole fixe un plafond, le LLTV : le LTV maximum au-delà duquel ta position est liquidée."
        },
        {
          type: "def",
          terme: "LTV",
          slug: "ltv",
          texte: "Ta dette rapportée à la valeur de ta garantie. Emprunter 60 $ contre 100 $ de dépôt, c'est un LTV de 60 % (60 ÷ 100). Le LLTV est le plafond à ne pas franchir : souvent de l'ordre de 80 % pour un actif liquide comme le bitcoin ou l'ether."
        },
        {
          type: "p",
          texte: "Avec un plafond à 80 %, tu peux emprunter jusqu'à 80 $. Admettons que tu n'en empruntes que 60 $, par sécurité. Le protocole émet alors les 60 $ de stablecoins : il ne pioche pas dans une réserve existante, il crée les jetons à cet instant, adossés à ton dépôt. C'est le mint."
        },
        {
          type: "def",
          terme: "Mint",
          slug: "mint",
          texte: "La création de nouveaux jetons par un protocole, à la demande. À l'inverse, quand tu rembourses, les jetons sont détruits (burn) : ils cessent d'exister."
        },
        {
          type: "p",
          texte: "Ton collatéral peut baisser. Ta dette, elle, reste figée à 60 $ : elle est libellée en dollars. Ici, tu es liquidé si ton bitcoin tombe à 75 $ — à ce moment-là, ta dette de 60 $ atteint 80 % de ton collatéral (60 ÷ 75 = 0,80). Soit une baisse de 25 % par rapport à ton dépôt de départ."
        },
        {
          type: "def",
          terme: "Liquidation",
          slug: "liquidation",
          texte: "La vente forcée de ta garantie par le protocole, automatiquement et sans préavis, dès que ton LTV dépasse le plafond. Sur un CDP, tu ne perds pas ton dépôt : une fois la dette remboursée et la pénalité prélevée, ce qui reste te revient."
        },
        {
          type: "liste",
          items: [
            "Le protocole vend ton collatéral — une partie seulement ou la totalité selon les protocoles, de quoi rembourser les 60 $ de dette ;",
            "Il prélève une pénalité, de l'ordre de 5 à 10 % de la dette, soit 3 à 6 $ ici ;",
            "Le reste te revient : une dizaine de dollars de bitcoin, auxquels s'ajoutent les 60 $ empruntés — soit environ 70 $ là où ton bitcoin en valait 75."
          ]
        },
        {
          type: "p",
          texte: "Le vrai coût n'est pas la pénalité : c'est que la vente a eu lieu au plus bas, et que tu ne profiteras pas du rebond."
        },
        {
          type: "p",
          texte: "Tu paies un intérêt sur le montant emprunté tant que la position est ouverte. Sur la quasi-totalité des CDP, ce taux t'est imposé — voté par une DAO ou calculé par une formule. Liquity fait exception. D'un protocole à l'autre, l'écart est énorme : du quasi-gratuit à plus de 10 % par an. Et en ce moment, c'est cher presque partout, pour une raison simple : personne ne prête un dollar en DeFi moins cher que ce que rapporte un dollar placé sans risque."
        },
        {
          type: "p",
          texte: "Tu rembourses quand tu veux : tu rends les 60 $ plus les intérêts courus, le protocole détruit les jetons, et tu récupères tes 100 $ de bitcoin — quelle que soit leur valeur du jour."
        },
        {
          type: "st",
          texte: "À quoi ça sert : trois usages"
        },
        {
          type: "p",
          texte: "1. Dépenser sans vendre. Ton bitcoin vaut 100, tu empruntes 60 et tu les dépenses. Demain il vaut 200 : tu vends juste de quoi rembourser les 60, il te reste 140. Si tu avais vendu 60 de bitcoin au départ, il ne t'en resterait que 40 — qui vaudraient 80 aujourd'hui. 140 contre 80."
        },
        {
          type: "def",
          terme: "Long (haussier)",
          slug: "long",
          texte: "Être positionné pour gagner si le prix monte. Emprunter du stablecoin contre du bitcoin, c'est parier que ton collatéral va monter face au dollar : ta dette reste figée en dollars, donc la hausse de l'actif suffit à la solder."
        },
        {
          type: "p",
          texte: "2. Prendre du levier. Le stablecoin emprunté sert à racheter de la crypto, qu'on redépose en garantie. Tu déposes 100, tu empruntes 60, tu rachètes 60 de bitcoin : te voilà exposé à 160 avec 100 de capital. Face à un contrat perpétuel, deux avantages : le coût est connu d'avance (tenir une position à la hausse sur le bitcoin coûte actuellement 10,63 % annualisés de funding), et tu détiens de vrais bitcoins. Le prix à payer est réel : il faut immobiliser bien plus que ce qu'on emprunte."
        },
        {
          type: "p",
          texte: "3. Emprunter à un taux pour placer à un taux plus élevé — le carry trade. Sur f(x) Protocol, tu déposes des bitcoins et empruntes des fxUSD (0,5 % à l'ouverture, 0,2 % à la fermeture), que tu places à 6,71 % dans le pool de stabilité. Avec 100 000 $ déposés et 60 000 $ empruntés : 4 030 $ de gains sur l'année, moins 420 $ de frais, soit environ 3 610 $ — sans avoir vendu un seul bitcoin."
        },
        {
          type: "p",
          texte: "Ce rendement n'est pas magique : le pool de stabilité sert à absorber les liquidations. Tu es payé pour ce service, et pour le risque qui va avec. Trois réserves : ton bitcoin reste liquidable, le 6,71 % n'est pas garanti, et f(x) est un petit protocole (~126 M$) face à des Sky ou Morpho qui comptent en milliards."
        },
        {
          type: "avis",
          texte: "on décrit ici une stratégie pour l'expliquer, pas pour la recommander. Chaque fois que tu vises un rendement, pose-toi la même question : qui paie, et pour quel risque ?"
        }
      ]
    },
    actus: [
      {
        titre: "Strategy a vendu du bitcoin à 60 200 $, elle en rachète à 80 320 $",
        corps: [
          {
            type: "p",
            texte: "Fin juin, Strategy — la société de Michael Saylor — avait besoin de liquidités pour payer les dividendes de ses titres STRC. Elle a vendu 3 588 BTC en deux fois, le 30 juin et le 6 juillet, à environ 60 200 $ de moyenne."
          },
          {
            type: "p",
            texte: "Sept semaines plus tard, du 24 au 30 août, elle est revenue à l'achat : 4 603 BTC pour 369,7 M$, soit environ 80 320 $ par bitcoin. L'écart fait +33 %, soit environ 20 100 $ de plus par bitcoin racheté. Le rachat a été financé par une émission de 4,53 millions d'actions MSTR."
          },
          {
            type: "p",
            texte: "Dit simplement : Strategy a vendu bas et racheté haut. Racheter les 3 588 bitcoins cédés cet été lui a coûté environ 72 M$ de plus que ce qu'ils lui avaient rapporté."
          },
          {
            type: "liste",
            items: [
              "La vente portait sur moins de 0,5 % de la réserve, qui atteint 845 050 BTC — à cette échelle, l'opération ne change rien au bilan ;",
              "Au #3, on décrivait le Digital Credit Capital Framework, ce cadre par lequel Strategy s'autorise à céder du bitcoin pour honorer ses engagements. Ce n'est pas un accident : c'est le dispositif qui a fonctionné comme annoncé."
            ]
          },
          {
            type: "p",
            texte: "Avoir besoin de dollars sans vouloir se séparer de son bitcoin, c'est précisément ce à quoi le CDP répond. Une société cotée ne peut pas simplement faire ça : la comptabilité et l'audit d'abord, une dette contractée auprès d'un contrat automatisé étant difficile à faire valider par des commissaires aux comptes ; la liquidation ensuite, un collatéral vendu de force par un protocole lui retirant la maîtrise du moment et du montant."
          }
        ],
        avis: "on ne juge pas la décision : payer un dividende dû n'est pas facultatif, et 3 588 bitcoins sur 845 050 ne pèsent rien. Ce qui se voit ici, c'est le coût du calendrier : moins de deux mois ont suffi à rendre le rachat 33 % plus cher. Et le bitcoin s'échange aujourd'hui autour de 77 300 $, soit bien sous le prix de ce rachat — et à peine au-dessus du prix de revient moyen de toute la réserve, 75 412 $ selon le dernier dépôt de la société.",
        source: "Communiqués et dépôts SEC de Strategy · CryptoBriefing",
        defs: [
          {
            terme: "STRC (Digital Credit)",
            slug: "dat",
            texte: "Des titres émis par Strategy qui versent un dividende régulier, un peu comme une obligation. C'est de l'argent qui doit sortir chaque trimestre, quoi qu'il arrive, alors que le bitcoin détenu en face ne rapporte rien tant qu'on ne le vend pas."
          }
        ]
      },
      {
        titre: "Le pétrole s'envole, et la Fed pourrait remonter ses taux",
        corps: [
          {
            type: "p",
            texte: "L'escalade militaire entre les États-Unis et l'Iran a fait repasser le baril de Brent au-dessus de 100 $ le 9 septembre, en hausse de près de 3 % sur la seule journée, après que Téhéran a annoncé avoir frappé deux navires américains et huit pétroliers dans le Golfe. Un pétrole cher renchérit le transport, l'énergie et la production : c'est de l'inflation qui arrive dans les mois qui suivent."
          },
          {
            type: "liste",
            items: [
              "Le 11 septembre, la publication du CPI d'août — la mesure officielle de l'inflation américaine ;",
              "Le 16 septembre, la décision de la Fed sur une éventuelle hausse de son taux directeur, aujourd'hui à 3,50-3,75 %."
            ]
          },
          {
            type: "def",
            terme: "Taux directeur",
            slug: "taux-directeur",
            texte: "Le taux auquel la banque centrale prête aux banques. C'est le prix de départ de l'argent : tout le reste s'en déduit, du crédit immobilier au rendement d'une obligation d'État."
          },
          {
            type: "p",
            texte: "On parle d'une hausse, pas d'une baisse — à rebours de ce que le marché anticipait depuis des mois. Au 9 septembre, les relevés donnaient entre 56 % et 65 % de probabilité d'une hausse de 0,25 point."
          },
          {
            type: "p",
            texte: "Ce que ça changerait : une obligation d'État mieux rémunérée rend moins attractif un actif qui ne verse rien par lui-même, bitcoin compris. Attention, rappel : si tu as réalisé un emprunt sur un CDP et que le prix de ton collatéral baisse, ton LTV remonte tout seul — tu te rapproches du seuil de liquidation sans avoir rien fait. À l'inverse, un maintien des taux retirerait cette pression, sans garantie non plus : le marché lui donne un peu plus d'une chance sur trois."
          }
        ],
        avis: "un CPI plus doux que prévu le 11 suffirait à tout renverser : personne ne sait ce que fera la Fed le 16. Ce qui est certain, c'est que le prix de l'argent redevient le sujet, en bourse comme en DeFi. C'est ce qui donne sa valeur pratique à la notion vue plus haut : le LTV que tu choisis n'est pas un réglage abstrait, c'est la marge que tu te laisses le jour où une tension géopolitique fait décrocher ton collatéral.",
        source: "CNBC · Yahoo Finance · Vantage Markets"
      },
      {
        titre: "Hyperliquid pourrait ouvrir ses marchés aux Américains",
        corps: [
          {
            type: "p",
            texte: "D'après Bloomberg, Hyperliquid Labs discute avec Payward, la maison-mère de Kraken, pour donner accès à ses marchés depuis les États-Unis. Le véhicule serait Bitnomial, une filiale de Payward rachetée début 2026, qui dispose déjà des agréments américains de bourse, de compensation et de courtage."
          },
          {
            type: "p",
            texte: "Le dossier est politique autant que technique : le 19 août, Donald Trump a déclaré que la CFTC travaillait à faire entrer Hyperliquid aux États-Unis « de manière pleinement conforme et légale » — en nommant Hyperliquid, et elle seule, devant des représentants de Coinbase, Kraken, du Nasdaq et du CME."
          },
          {
            type: "liste",
            items: [
              "La structure a été présentée à la CFTC, mais l'approbation n'est pas obtenue : une ancienne juriste de la SEC estime le processus à 10 à 12 mois ;",
              "Ni Hyperliquid ni Payward n'ont commenté ;",
              "Les termes financiers ne sont pas connus."
            ]
          },
          {
            type: "p",
            texte: "Hyperliquid traite plus de 4 milliards de dollars de volume par jour sans opérateur central : on s'y connecte avec un portefeuille, sans compte ni vérification d'identité. C'est exactement ce fonctionnement qui l'a tenue hors des États-Unis jusqu'ici — un cadre réglementé suppose quelqu'un d'identifiable pour répondre au régulateur."
          }
        ],
        avis: "pour Hyperliquid, ce serait une très bonne affaire : le modèle qui se dessine n'est pas d'ouvrir son propre site aux Américains, mais de laisser des acteurs agréés brancher leurs clients sur son infrastructure — et ces marchés délégués sont déjà sa deuxième source de revenus. Pour l'utilisateur de ces marchés-là, en revanche, les garanties changent : pour être conforme, l'opérateur doit pouvoir filtrer les inscrits, fermer une position et déplacer un collatéral. La promesse « personne ne peut toucher à tes fonds » ne vaudrait plus pour qui passe par cette porte.",
        source: "Bloomberg · Blockhead · CoinDesk",
        lien: {
          label: "Voir la fiche Hyperliquid",
          href: "/protocoles/hyperliquid"
        }
      }
    ],
    protocole: {
      nom: "Liquity V2",
      bref: "Un protocole de CDP sur Ethereum. Tu y déposes de l'ether, du wstETH ou du rETH — pas de bitcoin — et tu empruntes en échange le stablecoin maison, le BOLD. Mise en ligne en janvier 2025, contrats actuels redéployés en mai 2025. 95,6 M$ déposés. Contrats immuables et sans gouvernance, audités par six cabinets dont un en vérification formelle, plus un concours ouvert de cinq semaines (800 chercheurs, 350 000 $ de primes).",
      etapes: [
        "Ce qui rend Liquity différent tient en une phrase : c'est l'emprunteur qui fixe le taux d'intérêt qu'il paiera, entre 0,5 % et 25 % par an, modifiable à tout moment.",
        "La contrepartie s'appelle la redemption : n'importe qui peut apporter 1 BOLD au protocole et repartir avec 1 $ de collatéral. C'est ce qui tient le prix du BOLD collé au dollar.",
        "Et le protocole ponctionne d'abord les emprunteurs qui ont fixé le taux le plus bas. Payer moins cher, c'est accepter de se faire rembourser d'office avant les autres ; payer plus cher, c'est acheter la tranquillité.",
        "Exemple : Alix fixe 5 % (2,50 $ par an sur 50 BOLD), Bruno fixe 9 % (4,50 $). Une redemption de 20 $ tape Alix la première : elle ne perd pas d'argent, mais n'a plus que 80 $ d'ether exposés à la hausse au lieu de 100. Bruno, lui, n'a rien vu passer.",
        "Résultat mesurable : les taux réellement payés aujourd'hui sont de 3,21 % sur la branche ETH, 1,09 % sur wstETH et 5,77 % sur rETH — soit 2,36 % en moyenne sur 34,3 M BOLD de dette."
      ],
      rendement: "L'autre côté du marché : déposer ses BOLD dans les pools de stabilité rapporte aujourd'hui 2,17 % (ETH), 3,88 % (wstETH) et 3,94 % (rETH). Cet argent vient entièrement des emprunteurs, par deux canaux — les intérêts qu'ils paient, et le collatéral récupéré avec une décote quand l'un d'eux se fait liquider. Aucune société ne prélève sa part : les 100 % repartent vers les utilisateurs. Sur les douze derniers mois, ces pools ont passé l'essentiel du temps entre 1 % et 5 %, avec une médiane de 3 % à 4,3 % selon la branche.",
      risqueNiveau: "moyen",
      risqueSens: "moyen",
      risques: "Ce qui rassure : personne ne peut changer les règles pendant que ton argent est là. Ce qui l'empêche de descendre à « faible » : ce qui ne peut pas être modifié ne peut pas non plus être corrigé. Trois semaines après le lancement de janvier 2025, un bug critique a été découvert dans les pools de stabilité malgré six audits — contrats immuables obligent, le protocole a dû être entièrement redéployé, sans perte de fonds. La liquidation est bien réelle (LTV plafonné à 90,91 % sur ETH, 83,33 % sur wstETH et rETH). La redemption est le risque propre à Liquity : une position ouverte à taux bas et jamais surveillée peut se retrouver largement remboursée d'office. Tout est adossé à l'ether, sans diversification du collatéral. Et le protocole reste petit (95,6 M$), donc moins liquide pour entrer et sortir en montant.",
      importance: "Presque tous les protocoles de prêt te servent un taux calculé par une formule ou voté par une DAO : tu le subis, et il peut doubler du jour au lendemain. Liquity fait l'inverse. Et le résultat n'est pas cosmétique : 2,36 % en moyenne contre 9 à 15 % chez Sky selon le collatéral — f(x), lui, ne facture aucun intérêt annuel, mais sur un modèle différent."
    },
    cours: [
      {
        actif: "BTC",
        nom: "Bitcoin",
        prix: "~77 268 $",
        var7j: "−3,2 %",
        sens: "down"
      },
      {
        actif: "ETH",
        nom: "Ethereum",
        prix: "~2 440 $",
        var7j: "−0,8 %",
        sens: "down"
      },
      {
        actif: "SOL",
        nom: "Solana",
        prix: "~100,2 $",
        var7j: "−2,6 %",
        sens: "down"
      },
      {
        actif: "HYPE",
        nom: "Hyperliquid",
        prix: "~81,1 $",
        var7j: "−3,0 %",
        sens: "down"
      },
      {
        actif: "BNB",
        nom: "",
        prix: "~710 $",
        var7j: "−1,3 %",
        sens: "down"
      }
    ],
    coursAvis: "Semaine rouge sur toute la ligne : le bitcoin s'échange autour de 77 300 $, après être monté jusqu'à 81 000 $ le 4 septembre — soit près de 5 % perdus depuis ce sommet. Deux causes se cumulent : le pétrole repassé au-dessus de 100 $ sur fond d'escalade entre les États-Unis et l'Iran, et l'attente du chiffre de l'inflation américaine. Quand le marché redoute une hausse des taux, il vend d'abord ce qui ne rapporte rien par soi-même.",
    data: {
      titre: "480 M$ de frais en dix semaines",
      texte: "C'est ce que les utilisateurs de Robinhood Chain ont payé depuis le lancement de la chaîne, le 1er juillet. Et la trajectoire mérite un coup d'œil de près :",
      points: [
        "Le volume monte : 12,2 Md$ échangés sur les sept derniers jours, contre 8,9 Md$ la semaine précédente ;",
        "Les frais quotidiens, eux, redescendent : 13,0 M$ sur 24 h, contre un pic à 19,1 M$ le 2 septembre ;",
        "Les dépôts progressent : 897 M$ immobilisés sur la chaîne, contre 820 M$ une semaine plus tôt."
      ],
      texteFin: "Le carburant, ce sont les memecoins lancés sur Pons — alors que la chaîne avait été bâtie pour tout autre chose. Robinhood est d'abord un courtier en Bourse : sa blockchain devait servir à faire circuler des actions tokenisées. Un détail qui compte : Robinhood paie le gaz de ses utilisateurs depuis le lancement, une promotion de 90 jours qui s'arrête vers le 29 septembre. Que restera-t-il du volume quand l'utilisateur paiera son gaz lui-même ? Sur ce terrain, la place est déjà prise : Solana concentre plus de 96 % des échanges d'actions tokenisées, avec 4,9 Md$ traités au premier semestre 2026."
    },
    definitions: [
      {
        terme: "Pool de stabilité",
        slug: "pool-de-stabilite",
        def: "La réserve dans laquelle un protocole puise pour absorber les liquidations. Tu y déposes un stablecoin ; le jour où un emprunteur passe sous son seuil, ton dépôt sert à solder sa dette et tu récupères son collatéral, avec une décote en ta faveur. C'est de là que vient le rendement — et c'est aussi le risque : tu peux te retrouver avec de l'ether au lieu de tes stablecoins, précisément le jour où le marché s'effondre."
      },
      {
        terme: "CPI",
        en: "Consumer Price Index",
        slug: "cpi",
        def: "L'indice des prix à la consommation américain, la mesure officielle de l'inflation là-bas. Publié chaque mois, il conditionne les décisions de la banque centrale : une inflation qui remonte pousse à monter les taux, ce qui rend les actifs sans rendement — bitcoin compris — relativement moins attractifs."
      }
    ]
  },
  // ===== #6 — généré depuis drafts/issue-06 (pas de SOUS LA LOUPE) =====
  {
    id: "6",
    numero: 6,
    vignette: "/vignettes/polymarket.jpg",
    date: "Mardi 13 octobre 2026",
    titre: "Les marchés de prédiction",
    excerpt: "Les marchés de prédiction expliqués simplement, les débuts d'Hyperliquid sur ce terrain, l'IA face à la sécurité des wallets, un bilan de l'activité de la Robinhood Chain et la carte des actions tokenisées par blockchain.",
    notion: {
      titre: "Les marchés de prédiction : quand un prix devient une probabilité",
      corps: [
        {
          type: "p",
          texte: "Qui va gagner l'élection ? La Fed va-t-elle relever ses taux ? La France va-t-elle battre l'Espagne ? Sur un marché de prédiction, on mise de l'argent sur la réponse à ce genre de questions. Le plus connu dans la crypto s'appelle Polymarket ; son grand concurrent, Kalshi, est une bourse américaine régulée qui fonctionne surtout en dollars."
        },
        {
          type: "def",
          terme: "Marché de prédiction",
          slug: "marche-de-prediction",
          texte: "Une plateforme où l'on achète et vend des contrats liés au résultat d'un événement : élection, match, décision de la Fed, prix du bitcoin à une date donnée…"
        },
        {
          type: "p",
          texte: "Dans notre numéro 1, on t'annonçait qu'Hyperliquid se lançait à son tour, sans expliquer comment ça marche. On rattrape ça cette semaine."
        },
        {
          type: "st",
          texte: "Le principe"
        },
        {
          type: "p",
          texte: "Tu achètes un contrat lié à une question, à laquelle on peut répondre par oui ou par non à une date connue : « L'équipe de France gagnera-t-elle le match du 10 novembre ? ». Tu peux choisir d'acheter le OUI ou le NON."
        },
        {
          type: "p",
          texte: "Ce n'est pas un bookmaker qui fixe la cote et parie contre toi : le prix se forme entre participants, comme en Bourse, selon l'offre et la demande, et continue d'évoluer pendant toute la durée du contrat, sachant que valeur du OUI + valeur du NON = 1 $. Tu peux revendre ton contrat à tout moment avant la fin."
        },
        {
          type: "p",
          texte: "Une fois la réponse connue : si la réponse est oui, chaque contrat OUI vaut 1 dollar ; sinon, il ne vaut plus rien. Le contrat NON fonctionne à l'inverse."
        },
        {
          type: "st",
          texte: "Le prix est une probabilité"
        },
        {
          type: "p",
          texte: "Reprenons l'exemple du match (marché « La France remportera-t-elle le match ? »). Imaginons que, quelques jours avant celui-ci, le contrat OUI s'échange à 0,62 USDC. Tu veux parier sur la victoire de la France : tu achètes 100 OUI, tu paies 62 USDC (100 × 0,62)."
        },
        {
          type: "liste",
          items: [
            "La France gagne : tes 100 contrats valent 100 USDC. Tu gagnes 38 USDC (100 − 62).",
            "La France ne gagne pas : ils valent zéro. Tu perds tes 62 USDC."
          ]
        },
        {
          type: "p",
          texte: "Ta perte maximale est donc ta mise, et ton gain maximal est connu dès l'achat."
        },
        {
          type: "p",
          texte: "Le prix étant uniquement déterminé par l'offre et la demande (et non par un bookmaker), ce prix de 0,62 se lit directement comme une probabilité : le marché des parieurs sur cette plateforme estime à 62 % les chances que la France gagne. Si plus de gens pensent qu'elle va gagner, ils achètent du OUI, le prix monte, et la probabilité affichée avec."
        },
        {
          type: "def",
          terme: "Probabilité implicite",
          slug: "probabilite-implicite",
          texte: "La probabilité qu'un prix « sous-entend ». Un contrat qui paie 1 $ et s'échange à 0,62 $ traduit une estimation collective de 62 % de chances. Ce n'est pas une prévision scientifique : c'est ce que les participants sont prêts à payer, compte tenu de ce qu'ils savent."
        },
        {
          type: "p",
          texte: "En théorie, prix et probabilité ne font qu'un. En pratique, l'écart existe, pour trois raisons :"
        },
        {
          type: "liste",
          items: [
            "les frais prélevés par la plateforme ;",
            "l'écart entre prix d'achat et prix de vente : on achète souvent un peu au-dessus de 0,62 et on revend un peu en dessous ;",
            "les petits marchés, où quelques acheteurs suffisent à déplacer le prix."
          ]
        },
        {
          type: "p",
          texte: "Sur une question très suivie, le prix reste un bon repère. Sur une question peu suivie, beaucoup moins."
        },
        {
          type: "st",
          texte: "OUI + NON = 1"
        },
        {
          type: "p",
          texte: "Chaque contrat a deux côtés. Les deux prix s'additionnent à 1. Si le OUI vaut 0,62, le NON vaut 0,38. À eux deux, ils totalisent exactement 1 USDC (0,62 + 0,38). À la fin, ce dollar revient en entier au camp gagnant."
        },
        {
          type: "st",
          texte: "D'où vient l'argent ?"
        },
        {
          type: "p",
          texte: "De la poche des perdants. Un marché de prédiction ne produit rien : chaque dollar gagné par un camp a été perdu par l'autre."
        },
        {
          type: "st",
          texte: "Comment le marché se termine"
        },
        {
          type: "p",
          texte: "À sa création, chaque marché fixe sa règle : la question exacte, l'échéance, et la source qui fera foi (un résultat officiel, une publication de la Fed…). À l'échéance, on constate le résultat, et le marché est « résolu » : les contrats gagnants passent à 1, les perdants à 0, et chacun reçoit ce qui lui revient."
        },
        {
          type: "p",
          texte: "Reste une question : qui constate le résultat ? Une blockchain ne sait pas qui a gagné un match : il faut le lui dire. C'est le rôle de l'oracle."
        },
        {
          type: "def",
          terme: "Oracle",
          slug: "oracle",
          texte: "Le mécanisme qui fournit à une blockchain une information qu'elle ne peut pas obtenir seule. Il faut distinguer deux cas. Quand le marché porte sur un prix (par exemple « Le bitcoin vaudra-t-il plus de 80 000 $ le 1er janvier ? »), l'information vient de flux automatiques (Chainlink ou Pyth). Quand il porte sur un fait du monde réel (qui a gagné l'élection ?), il faut quelqu'un pour l'établir."
        },
        {
          type: "p",
          texte: "Sur Polymarket, c'est un oracle décentralisé, UMA. Un proposeur agréé par UMA propose le résultat en déposant une caution. Si personne ne le conteste dans un court délai (et tout le monde peut contester), il est validé ; s'il est contesté, ce sont les détenteurs du jeton UMA qui votent."
        },
        {
          type: "p",
          texte: "D'où un risque propre à ces marchés : on peut avoir raison sur l'événement et perdre quand même, si la question est ambiguë ou si le vote tranche mal."
        },
        {
          type: "p",
          texte: "En mars 2025, un marché Polymarket demandait si l'Ukraine accepterait l'accord sur les minerais proposé par les États-Unis : il a été résolu OUI alors qu'aucun accord n'avait été signé, à l'issue d'un vote UMA contesté où un seul gros détenteur de jetons pesait environ un quart des voix, selon un chercheur. Polymarket a refusé de rembourser. Avant d'acheter, la règle de résolution se lit aussi attentivement que la question."
        },
        {
          type: "p",
          texte: "Bon à savoir : sur Polymarket, on parie en USDC depuis un wallet, et toutes les positions sont visibles sur la blockchain. La plateforme est en revanche bloquée en France : l'ANJ a ordonné en juillet 2026 aux fournisseurs d'accès de bloquer le site, ce que Polymarket conteste en justice."
        },
        {
          type: "avis",
          texte: "un marché de prédiction n'est pas un placement, il s'agit d'un pari. Mais au delà de cet aspect, son prix est utile : il donne en temps réel l'estimation d'une foule qui engage son propre argent, souvent plus réactive que les sondages ou les commentaires d'experts. À lire comme un indicateur, pas comme une certitude — surtout sur les petits marchés. C'est un formidable outil d'analyse du sentiment de marché."
        },
        {
          type: "p",
          texte: "Polymarket reste une application où l'on parie. Hyperliquid a pris une autre voie : c'est notre première actu."
        }
      ]
    },
    actus: [
      {
        titre: "HIP-4 : où en sont les marchés de prédiction d'Hyperliquid ?",
        corps: [
          {
            type: "p",
            texte: "Hyperliquid, la plateforme d'échange de perps, propose des marchés de prédiction depuis le 2 mai (le dispositif HIP-4). Au début, seule son équipe pouvait en créer. Depuis le 29 août, d'autres acteurs le peuvent aussi."
          },
          {
            type: "p",
            texte: "Le 11 octobre, on comptait 309 marchés ouverts :"
          },
          {
            type: "liste",
            items: [
              "147 créés par Outcome, un projet spécialisé dans les marchés de prédiction ;",
              "93 par trade.xyz, connu sur Hyperliquid pour ses perps qui suivent le cours d'actions, de l'or ou du pétrole ;",
              "61 par Skew, un autre créateur ;",
              "8 seulement par Hyperliquid."
            ]
          },
          {
            type: "p",
            texte: "L'essentiel de l'offre vient d'acteurs externes, qui se servent d'Hyperliquid comme d'une infrastructure. Le créateur d'un marché touche une part des frais payés par les parieurs : c'est ce qui l'incite à en ouvrir."
          },
          {
            type: "p",
            texte: "On y parie sur deux grandes familles de questions. Le sport arrive en tête (NFL, football, base-ball), puis les prix : « le bitcoin sera-t-il au-dessus de tel prix vendredi ? ». S'y ajoutent quelques introductions en Bourse et cérémonies de récompenses."
          },
          {
            type: "st",
            texte: "Qui tranche le résultat ?"
          },
          {
            type: "p",
            texte: "Sur Polymarket, un proposeur agréé propose le résultat, et on ne passe au vote que si quelqu'un le conteste. Ici, c'est le créateur du marché (le deployer) qui l'annonce lui-même. Il est encadré de trois façons :"
          },
          {
            type: "liste",
            items: [
              "chaque marché suit un modèle (type de question, source qui fait foi) approuvé par le vote des validateurs, les acteurs qui font tourner la blockchain d'Hyperliquid ;",
              "pour devenir créateur, il faut bloquer des HYPE pendant au moins 183 jours (environ 6 mois) ;",
              "si son marché ne respecte pas le modèle, les validateurs peuvent voter pour lui confisquer une partie de cette mise."
            ]
          },
          {
            type: "p",
            texte: "Autrement dit : pas de contestation ouverte à tous ; on fait confiance à un acteur désigné, tenu par l'argent qu'il a mis en jeu."
          },
          {
            type: "p",
            texte: "Côté parieur, tout se fait au même endroit que les perps, et les paris se règlent en USDC. Pas de levier ni de liquidation : tu paies ton pari en entier à l'achat."
          },
          {
            type: "st",
            texte: "Et ça marche ?"
          },
          {
            type: "p",
            texte: "Pas encore vraiment. Le football a porté les premiers mois (28 % du volume depuis le lancement). Ensuite, en volume échangé par jour :"
          },
          {
            type: "liste",
            items: [
              "août : environ 0,5 M$ ;",
              "31 août, deux jours après l'arrivée des créateurs extérieurs : près de 2 M$, sur cette seule journée ;",
              "septembre : environ 1,7 M$ ;",
              "début octobre : 1,25 M$."
            ]
          },
          {
            type: "p",
            texte: "L'arrivée de créateurs autres qu'Hyperliquid a relancé l'activité, mais depuis, elle reflue."
          },
          {
            type: "p",
            texte: "En septembre, HIP-4 a traité environ 51 M$, contre 2,3 à 4,7 Md$ pour Polymarket selon la mesure retenue : de l'ordre de 1 à 2 %, et Kalshi est bien au-delà."
          },
          {
            type: "p",
            texte: "Et ce volume est en partie dopé : Outcome, qui concentre l'essentiel de l'activité, verse des primes à ses parieurs pour les attirer."
          },
          {
            type: "st",
            texte: "L'intérêt pour un trader"
          },
          {
            type: "p",
            texte: "Tu as un perp acheteur sur le bitcoin et tu crains une baisse d'ici vendredi. Sans fermer ton perp, tu achètes depuis le même compte 1 000 NON à 0,20 USDC (1 000 × 0,20 = 200 USDC) sur « le bitcoin sera-t-il au-dessus de tel prix vendredi ? » :"
          },
          {
            type: "liste",
            items: [
              "si vendredi le bitcoin termine sous ce prix, tes NON valent 1 000 USDC, soit 800 USDC de gain net (1 000 − 200) : de quoi compenser une partie de ta perte sur le perp ;",
              "s'il reste au-dessus, même après avoir baissé, ils ne valent rien : 200 USDC perdus, comme une assurance qui n'a pas servi."
            ]
          },
          {
            type: "p",
            texte: "Le pari est tout ou rien, à une date donnée : il ne protège pas en proportion de la baisse. Ce montage est possible dès aujourd'hui, avec ses limites :"
          },
          {
            type: "liste",
            items: [
              "rien n'indique à ce jour que la plateforme tienne compte de ta protection : ton perp exige la même marge ;",
              "les USDC dépensés en paris ne servent plus de marge à ton perp, et ton pari ne compte pas comme collatéral ;",
              "faire de tout ton compte un seul collatéral, paris compris : Hyperliquid l'annonce pour plus tard."
            ]
          }
        ],
        avis: "le mécanisme fonctionne, mais l'usage ne suit pas encore. Comme le résume un analyste, c'est moins un concurrent de Polymarket qu'une protection ponctuelle posée à côté de ton perp. Et si Hyperliquid tient sa promesse d'un collatéral commun, ça deviendra vraiment intéressant : la même somme servira à la fois à prendre position et à se couvrir, au lieu d'être bloquée deux fois.",
        source: "documentation Hyperliquid · API Hyperliquid (marchés ouverts au 11/10) · TokenPost (7/10) · crypto.news (3/09) · DeFi Rate · ChainCatcher · KuCoin/Odaily",
        lien: {
          label: "→ Voir la fiche Hyperliquid",
          href: "/protocoles/hyperliquid"
        }
      },
      {
        titre: "IA et sécurité des wallets : un chercheur d'Ethereum propose un « bunker mode »",
        corps: [
          {
            type: "p",
            texte: "Le 6 octobre, OpenAI a publié plusieurs centaines de résultats mathématiques obtenus par une IA, sans rien sur la cryptographie des blockchains. C'est la vitesse de ces progrès qui a fait réagir, le lendemain, Justin Drake, chercheur à la Fondation Ethereum : il a appelé à se préparer « calmement » à un « bunker mode »."
          },
          {
            type: "p",
            texte: "Selon lui, l'IA pourrait casser ECDSA, la signature qui protège les wallets, avant les ordinateurs quantiques. Au pire, « en mois, pas en années »."
          },
          {
            type: "st",
            texte: "Ce qui serait menacé"
          },
          {
            type: "def",
            terme: "Clé privée",
            slug: "cle-privee",
            texte: "Le secret qui sert à signer chaque envoi depuis une adresse : qui la connaît peut la vider. Ta phrase de récupération permet de la retrouver."
          },
          {
            type: "p",
            texte: "De ta clé privée, on calcule une clé publique, puis, par un hachage (une empreinte qu'on ne calcule que dans un sens), ton adresse. Casser ECDSA, ce serait remonter de la clé publique à la clé privée. Drake parlerait de cassage le jour où on pourrait le faire en une semaine environ, avec un gros parc de cartes graphiques."
          },
          {
            type: "p",
            texte: "Sur Ethereum, ta clé publique n'apparaît sur la blockchain qu'au moment où ton adresse envoie une transaction : une adresse qui n'a fait que recevoir mais n'a jamais signé de transaction garde sa clé cachée. Mais presque tous les comptes actifs ont déjà envoyé : leur clé publique est visible."
          },
          {
            type: "st",
            texte: "Le « bunker mode »"
          },
          {
            type: "p",
            texte: "Il s'agit de déplacer ses fonds, sans précipitation, vers des adresses neuves qui n'ont jamais envoyé de transaction, en commençant par les gros détenteurs (plateformes d'échange, émetteurs de stablecoins). À long terme, il faudrait une cryptographie fondée uniquement sur le hachage, qui offre beaucoup moins de prise à ce type d'attaque."
          },
          {
            type: "p",
            texte: "Vitalik Buterin, cofondateur d'Ethereum, prend le risque au sérieux mais déconseille de se précipiter pour déplacer ses fonds : il dit avoir perdu plus d'argent dans des migrations ratées que dans tous les piratages réunis."
          }
        ],
        avis: "rien n'est cassé à ce jour, il ne s'agit que d'hypothèses de scénario à venir. Le réflexe simple (sur Ethereum) : garder une adresse de stockage n'ayant jamais signé de transaction, distincte de celle qui sert aux opérations.",
        source: "Forklog (8/10) · CryptoSlate (8/10) · Cointelegraph via TradingView · Yahoo Finance / Cryptonews"
      },
      {
        titre: "Robinhood Chain : la spéculation reculait déjà avant la fin du gas offert",
        corps: [
          {
            type: "p",
            texte: "Dans notre numéro 5, on observait l'activité de Robinhood Chain, la blockchain lancée par le courtier le 1er juillet. Elle était portée surtout par les memecoins (des jetons sans autre usage que la spéculation) lancés sur Pons, une plateforme de création de jetons."
          },
          {
            type: "p",
            texte: "On se demandait ce qu'il en resterait une fois que l'utilisateur paierait lui-même son gas (les frais versés au réseau pour chaque transaction). Robinhood l'offrait depuis le lancement ; l'offre a pris fin le 29 septembre."
          },
          {
            type: "p",
            texte: "Depuis ce numéro 5, l'activité a nettement reculé :"
          },
          {
            type: "liste",
            items: [
              "les commissions payées aux applications de la chaîne (Uniswap, Pons…), en plus du gas, sont passées d'environ 13 M$ par jour à 2 à 2,5 M$ par jour, soit à peu près −80 % ;",
              "le volume échangé sur sept jours est tombé de 12,2 Md$ à 6,4 Md$ : à peu près divisé par deux ;",
              "les dépôts, eux, ont progressé, de 897 M$ à environ 1,04 Md$, et tournent autour du milliard depuis le 20 septembre."
            ]
          },
          {
            type: "p",
            texte: "L'essentiel du recul s'est produit avant la fin du gas offert : les commissions étaient déjà tombées d'environ 13 à 5-6 M$ par jour fin septembre. La baisse s'est poursuivie ensuite, sans qu'on puisse dire quelle part revient à la fin de l'offre et quelle part à l'essoufflement des memecoins."
          },
          {
            type: "p",
            texte: "Quant aux actions tokenisées (des actions de Bourse représentées par un jeton sur la blockchain), la raison d'être de la chaîne, elles ont bien décollé : leur volume de transferts y est passé de 1,2 Md$ en juillet à 19,3 Md$ en septembre, et les montants réellement détenus d'une dizaine de millions début juillet à 137 M$. On compare avec les autres blockchains plus bas, dans ÇA BRILLE."
          }
        ],
        avis: "l'activité a fondu mais les dépôts ont augmenté : de l'argent reste sur la chaîne même quand la spéculation reflue. Reste sa promesse de départ, les actions tokenisées : le volume est élevé, mais la valeur détenue sur la chaîne reste faible. C'est sur ce terrain qu'il faudra la juger.",
        source: "DeFiLlama (frais, volume et dépôts, relevés le 12/10) · Memeburn · crypto.news · Cryptonews · documentation Robinhood Chain"
      }
    ],
    cours: [
      {
        actif: "BTC",
        nom: "Bitcoin",
        prix: "~83 574 $",
        var7j: "▼ −3 %",
        sens: "down",
        varRef: "▲ +7 %",
        sensRef: "up"
      },
      {
        actif: "ETH",
        nom: "Ethereum",
        prix: "~2 513 $",
        var7j: "▼ −7 %",
        sens: "down",
        varRef: "▲ +2 %",
        sensRef: "up"
      },
      {
        actif: "SOL",
        nom: "Solana",
        prix: "~107 $",
        var7j: "▼ −11 %",
        sens: "down",
        varRef: "▲ +6 %",
        sensRef: "up"
      },
      {
        actif: "HYPE",
        nom: "Hyperliquid",
        prix: "~82 $",
        var7j: "▼ −12 %",
        sens: "down",
        varRef: "▼ −1 %",
        sensRef: "down"
      },
      {
        actif: "BNB",
        prix: "~742 $",
        var7j: "▼ −5 %",
        sens: "down",
        varRef: "▲ +4 %",
        sensRef: "up"
      }
    ],
    coursRefLabel: "Depuis notre n°5 (10 sept.)",
    coursAvisCorps: [
      {
        type: "st",
        texte: "Ce qui a fait bouger les prix"
      },
      {
        type: "p",
        texte: "Depuis notre numéro 5 du 10 septembre, le bitcoin gagne 7 %, mais la dernière semaine est rouge. Hyperliquid y perd 12 % et revient à son niveau du 10 septembre. Derrière ces mouvements, ce sont surtout les nouvelles macroéconomiques américaines qui ont pesé sur les prix ce mois-ci :"
      },
      {
        type: "liste",
        items: [
          "11 septembre : l'inflation américaine (indice CPI) reste élevée, à 3,4 % sur un an en août, tirée par l'essence.",
          "16 septembre : la Fed relève son taux directeur de 0,25 point, à 3,75-4,00 %. Première hausse depuis 2023, pour contenir cette inflation.",
          "2 octobre : l'emploi ralentit, avec seulement 29 000 emplois créés en septembre et un chômage à 4,2 %.",
          "Semaine du 6 octobre : le compte rendu de la dernière réunion de la Fed laisse entrevoir une autre hausse d'ici la fin de l'année. Dans la foulée, les ETF bitcoin perdent environ 680 M$ et plus de 1 Md$ de positions à levier sont liquidées (fermées de force) en 24 h, ce qui accélère la baisse."
        ]
      },
      {
        type: "p",
        texte: "Le lien avec la crypto : des taux plus hauts rendent plus attractifs les placements qui versent un intérêt, au détriment du bitcoin, qui n'en verse aucun."
      },
      {
        type: "avis",
        texte: "la Fed est coincée. Relever encore ses taux freinerait un emploi déjà fragile, s'arrêter laisserait filer l'inflation. Les marchés parient sur une pause le 28 octobre, mais le prochain chiffre d'inflation tombe le 14 octobre : un chiffre au-dessus des 3,6-3,7 % attendus pourrait relancer l'idée d'une nouvelle hausse. La Fed elle-même prévoit encore une hausse d'ici la fin de l'année : inutile de compter sur une baisse des taux en 2026."
      }
    ],
    data: {
      titre: "3,3 Md$ d'actions tokenisées : analyse de l'état du marché",
      texte: "3,3 Md$ : c'est la valeur des actions tokenisées détenues au 12 octobre, contre 2,26 Md$ début juillet. Deux mesures permettent de classer les blockchains, et elles ne disent pas la même chose :",
      points: [
        "le volume additionne chaque transfert : la même action échangée 100 fois compte 100 fois. Il se gonfle donc facilement avec des primes (frais offerts, bonus) ;",
        "la valeur détenue mesure ce qui reste réellement dans les wallets (elle bouge aussi avec le cours des actions)."
      ],
      corps: [
        {
          type: "st",
          texte: "Le volume : trois leaders depuis juin"
        },
        {
          type: "image",
          src: "/numeros/6/ca-brille-actions-tokenisees.png",
          legende: "Part de chaque blockchain dans le volume mensuel de transferts d'actions tokenisées, de juin à mi-octobre 2026 (octobre : du 1er au 12)."
        },
        {
          type: "p",
          texte: "Solana menait en juin. En juillet et en août, place à BNB Chain : Binance y a lancé en juin bStocks, sa gamme d'actions tokenisées. Un seul jeton, QQQB (qui suit l'indice Nasdaq-100), a représenté environ 82 % des échanges d'actions tokenisées de juillet, selon CoinDesk (qui mesure les échanges, pas les transferts de nos graphiques). Binance avait aussi supprimé une partie de ses frais jusqu'au 31 août."
        },
        {
          type: "p",
          texte: "En septembre, sans la gratuité, le volume de BNB Chain a été divisé par deux (de 29 à 14,3 Md$), et Robinhood Chain a pris la tête avec 47 % du volume."
        },
        {
          type: "st",
          texte: "La valeur détenue : un autre classement"
        },
        {
          type: "image",
          src: "/numeros/6/ca-brille-valeur-detenue.png",
          legende: "Part de chaque blockchain dans la valeur d'actions tokenisées détenue en fin de mois, de juin à mi-octobre 2026 (octobre : au 12). Mêmes couleurs que le graphique du volume ; « Autres » : surtout Avalanche et Arbitrum."
        },
        {
          type: "p",
          texte: "Dit simplement : sur BNB Chain, le volume a été divisé par deux à la fin de la gratuité, mais la valeur détenue est restée, et elle a plus que doublé depuis juillet. À l'inverse, Robinhood Chain, première en volume en septembre, ne pèse que 4 à 5 % de ce qui est détenu."
        },
        {
          type: "p",
          texte: "Côté volume, c'est un jeu de chaises musicales, et ce sont les primes qui tiennent la musique. En quatre mois, trois leaders différents se sont succédé. Deux d'entre eux ont profité d'une incitation : la gratuité chez Binance, le gas offert chez Robinhood, où une partie des échanges d'actions passait en plus par des paires avec des memecoins, très spéculatives. Chez Binance, le volume a été divisé par deux dès la fin de l'offre. Être n°1 du volume un mois donné ne dit presque rien de la suite."
        },
        {
          type: "avis",
          texte: "Temporaire ou durable ? Le volume de BNB Chain est en partie temporaire, on l'a vu retomber ; celui de Robinhood Chain reste à éprouver. Leur modèle, lui, peut durer : il repose sur une base de clients existants. La vraie question n'est pas « quelle chaîne ? » mais « qui a les clients ? ». Et à 3,3 Md$, tout le secteur reste une goutte d'eau face aux Bourses classiques.",
          items: [
            "Le grand gagnant aujourd'hui, c'est BNB Chain, grâce à Binance plus qu'à la technologie. Sa valeur détenue a plus que doublé, et elle est restée après la fin de la gratuité. Sa force, c'est la distribution : des millions de clients à qui Binance propose ces actions en un clic, et qui peuvent les utiliser comme collatéral sur son exchange. Ses limites : ce sont des certificats émis par une société affiliée à Binance, pas des actions détenues en propre ; ; tout dépend d'un seul acteur ; ; le volume est très concentré sur un seul jeton, QQQB..",
            "Solana n'est pas renversée, elle est diluée. Elle perd la domination du volume, mais sa valeur détenue progresse de 44 % depuis juillet (de 348 à 500 M$). C'est l'écosystème le plus ouvert : plusieurs émetteurs (xStocks, Ondo…) et des actions tokenisées utilisables dans sa DeFi. Moins spectaculaire, mais un usage plus organique : à nos yeux, le profil le plus durable.",
            "Robinhood Chain a un atout pas encore joué : des millions de clients courtage, avec des actions déjà en portefeuille. Mais sa chaîne a surtout attiré la spéculation sur les memecoins, et on n'y détient que 137 M$ d'actions tokenisées (4 % du total). Son avenir dépend de la capacité de Robinhood à pousser ses clients vers sa chaîne."
          ]
        }
      ]
    },
    definitions: [
      {
        terme: "Probabilité implicite",
        def: "la probabilité qu'un prix « sous-entend ». Sur un marché de prédiction, un contrat qui paie 1 $ et s'échange à 0,62 $ traduit une estimation de 62 % : c'est l'avis des participants de cette plateforme, pas une prévision scientifique.",
        slug: "probabilite-implicite"
      },
      {
        terme: "Clé privée",
        def: "le secret qui sert à signer chaque envoi depuis une adresse : qui la connaît peut vider cette adresse. Ta phrase de récupération permet de la retrouver ; ni l'une ni l'autre ne se communique, à personne.",
        slug: "cle-privee"
      }
    ],
    jeu: {
      cta: "Une question sur ce numéro, un point qui reste flou, un sujet que tu aimerais qu'on creuse ? Réponds directement à ce mail : je lis tout, et je réponds.",
      question: "Un marché de prédiction, pour toi, c'est plutôt…",
      a: "Un pari, avec de l'argent en jeu",
      b: "Un indicateur, à consulter sans miser"
    }
  },
  {
    id: "7",
    numero: 7,
    vignette: "/vignettes/ethereum.png",
    date: "Mercredi 21 octobre 2026",
    titre: "Les smart accounts",
    excerpt: "Les smart accounts expliqués, où en sont les mesures crypto du budget 2027, MSCI face à Strategy, le nouveau mode de notation de Bittensor, Papertrade sous la loupe et 15 Md$ de positions ouvertes sur Hyperliquid.",
    notion: {
      titre: "Les smart accounts : un wallet qui applique tes règles",
      corps: [
        {
          type: "p",
          texte: "Depuis mai 2025, ton wallet peut devenir un smart account. Décryptons ensemble comment cela fonctionne et ce que ça apporte."
        },
        {
          type: "st",
          texte: "Le principe"
        },
        {
          type: "p",
          texte: "Le wallet que tu utilises est ce qu'on appelle un EOA. Celui qui détient la clé privée peut tout faire, chaque action demande sa propre signature, et le gas se paie en ETH."
        },
        {
          type: "def",
          terme: "EOA (Externally Owned Account)",
          slug: "eoa",
          texte: "Le compte « classique » d'une blockchain comme Ethereum : une adresse contrôlée par une seule clé privée, sans aucune règle supplémentaire. C'est le cas de la plupart des wallets (MetaMask, Rabby…) dans leur configuration d'origine."
        },
        {
          type: "p",
          texte: "Un smart account est un compte dont les règles sont écrites dans un smart contract. C'est ce contrat qui décide :"
        },
        {
          type: "liste",
          items: [
            "qui peut signer (une clé, plusieurs (multisig), une empreinte digitale…) ;",
            "jusqu'à quel montant et pendant combien de temps ;",
            "avec quel jeton on paie le gas, et qui le paie."
          ]
        },
        {
          type: "p",
          texte: "Ces règles ne sont pas figées à la création : le code fixe ce qui est possible, et tu ajustes ensuite les réglages (ajouter un signataire, changer un plafond) par une transaction. Cette idée de rendre le compte programmable porte un nom : l'abstraction de compte."
        },
        {
          type: "p",
          texte: "L'EOA est comme un coffre à clé unique : qui a la clé maîtrise tout, qui la perd perd tout. Le smart account se rapproche plutôt d'un compte bancaire, avec ses plafonds, ses procurations et ses cartes à usage limité."
        },
        {
          type: "st",
          texte: "Deux façons d'y passer"
        },
        {
          type: "liste",
          items: [
            "ERC-4337 (mars 2023) : tu ouvres un nouveau compte. Le smart account est un contrat dès sa création, avec une nouvelle adresse. Tu y transfères tes fonds depuis ton ancien wallet.",
            "EIP-7702 (mai 2025) : tu équipes ton compte actuel. Arrivé avec la mise à jour Pectra d'Ethereum, ce standard rend possible une opération nouvelle : la délégation. Tu signes, avec ta clé privée, une autorisation qui dit « mon adresse exécute désormais le code de tel smart contract ». Ton adresse devient alors un smart account : même adresse, mêmes fonds, rien à transférer."
          ]
        },
        {
          type: "def",
          terme: "Délégation (EIP-7702)",
          slug: "delegation-7702",
          texte: "La signature qui relie ton adresse à un smart contract. EIP-7702 est la règle d'Ethereum qui l'autorise ; la délégation est l'acte que tu signes. Sans délégation, ton compte reste un EOA classique. Avec ERC-4337, il n'y en a pas : le compte est un contrat dès le départ."
        },
        {
          type: "p",
          texte: "Avec EIP-7702, ta clé privée d'origine garde tous ses pouvoirs : elle peut toujours tout signer seule, et aucune délégation ne peut la lui retirer. Conséquence : si ta seed phrase fuite, le smart account ne te protège pas. Son intérêt est ailleurs : le confort, et une clé que tu sors moins souvent au quotidien."
        },
        {
          type: "p",
          texte: "Une fois le compte en place, les fonctions sont presque les mêmes avec les deux standards. La vraie différence, c'est qui garde le dernier mot :"
        },
        {
          type: "tableau",
          entetes: [
            "",
            "ERC-4337",
            "EIP-7702"
          ],
          lignes: [
            [
              "Adresse",
              "Nouvelle",
              "La tienne"
            ],
            [
              "Clé maîtresse",
              "Aucune : seules les règles du contrat comptent",
              "Ta clé d'origine, pour toujours"
            ],
            [
              "Plusieurs signataires, gardiens",
              "Protègent vraiment",
              "Contournables par ta clé d'origine"
            ],
            [
              "Usage type",
              "Sécurité",
              "Confort, sans migrer"
            ]
          ]
        },
        {
          type: "p",
          texte: "Dit simplement : ERC-4337 apporte une vraie sécurité, car aucune clé maîtresse ne subsiste ; EIP-7702 apporte le confort du smart account sur ton compte actuel."
        },
        {
          type: "p",
          texte: "Et Safe ? Safe (ex-Gnosis Safe, 2018) est un smart account plus ancien que ces deux standards, conçu pour le multisig. Il se range du côté d'ERC-4337 : nouvelle adresse, aucune clé maîtresse, et des signataires multiples qui protègent vraiment. Il peut d'ailleurs utiliser l'infrastructure d'ERC-4337 (paymasters, batching) grâce à un module."
        },
        {
          type: "st",
          texte: "Ce que ça change, concrètement"
        },
        {
          type: "p",
          texte: "Batching de transactions. Tu veux déposer 1 000 USDC dans un vault. Avec un EOA, il faut deux transactions : l'approve, puis le dépôt. Deux signatures, deux fois du gas. Avec un smart account, les deux opérations partent dans une seule transaction : on parle de batch (regroupement). L'approve peut alors porter sur le montant exact du dépôt et être consommé aussitôt, sans laisser d'autorisation ouverte derrière toi."
        },
        {
          type: "p",
          texte: "Payer le gas en USDC. Tu as 500 USDC et 0 ETH sur ton wallet. Avec un EOA, tu es bloqué : pour envoyer tes USDC, il faut d'abord faire venir de l'ETH pour le gas. Avec un smart account, les frais peuvent être prélevés directement sur tes USDC, ou pris en charge par l'application que tu utilises. C'est le rôle du paymaster."
        },
        {
          type: "def",
          terme: "Paymaster",
          slug: "paymaster",
          texte: "Un smart contract qui avance le gas à ta place. Soit il se rembourse en prélevant l'équivalent dans un autre jeton (des USDC, par exemple), soit il est financé par une application qui offre les frais à ses utilisateurs."
        },
        {
          type: "p",
          texte: "Laisser une appli agir pour toi, sans lui confier tes fonds. Tu veux acheter de l'ETH automatiquement chaque semaine. Aujourd'hui, deux options :"
        },
        {
          type: "liste",
          items: [
            "signer chaque achat à la main ;",
            "déposer tes USDC chez un service qui les gère à ta place."
          ]
        },
        {
          type: "p",
          texte: "Avec un smart account, tu accordes à l'appli une session key : 50 USDC par semaine, uniquement pour acheter de l'ETH sur Uniswap, pendant 3 mois. Tes fonds restent dans ton wallet, et l'appli ne peut rien faire d'autre."
        },
        {
          type: "def",
          terme: "Session key",
          slug: "session-key",
          texte: "Une clé temporaire, aux pouvoirs limités, que ton smart account accorde à une application : un plafond de montant, une durée, parfois une liste d'opérations autorisées. Une fois la limite atteinte ou la durée écoulée, elle ne sert plus à rien."
        },
        {
          type: "p",
          texte: "Ne plus dépendre d'une seule seed phrase. Selon le wallet, un smart account peut aussi changer la façon dont tu contrôles ton compte :"
        },
        {
          type: "liste",
          items: [
            "pour te connecter, une passkey : ton empreinte ou la reconnaissance faciale de ton téléphone, sans seed phrase à recopier ;",
            "pour récupérer ton compte, des gardiens : par exemple 3 appareils ou personnes de confiance, dont 2 suffisent pour remplacer ta clé si tu perds ton téléphone. C'est ce qu'on appelle le social recovery."
          ]
        },
        {
          type: "def",
          terme: "Passkey et social recovery",
          slug: "passkey",
          texte: "La passkey est une clé de connexion générée et stockée dans la puce sécurisée de ton téléphone ou de ton ordinateur ; elle se déverrouille par empreinte, visage ou code de l'appareil. Le social recovery permet de remplacer cette clé si tu la perds, avec l'accord d'un nombre minimum de gardiens désignés à l'avance."
        },
        {
          type: "p",
          texte: "Ces protections existent avec les deux standards, mais elles ne servent vraiment que sur un compte sans clé maîtresse (ERC-4337, Safe). Sur un compte EIP-7702, ta clé d'origine peut toujours tout faire seule : si ta seed phrase fuite, les gardiens n'y changent rien."
        },
        {
          type: "p",
          texte: "Préparer l'après-quantique. Un ordinateur quantique assez puissant pourrait un jour retrouver une clé privée à partir de la clé publique, visible dès ta première transaction. Sur un EOA, Ethereum impose un seul type de signature, celui qui est menacé. Sur un smart account, la vérification de la signature est du code : on peut y brancher des signatures conçues pour résister au quantique. C'est possible en théorie sur un compte ERC-4337, pas encore en pratique. Avec EIP-7702, en revanche, ça ne protège pas : ta clé d'origine reste maîtresse, et elle n'est pas résistante au quantique."
        },
        {
          type: "st",
          texte: "Le revers : le piège de la délégation"
        },
        {
          type: "p",
          texte: "Une délégation EIP-7702 confie toute ton adresse au contrat désigné. Une seule signature suffit, il faut donc être vigilant face aux contrats malveillants. Le risque est de signer une délégation sur un faux site."
        },
        {
          type: "st",
          texte: "L'activer prudemment"
        },
        {
          type: "p",
          texte: "Quelques wallets qui proposent des smart accounts :"
        },
        {
          type: "liste",
          items: [
            "MetaMask : propose de basculer ton compte en smart account (via EIP-7702, même adresse) quand une application demande une transaction groupée, sur un réseau compatible.",
            "Safe : le smart account multisig historique, avec plusieurs signataires (par exemple 2 signatures sur 3 pour valider un paiement). Très utilisé pour les gros montants et les trésoreries de projets. Nouvelle adresse.",
            "Ambire : wallet construit autour des smart accounts, compatible EIP-7702.",
            "Base Account (ex-Coinbase Smart Wallet) : smart account ERC-4337 avec connexion par passkey, sans seed phrase."
          ]
        },
        {
          type: "p",
          texte: "Si on te propose de « mettre à niveau » ton wallet, trois réflexes :"
        },
        {
          type: "liste",
          items: [
            "Une demande d'upgrade reçue par mail, message ou sur un site = du phishing. Ton wallet ne te contacte pas pour ça.",
            "Ne délègue qu'au contrat officiel proposé par ton wallet, depuis son interface.",
            "Si ton wallet affiche une délégation vers un contrat inconnu, refuse."
          ]
        },
        {
          type: "avis",
          texte: "pour un usage DeFi régulier, le smart account est un vrai progrès : moins de signatures, moins d'approves qui traînent, des plafonds qui limitent la casse. L'activer via le parcours officiel de ton wallet vaut le coup."
        },
        {
          type: "st",
          texte: "Ce qu'il faut retenir"
        },
        {
          type: "liste",
          items: [
            "Un smart account est un wallet programmable : plafonds, opérations groupées, gas payé en USDC, récupération sans seed phrase selon le wallet.",
            "Deux voies : ERC-4337 crée un nouveau compte sans clé maîtresse, donc vraiment plus sûr ; EIP-7702 équipe ton compte actuel pour le confort, mais ta seed phrase y garde tous les pouvoirs."
          ]
        }
      ]
    },
    actus: [
      {
        titre: "Budget 2027 : où en sont les mesures crypto ?",
        corps: [
          {
            type: "p",
            texte: "Les députés examinent depuis début octobre le projet de loi de finances pour 2027 (PLF), qui fixe les impôts de l'an prochain. Plusieurs amendements visent les cryptos. Voici où ils en sont, en gardant en tête qu'à ce stade rien n'est définitif."
          },
          {
            type: "st",
            texte: "Ce qui a été voté, rejeté ou reste en suspens"
          },
          {
            type: "tableau",
            entetes: [
              "Mesure",
              "Où on en est",
              "Ce que ça changerait pour toi"
            ],
            lignes: [
              [
                "Taxer les échanges crypto → stablecoins (USDC, EURC…)",
                "Votée par les députés en séance (16/10)",
                "Sécuriser ses gains en stablecoin deviendrait imposable, à partir du 1er janvier 2027"
              ],
              [
                "Reporter les moins-values crypto sur 10 ans, comme pour les actions",
                "Rejetée en séance (16/10, 75 contre, 18 pour)",
                "Rien : la règle actuelle reste"
              ],
              [
                "Augmenter la flat tax",
                "Plusieurs amendements rejetés en séance (16/10)",
                "Rien"
              ],
              [
                "Déclarer ses wallets en self-custody au-delà de 100 000 €",
                "Débattue en séance le 16/10, résultat à confirmer (adoptée en commission le 9/10)",
                "Une déclaration de plus si tu gères toi-même tes clés au-delà de ce montant"
              ],
              [
                "Soumettre les cryptos à l'exit tax au-delà de 800 000 €",
                "Sans effet pour l'instant : adoptée en commission (8/10), à revoter en séance",
                "Ne concerne que les gros patrimoines qui quittent la France"
              ]
            ]
          },
          {
            type: "p",
            texte: "La mesure sur les stablecoins, d'abord. Aujourd'hui, échanger une crypto contre une autre, stablecoins compris, n'est pas imposable : c'est le sursis d'imposition."
          },
          {
            type: "def",
            terme: "Sursis d'imposition",
            slug: "sursis-imposition",
            texte: "L'impôt n'est pas supprimé, il est reporté : l'échange n'est pas taxé au moment où il a lieu, et la plus-value n'est calculée que lors de la conversion en euros ou de l'achat d'un bien. C'est le régime actuel des échanges entre cryptos en France."
          },
          {
            type: "p",
            texte: "L'amendement voté supprimerait ce sursis pour les échanges contre des stablecoins adossés à une seule monnaie, ce que MiCA appelle des « tokens de monnaie électronique » (EMT), comme l'USDC ou l'EURC de Circle."
          },
          {
            type: "p",
            texte: "Dit simplement : passer ton ETH en USDC après une hausse serait taxé comme une vente en euros. Exemple simplifié : tu as acheté de l'ETH pour 100, tu le passes en USDC quand il vaut 200. Tu aurais 100 de plus-value imposable (200 − 100), même sans repasser en euros. (Le calcul réel porte sur l'ensemble de ton portefeuille crypto, pas sur cette seule ligne.)"
          },
          {
            type: "p",
            texte: "Reste une question ouverte : quid des stablecoins qui ne sont pas agréés MiCA ? Le texte vise la définition juridique d'un EMT, pas l'agrément de l'émetteur : l'USDT pourrait donc être concerné. Pour les stablecoins décentralisés comme le BOLD, adossé à de la crypto, ou l'USDe, adossé à des positions delta neutre, le texte ne permet pas de trancher."
          },
          {
            type: "p",
            texte: "Le report des moins-values, ensuite. Aujourd'hui, une perte sur tes cryptos ne s'impute que sur les gains de la même année. Si tu perds 1 000 € en 2026 et gagnes 1 000 € en 2027, tu paies l'impôt sur les 1 000 € de 2027. Avec le report, tu n'aurais rien payé (1 000 − 1 000 = 0). Le rejet maintient l'écart avec les actions, dont les pertes se reportent sur 10 ans."
          },
          {
            type: "st",
            texte: "La suite du calendrier"
          },
          {
            type: "liste",
            items: [
              "20 octobre : le vote de l'ensemble de la partie recettes est reporté sans date (près de 2 800 amendements restaient à examiner). Les députés passent au budget de la Sécurité sociale.",
              "27 octobre : reprise du budget de l'État.",
              "Avant le 17 novembre : la première lecture complète doit être bouclée."
            ]
          },
          {
            type: "p",
            texte: "Deux scénarios peuvent tout changer :"
          },
          {
            type: "liste",
            items: [
              "si la partie recettes est rejetée, le texte part au Sénat dans sa version initiale, sans aucun des amendements des députés ;",
              "si le gouvernement utilise le 49.3, le texte passe sans vote (sauf motion de censure), avec les seuls amendements qu'il a choisi de garder."
            ]
          }
        ],
        avis: "",
        avisItems: [
          "La mesure qui compte, c'est celle sur les stablecoins. Elle vise le geste le plus courant : prendre ses gains en USDC ou en EURC sans repasser en euros. Combinée au rejet du report, elle ferait taxer les gains plus tôt sans permettre de reporter les pertes.",
          "Un vote en séance n'est qu'une étape. La mesure sur les stablecoins peut disparaître avec la partie recettes ou au Sénat. À nos yeux, c'est le texte final qui dira s'il y a quelque chose à changer dans sa manière de gérer ses cryptos."
        ],
        source: "Cryptoast (direct PLF 2027 et article du 20/10) · amendements I-3898, I-3653, I-CF821, I-CF1822 (Assemblée nationale)"
      },
      {
        titre: "MSCI change ses règles : Strategy pourrait sortir de ses indices en novembre",
        corps: [
          {
            type: "p",
            texte: "MSCI, l'un des grands fournisseurs d'indices boursiers que répliquent les ETFs, se demande depuis un an s'il faut garder les DAT (Digital Asset Treasuries, ces sociétés cotées qui accumulent des cryptos en trésorerie) dans ses indices. Dans notre dossier sur les trésoreries crypto, on écrivait que la menace était « suspendue, pas levée ». Elle revient."
          },
          {
            type: "p",
            texte: "Le 6 janvier, MSCI avait renoncé à exclure ces sociétés en gardant une mesure provisoire pour celles dont les crypto pèsent au moins 50 % des actifs : elles restaient dans les indices, mais sans prise en compte de leurs nouvelles actions émises."
          },
          {
            type: "p",
            texte: "MSCI avait également lancé une consultation plus large, qui a débouché sur une proposition en août, puis sur une décision le 15 octobre instituant une nouvelle méthode pour repérer les « sociétés non opérationnelles »."
          },
          {
            type: "def",
            terme: "Société non opérationnelle",
            slug: "societe-non-operationnelle",
            texte: "Pour MSCI, une société dont la valeur repose surtout sur des actifs qu'elle détient (bitcoin, uranium, or…) plutôt que sur une activité qui produit des revenus. MSCI la considère comme plus proche d'un fonds d'investissement que d'une entreprise, et peut l'écarter de ses indices actions. Pour rappel, les mesures visent tout bilan dominé par un stock : Yellow Cake, qui détient de l'uranium physique, est concerné au même titre que les sociétés qui détiennent du bitcoin."
          },
          {
            type: "st",
            texte: "Ce qui change"
          },
          {
            type: "p",
            texte: "Le seuil de 50 % de crypto disparaît, remplacé par un test en deux étapes :"
          },
          {
            type: "liste",
            items: [
              "un filtre sur les actifs opérationnels : la société possède-t-elle assez d'actifs qui servent à une activité réelle ? (Chez Strategy, l'activité logicielle pèse très peu face aux bitcoins.)",
              "si elle échoue, cinq ratios financiers sont examinés pour trancher (il faudrait en déclencher quatre sur cinq pour être classé non opérationnel)."
            ]
          },
          {
            type: "p",
            texte: "La règle regarde les deux derniers exercices annuels :"
          },
          {
            type: "liste",
            items: [
              "un candidat n'entre pas s'il échoue sur l'un des deux ;",
              "un membre actuel n'est retiré que s'il échoue sur les deux."
            ]
          },
          {
            type: "st",
            texte: "Qui est concerné, et quand"
          },
          {
            type: "p",
            texte: "Une simulation de MSCI publiée en mai citait Strategy et Metaplanet, en plus de Yellow Cake ; SharpLink, qui détient de l'ETH, pourrait aussi être touchée. Rien n'est tranché société par société : la liste des sociétés potentiellement concernées sera publiée le 11 novembre, pour une application en novembre."
          },
          {
            type: "p",
            texte: "Strategy (environ 848 000 BTC, action en baisse d'environ 54 % sur un an) conteste et juge l'approche « discriminatoire » ; dans une lettre de septembre, la société estimait qu'une exclusion n'aurait pas d'impact significatif sur son activité, mais nuirait à la réputation de MSCI."
          },
          {
            type: "p",
            texte: "Dit simplement : une exclusion ne coûterait pas un seul bitcoin à Strategy. Elle obligerait les ETFs qui suivent les indices MSCI à revendre l'action, et lui retirerait ces acheteurs automatiques. C'est donc la valeur de l'action qui en pâtirait, et avec elle la prime, c'est-à-dire l'écart entre la valeur de l'action en Bourse et celle de ses bitcoins (ce que mesure la mNAV). Chez Strategy, la mNAV tourne aujourd'hui autour de 0,9 (relevé du 20 octobre) : l'action vaut même un peu moins que ses bitcoins, la prime a disparu."
          }
        ],
        avis: "",
        avisItems: [
          "Pour Strategy, une exclusion serait durable. Le délai des deux exercices aide une société qui change de modèle, pas elle. Une fois sortie, Strategy redeviendrait candidate et devrait présenter deux exercices propres pour revenir : impossible tant que son bilan reste du bitcoin.",
          "Pour les petites trésoreries, la porte se ferme. Entrer dans un indice était leur espoir d'attirer des acheteurs réguliers ; un seul exercice raté suffit désormais à les en écarter.",
          "Le coup porte sur le financement, pas sur le trésor. Le modèle repose sur la capacité à lever des fonds en vendant des actions plus cher que les bitcoins qu'elles représentent (on le détaille dans notre dossier sur les trésoreries crypto). C'est la mNAV qu'il faut surveiller après le 11 novembre, plus que le nombre de bitcoins."
        ],
        source: "The Block (15/10) · CoinAcademy (16/10) · annonces MSCI · dépôts et lettre de Strategy"
      },
      {
        titre: "Bittensor : des subnets dix fois plus grands, notés par un seul acteur",
        corps: [
          {
            type: "p",
            texte: "Bittensor est une blockchain qui rémunère du travail d'intelligence artificielle avec son token, le TAO. Elle est découpée en subnets : chacun est un marché spécialisé dans une tâche (générer du texte, entraîner un modèle, fournir de la puissance de calcul…)."
          },
          {
            type: "p",
            texte: "Sur chaque subnet, deux rôles :"
          },
          {
            type: "liste",
            items: [
              "les mineurs produisent le travail ;",
              "les validateurs le notent, en publiant des weights (poids), c'est-à-dire une note attribuée à chaque mineur."
            ]
          },
          {
            type: "p",
            texte: "Les TAO nouvellement créés à chaque bloc sont ensuite répartis selon ces notes. (Rien à voir avec les validateurs d'une blockchain en proof of stake : ici, ils évaluent un travail, ils ne valident pas des blocs.)"
          },
          {
            type: "def",
            terme: "Yuma Consensus",
            slug: "yuma-consensus",
            texte: "Le mécanisme standard de Bittensor pour transformer les notes des validateurs en récompenses. Plusieurs validateurs notent les mêmes mineurs, et c'est le consensus entre leurs notes, pondéré par le stake de chacun, qui compte. Un validateur isolé ou malhonnête pèse donc peu : s'il surnote un mineur ami, les autres ne suivent pas."
          },
          {
            type: "st",
            texte: "Ce que change Null Consensus"
          },
          {
            type: "p",
            texte: "Début octobre (mise à jour publiée le 7 octobre), Bittensor a ajouté un second mode, Null Consensus. Il est optionnel : c'est le propriétaire de chaque subnet qui décide de l'activer, et Yuma reste le mode par défaut, y compris pour les nouveaux subnets."
          },
          {
            type: "p",
            texte: "Pourquoi ce mode ? Yuma a un coût : pour comparer les notes de tous les validateurs, le réseau fait un calcul qui grossit très vite avec leur nombre (de façon quadratique : deux fois plus de validateurs, environ quatre fois plus de calcul). C'est ce qui plafonne un subnet à 256 participants. Null supprime ce calcul, et donc ce plafond. Il vise les subnets où le travail se mesure sans débat, comme de la puissance de calcul fournie : là, croiser plusieurs notes apporte peu, et le nombre de participants compte davantage."
          },
          {
            type: "tableau",
            entetes: [
              "",
              "Yuma Consensus",
              "Null Consensus"
            ],
            lignes: [
              [
                "Qui note les mineurs",
                "Tous les validateurs, consensus pondéré par le stake",
                "Un seul : le validateur qui détient le plus de stake sur le subnet"
              ],
              [
                "Garde-fou",
                "Le consensus entre validateurs : une note isolée est corrigée par celles des autres",
                "Aucun : le calcul de consensus est contourné"
              ],
              [
                "Participants max par subnet",
                "256",
                "2 500 (à partager si le subnet a plusieurs mécanismes d'émission)"
              ],
              [
                "Par défaut ?",
                "Oui",
                "Non, activé par le propriétaire du subnet"
              ]
            ]
          },
          {
            type: "p",
            texte: "Dit simplement : un subnet peut accueillir environ dix fois plus de participants (2 500 ÷ 256 ≈ 10), mais il dépend alors de l'honnêteté d'un seul validateur. C'est utile pour les tâches qui demandent beaucoup de mineurs, par exemple un subnet de puissance de calcul qui veut réunir 2 000 machines au lieu de 250. En contrepartie, plus rien ne corrige ce validateur s'il favorise certains mineurs."
          },
          {
            type: "liste",
            items: [
              "Ceux qui ont staké leurs TAO auprès d'un validateur du subnet continuent de toucher leur part.",
              "Revenir à Yuma est possible, mais suppose de redescendre à 256 participants au plus."
            ]
          },
          {
            type: "st",
            texte: "Six mois après une crise sur la centralisation"
          },
          {
            type: "p",
            texte: "En avril, Covenant AI, l'un des plus gros opérateurs de subnets, a quitté Bittensor en dénonçant une « décentralisation de façade » : selon lui, le cofondateur du réseau contrôlait de fait le triumvirat, l'organe qui décide des mises à jour. Le cofondateur a démenti plusieurs de ces accusations. La question de la concentration du pouvoir sur le réseau était donc déjà posée."
          }
        ],
        avis: "",
        avisItems: [
          "Le propriétaire choisit, le plus gros validateur note. Le propriétaire qui active Null y gagne de la capacité : plus de mineurs, donc plus de travail produit. Le pouvoir de noter, lui, revient au validateur qui détient le plus de stake, et rien ne garantit que ce soit le propriétaire. Ce n'est pas forcément un défaut si la tâche exige beaucoup de participants et que ce validateur est compétent.",
          "Six mois après des accusations de centralisation de la gouvernance, le réseau ajoute un mode qui centralise, lui, la notation. L'option a au moins le mérite d'être choisie subnet par subnet, sans toucher au reste du réseau.",
          "La métrique à suivre : combien de subnets passent en Null, et lesquels. Quelques petits subnets, c'est une option de niche. Si ceux qui reçoivent le plus de TAO basculent, la critique prendra du poids."
        ],
        source: "notes de version Opentensor (Runtime 475) · The Block, Cointelegraph, Decrypt (avril 2026, départ de Covenant AI)"
      }
    ],
    protocole: {
      nom: "Papertrade",
      slug: "papertrade",
      bref: "Papertrade est une plateforme de perps lancée le 10 octobre sur HyperEVM, la couche d'Hyperliquid qui accueille les applications tierces (voir notre fiche Hyperliquid). On n'y trade que deux marchés, le bitcoin et l'ether, avec un levier jusqu'à ×1000. Son modèle ressemble à celui d'un casino : la banque n'est financée que par les pertes des joueurs, avec la particularité que chaque perdant reçoit un jeton qui, une fois staké, rapporte une part des pertes futures des autres.",
      etapes: [],
      etapesCorps: [
        {
          type: "p",
          texte: "Tu déposes des USDC en marge, tu choisis le bitcoin ou l'ether, un sens (long ou short) et un levier. Mais aucune position n'est ouverte sur un marché : Papertrade lit le prix d'Hyperliquid et calcule lui-même ton résultat. C'est un perp synthétique."
        },
        {
          type: "def",
          terme: "Perp synthétique",
          slug: "perp-synthetique",
          texte: "Un perp qui n'existe que dans les comptes du protocole : il suit un prix de référence, sans qu'aucun ordre soit passé sur un marché, et la plateforme règle elle-même gains et pertes."
        },
        {
          type: "p",
          texte: "Sur Papertrade, le prix de référence est le milieu du BBO du carnet d'ordres d'Hyperliquid. Et comme rien ne s'échange réellement, il n'y a ni funding, ni frais d'ouverture, ni slippage."
        },
        {
          type: "def",
          terme: "BBO (Best Bid and Offer)",
          slug: "bbo",
          texte: "Le meilleur prix d'achat (bid) et le meilleur prix de vente (offer) proposés à un instant donné dans un carnet d'ordres. Le mid est leur milieu : acheteur à 99,8, vendeur à 100,2, le mid vaut 100."
        },
        {
          type: "p",
          texte: "À ×1000, 100 USDC ouvrent une position de 100 000 $ (100 × 1 000), et environ 0,1 % de mouvement contre toi suffit à effacer la marge et à liquider la position : c'est la règle « 100 ÷ ton levier » de notre numéro 4."
        },
        {
          type: "st",
          texte: "La faille : un prix facile à pousser"
        },
        {
          type: "p",
          texte: "Déplacer le mid d'Hyperliquid (donc le prix de référence sur Papertrade) coûte peu, et à ×1000 ça rapporte gros. Pas à pas, avec un carnet volontairement élargi :"
        },
        {
          type: "liste",
          items: [
            "Le mid est à 100. Sur Papertrade, tu ouvres un long de 1 M$ avec 1 000 $ de marge (×1000).",
            "Sur Hyperliquid (carnet à 99,8 / 100,2), tu places un ordre d'achat à 100,0. Le mid passe à 100,1, soit +0,1 %, sans que ton ordre soit exécuté.",
            "Tu clôtures ton long sur Papertrade : 1 000 $ de gain avant décote (1 000 000 × 0,1 %), environ 700 $ après. Tu gagnes environ 70 % de ta mise en quelques secondes : c'est pourquoi la décote ne suffit pas à protéger la LP.",
            "Puis tu annules ton ordre sur Hyperliquid."
          ]
        },
        {
          type: "p",
          texte: "C'est ce qui s'est passé le jour du lancement, avec un wallet :"
        },
        {
          type: "liste",
          items: [
            "les ordres posés : de gros achats sur le carnet ETH d'Hyperliquid, environ 6 000 ETH, soit près de 15 M$ (The Block) ;",
            "l'effet : un mid relevé de 0,1 à 0,2 %, encaissé par de gros longs à ×1000 sur Papertrade ;",
            "le gain : environ 1,28 M$ en huit heures, sur environ 300 trades ;",
            "reperdu le soir même : environ 450 k$. Une trentaine de positions short à ×660, laissées ouvertes plus de trois heures, ont été liquidées. À ce levier, un mouvement d'environ 0,15 % contre soi suffit : un mouvement ordinaire du marché, sans aucune manipulation."
          ]
        },
        {
          type: "p",
          texte: "La LP, partie de zéro, a pu payer parce qu'elle s'était déjà remplie de plusieurs millions de pertes en quelques heures. Pas un bug : le mécanisme a marché comme écrit ; il manquait les garde-fous classiques (comparer avec un second prix, lisser sur une durée). L'équipe a depuis resserré les plafonds de position."
        }
      ],
      rendementLabel: "D'où vient l'argent ?",
      rendement: "",
      rendementCorps: [
        {
          type: "p",
          texte: "Tous les traders ont la même contrepartie : une réserve d'USDC, la LP. Partie de zéro, elle n'accepte aucun dépôt et se remplit uniquement :"
        },
        {
          type: "liste",
          items: [
            "des marges des traders liquidés ;",
            "des pertes des positions clôturées dans le rouge."
          ]
        },
        {
          type: "p",
          texte: "C'est elle qui paie les gagnants, mais pas en totalité. Elle applique d'abord une décote sur le gain : plus le prix a peu bougé entre l'ouverture et la clôture, plus la décote est forte. Un gain tiré d'un mouvement de 0,1 % est donc davantage rogné qu'un gain tiré d'un mouvement de 2 %. Le but : décourager les gains sur de tout petits écarts, les plus faciles à provoquer. Elle prélève ensuite 2 % de frais sur ce qui reste."
        },
        {
          type: "p",
          texte: "Si la LP est vide, tu récupères ta marge et ton profit attend dans une file d'attente, réglé dans l'ordre d'arrivée. La LP ne peut donc jamais s'endetter."
        },
        {
          type: "p",
          texte: "Le protocole repose ainsi sur une thèse : les traders à fort levier finissent par perdre, et leurs pertes suffisent à alimenter la réserve qui sert de contrepartie, sans avoir besoin de liquidity providers extérieurs."
        },
        {
          type: "p",
          texte: "Les perdants reçoivent du PAPER, le jeton du protocole : 100 PAPER par dollar perdu au départ, puis de moins en moins (environ 17 par dollar mi-octobre). Le PAPER n'est pas encore vendable : sa seule utilité est d'être staké."
        },
        {
          type: "p",
          texte: "Les stakers sont payés en USDC, au prorata du PAPER qu'ils ont staké, à partir de deux sources :"
        },
        {
          type: "liste",
          items: [
            "l'excédent de la LP : au-delà d'environ 5 M$, la réserve ne grossit plus, et ce qu'elle gagne en plus est reversé aux stakers ;",
            "la moitié des 2 % de frais prélevés sur les gains des traders (l'autre moitié va aux développeurs)."
          ]
        },
        {
          type: "p",
          texte: "Ces versements ne tombent que si personne n'attend dans la file et que la LP reste au-dessus de son plafond. Au 20 octobre, environ 58 M$ avaient été versés ainsi (DefiLlama)."
        },
        {
          type: "p",
          texte: "Dit simplement : le PAPER est un droit sur les pertes futures des autres traders."
        }
      ],
      risqueNiveau: "élevé",
      risqueSens: "eleve",
      risques: "",
      risquesItems: [
        "Pour le trader : un ×1000 se fait liquider sur un mouvement de quelques secondes.",
        "Pour le staker : ses revenus sont conditionnés par les pertes des traders.",
        "Le contrôle : un multisig 2-sur-3 (les deux fondateurs, semi-pseudonymes, et un tiers) peut suspendre le trading, geler un marché ou changer les frais. Un audit (Guardian) a été publié le 17 octobre, mais la manipulation du prix y est classée comme risque connu, hors du périmètre corrigé."
      ],
      importance: "Papertrade est un cas d'école : un dérivé synthétique ne vaut que ce que vaut sa source de prix, et plus le levier est haut, moins il faut la déformer pour qu'une manipulation paie. C'était déjà la question des marchés de prédiction d'Hyperliquid dans notre numéro 6 : qui fixe le prix de règlement, et combien coûte-t-il de le fausser ?",
      importanceSuite: [
        "L'affluence retombe déjà : l'argent déposé sur la plateforme est passé d'environ 102 M$ au lendemain du lancement à environ 45 M$ le 21 octobre (DeFiLlama).",
        "À nos yeux, ce n'est pas un outil de trading mais un jeu dont l'avantage de la maison est en grande partie reversé aux stakers. Et le PAPER n'est pas un rendement : c'est un pari sur l'affluence future de la plateforme."
      ]
    },
    cours: [
      {
        actif: "BTC",
        nom: "Bitcoin",
        prix: "~83 979 $",
        var7j: "▲ +0,9 %",
        sens: "up"
      },
      {
        actif: "ETH",
        nom: "Ethereum",
        prix: "~2 477 $",
        var7j: "▼ −1,0 %",
        sens: "down"
      },
      {
        actif: "SOL",
        nom: "Solana",
        prix: "~107 $",
        var7j: "▲ +0,4 %",
        sens: "up"
      },
      {
        actif: "HYPE",
        nom: "Hyperliquid",
        prix: "~81 $",
        var7j: "▼ −0,9 %",
        sens: "down"
      },
      {
        actif: "BNB",
        prix: "~746 $",
        var7j: "▲ +0,8 %",
        sens: "up"
      }
    ],
    cours7jLabel: "Depuis notre n°6 (8 jours)",
    coursAvisCorps: [
      {
        type: "st",
        texte: "Ce qui a fait bouger les prix"
      },
      {
        type: "p",
        texte: "Une semaine en aller-retour : le bitcoin est retombé à environ 80 000 $ le 15 octobre, puis il est remonté. Au final, la sélection est quasi stable depuis notre numéro 6 (entre −1,0 % et +0,9 %), l'ether un peu en retrait. Comme la semaine dernière, c'est d'abord l'inflation américaine qui a pesé, puis ses effets sur le marché, avant un rebond en fin de période :"
      },
      {
        type: "liste",
        items: [
          "14 octobre : l'inflation (indice CPI) monte à 3,7 % sur un an en septembre, contre 3,4 % en août et 3,6 % attendus. L'essence explique plus de la moitié de la hausse du mois.",
          "15 octobre : le bitcoin retombe à environ 80 000 $, son plus bas depuis la mi-septembre. Près de 1 Md$ de positions à levier sont liquidées (fermées de force) en 24 h.",
          "Semaine du 12 au 16 octobre : les ETF bitcoin perdent environ 230 M$, ceux sur l'ether 320 M$. Rapportées à leur taille, bien plus petite, ces sorties pèsent nettement plus lourd côté ether : c'est une piste pour expliquer pourquoi il recule davantage.",
          "19-21 octobre : le rebond. Il est probablement dû à la baisse du pétrole : elle apaise la crainte d'inflation et fait remonter les actions américaines, que le bitcoin suit en ce moment. Les ETF bitcoin en profitent, avec environ +527 M$ d'entrées nettes le 19 octobre."
        ]
      },
      {
        type: "p",
        texte: "Prochaine étape : la décision de la Fed le 28 octobre. Elle a déjà relevé ses taux le 16 septembre, une première depuis 2023. Les marchés n'y attendent pas de hausse des taux, mais parient sur une hausse d'ici la fin de l'année."
      },
      {
        type: "avis",
        texte: "avec une inflation qui accélère encore, le vrai sujet du 28 octobre est de savoir si la Fed confirmera une hausse en décembre. Une baisse des taux n'est pas à l'horizon, et le contexte reste défavorable aux actifs sans rendement comme le bitcoin."
      }
    ],
    data: {
      titre: "15 Md$ de positions ouvertes sur Hyperliquid, dont un quart sur l'or, le pétrole et les actions",
      texte: "Environ 15 Md$ : c'est l'open interest d'Hyperliquid relevé le 20 octobre. C'est un niveau élevé, mais en retrait par rapport au record d'environ 18 Md$ du 23 septembre.",
      def: {
        terme: "Open interest (positions ouvertes)",
        slug: "open-interest",
        texte: "la valeur totale des positions encore ouvertes à un instant donné. Ce n'est pas un volume : une position compte une fois tant qu'elle reste ouverte, qu'elle ait été ouverte hier ou il y a trois mois. Ce n'est pas non plus l'argent déposé : avec 1 000 $ de marge et un levier ×10, tu ouvres une position de 10 000 $ (1 000 × 10), et c'est ce montant qui entre dans l'open interest."
      },
      corps: [
        {
          type: "st",
          texte: "D'où viennent ces 15 Md$"
        },
        {
          type: "liste",
          items: [
            "≈ 11,1 Md$ sur les perps natifs, ceux qu'Hyperliquid liste lui-même. Le bitcoin (3,4 Md$) et l'ether (2,6 Md$) en font plus de la moitié ;",
            "≈ 4 Md$ sur les marchés HIP-3, des perps déployés par des sociétés tierces sur le carnet d'ordres d'Hyperliquid (voir notre fiche Hyperliquid). La grosse majorité passe par un seul déployeur, trade.xyz (≈ 3,9 Md$), sur les actifs suivants :"
          ]
        },
        {
          type: "liste",
          items: [
            "≈ 3 Md$ sur des actions et des indices boursiers : le S&P 500 en tête, puis SK Hynix, Google, Micron, Nvidia… ;",
            "≈ 0,8 Md$ sur les matières premières : l'or, le pétrole, l'argent."
          ]
        },
        {
          type: "p",
          texte: "Environ un quart des positions ouvertes sur Hyperliquid porte sur des marchés créés par d'autres que lui, et en grande majorité sur des actifs de la finance traditionnelle."
        },
        {
          type: "avis",
          texte: "",
          items: [
            "Le signal est plus solide que le volume : l'open interest compte des positions qui restent ouvertes, pas des allers-retours qui gonflent les chiffres (voir notre numéro 6).",
            "Le vrai enjeu est la dépendance à trade.xyz : presque toute la croissance hors crypto repose sur un seul déployeur à ce stade."
          ]
        }
      ]
    },
    definitions: [
      {
        terme: "Abstraction de compte",
        def: "rendre programmables les règles d'un compte. Au lieu d'une seule clé imposée par la blockchain, un smart contract décide qui peut signer, jusqu'à quel montant et comment se paie le gas. C'est ce qui rend possibles les smart accounts, et une piste, encore théorique, vers des signatures résistantes au quantique.",
        slug: "abstraction-de-compte"
      },
      {
        terme: "Open interest",
        def: "la valeur totale des positions encore ouvertes sur un marché de dérivés, levier compris. Il mesure ce qui reste ouvert, pas ce qui s'échange (le volume) ni ce qui est déposé (la marge).",
        slug: "open-interest"
      }
    ],
    jeu: {
      cta: "Une question sur ce numéro, un point qui reste flou, un sujet que tu aimerais qu'on creuse ? Réponds directement à ce mail : je lis tout, et je réponds.",
      question: "Les smart accounts, tu en es où ?",
      a: "J'en utilise déjà un, ou mon wallet a basculé",
      b: "Pas encore, je garde mon wallet classique"
    }
  },
  {
    id: "8",
    numero: 8,
    vignette: "/vignettes/pearl.png",
    date: "Mercredi 28 octobre 2026",
    titre: "La preuve de travail utile",
    excerpt: "La preuve de travail utile expliquée avec Pearl et Flop, Papertrade qui réécrit ses règles, Glamsterdam en pause, la fronde contre les actions tokenisées, Derive sous la loupe et 2,4 Md$ volés en crypto depuis janvier.",
    notion: {
      titre: "La preuve de travail utile ou Proof of Useful Work : et si le minage servait à quelque chose ?",
      corps: [
        {
          type: "p",
          texte: "Les mineurs de Bitcoin dépensent une quantité énorme d'électricité pour des calculs qui ne servent qu'à faire tourner le réseau. De nouvelles blockchains veulent que ce calcul serve aussi à quelque chose, par exemple à l'IA."
        },
        {
          type: "st",
          texte: "La preuve de travail, en clair"
        },
        {
          type: "p",
          texte: "Sur Bitcoin, pour ajouter un bloc et toucher la récompense, les mineurs font une course : leurs machines enchaînent des milliards d'essais au hasard, comme des tickets de loterie, jusqu'à ce que l'un d'eux tombe juste : il peut alors publier son bloc et toucher sa rémunération."
        },
        {
          type: "p",
          texte: "Ces calculs sont volontairement inutiles. Leur seul rôle est de prouver qu'on a dépensé un effort coûteux : pour tricher sur le registre, il faudrait refaire cet effort plus vite que tous les autres mineurs réunis, ce qui coûterait une fortune."
        },
        {
          type: "p",
          texte: "C'est un peu comme courir sur un tapis roulant : l'effort est réel et mesurable, mais on n'arrive nulle part."
        },
        {
          type: "st",
          texte: "La preuve de travail utile (Proof of Useful Work, PoUW)"
        },
        {
          type: "p",
          texte: "La preuve de travail utile garde la même course, mais remplace les essais jetables par un calcul dont quelqu'un a besoin. Aujourd'hui, le calcul le plus demandé est celui des modèles d'IA. Le mineur fait ce calcul utile, et son résultat sert à la fois à faire tourner le réseau et à un second usage (par exemple, un calcul pour un modèle d'IA)."
        },
        {
          type: "p",
          texte: "Pour reprendre l'image : au lieu de courir sur un tapis, le mineur court et livre des colis. L'effort prouve toujours qu'il a travaillé, mais le travail sert aussi à un client. Toute la difficulté est là : il faut vérifier que le colis est bien arrivé, c'est-à-dire prouver que le calcul utile a vraiment été fait."
        },
        {
          type: "def",
          terme: "Preuve de travail utile (Proof of Useful Work, PoUW)",
          slug: "proof-of-useful-work",
          texte: "Preuve de travail dont le calcul exigé des mineurs peut aussi servir hors du réseau."
        },
        {
          type: "tableau",
          entetes: [
            "",
            "Preuve de travail (PoW)",
            "Preuve de travail utile (PoUW)"
          ],
          lignes: [
            [
              "À quoi sert le calcul",
              "Uniquement à sécuriser le réseau",
              "À sécuriser le réseau et à un usage extérieur (l'IA)"
            ],
            [
              "Ce que produit le mineur",
              "Des essais jetés une fois le bloc trouvé",
              "Un calcul qui peut resservir (ex. la réponse d'un modèle d'IA)"
            ],
            [
              "Ce qu'il faut vérifier",
              "Que l'effort a été fourni (facile)",
              "Que l'effort a été fourni et qu'il était utile (difficile)"
            ],
            [
              "Exemples",
              "Bitcoin",
              "Pearl (utilité non vérifiée), Flop (utilité vérifiée, pas encore lancé)"
            ]
          ]
        },
        {
          type: "st",
          texte: "Pearl, en gros"
        },
        {
          type: "p",
          texte: "Pearl, lancé en avril 2026, fait miner avec des multiplications de matrices, le calcul de base de l'IA (il s'agit de multiplier de grands tableaux de nombres). Quand ce calcul vient d'un vrai modèle d'IA en train de répondre à une question, le même effort sert deux fois."
        },
        {
          type: "p",
          texte: "La limite : le réseau ne vérifie pas que le calcul sert vraiment. Un mineur peut multiplier des nombres pris au hasard et être payé quand même, comme sur Bitcoin."
        },
        {
          type: "st",
          texte: "Flop, en gros"
        },
        {
          type: "p",
          texte: "Flop, le projet d'Arthur Hayes (cofondateur de BitMEX), va plus loin. Les mineurs y font tourner de vrais modèles d'IA pour des clients qui paient leurs requêtes, et, selon sa documentation, le réseau doit vérifier que chaque réponse vient bien du modèle demandé."
        },
        {
          type: "p",
          // FACTCHECK: statut de Flop le jour de l'envoi (premiers tests / devnet lancé ?) et lancement définitif visé au T1 2027.
          texte: "Flop n'est pas encore lancé : le réseau n'en est qu'aux premiers tests et son lancement définitif est visé au premier trimestre 2027."
        },
        {
          type: "avis",
          texte: "l'idée répond à la principale critique du minage (usage élevé d'électricité uniquement pour faire tourner le réseau). Mais tout repose sur un point : prouver que le calcul est réellement utile. Pearl ne le vérifie pas ; Flop promet de le faire, sans être encore lancé."
        }
      ]
    },
    actus: [
      {
        titre: "Papertrade réécrit ses règles, dix jours après son lancement",
        corps: [
          {
            type: "p",
            texte: "Sur Papertrade, présenté dans notre numéro 7, on trade des perps ×1000 contre une réserve, et les perdants reçoivent le PAPER, un jeton qui, staké, touche une part des pertes suivantes."
          },
          {
            type: "p",
            // FACTCHECK: date de l'annonce, 19 ou 20 octobre (Bankless dit « lundi » = 19/10 ; le post X serait du 20/10).
            texte: "Le 19 octobre, l'équipe a annoncé trois changements, en vigueur depuis le 21 octobre."
          },
          {
            type: "st",
            texte: "1. Le PAPER reste bloqué"
          },
          {
            type: "p",
            texte: "On peut le staker, mais ni l'envoyer ni le vendre, et l'équipe n'a « pas de projet » d'ouvrir les transferts promis début octobre."
          },
          {
            type: "p",
            texte: "Pourquoi ? Parce qu'un PAPER échangeable deviendrait une arme contre la réserve."
          },
          {
            type: "p",
            texte: "Prenons une réserve de 10 M$ et une attaque (manipuler le prix pour lui arracher ses fonds) qui coûterait 15 M$, ordre de grandeur donné par l'équipe :"
          },
          {
            type: "liste",
            items: [
              "Aujourd'hui : l'attaquant récupère 10 M$ et en dépense 15. Il perd 5 M$, donc personne n'attaque.",
              "Avec un PAPER échangeable : il commence par vendre à découvert 10 M$ de PAPER, c'est-à-dire parier sur sa baisse. Puis il vide la réserve. Le PAPER ne rapporte plus rien, puisque la réserve qui paie les stakers est vide : imaginons qu'il perde 90 %. Le pari rapporte alors 9 M$.",
              "Bilan : +10 M$ pris à la réserve, −15 M$ de coût d'attaque, +9 M$ de pari = +4 M$. L'attaque devient rentable."
            ]
          },
          {
            type: "p",
            texte: "Dit simplement : tant que le PAPER ne peut pas être vendu, personne ne peut parier sur sa chute, et attaquer la réserve reste une opération à perte."
          },
          {
            type: "st",
            texte: "2. Les gains sur de tout petits mouvements sont rognés"
          },
          {
            type: "p",
            texte: "En plus de la décote présentée dans notre numéro 7, plus un gain vient d'un mouvement minuscule, plus une part en est retenue (sous 0,06 % de mouvement, ou 0,1 % le week-end et aux heures creuses)."
          },
          {
            type: "p",
            texte: "Exemple sur le bitcoin : un gain brut de 100, tiré d'un mouvement d'environ 0,03 %, rapportait environ 53 après décote ; il n'en rapporte plus qu'environ 27 (selon notre calcul, avant frais). C'est le cas le plus défavorable : au-delà de 0,06 % de mouvement, rien ne change."
          },
          {
            type: "p",
            // FACTCHECK: « 15 fois plus » sur les bots de scalping = chiffre de presse (backtest de l'équipe), absent de la doc.
            texte: "La cible : les bots de scalping."
          },
          {
            type: "def",
            terme: "Scalping",
            slug: "scalping",
            texte: "Ouvrir et fermer des positions très vite pour encaisser de tout petits écarts de prix, des centaines de fois."
          },
          {
            type: "p",
            texte: "Dit simplement : le trader ordinaire est peu touché, sauf s'il clôture très vite ou le week-end."
          },
          {
            type: "st",
            texte: "3. Le PAPER s'émet sans ralentir"
          },
          {
            type: "p",
            texte: "Chaque perte crée du PAPER, donc dilue ceux qui en détiennent. Avant, le PAPER reçu par dollar perdu baissait (100 au lancement, environ 10 le 21 octobre) : l'émission ralentissait. Désormais, chaque dollar perdu donne une part fixe de l'offre existante : l'offre grossit en proportion d'elle-même, sans ralentir."
          },
          {
            type: "p",
            // FACTCHECK: « plus de 260 M$ de gains sur les traders en onze jours » (compteur H de la fiche site, au 21/10 ; pertes nettes).
            texte: "Dit simplement : l'offre de PAPER double environ tous les 630 M$ de pertes (selon notre calcul). Pour situer, la réserve avait encaissé plus de 260 M$ de gains sur les traders en onze jours : à ce rythme, l'offre doublerait en moins d'un mois. L'activité a toutefois nettement ralenti depuis."
          }
        ],
        avis: "",
        avisItems: [
          "Les perdants : les bots, et ceux qui perdaient exprès pour accumuler du PAPER. Ces derniers ont payé un jeton invendable, et ce n'est pas provisoire : d'après l'argument même de l'équipe, le PAPER ne peut pas s'échanger sans fragiliser la réserve.",
          "Le vrai risque reste la gouvernance. En dix jours, l'équipe a changé trois règles clés et ramené le délai de sécurité de 7 jours à 24 heures, sans vote des détenteurs. Chaque changement se défend ; qu'ils arrivent du jour au lendemain, beaucoup moins.",
          "La métrique à suivre : les versements aux stakers rapportés à l'offre de PAPER. Si l'offre grossit plus vite, chaque PAPER rapporte moins."
        ],
        source: "documentation Papertrade (« Protocol changes », 21/10) · post X @papertrade_xyz « A note on transferability » · Bankless (20/10) · KuCoin, TokenPost (20/10) · CryptoTimes (21/10)"
      },
      {
        titre: "Ethereum met en pause Glamsterdam, sa prochaine grande mise à jour",
        corps: [
          {
            type: "p",
            texte: "Glamsterdam est la prochaine grande mise à jour d'Ethereum, un hard fork initialement prévu pour fin 2026. Le 13 octobre, une étude de sécurité a montré qu'un de ses changements pouvait dérégler des contrats déjà en place."
          },
          {
            type: "def",
            terme: "Hard fork",
            slug: "hard-fork",
            texte: "Une mise à jour des règles d'une blockchain que tous les ordinateurs du réseau (les nœuds) doivent appliquer à la même date."
          },
          {
            type: "st",
            texte: "1. Ce que Glamsterdam doit apporter"
          },
          {
            type: "liste",
            items: [
              "Amélioration de la scalabilité : la limite de gas par bloc, c'est-à-dire la quantité de calcul qu'un bloc peut contenir, passerait de 60 M aujourd'hui à 200 M dans les tests, soit plus de 3×. Chaque transaction consommant du gas, un bloc pourra donc contenir environ 3 fois plus de transactions, et les frais devraient baisser quand le réseau est chargé.",
              "Des transactions traitées en parallèle : chaque bloc annoncera à l'avance les données que ses transactions vont lire et modifier. Les nœuds pourront alors en traiter plusieurs en même temps, au lieu de l'une après l'autre. C'est ce qui rend la hausse de capacité tenable.",
              "L'enchère des blocs intégrée au protocole (ePBS) : aujourd'hui, le validateur qui publie un bloc l'achète en général tout fait à des constructeurs spécialisés (les block builders), via des intermédiaires extérieurs à Ethereum. Glamsterdam inscrit cette enchère dans les règles du réseau, sans intermédiaire à qui faire confiance."
            ]
          },
          {
            type: "st",
            texte: "2. Pourquoi des contrats pourraient dérailler"
          },
          {
            type: "p",
            texte: "Une transaction peut consommer deux choses : du calcul, que le nœud effectue une fois puis oublie, et de la mémoire permanente, quand elle crée une donnée nouvelle (un solde, un compte…) que chaque nœud doit stocker pour toujours."
          },
          {
            type: "p",
            // FACTCHECK: croissance de l'état d'Ethereum, ~116 Go/an aujourd'hui → ~387 Go/an à 200 M de gas (CoinAcademy).
            texte: "Tripler la capacité de transaction sans rien changer ferait aussi grossir cette mémoire environ 3 fois plus vite : de ~116 Go à ~387 Go par an. Faire tourner un nœud deviendrait trop coûteux pour un particulier, et le réseau se centraliserait."
          },
          {
            type: "p",
            texte: "Glamsterdam rend donc plus cher le seul fait de créer une donnée permanente (EIP-8037) et d'y accéder (EIP-8038), deux EIP (les propositions de modification d'Ethereum) afin de décourager l'augmentation de la taille de la chaîne."
          },
          {
            type: "p",
            texte: "Dit simplement : on veut 3 fois plus de transactions, pas 3 fois plus de stockage. C'est ce changement de prix sur la donnée permanente qui pose problème."
          },
          {
            type: "p",
            texte: "En effet, certains contrats réservent à une étape un montant de gas fixe, écrit dans leur code. Or la plupart de ces contrats ne se modifient plus une fois déployés. Prenons un contrat qui réserve 30 000 gas pour une étape qui écrit une donnée neuve :"
          },
          {
            type: "liste",
            items: [
              "aujourd'hui, cette écriture coûte 22 100 gas : le budget suffit, l'étape passe ;",
              "après Glamsterdam, elle coûterait 110 020 gas, environ 5 fois plus : le budget ne suffit plus, l'étape échoue."
            ]
          },
          {
            type: "p",
            texte: "C'est ChainSecurity, une société d'audit, qui a mis le problème au jour : 13 cas réels, sans publier les noms des projets."
          },
          {
            type: "p",
            texte: "Dit simplement : sans changer une ligne de leur code, des contrats en place pourraient se comporter autrement après la mise à jour."
          },
          {
            type: "st",
            texte: "3. Le test sur Hoodi est suspendu"
          },
          {
            type: "p",
            texte: "Glamsterdam tourne depuis le 6 octobre sur Sepolia, un testnet. Il devait arriver le lundi 26 octobre sur Hoodi, le testnet le plus proche du réseau réel."
          },
          {
            type: "def",
            terme: "Testnet",
            slug: "testnet",
            texte: "Une copie d'une blockchain où les jetons n'ont pas de valeur, qui sert à essayer une mise à jour avant le réseau réel (le mainnet)."
          },
          {
            type: "p",
            // FACTCHECK: report à 2027 « très probable » = avis d'un développeur (Nixo) cité par Bankless, pas une décision.
            texte: "Le jeudi 22 octobre, les développeurs ont retiré cette activation et le passage à 200 M de gas, sans nouvelle date ni pour Hoodi ni pour le mainnet."
          },
          {
            type: "st",
            texte: "Ce que ça change pour toi"
          },
          {
            type: "liste",
            items: [
              "Rien à faire, confirme la Fondation Ethereum, pour les utilisateurs comme pour les détenteurs d'ETH.",
              "Un calendrier qui glisse : la hausse de capacité, et la baisse des frais attendue à terme, arriveront plus tard.",
              "Côté DeFi : ChainSecurity a prévenu les projets concernés ; si un protocole que tu utilises l'est, c'est à lui d'annoncer un correctif."
            ]
          }
        ],
        avis: "",
        avisItems: [
          "Le garde-fou a fonctionné : une étude externe a repéré le problème avant le mainnet.",
          "Le vrai sujet : grandir sans casser l'existant. Plus de capacité oblige à faire payer le stockage plus cher, mais des contrats écrits il y a des années ne peuvent pas s'adapter. Chaque hausse de capacité reposera la question.",
          "À suivre : une nouvelle date pour Hoodi, et le sort d'EIP-8037 (modifiée ou retirée). Ce choix dira si le report se compte en semaines ou en mois."
        ],
        source: "ChainSecurity (étude du 13/10) · Decrypt (23/10) · Bankless (~23/10) · TechReport · CryptoTicker · KuCoin · CoinAcademy (26/10)"
      },
      {
        titre: "Actions tokenisées : 33 entreprises disent non à OKXICE, EQX se lance sans leur demander",
        corps: [
          {
            type: "p",
            texte: "Deux projets construisent des actions tokenisées, de deux façons très différentes, ce sont OKXICE (OKX) et EQX."
          },
          {
            type: "def",
            terme: "Action tokenisée",
            slug: "action-tokenisee",
            texte: "Une action classique (Apple, Microsoft…) représentée par un jeton sur une blockchain, qu'on peut échanger 24 h/24."
          },
          {
            type: "st",
            texte: "1. OKXICE : la version régulée, où l'entreprise peut dire non"
          },
          {
            type: "p",
            texte: "OKXICE, coentreprise de l'exchange OKX et d'ICE (la maison mère de la Bourse de New York), vise les investisseurs américains. Elle s'appuie sur une exemption temporaire de la SEC (l'Innovation Exemption) qui autorise à échanger des actions tokenisées sans être enregistré comme bourse. Concrètement :"
          },
          {
            type: "liste",
            items: [
              "une société tierce achète les vraies actions via un courtier agréé ;",
              "elle émet un token pour une action ;",
              "le détenteur a les mêmes droits qu'un actionnaire : dividendes, droit de vote, part en cas de liquidation de l'entreprise ;",
              "on l'échange uniquement sur la plateforme d'OKXICE : des pools Uniswap installés sur X Layer, la blockchain d'OKX, contre des stablecoins ;",
              "seuls les wallets dont l'identité a été vérifiée (KYC) reçoivent un badge numérique non transférable qui leur ouvre l'accès. Le contrat le contrôle avant chaque achat, vente ou envoi : impossible de transférer le token vers un wallet non vérifié."
            ]
          },
          {
            type: "p",
            // FACTCHECK: effet pratique d'une objection (« empêche la négociation sur cette plateforme ») jugé flou par CoinDesk.
            texte: "La SEC n'exige pas l'accord de l'entreprise, mais la plateforme doit la prévenir : l'entreprise a 30 jours pour s'opposer. Son objection empêche alors la négociation du token sur cette plateforme."
          },
          {
            type: "st",
            texte: "2. La fronde : 33 refus sur 62 entreprises en trois semaines"
          },
          {
            type: "p",
            texte: "Sur les 62 entreprises qu'OKXICE prévoyait de proposer, 33 avaient refusé au 27 octobre, dont Microsoft, Alphabet, Goldman Sachs, JPMorgan, Coca-Cola, AMD, Cisco et Moderna."
          },
          {
            type: "p",
            texte: "Aucune n'a donné ses raisons. Nvidia, Tesla et Apple n'ont pas objecté : leur silence vaut accord pour la plateforme, pas soutien affiché."
          },
          {
            type: "st",
            texte: "3. EQX : la version offshore, sans demander l'avis de personne"
          },
          {
            type: "p",
            texte: "Le 14 octobre, EQX Labs a annoncé 11 actions et ETF tokenisés sur Hyperliquid, échangeables 24 h/24 contre de l'USDC et en ligne selon sa documentation. Microsoft et Alphabet (qui ont refusé OKXICE), en font partie."
          },
          {
            type: "p",
            texte: "Comme EQX n'est pas proposé aux Américains, il n'a pas besoin de cette exemption : la règle des 30 jours ne devrait donc pas le concerner."
          },
          {
            type: "p",
            texte: "Dit simplement : cette règle permet à Microsoft de bloquer OKXICE, pas EQX."
          },
          {
            type: "p",
            texte: "Attention toutefois, ici, tu ne détiens pas l'action, mais un titre de dette émis par EQX, une société des îles Vierges britanniques. EQX garde en face une vraie action pour chaque token, chez des courtiers. Tu es donc créancier d'EQX, pas actionnaire de Microsoft."
          },
          {
            type: "liste",
            items: [
              "les dividendes sont réinvestis automatiquement en actions ;",
              "tu peux transmettre des consignes de vote ;",
              "seuls des intermédiaires agréés peuvent échanger le token contre l'action, jamais contre du cash : un particulier ne peut sortir qu'en revendant sur Hyperliquid (sauf faillite d'EQX, où chacun récupère ses actions)."
            ]
          },
          {
            type: "p",
            texte: "Le token vit sur Hyperliquid, contre de l'USDC, et peut passer sur HyperEVM, la partie d'Hyperliquid qui accueille les applications. Contrairement à OKXICE, il s'envoie librement d'un wallet à l'autre, sans vérification d'identité, sauf vers un Américain ou une personne sous sanctions. EQX peut geler des transferts dans cinq cas listés par son contrat (sanctions notamment), mais pas saisir tes tokens."
          },
          {
            type: "tableau",
            entetes: [
              "",
              "OKXICE",
              "EQX"
            ],
            lignes: [
              [
                "Ce que tu détiens",
                "un droit sur une vraie action, avec les droits d'un actionnaire",
                "une dette d'une société offshore, adossée à l'action"
              ],
              [
                "Qui peut acheter",
                "Américains vérifiés (KYC)",
                "tout le monde sauf les Américains"
              ],
              [
                "Où ça s'échange",
                "uniquement sur OKXICE (X Layer)",
                "sur Hyperliquid"
              ],
              [
                "Peut-on l'envoyer ?",
                "seulement vers un wallet vérifié",
                "oui, librement (sauf Américains, sanctions)"
              ],
              [
                "L'entreprise peut-elle bloquer ?",
                "oui, sous 30 jours",
                "pas via cette règle"
              ]
            ]
          },
          {
            type: "p",
            texte: "Pour un lecteur en France, la version régulée, OKXICE, n'est de toute façon pas ouverte. Ce qui t'est accessible, c'est le modèle EQX : sa documentation n'exclut pas la France."
          }
        ],
        avis: "",
        avisItems: [
          "Le paradoxe : les entreprises ne peuvent bloquer, via cette règle, que la version qui protège le mieux l'acheteur. Refuser OKXICE prive les Américains de la version régulée.",
          "La question à se poser avant d'acheter : est-ce que je possède l'action, ou une promesse sur l'action ? Sur EQX, tu dépends aussi de la solidité d'EQX et de ses courtiers, et de la liquidité sur Hyperliquid, a priori ta seule porte de sortie.",
          "À suivre : le décompte des refus, et surtout le choix des plus grosses capitalisations (Nvidia, Apple, Tesla). Les refus dépassent déjà la moitié de la liste : si elles suivent, les grandes actions tokenisées s'échangeront surtout offshore ; si elles restent, le modèle régulé garde ses plus grosses valeurs."
        ],
        source: "avis officiel OKXICE (23/10) · documentation EQX · CoinDesk (19/10, 20/10) · Decrypt (19/10) · CoinAcademy (20/10) · Blockchain Reporter"
      }
    ],
    protocole: {
      nom: "Derive",
      slug: "derive",
      // FACTCHECK: part de Derive dans les volumes d'options DeFi sur 30 jours (~80 %, DeFiLlama 28/10), à rafraîchir le jour de l'envoi.
      bref: "Derive (ex-Lyra, lancé en 2021) est la plus grosse plateforme d'options de la DeFi : environ 80 % des volumes sur 30 jours (DeFiLlama, 28 octobre). On y trouve aussi des perps, du prêt et des vaults. Sa V3 est en ligne depuis le 7 octobre 2026.",
      etapes: [],
      etapesCorps: [
        {
          type: "st",
          texte: "Comment marchent les options"
        },
        {
          type: "def",
          terme: "Option",
          slug: "option",
          texte: "Un contrat qui donne le droit, sans l'obligation, d'acheter (call) ou de vendre (put) un actif à un prix fixé d'avance (le strike), à une date donnée. L'acheteur paie ce droit au vendeur : c'est la prime."
        },
        {
          type: "st",
          texte: "Acheter un put : se protéger"
        },
        {
          type: "p",
          texte: "Ton ETH vaut 3 000 $ et tu crains une baisse. Tu achètes un put de strike 2 700 $ à un mois, pour 60 $ de prime."
        },
        {
          type: "p",
          texte: "Autrement dit, tu achètes le droit de vendre ton ETH à 2 700 $ à l'échéance, quoi qu'il arrive : si l'ETH tombe à 2 000 $, tu seras content de pouvoir le vendre à 2 700 $. (En pratique, Derive te verse la différence en USDC.)"
        },
        {
          type: "liste",
          items: [
            "L'ETH tombe à 2 000 $ : ton put vaut 700 $ (2 700 − 2 000). Ta perte est limitée à 360 $ (1 000 − 700 + 60 de prime) au lieu de 1 000 $.",
            "L'ETH reste au-dessus de 2 700 $ : le put ne vaut rien. Tu perds 60 $, mais tu gardes la hausse."
          ]
        },
        {
          type: "st",
          texte: "Acheter un call : parier sur la hausse"
        },
        {
          type: "p",
          texte: "L'ETH vaut 3 000 $ et tu penses qu'il va monter. Tu achètes un call de strike 3 300 $ à un mois, pour 100 $ de prime."
        },
        {
          type: "p",
          texte: "Autrement dit, tu achètes le droit d'acheter de l'ETH à 3 300 $ à l'échéance, quoi qu'il arrive : si l'ETH monte à 4 800 $, tu seras content de pouvoir l'acheter à 3 300 $. (Là encore, on te verse la différence en USDC.)"
        },
        {
          type: "liste",
          items: [
            "L'ETH monte à 4 800 $ : ton call vaut 1 500 $ (4 800 − 3 300). Ton gain net est de 1 400 $ (1 500 − 100 de prime).",
            "L'ETH reste sous 3 300 $ : le call ne vaut rien. Tu perds 100 $, rien de plus."
          ]
        },
        {
          type: "st",
          texte: "Vendre une option : encaisser la prime"
        },
        {
          type: "p",
          texte: "En face de chaque acheteur, un vendeur encaisse la prime. Dans l'exemple du put, il garde tes 60 $ si l'ETH reste au-dessus de 2 700 $, mais te verse 700 $ s'il tombe à 2 000 $. Le vendeur joue l'assureur : de petites primes régulières, de grosses pertes possibles. Ce rôle est tenu surtout par des market makers (des professionnels qui affichent en permanence un prix d'achat et de vente) et par les vaults."
        },
        {
          type: "p",
          texte: "Les options restent un outil technique : il faut les avoir bien comprises avant de s'y mettre."
        },
        {
          type: "st",
          texte: "Ce qui change avec la V3"
        },
        {
          type: "liste",
          items: [
            "Tes fonds sont gardés sur Ethereum. Derive a fermé sa propre blockchain : tes dépôts reposent désormais sur la sécurité d'Ethereum plutôt que sur une petite chaîne propre à Derive. Les ordres restent exécutés vite, hors chaîne, puis le résultat est prouvé sur Ethereum via une preuve zk (une preuve mathématique que les calculs ont respecté les règles).",
            "Moins d'argent bloqué pour vendre des options, désormais aussi entre ETH et BTC. Quand tu vends une option, tu dois bloquer une garantie (la marge) au cas où tu devrais payer l'acheteur. Sur les premières plateformes d'options on-chain, il fallait souvent bloquer toute la perte possible. Derive calcule plutôt la garantie sur l'ensemble de tes positions. Exemple : tu vends un put ETH de strike 2 700 $ et tu en achètes un de strike 2 500 $ pour te couvrir. Ta perte maximale est de 200 $ (2 700 − 2 500) : c'est à peu près ce qu'on te demande de bloquer, au lieu de 2 700 $. La V3 étend ce calcul à l'ETH et au BTC ensemble : des positions sur les deux cryptos peuvent se compenser. (Acheter une option, en revanche, se paie comptant : seule la prime est en jeu.)",
            "N'importe qui peut créer un vault sans coder : 500 $ de frais, et 10 000 $ de dépôt initial que le créateur doit laisser dedans, pour qu'il ait son propre argent en jeu.",
            "Des compartiments isolés (BTC/ETH, HYPE, autres cryptos, or tokenisé) : un problème dans l'un ne contamine pas les autres."
          ]
        }
      ],
      rendementLabel: "Ce que tu peux y placer",
      rendement: "",
      rendementCorps: [
        {
          type: "liste",
          items: [
            "Prêter tes USDC ou tes cryptos (ETH, WBTC, HYPE depuis la V3) : ce sont les traders qui empruntent qui te paient un intérêt.",
            "Déposer dans un vault qui vend des options : tu touches les primes payées par les acheteurs, moins les frais du gérant, et tu portes le risque du vendeur.",
            "Staker du DRV, le jeton de Derive : tu es payé en DRV nouvellement créés, donc ton rendement dépend de ce que valent ces jetons."
          ]
        },
        {
          type: "p",
          texte: "(Acheter un put, lui, coûte une prime : c'est une protection, pas un placement.)"
        },
        {
          type: "p",
          // FACTCHECK: absence de taux fiable publié pour le prêt et les vaults, à revérifier le jour de l'envoi.
          texte: "Pas de taux fiable publié pour le prêt et les vaults au 28 octobre : la V3 n'a que trois semaines."
        },
        {
          type: "st",
          texte: "Le jeton DRV : des émissions à peine couvertes par les rachats"
        },
        {
          type: "p",
          texte: "Deux flux jouent en sens contraire sur la quantité de DRV en circulation :"
        },
        {
          type: "liste",
          items: [
            // FACTCHECK: revenus Derive ~250 k$ sur 30 jours (DeFiLlama 28/10), à rafraîchir ; part des rachats passée de 35 % à 50 % mi-octobre (DIP 324, résultat du vote à confirmer).
            "Des rachats : Derive a encaissé environ 420 k$ de revenus sur 30 jours, tous produits confondus (DeFiLlama, 28 octobre). Depuis mi-octobre, la moitié sert à racheter du DRV sur le marché, contre 35 % avant, selon la presse crypto : soit environ 210 k$ par mois.",
            // FACTCHECK: 150 000 DRV émis par semaine, ≈ 235 k$/mois au cours de 0,365 $ (cours DRV à rafraîchir le jour de l'envoi).
            "Des émissions : 150 000 DRV sont créés chaque semaine pour les stakers et les traders, soit environ 240 k$ par mois au cours de 0,37 $."
          ]
        },
        {
          type: "p",
          // FACTCHECK: réserve de 500 millions de DRV votée en 2025 (DIP 303 « Strategic Mint »).
          texte: "Les émissions de DRV restent donc un peu au-dessus des buybacks, d'environ 30 k$ par mois (240 − 210) : on est proche de l'équilibre, tant que les revenus tiennent. S'y ajoutent 500 millions de DRV créés en 2025, dont près de la moitié pour l'équipe sur quatre ans, non comptés ici : la dilution réelle peut être plus forte."
        }
      ],
      risqueNiveau: "moyen",
      risqueSens: "moyen",
      risques: "Moyen : acheter une option limite à la prime ta perte liée au prix ; le risque monte si tu vends des options ou passes par un vault. Et quel que soit ton usage, tu dépends de la plateforme :",
      risquesItems: [
        "Tu fais confiance à l'équipe : elle garde la main pour modifier les contrats, la décentralisation n'est pas terminée.",
        "La V3 est toute neuve : trois semaines de recul.",
        "Vendre des options, ou passer par un vault qui en vend, est plus risqué qu'en acheter : une forte baisse peut coûter bien plus que les primes encaissées."
      ],
      risquesFin: "Et comme pour tout protocole DeFi, le risque de hack n'est jamais à exclure.",
      importance: "Derive mise aussi sur d'autres applis pour toucher le grand public. Depuis février 2026, un builder code permet à n'importe quelle appli de proposer les options de Derive à ses propres utilisateurs, avec son interface, en ajoutant ses propres frais, sans autorisation à demander. Hyperliquid fait déjà pareil avec les perps.",
      importanceCorps: [
        {
          type: "p",
          texte: "L'objectif : laisser d'autres équipes (les builders) faire le travail de simplification. Un wallet pourrait par exemple proposer des boutons qui ne prononcent jamais le mot « option » :"
        },
        {
          type: "liste",
          items: [
            "« Protéger mon ETH contre une baisse de plus de 10 % » : derrière, l'appli t'achète un put sur Derive ;",
            "« Acheter du BTC s'il baisse de 10 %, et être payé en attendant » : derrière, l'appli vend un put pour toi. Tu touches la prime, mais si le BTC passe sous ce prix, tu l'achètes à ce prix, même s'il continue de chuter."
          ]
        },
        {
          type: "p",
          texte: "L'adoption reste embryonnaire."
        },
        {
          type: "p",
          // FACTCHECK: TVL Derive ~111 M$ → ~177 M$ depuis la V3, ~3,2 Md$ d'options échangées sur 30 jours, dont ~2,1 Md$ sur la V3 (DeFiLlama 28/10), à rafraîchir.
          texte: "Côté chiffres, depuis la V3, l'argent déposé est passé d'environ 111 M$ à 177 M$, pour ~3,2 Md$ d'options échangées sur 30 jours, dont ~2,1 Md$ sur la V3 (DeFiLlama, 28 octobre)."
        },
        {
          type: "avis",
          texte: "",
          items: [
            "Derive domine les options DeFi ; sa croissance dépend désormais des applis qui le rendront simple.",
            "Les rachats couvrent presque les émissions, mais pas encore : les détenteurs de DRV restent un peu dilués. Le chiffre à suivre : rachats mensuels contre émissions.",
            "Pour l'usage : acheter des options en petites mises, pour se protéger ou parier à perte plafonnée, a du sens. Prudence sur les vaults tant qu'ils n'ont pas d'historique."
          ]
        }
      ]
    },
    // Cours DeFiLlama du 28/10 à 19h28 : à rafraîchir si l'envoi est décalé.
    cours: [
      {
        actif: "BTC",
        nom: "Bitcoin",
        prix: "~80 800 $",
        var7j: "▼ −4,6 %",
        sens: "down"
      },
      {
        actif: "ETH",
        nom: "Ether",
        prix: "~2 340 $",
        var7j: "▼ −6,9 %",
        sens: "down"
      },
      {
        actif: "SOL",
        nom: "Solana",
        prix: "~101 $",
        var7j: "▼ −6,9 %",
        sens: "down"
      },
      {
        actif: "HYPE",
        nom: "Hyperliquid",
        prix: "~80 $",
        var7j: "▼ −2,0 %",
        sens: "down"
      },
      {
        actif: "BNB",
        prix: "~748 $",
        var7j: "▼ −0,3 %",
        sens: "down"
      }
    ],
    cours7jLabel: "Depuis notre n°7 (7 jours)",
    coursHeure: "19h28",
    coursAvisCorps: [
      {
        type: "st",
        texte: "Ce qui a fait bouger les prix"
      },
      {
        type: "p",
        texte: "Une semaine d'attente avant la Fed : toute la sélection recule, de −0,3 % pour le BNB à −6,9 % pour l'ether et le SOL, qui baissent nettement plus que le bitcoin (−4,6 %). Trois choses ont pesé :"
      },
      {
        type: "liste",
        items: [
          // FACTCHECK: Brent autour de 114 $ et conflit États-Unis / Iran (CoinDesk 26/10).
          "Les investisseurs réduisent leurs risques avant la Fed. Les marchés n'attendent pas de changement de taux cette semaine, mais guettent un signal de hausse en décembre. Raison de la crainte : le pétrole très cher (Brent autour de 114 $) et le conflit entre les États-Unis et l'Iran entretiennent l'inflation.",
          "Les valeurs liées à l'IA ont chuté en Asie (bourses coréenne et japonaise), et la crypto a suivi.",
          "Le 26 octobre, le bitcoin est repassé sous 80 000 $, avant de remonter vers 81 000 $."
        ]
      },
      {
        type: "st",
        texte: "La Fed ne bouge pas, mais deux voix voulaient monter"
      },
      {
        type: "p",
        texte: "Ce soir, la Fed a maintenu ses taux entre 3,75 % et 4 %, comme prévu. Le vote n'a pas été unanime : 2 membres sur 12 voulaient les relever de 0,25 point. Elle juge que « l'inflation reste élevée » et ne promet rien pour la suite : elle décidera au fil des chiffres."
      },
      {
        type: "avis",
        texte: "pas de hausse ce soir, mais une hausse en décembre reste sur la table. Tant que la Fed garde cette menace, l'argent placé sans risque reste bien rémunéré, et cela pèse sur les actifs risqués comme la crypto. Les cours ci-dessus ont été relevés juste après l'annonce, avant la conférence de presse de Kevin Warsh."
      }
    ],
    // Chiffres DeFiLlama Hacks relevés le 28/10 (base mise à jour a posteriori) : à rafraîchir si l'envoi est décalé.
    data: {
      titre: "2,4 Md$ volés en crypto depuis janvier : les accès volés et les bridges en tête",
      texte: "Environ 2,4 Md$ : c'est ce qui a été volé en crypto depuis le 1er janvier 2026, en plus de 300 attaques recensées par DeFiLlama. C'est déjà plus que sur toute l'année 2023 (1,6 Md$) ou 2024 (1,7 Md$), et pas loin de 2025 (2,7 Md$), à deux mois de la fin de l'année.",
      corps: [
        {
          type: "st",
          texte: "Comment l'argent a été volé"
        },
        {
          type: "liste",
          items: [
            "≈ 30 % par des accès volés (≈ 720 M$) : l'attaquant met la main sur une clé ou s'introduit dans un système interne, et s'en sert pour vider des wallets. Aucune faille de code n'est nécessaire. Le plus gros vol de l'année en fait partie : environ 387 M$ sortis des hot wallets (des wallets connectés en permanence à Internet) de l'exchange Bitget, le 24 septembre ;",
            "≈ 30 % sur des bridges (≈ 700 M$), ces ponts qui font passer des jetons d'une blockchain à l'autre : l'attaquant fait croire à une chaîne que des fonds ont été déposés sur l'autre, et retire de l'argent qui n'existe pas ;",
            "≈ 16 % par un défaut de contrôle d'accès (≈ 370 M$) : quelqu'un obtient des droits d'administrateur qu'il ne devrait pas avoir. Exemple : en avril, chez Drift, les attaquants ont obtenu à l'avance la signature de deux des cinq membres chargés de valider les modifications du protocole, et ont pris la main sur ses contrats (≈ 285-295 M$) ;",
            "le reste (≈ 24 %) se partage entre erreurs de calcul dans les contrats, attaques sur les sites web et manipulations d'oracles (les flux qui donnent les prix aux contrats)."
          ]
        },
        {
          type: "p",
          texte: "Quatre attaques font à elles seules plus de la moitié du total : l'année se joue sur quelques gros coups, pas sur une multitude de petits. Et l'argent volé ne revient presque jamais (moins de 1 %, ≈ 6 M$)."
        },
        {
          type: "avis",
          texte: "",
          items: [
            "Près d'un tiers des fonds volés l'a été sans aucune faille de code : un accès dérobé a suffi. Et les bridges pèsent autant à eux seuls. Un audit du code des contrats ne couvre aucun de ces deux risques.",
            "Si tes fonds sont sur un exchange, c'est lui qui détient les clés : le vol de Bitget montre que le risque se trouve alors chez lui, pas chez toi. Si tu passes par un protocole, la question à se poser est : qui peut modifier ses contrats, et combien de signatures faut-il ? C'est par là que Drift est tombé, et c'est le point faible de Derive (voir SOUS LA LOUPE)."
          ]
        }
      ]
    },
    definitions: [
      {
        terme: "Builder code",
        def: "un code attaché à chaque ordre qu'une appli tierce (un wallet, une appli mobile…) envoie à une plateforme comme Hyperliquid ou Derive. La plateforme sait ainsi quelle appli a apporté l'ordre, et lui reverse les frais que cette appli a fixés. La plateforme fournit le carnet d'ordres et la liquidité ; l'appli s'occupe de l'interface et rend le produit plus simple à utiliser.",
        slug: "builder-code"
      },
      {
        terme: "Preuve de travail utile (Proof of Useful Work, PoUW)",
        def: "une variante du minage où le calcul qui fait tourner le réseau sert aussi à un second usage dont quelqu'un a besoin (aujourd'hui surtout des calculs pour l'intelligence artificielle). Toute la difficulté est de prouver que ce calcul utile a vraiment été fait (voir ON ÉCLAIRE).",
        slug: "proof-of-useful-work"
      }
    ],
    jeu: {
      cta: "Une question sur ce numéro, un point qui reste flou, un sujet que tu aimerais qu'on creuse ? Réponds directement à ce mail : je lis tout, et je réponds.",
      question: "Les options, ça te tente ?",
      a: "Oui, pour protéger mes cryptos ou toucher des primes",
      b: "Non, trop technique pour moi pour l'instant"
    }
  },
  // ===== Numéro 9 (généré par drafts/build_issue.py depuis drafts/issue-09/) =====
  // FACTCHECK: ON ÉCLAIRE : [À VÉRIFIER le jour de l'envoi]
  // FACTCHECK: Actu « BlackRock dépose un ETF bitcoi » : [À VÉRIFIER]
  // FACTCHECK: SOUS LA LOUPE : [À VÉRIFIER : niveau des frais ensuite]
  // FACTCHECK: SOUS LA LOUPE : [À VÉRIFIER]
  {
    "id": "9",
    "numero": 9,
    "vignette": "/vignettes/pendle.jpg",
    "date": "Mercredi 4 novembre 2026",
    "titre": "Deposit tokens : quand les banques émettent leurs propres jetons",
    "excerpt": "Le deposit token expliqué avec SoFi, la DTCC qui tokenise les actions américaines, l'ETF bitcoin « protégé » de BlackRock, PendleLoop sous la loupe, et pourquoi les stablecoins reculent depuis mai.",
    "notion": {
      "titre": "Le deposit token : ta banque arrive sur la blockchain",
      "corps": [
        {
          "type": "p",
          "texte": "Quand tu déposes de l'argent sur ton compte, ta banque inscrit une ligne dans son registre interne : « elle te doit 1 000 € ». Un deposit token (ou dépôt tokenisé), c'est ce même dépôt, mais inscrit sous forme de jeton sur une blockchain."
        },
        {
          "type": "p",
          "texte": "Vu de loin, ça ressemble à un stablecoin : un jeton qui vaut une unité de monnaie (1 $, 1 €). Mais juridiquement, ce n'est pas le même objet, et cette différence est importante."
        },
        {
          "type": "def",
          "terme": "Deposit token (dépôt tokenisé)",
          "slug": "deposit-token",
          "texte": "Dépôt bancaire représenté par un jeton sur une blockchain. 1 jeton = 1 unité de monnaie déposée à la banque, qui reste ta débitrice comme pour un compte classique."
        },
        {
          "type": "st",
          "texte": "La vraie question : qui te doit l'argent ?"
        },
        {
          "type": "p",
          "texte": "Avec un stablecoin comme l'USDC, tu as une créance sur un émetteur qui n'est pas une banque (ici Circle). Il garde tes dollars en réserve, placés ailleurs : bons du Trésor, comptes dans des banques. On l'a vu dans notre numéro 3."
        },
        {
          "type": "p",
          "texte": "Avec un deposit token, tu as une créance directement sur la banque. Ton argent reste un dépôt bancaire ordinaire, que la banque utilise comme les autres (pour prêter, pour placer) ; la blockchain remplace seulement son registre interne."
        },
        {
          "type": "p",
          "texte": "Ce n'est donc pas plus sûr par nature : un stablecoin régulé est en principe couvert à 100 % par ses réserves, alors qu'une banque prête une partie des dépôts qu'elle reçoit. La différence porte sur la protection prévue si ça tourne mal, sur le rendement et sur l'accès."
        },
        {
          "type": "st",
          "texte": "La garantie : ce qui se passe si ça tourne mal"
        },
        {
          "type": "p",
          "texte": "Si ta banque fait faillite, tes dépôts sont remboursés par un fonds public, jusqu'à un plafond."
        },
        {
          "type": "def",
          "terme": "Garantie des dépôts (FGDR, FDIC)",
          "slug": "garantie-des-depots",
          "texte": "Mécanisme public qui rembourse les déposants si leur banque fait faillite, jusqu'à un plafond : 100 000 € par déposant et par banque en France (FGDR), 250 000 $ par déposant et par banque aux États-Unis (FDIC)."
        },
        {
          "type": "p",
          "texte": "Le détenteur d'un stablecoin n'a pas cette protection. Les réserves de l'émetteur peuvent être déposées dans des banques assurées, mais c'est l'émetteur qui est client de ces banques, pas toi : si l'émetteur fait défaut, aucun fonds de garantie ne te rembourse."
        },
        {
          "type": "p",
          "texte": "Pour le deposit token, la FDIC a avancé en 2026 que le fait d'inscrire un dépôt sur une blockchain ne change pas, en soi, sa couverture. C'est une position de principe, pas encore un texte définitif : la règle peut encore évoluer."
        },
        {
          "type": "st",
          "texte": "Le rendement : ce que la loi interdit aux stablecoins"
        },
        {
          "type": "p",
          "texte": "Le GENIUS Act, la loi américaine qui encadre les stablecoins depuis 2025, interdit à leurs émetteurs de verser un intérêt aux détenteurs. En Europe aussi, MiCA interdit aux émetteurs de stablecoins d'en verser (article 50 de MiCA). L'objectif : éviter que les stablecoins deviennent des substituts aux dépôts bancaires, et protéger ainsi les banques."
        },
        {
          "type": "p",
          "texte": "Une banque, elle, peut rémunérer un deposit token comme n'importe quel compte de dépôt : elle fait travailler ton dépôt et te reverse une partie de ce qu'il rapporte."
        },
        {
          "type": "st",
          "texte": "L'accès : un jeton qui ne circule pas librement"
        },
        {
          "type": "p",
          "texte": "La plupart des deposit tokens existants aujourd'hui sont permissionnés : seuls les wallets approuvés par la banque, après vérification d'identité / KYC, peuvent les recevoir et les détenir. Tu ne peux pas les envoyer à n'importe quelle adresse, ni les déposer sur un protocole DeFi ouvert à tous."
        },
        {
          "type": "def",
          "terme": "KYC (Know Your Customer)",
          "slug": "kyc",
          "texte": "Vérification d'identité imposée par la réglementation (pièce d'identité, justificatif de domicile…) avant d'ouvrir un compte ou d'accéder à un service financier."
        },
        {
          "type": "st",
          "texte": "En pratique : SoFi propose les deux"
        },
        {
          "type": "p",
          "texte": "SoFi, une banque en ligne américaine grand public, illustre bien le compromis. Depuis le 22 octobre 2026, elle propose deux versions du même dollar :"
        },
        {
          "type": "liste",
          "items": [
            "SoFi Earn (SOFIE), un deposit token : 1 SOFIE = 1 $ déposé chez SoFi Bank, rémunéré 4,40 % par an (taux variable), que SoFi présente comme couvert par la FDIC dans les plafonds habituels (en cumulant ses autres dépôts chez SoFi). Il est ouvert d'abord aux clients de SoFi Crypto, avec un déploiement progressif.",
            "SoFiUSD, le stablecoin de SoFi : il peut circuler hors de la banque, mais ne rapporte rien et n'est pas couvert par la FDIC."
          ]
        },
        {
          "type": "p",
          "texte": "Les deux s'échangent 1 pour 1. Si tu as 1 000 SOFIE, tu touches environ 44 $ d'intérêts sur un an (1 000 × 4,40 %), avec la garantie FDIC. Tu les convertis en 1 000 SoFiUSD : tu peux les envoyer où tu veux, mais tu perds à la fois l'intérêt et la garantie."
        },
        {
          "type": "p",
          "texte": "Dit simplement : c'est le même dollar, et tu choisis entre protégé et rémunéré ou libre de circuler. Depuis la France, la question ne se pose pas encore : SOFIE est réservé aux clients américains de SoFi."
        },
        {
          "type": "st",
          "texte": "Où ça existe déjà ?"
        },
        {
          "type": "p",
          "texte": "Les dépôts tokenisés sont très récents. Jusqu'à cet automne, ils étaient réservés aux entreprises : SoFi se présente comme la première banque nationale américaine à en proposer un aux particuliers, et le sien n'est déployé que depuis le 22 octobre."
        },
        {
          "type": "tableau",
          "entetes": [
            "Banque",
            "Pour qui",
            "Où",
            "Quelle blockchain"
          ],
          "lignes": [
            [
              "SoFi (SOFIE)",
              "Particuliers (clients SoFi Crypto)",
              "États-Unis",
              "Pas de jeton public repéré : SOFIE reste chez SoFi. Converti en SoFiUSD, il passe sur Ethereum (publique)"
            ],
            [
              "JPMorgan (JPMD)",
              "Entreprises clientes",
              "États-Unis",
              "Base et Ethereum (publiques), mais réservé aux wallets approuvés"
            ],
            [
              "HSBC",
              "Entreprises clientes",
              "Hong Kong, Singapour, Royaume-Uni, Luxembourg, États-Unis ; plusieurs devises, dont l'euro",
              "Un réseau privé de HSBC"
            ],
            [
              "Citi",
              "Entreprises clientes",
              "Sept pays, en dollars et en euros",
              "Blockchain privée dont Citi est propriétaire"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "En Europe, les dépôts tokenisés en euros existent déjà, mais pour les entreprises et sur des blockchains privées : HSBC les propose depuis le Luxembourg depuis septembre 2025, Citi depuis novembre 2025. Au Royaume-Uni, Lloyds a réalisé une première transaction en livres sterling tokenisées sur Canton, un réseau public conçu pour les institutions financières, et la néobanque Monument prépare une offre pour les particuliers. Aucun deposit token en euros n'est aujourd'hui proposé aux particuliers."
        },
        {
          "type": "p",
          "texte": "Dit simplement : « sur la blockchain » ne veut pas dire « ouvert à tous ». Même JPMorgan, qui passe par des blockchains publiques, ne laisse entrer que les wallets qu'il a validés."
        },
        {
          "type": "st",
          "texte": "En résumé"
        },
        {
          "type": "tableau",
          "entetes": [
            "",
            "Stablecoin (ex. USDC)",
            "Deposit token"
          ],
          "lignes": [
            [
              "Qui te doit l'argent",
              "Un émetteur non bancaire",
              "Ta banque"
            ],
            [
              "Où est ton argent",
              "Dans des réserves placées ailleurs",
              "Sur ton dépôt, que la banque fait travailler"
            ],
            [
              "Garantie des dépôts",
              "Non",
              "Oui, selon la position de la FDIC (non définitive)"
            ],
            [
              "Intérêt versé par l'émetteur",
              "Interdit (GENIUS Act, MiCA)",
              "Possible"
            ],
            [
              "Qui peut le détenir",
              "N'importe quel wallet",
              "Les wallets approuvés par la banque"
            ]
          ]
        },
        {
          "type": "avis",
          "texte": "les premiers dépôts tokenisés apparaissent, et c'est un changement de fond : la banque inscrit ton argent sur une blockchain, et plus seulement dans son registre interne. Si le mouvement se généralise, il consacrerait le passage de la banque vers la blockchain. On n'y est pas encore : c'est très récent, réservé presque partout aux entreprises, et souvent sur des réseaux fermés. Le signal à surveiller : le jour où une banque européenne proposera à ses clients particuliers un deposit token en euros, sur une blockchain publique."
        }
      ]
    },
    "actus": [
      {
        "titre": "La DTCC passe les actions américaines sur la blockchain",
        "corps": [
          {
            "type": "p",
            "texte": "Le 28 octobre 2026, la DTCC a lancé un service qui met des actions américaines sur une blockchain."
          },
          {
            "type": "st",
            "texte": "1. La DTCC, la tuyauterie de la Bourse américaine"
          },
          {
            "type": "def",
            "terme": "DTCC",
            "slug": "dtcc",
            "texte": "L'organisme central qui conserve et règle les titres américains. Quand tu détiens une action Apple, chez n'importe quel courtier, elle est en réalité conservée chez sa filiale DTC, qui enregistre son passage d'un courtier à l'autre. DTC conserve plus de 114 000 milliards de dollars d'actifs. Équivalent européen : Euroclear."
          },
          {
            "type": "st",
            "texte": "2. Ce qu'elle lance"
          },
          {
            "type": "p",
            "texte": "Avec le DTCC Tokenization Service, ses membres (banques, courtiers) peuvent convertir des titres qu'ils détiennent déjà chez elle en jetons, et inversement. Les jetons sont livrés vers les wallets choisis par ces membres. Selon la DTCC, ces « jumeaux numériques » conservent les droits de propriété, les protections des investisseurs et les droits économiques des titres classiques. Concrètement :"
          },
          {
            "type": "liste",
            "items": [
              "la SEC a autorisé, par une lettre de non-action (décembre 2025), un périmètre qui couvre les actions du Russell 1000 (les 1 000 plus grandes sociétés américaines), des ETF indiciels et des bons du Trésor. Au lancement, seuls 34 titres sont éligibles (environ 30 000 Md$ de capitalisation, selon la DTCC citée par CoinDesk) ;",
              "20 membres de DTC ont signé, et plus de 30 entreprises avaient participé en juillet à un premier essai en conditions réelles ;",
              "les jetons vivent sur des réseaux réservés à ses membres : Canton Network, une blockchain conçue pour les institutions financières, et un réseau privé de la DTCC ; d'autres réseaux sont prévus en 2027."
            ]
          },
          {
            "type": "p",
            "texte": "Le but annoncé : donner aux institutions plus de liquidité et mobiliser des garanties en quelques minutes. Par exemple, une banque qui doit apporter une garantie à une autre institution pourrait le faire en quelques minutes, en jetons."
          },
          {
            "type": "st",
            "texte": "3. Ce que ce n'est pas"
          },
          {
            "type": "p",
            "texte": "Ce n'est ni une plateforme d'échange, ni à destination des particuliers : il n'y a rien à acheter pour un particulier, et ces jetons ne s'échangent sur aucune plateforme ouverte au public."
          },
          {
            "type": "p",
            "texte": "Côté particuliers, ce sont des plateformes crypto qui tokenisent des actions, et elles se heurtent aux entreprises : chez OKXICE, 33 d'entre elles avaient refusé fin octobre que leur action soit proposée (voir notre numéro 8)."
          },
          {
            "type": "st",
            "texte": "4. Ce qu'il faut en retenir"
          },
          {
            "type": "p",
            "texte": "Après les plateformes pour particuliers, ce sont les institutions et les banques qui adoptent la technologie. C'est le même mouvement que dans notre ON ÉCLAIRE de cette semaine : les banques tokenisent leurs dépôts, la DTCC tokenise les actions."
          },
          {
            "type": "p",
            "texte": "Dans les deux cas, la blockchain sert de registre, mais l'établissement garde la main sur qui peut détenir le jeton (voir « jeton permissionné » dans les DÉFINITIONS, plus bas)."
          }
        ],
        "avis": "",
        "source": "DTCC (communiqué du 28/10) · Cointelegraph · CoinDesk (via Northeast Times) · notre numéro 8 (OKXICE)",
        "avisItems": [
          "La tokenisation des actions avance sur deux voies : les plateformes pour particuliers d'un côté, la DTCC de l'autre, pour des titres qu'elle conserve déjà, pour des usages internes à la finance.",
          "À l'avenir, le nombre de participants (20 aujourd'hui) et de titres concernés dira si l'usage s'installe."
        ]
      },
      {
        "titre": "BlackRock dépose un ETF bitcoin « protégé », aux gains plafonnés",
        "corps": [
          {
            "type": "p",
            "texte": "Le 19 octobre, BlackRock a déposé auprès de la SEC le dossier d'un nouvel ETF : l'iShares Bitcoin Managed Protection ETF (ticker PBIT). C'est un dépôt, pas un lancement : le fonds n'est pas encore disponible et ses frais ne sont pas renseignés."
          },
          {
            "type": "p",
            "texte": "Le principe : tu t'exposes au bitcoin avec une perte limitée à environ 10 % sur chaque tranche, mais en échange tes gains sont plafonnés."
          },
          {
            "type": "st",
            "texte": "1. Comment ça marche"
          },
          {
            "type": "p",
            "texte": "PBIT ne détient pas de bitcoin. Il utilise des options sur IBIT, l'ETF bitcoin classique de BlackRock (ou une exposition similaire)."
          },
          {
            "type": "def",
            "terme": "Option",
            "slug": "option",
            "texte": "Un contrat qui donne le droit, sans l'obligation, d'acheter (call) ou de vendre (put) un actif à un prix fixé d'avance, à une date donnée. L'acheteur paie ce droit au vendeur : c'est la prime."
          },
          {
            "type": "p",
            "texte": "Le dépôt ne détaille pas toute la combinaison  ; selon la presse spécialisée (The Block, Unchained), elle repose sur trois éléments (les calls ont été vus dans notre numéro 8) :"
          },
          {
            "type": "liste",
            "items": [
              "une grande partie de l'argent est placée en obligations, qui rapportent des intérêts ;",
              "le fonds achète des options d'achat (calls) sur IBIT, à un prix d'exercice proche du plancher : c'est ce qui lui donne la hausse du bitcoin sans en détenir ;",
              "il vend des options d'achat à un prix plus élevé pour financer cet achat : au-delà de ce prix, la hausse revient à celui qui les a achetées. C'est ce qui plafonne ton gain."
            ]
          },
          {
            "type": "p",
            "texte": "Le plancher, en général autour de 90 % de la valeur de départ, découle de ce montage : si le bitcoin baisse, les calls achetés ne valent plus rien, mais tu ne perds au plus que la somme payée pour ces calls, en partie compensée par les intérêts des obligations. Le plafond est fixé selon les conditions de marché, et son niveau n'est pas publié. Le fonds garde une large latitude pour modifier ces deux bornes."
          },
          {
            "type": "p",
            "texte": "Ces bornes valent par tranche. Trois tranches se chevauchent : chaque mois, l'une arrive à échéance et une nouvelle démarre. Comme le fonds détient trois tranches à la fois, tu hérites toujours de bornes en partie entamées : les 10 % sont un repère, pas une garantie à partir de ton point d'entrée."
          },
          {
            "type": "st",
            "texte": "2. Ce que ça donne, en chiffres"
          },
          {
            "type": "p",
            "texte": "Exemple simplifié sur une seule tranche : tu places 100, avec un plancher à 90 et un plafond hypothétique à 115 (le vrai n'est pas publié). Avant frais :"
          },
          {
            "type": "liste",
            "items": [
              "le bitcoin baisse de 40 % : IBIT tombe à 60 ; les calls achetés ne valent plus rien, il te reste la partie obligataire, environ 90 ;",
              "le bitcoin monte de 10 % : les calls achetés suivent la hausse, tu passes à 110, comme IBIT ;",
              "le bitcoin monte de 60 % : IBIT passe à 160 ; tes calls achetés rapportent, mais les calls vendus te coûtent tout ce qui dépasse 115 : toi à 115."
            ]
          },
          {
            "type": "p",
            "texte": "Attention toutefois : la limite de 10 % vaut pour une tranche, pas pour toute la durée de ton placement. Si le bitcoin chute pendant deux tranches de suite, tu perds environ 10 % à chaque fois : 100 → 90 → 81 (90 − 10 % de 90)."
          },
          {
            "type": "p",
            "texte": "Dit simplement : tu échanges les grosses baisses contre les grosses hausses. Et comme le plafond s'applique à chaque tranche, donc plusieurs fois par an, chaque grosse hausse au-delà du plafond est cédée."
          },
          {
            "type": "st",
            "texte": "3. Pas une première, mais une gamme"
          },
          {
            "type": "p",
            "texte": "Le concept existe déjà : Calamos et Innovator proposent des fonds bitcoin « à résultat défini »."
          },
          {
            "type": "def",
            "terme": "ETF à résultat défini (defined outcome ETF)",
            "slug": "etf-a-resultat-defini",
            "texte": "Un ETF qui utilise des options pour fixer à l'avance, sur une période donnée, une perte maximale et un gain maximal. Le format existe depuis des années sur les indices boursiers comme le S&P 500."
          },
          {
            "type": "p",
            "texte": "Avec PBIT, BlackRock déclinerait le bitcoin en trois profils :"
          },
          {
            "type": "liste",
            "items": [
              "IBIT : le bitcoin brut, hausses et baisses comprises ;",
              "BITA (iShares Bitcoin Premium Income), lancé en juin 2026 : le fonds vend des options d'achat sur sa position en bitcoin pour verser un revenu régulier élevé, en renonçant à une partie de la hausse ;",
              "PBIT, s'il est lancé : une protection contre les baisses, en renonçant aussi au haut de la hausse."
            ]
          },
          {
            "type": "p",
            "texte": "Depuis la France, ces ETF américains ne sont en général pas accessibles aux particuliers (réglementation européenne PRIIPs)."
          }
        ],
        "avis": "",
        "source": "dépôt SEC de BlackRock (19/10) · The Block · Unchained · Crypto Briefing",
        "avisItems": [
          "Ce que tu achètes : un bitcoin assuré, payé avec sa partie la plus rentable. C'est cohérent si ta priorité est de limiter chaque baisse à environ 10 % ; ça l'est beaucoup moins si tu détiens du bitcoin pour son potentiel de hausse.",
          "À qui ça s'adresse : à l'épargnant prudent américain, qui veut placer du bitcoin dans un compte-titres avec une perte maximale connue d'avance. Pour toi, depuis la France, avec des options on-chain (comme sur Derive, vu dans notre numéro 8), tu peux construire un montage équivalent toi-même, un « tunnel » : tu gardes ton bitcoin, tu achètes un put au plancher et tu le finances en vendant un call au plafond, en choisissant tes bornes, à condition de le renouveler à chaque échéance.",
          "Le signal : Wall Street traite désormais le bitcoin comme le S&P 500, avec les mêmes produits structurés. Il devient une brique de la gestion classique, plus seulement un actif à part."
        ]
      }
    ],
    "protocole": {
      "nom": "PendleLoop",
      "slug": "pendle",
      "bref": "PendleLoop, lancé le 22 octobre 2026, automatise le looping : tu déposes un actif, tu empruntes contre lui, tu rachètes du même actif avec ce que tu as emprunté, et tu recommences. Ce qui demandait une dizaine de transactions à la main se fait désormais en une seule. Pendle ne prête rien lui-même : l'emprunt se fait sur des plateformes de prêt existantes, Morpho et Aave.",
      "etapes": [],
      "etapesCorps": [
        {
          "type": "def",
          "terme": "Looping",
          "slug": "looping",
          "texte": "Répéter le cycle « déposer un actif en garantie → emprunter → racheter du même actif → le redéposer ». Chaque tour grossit ta position, donc tes gains comme tes pertes, et rapproche ton seuil de liquidation."
        },
        {
          "type": "st",
          "texte": "Pour rappel"
        },
        {
          "type": "p",
          "texte": "A la base, Pendle sépare la possession d'un actif à rendement de son rendement, comme la nue-propriété et l'usufruit. Le PT (Principal Token) te rend l'actif à une date fixée : acheté moins cher aujourd'hui, il offre un rendement fixe. Le YT (Yield Token) touche le rendement variable d'ici là. Pendle proposait déjà de boucler des PT. PendleLoop étend le looping à des actifs sans échéance et au pari sur le prix, y compris sur des actions tokenisées."
        },
        {
          "type": "st",
          "texte": "1. Choisir le mode"
        },
        {
          "type": "p",
          "texte": "L'interface propose deux usages, et les résume elle-même en trois critères :"
        },
        {
          "type": "liste",
          "items": [
            "Loop to Earn (« boucler pour gagner ») : pas de pari sur le prix. Ta garantie et ta dette sont liées au même actif : Par exemple du sUSDS (un dollar à rendement) contre de l'USDT emprunté, ou du wstETH (de l'ETH staké) contre de l'ETH emprunté. Ta garantie prend lentement de la valeur par rapport à ta dette, grâce à son rendement : c'est précisément ce que tu gagnes. Tu gagnes grâce au rendement ; le chiffre à surveiller, c'est le taux d'emprunt par rapport au taux de rendement.",
            "Loop to Long/Short (« boucler pour parier sur le prix ») : ta garantie et ta dette ne sont pas liées au même actif. En long, tu déposes un actif dont le prix varie (ETH, Bitcoin ou une action) et tu empruntes de l'USDC ou de l'USDT : si le prix monte, ta garantie prend de la valeur alors que ta dette reste la même. En short, c'est l'inverse : tu déposes des dollars et tu empruntes de l'ETH ; si l'ETH baisse, ta dette diminue en valeur. Le chiffre à surveiller, c'est le prix de liquidation."
          ]
        },
        {
          "type": "image",
          "src": "/numeros/9/01-pendleloop-deux-modes.png",
          "legende": "Les deux modes de PendleLoop. Pendle résume chacun en trois critères : le lien entre garantie et dette, ce qui te fait gagner, ce qu'il faut surveiller."
        },
        {
          "type": "p",
          "texte": "Quels actifs dans chaque mode ? En Loop to Earn, des PT (rendement fixe jusqu'à l'échéance) ou directement l'actif à rendement, sans échéance, comme le sUSDS ou le wstETH. En Long/Short, pas de PT : des cryptos et les actions tokenisées."
        },
        {
          "type": "p",
          "texte": "Le mode Long sur actions constitue la vraie nouveauté."
        },
        {
          "type": "st",
          "texte": "2. Choisir l'actif"
        },
        {
          "type": "p",
          "texte": "L'onglet Stocks liste 7 actions tokenisées émises par Coinbase sur Base (sa blockchain) : Tesla, Google, Nvidia, Microsoft, Apple, Amazon et Meta, sous les noms TSLAc, GOOGLc, etc. Une action tokenisée est une action représentée par un jeton sur une blockchain. Ici, tu empruntes de l'USDC contre elle sur Aave V4. Le levier maximum va de 2,6x (Tesla, Meta) à 4,2x (Microsoft) : il dépend du seuil de liquidation qu'Aave fixe pour chaque action (on y revient à l'étape 4)."
        },
        {
          "type": "image",
          "src": "/numeros/9/02-pendleloop-actions-liste.png",
          "legende": "Les 7 actions disponibles en long, avec leur levier maximum et le coût de détention à 2x (ici, une rémunération : « Earn 8,88 %/yr »). Relevé du 3 novembre 2026."
        },
        {
          "type": "st",
          "texte": "3. Choisir le levier"
        },
        {
          "type": "p",
          "texte": "Le levier est le rapport entre la taille de ta position et ta mise. Tu déposes 100 $ d'USDC et tu choisis 2x : PendleLoop emprunte 100 $ d'USDC et t'achète 200 $ de TSLAc (100 × 2), placés en garantie. Si Tesla monte de 10 %, ta position vaut 220 $, tu dois toujours 100 $ : il te reste 120 $, soit +20 %. Si elle baisse de 10 %, il te reste 80 $, soit −20 %."
        },
        {
          "type": "st",
          "texte": "4. Lire le prix de liquidation"
        },
        {
          "type": "p",
          "texte": "Chaque marché a un seuil de sécurité, le LLTV."
        },
        {
          "type": "def",
          "terme": "LLTV (seuil de liquidation)",
          "slug": "ltv",
          "texte": "La part maximale de la valeur de ta garantie que ta dette peut atteindre. Au-delà, la plateforme vend ta garantie pour rembourser le prêteur : c'est la liquidation. Pour TSLAc, le LLTV est de 65 %."
        },
        {
          "type": "p",
          "texte": "Dans notre exemple à 2x, tu dois 100 $. Tu es liquidé quand 65 % de ta garantie ne couvre plus ces 100 $, soit quand tes 200 $ de TSLAc tombent à environ 154 $ (100 ÷ 0,65) : une baisse d'environ 23 %. Avec Tesla à environ 407 $ le 3 novembre, l'écran affiche un prix de liquidation d'environ 313 $."
        },
        {
          "type": "image",
          "src": "/numeros/9/03-pendleloop-tslac-liquidation.png",
          "legende": "L'écran de position TSLAc à 2x : prix de liquidation 312,91 $ pour un cours de 406,78 $. Le « Health Factor » affiché (23,08 %) correspond à cet écart de 23 %. En haut, « Closes Fri 22:00 » : l'heure à laquelle le prix arrête de bouger pour le week-end."
        },
        {
          "type": "p",
          "texte": "Plus tu pousses le curseur, plus cette marge fond :"
        },
        {
          "type": "liste",
          "items": [
            "à 1,5x : liquidation après une baisse d'environ 49 % ;",
            "à 2x : environ 23 % ;",
            "à 2,6x (le maximum) : environ 5 % (vers 385 $)."
          ]
        },
        {
          "type": "st",
          "texte": "5. Confirmer"
        },
        {
          "type": "p",
          "texte": "Le dépôt, l'emprunt et le rachat partent en une seule transaction. Les frais de PendleLoop sont offerts jusqu'au 31 décembre (hors looping de PT)."
        }
      ],
      "rendement": "",
      "rendementCorps": [
        {
          "type": "st",
          "texte": "Loop to Earn : un écart de taux, multiplié"
        },
        {
          "type": "p",
          "texte": "Ton actif rapporte un rendement, l'emprunt coûte un intérêt, et le levier amplifie l'écart. Exemple en chiffres ronds : un dollar à rendement qui rapporte 10 %, de l'USDC emprunté à 6 %, un levier de 3x. Avec 100 $, tu détiens 300 $ et tu dois 200 $ :"
        },
        {
          "type": "liste",
          "items": [
            "tu touches 30 $ de rendement (300 × 10 %) ;",
            "tu paies 12 $ d'intérêts (200 × 6 %) ;",
            "il te reste 18 $, soit 18 % par an, au lieu de 10 % sans boucle."
          ]
        },
        {
          "type": "p",
          "texte": "Si le taux d'emprunt monte à 12 %, il ne te reste plus que 6 $ (30 − 24) : moins que sans levier. C'est pour ça que Pendle désigne le taux d'emprunt comme le chiffre à surveiller. Boucler un PT fige le rendement de ta garantie, mais pas le coût de ta dette, qui reste variable."
        },
        {
          "type": "st",
          "texte": "Long sur actions : pas de rendement, un pari sur le prix"
        },
        {
          "type": "p",
          "texte": "Une action tokenisée rapporte au mieux son dividende (Tesla n'en verse pas, et il reste faible pour ces valeurs), alors que l'USDC emprunté coûte un intérêt : environ 5 % par an sur Aave. Normalement, tenir la position te coûte donc de l'argent chaque année. Ton gain vient uniquement de la hausse de l'action."
        },
        {
          "type": "p",
          "texte": "Le 4 novembre, c'est l'inverse : l'interface affiche, à 2x, « Earn 8,68 %/an ». Tu es payé pour tenir la position, grâce à des récompenses :"
        },
        {
          "type": "liste",
          "items": [
            "2,97 % de récompenses sur ta garantie, comptées deux fois puisqu'à 2x ta garantie vaut deux fois ta mise (2 × 2,97 = 5,94 %) ;",
            "côté dette, l'USDC coûte 5,02 % par an, mais quatre campagnes de récompenses en reversent 7,76 % : il te reste +2,74 % ;",
            "au total, 5,94 + 2,74 = 8,68 % par an sur ta mise."
          ]
        },
        {
          "type": "p",
          "texte": "Ces récompenses ont toutes une date de fin, et elles tombent dans les jours qui viennent. À taux d'emprunt inchangé, ta position à 2x :"
        },
        {
          "type": "liste",
          "items": [
            "jusqu'au 5 novembre : te rapporte 8,68 % par an ;",
            "après le 5 novembre (fin des récompenses sur la garantie) : environ +1 % ;",
            "après le 6 novembre (fin du bonus de Pendle) : te coûte environ 2 % par an ;",
            "après le 12 novembre : te coûte le taux d'emprunt plein, environ 5 % par an."
          ]
        }
      ],
      "risqueNiveau": "élevé",
      "risqueSens": "eleve",
      "risques": "Élevé pour le Long sur actions, parce que tu cumules le levier et un prix qui peut baisser. Le risque est moyen pour Loop to Earn : la liquidation demande que ta garantie décroche par rapport à ta dette (le sUSDS par rapport au dollar, le wstETH par rapport à l'ETH), ce qui n'est pas censé arriver. Avec un PT, c'est un peu différent : si les taux montent avant l'échéance, son prix baisse par rapport à ta dette, et à fort levier ça peut suffire à te faire liquider. Dans tous les cas, un taux d'emprunt qui grimpe peut rendre la boucle perdante.",
      "risquesCorps": [
        {
          "type": "p",
          "texte": "Le risque principal du Long sur actions, c'est Pendle lui-même qui l'affiche, dans un panneau consacré à l'oracle."
        },
        {
          "type": "image",
          "src": "/numeros/9/04-pendleloop-risque-oracle.png",
          "legende": "Le panneau de risque de l'oracle pour TSLAc, affiché par Pendle : note globale « Medium », et la ligne « Price Updates » marquée « Requires Attention »."
        },
        {
          "type": "st",
          "texte": "Le week-end, le prix ne bouge plus"
        },
        {
          "type": "p",
          "texte": "L'oracle, fourni par Chainlink, suit le cours de l'action Tesla : il garde son dernier prix le week-end et les jours fériés. Si une mauvaise nouvelle tombe le samedi, Tesla peut rouvrir le lundi nettement plus bas : le prix saute d'un coup, sans passer par les niveaux intermédiaires."
        },
        {
          "type": "p",
          "texte": "Exemple à 2,6x : ta marge n'est que d'environ 5 %. Tesla termine la semaine à 406 $ et rouvre le lundi à 380 $ (environ −6 %) : tu es liquidé dès la mise à jour du prix, sans avoir pu ajouter de garantie ni fermer ta position. Pour une action comme Tesla, un écart de 5 à 6 % entre deux séances n'a rien d'exceptionnel."
        },
        {
          "type": "p",
          "texte": "S'y ajoutent :"
        },
        {
          "type": "liste",
          "items": [
            "Des règles qui peuvent changer sans préavis : un petit groupe d'administrateurs d'Aave peut modifier la source de prix et le seuil de liquidation sans délai, donc déplacer ton prix de liquidation.",
            "Une dépendance à Coinbase : TSLAc est émis par une entité de Coinbase (Coinbase Onchain SPV, à Abou Dabi) et adossé à des actions conservées chez Alpaca, un courtier américain régulé : tu dépends donc aussi de Coinbase et d'Alpaca, pas seulement d'Aave et de Pendle. Ces jetons sont réservés aux non-Américains, et leur accès depuis la France n'est pas confirmé.",
            "Une liquidité limitée : environ 590 000 $ d'USDC disponibles à l'emprunt le 4 novembre, partagés entre les 7 actions et d'autres protocoles qui empruntent sur le même marché.",
            "Des oracles qui ne suivent pas toujours le marché (surtout en Loop to Earn) : sur Morpho, beaucoup de marchés de dollars à rendement et de PT n'utilisent pas le prix de marché, mais un prix calculé par une formule, voire fixé (hardcodé). Ça t'évite d'être liquidé sur un décrochage passager. Mais si l'actif s'effondre vraiment, l'écran continue d'afficher une position saine alors qu'elle ne vaut plus grand-chose. En novembre 2025, le xUSD de Stream Finance a perdu environ les trois quarts de sa valeur alors que des marchés le comptaient encore à prix fixe, à 1 $ : des prêteurs de Morpho ont subi des pertes. Avant de boucler, regarde quel oracle utilise le marché : Pendle le résume dans l'onglet Looping Info de chaque marché.",
            "Un produit récent, lancé il y a moins de deux semaines."
          ]
        },
        {
          "type": "p",
          "texte": "Et comme pour tout protocole DeFi, le risque de hack n'est jamais à exclure."
        }
      ],
      "importance": "PendleLoop n'invente pas un nouveau produit : tout ce qu'il fait, tu pouvais le faire à la main sur Aave ou Morpho. Ce qu'il change, c'est l'accès : le levier sur des actions que tu détiens vraiment, en une transaction, depuis un wallet, sans courtier.",
      "importanceCorps": [
        {
          "type": "p",
          "texte": "PendleLoop n'est pas le seul moyen de prendre du levier sur une action on-chain : les perps d'Hyperliquid le font déjà. La différence : ici tu détiens vraiment le jeton, et tu paies un taux d'emprunt au lieu d'un funding. Pendle affirme que c'est jusqu'à 70 % moins cher sur un an de données passées, mais c'est sa propre simulation, et le funding d'un perp change vite et peut être positif comme négatif : le chiffre est à ne pas prendre à la lettre."
        },
        {
          "type": "avis",
          "texte": "",
          "items": [
            "Ce qui est durable : l'outil. Un levier sur les actions accessible en un clic est un vrai progrès. Mais le jeton a beau s'échanger le week-end, le prix qui décide de ta liquidation, lui, s'arrête le vendredi soir.",
            "Ce qui est temporaire : la rémunération. Les 8,68 % payés pour tenir un long à 2x viennent de récompenses qui s'arrêtent presque toutes d'ici au 12 novembre. Le bon calcul est celui sans récompenses : tenir une action à crédit coûte le taux d'emprunt de l'USDC.",
            "Pour l'usage : en Long sur actions, rester sur un levier bas (autour de 2x, soit environ 23 % de marge sur Tesla) et ne pas laisser une position proche du maximum ouverte le vendredi soir."
          ]
        }
      ]
    },
    "cours": [
      {
        "actif": "BTC",
        "nom": "Bitcoin",
        "prix": "~78 600 $",
        "var7j": "▼ −3,4 %",
        "sens": "down"
      },
      {
        "actif": "ETH",
        "nom": "Ether",
        "prix": "~2 330 $",
        "var7j": "▼ −1,3 %",
        "sens": "down"
      },
      {
        "actif": "SOL",
        "nom": "Solana",
        "prix": "~94 $",
        "var7j": "▼ −8,7 %",
        "sens": "down"
      },
      {
        "actif": "HYPE",
        "nom": "Hyperliquid",
        "prix": "~87 $",
        "var7j": "▲ +6,6 %",
        "sens": "up"
      },
      {
        "actif": "BNB",
        "nom": "",
        "prix": "~703 $",
        "var7j": "▼ −7,4 %",
        "sens": "down"
      }
    ],
    "cours7jLabel": "Depuis notre n°8 (7 jours)",
    "coursHeure": "12h33",
    "coursAvisCorps": [
      {
        "type": "st",
        "texte": "Ce qui a fait bouger les prix"
      },
      {
        "type": "p",
        "texte": "Toute la sélection recule, sauf l'HYPE (+6,6 %). Le SOL (−8,7 %) et le BNB (−7,4 %) baissent nettement plus que le bitcoin (−3,4 %). Deux événements ont marqué la semaine :"
      },
      {
        "type": "liste",
        "items": [
          "Dans la nuit du 29 au 30 octobre, Binance a été piraté : environ 6,3 Md$ volés, le plus gros vol crypto jamais signalé. Binance dit avoir déjà remplacé environ 95 % des fonds.",
          "Les élections de mi-mandat américaines, le 3 novembre. Pendant le dépouillement, le bitcoin est tombé vers 76 200 $, avant de remonter au-dessus de 78 000 $ ce matin."
        ]
      },
      {
        "type": "st",
        "texte": "Midterms : les démocrates reprennent le Congrès"
      },
      {
        "type": "p",
        "texte": "Selon les projections de CBS News, les démocrates ont remporté la Chambre des représentants et le Sénat. Le décompte n'est pas terminé dans plusieurs circonscriptions, mais la majorité est acquise dans les deux chambres."
      },
      {
        "type": "avis",
        "texte": "le soir de l'élection, le marché a réagi sur le moment, puis il est revenu à son niveau, une victoire des démocrates ayant été largement anticipée par le marché."
      }
    ],
    "data": {
      "titre": "Les stablecoins ont perdu 20 Md$ depuis mai",
      "texte": "296 Md$ d'encours le 4 novembre, contre 316 Md$ au record du 20 mai, selon DeFiLlama : le marché des stablecoins a perdu environ 20 Md$ (−6 %) en cinq mois. L'USDT et l'USDC font l'essentiel de la baisse.",
      "corps": [
        {
          "type": "st",
          "texte": "Moins de stablecoins là où on trade, plus là où on paie"
        },
        {
          "type": "liste",
          "items": [
            "Ethereum, le cœur de la DeFi : −19 Md$ (−12 %) depuis le 20 mai ;",
            "Tron, surtout utilisé pour envoyer des USDT et payer : +3,7 Md$ (+4 %)."
          ]
        },
        {
          "type": "st",
          "texte": "Pourquoi"
        },
        {
          "type": "liste",
          "items": [
            "Le marché crypto ralentit : bitcoin vers 78 000 $ (contre 126 000 $ au record), volumes au plus bas de l'année. Moins on trade, moins on garde de stablecoins : ils sont rendus à l'émetteur et détruits.",
            "Le piratage de Binance a accéléré le mouvement : l'USDT a perdu 3,7 Md$ en sept jours."
          ]
        },
        {
          "type": "p",
          "texte": "Ce n'est pas la première fois : en 2022-2023, l'encours était passé de 187 à 123 Md$, avant de repartir avec la reprise."
        },
        {
          "type": "avis",
          "texte": "",
          "items": [
            "C'est l'argent de la spéculation qui sort, pas la confiance dans les stablecoins : les usages de paiement, eux, continuent de grandir.",
            "Le signal à suivre : le retour des émissions de Tether et Circle plusieurs semaines d'affilée. D'ici là, la reprise du marché manque de carburant."
          ]
        },
        {
          "type": "p",
          "texte": "Sources : DeFiLlama (stablecoins.llama.fi, encours total, par émetteur et par blockchain, 4/11/2026) · Cryptopolitan (25/10)"
        }
      ]
    },
    "jeu": {
      "cta": "Une question sur ce numéro, un point qui reste flou, un sujet que tu aimerais qu'on creuse ? Réponds directement à ce mail : je lis tout, et je réponds."
    },
    "definitions": [
      {
        "terme": "Health factor (facteur de santé)",
        "def": "L'indicateur de santé d'un emprunt : il compare ta garantie, pondérée par le seuil de liquidation, à ta dette. Sous 1, ta position est liquidée. Certaines interfaces, comme Pendle, l'affichent plutôt sous forme de marge restante en % : la baisse de ta garantie qui déclencherait la liquidation. C'est le chiffre à surveiller dans tout emprunt contre garantie (voir SOUS LA LOUPE).",
        "slug": "health-factor"
      },
      {
        "terme": "Jeton permissionné",
        "def": "Un jeton sur une blockchain que seules les adresses approuvées par son émetteur peuvent recevoir et détenir, en général après vérification d'identité (KYC). L'émetteur tient la liste et peut refuser un transfert vers une autre adresse. C'est le cas de la plupart des deposit tokens (voir ON ÉCLAIRE) et des jetons de la DTCC, réservés à ses membres.",
        "slug": "jeton-permissionne"
      }
    ]
  },
  // ===== Numéro 10 (généré par drafts/build_issue.py depuis drafts/issue-10/) =====

  {
    "id": "10",
    "numero": 10,
    "vignette": "/vignettes/morpho.jpg",
    "date": "Mardi 10 novembre 2026",
    "titre": "Les wallets à connexion Google ou Apple : où sont vraiment tes clés ?",
    "excerpt": "Les wallets à connexion Google ou Apple après l'incident Keplr, Aave qui rachète Avon, les perps sur actions validés puis contestés aux États-Unis, le bitcoin natif bientôt accepté sur Aave, Morpho Midnight sous la loupe et Strategy qui rachète ses STRC.",
    "notion": {
      "titre": "Les wallets à connexion Google ou Apple : où sont vraiment tes clés ?",
      "corps": [
        {
          "type": "p",
          "texte": "Début novembre, des utilisateurs de Keplr, un wallet très utilisé dans l'écosystème Cosmos, qui se connectaient avec leur compte Google ou Apple, ont vu leurs fonds disparaître."
        },
        {
          "type": "p",
          "texte": "Ils n'avaient jamais noté de seed phrase. Ils avaient pourtant une clé privée, et c'est elle qui a fuité. Ces wallets sans phrase de récupération s'appellent des embedded wallets (wallets à connexion sociale)."
        },
        {
          "type": "def",
          "terme": "Embedded wallet (wallet à connexion sociale)",
          "slug": "embedded-wallet",
          "texte": "Wallet intégré directement dans une application, on s'y connecte avec un compte qu'on a déjà (Google, Apple, e-mail). Pas de logiciel à installer, pas de seed phrase à recopier. La clé privée est découpée en plusieurs morceaux : l'un reste sur ton appareil, un autre est géré par un fournisseur spécialisé."
        },
        {
          "type": "st",
          "texte": "Le principe : pas de seed phrase, mais une clé quand même"
        },
        {
          "type": "p",
          "texte": "Sur la blockchain, rien ne change : ton adresse est contrôlée par une clé privée, et quiconque la détient peut signer à ta place. Ce qui change, c'est la façon de garder cette clé."
        },
        {
          "type": "p",
          "texte": "Avec un wallet classique, ton appareil crée la clé et te la confie sous forme de seed phrase : une série de mots dont tu es le seul gardien. Avec un embedded wallet, la clé est découpée en plusieurs morceaux, rangés à des endroits différents. Aucun de ces morceaux ne suffit seul à signer une transaction ; il en faut un nombre minimum."
        },
        {
          "type": "st",
          "texte": "En pratique : ce qui se passe quand tu cliques « Continuer avec Google »"
        },
        {
          "type": "p",
          "texte": "Le schéma de base est le suivant :"
        },
        {
          "type": "liste",
          "items": [
            "À la création du compte, la clé est générée directement en trois parties. Deux suffisent pour signer.",
            "La première partie reste sur ton appareil (ton téléphone ou ton navigateur).",
            "La deuxième est gérée par l'infrastructure du fournisseur : elle ne t'est remise que lorsque tu prouves ton identité en te connectant à ton compte Google ou Apple.",
            "La troisième est une part de secours : un mot de passe, un fichier ou un second appareil, pour retrouver l'accès si tu perds ton téléphone.",
            "À chaque connexion, ton appareil récupère la deuxième part et l'associe à la première : tu peux signer."
          ]
        },
        {
          "type": "p",
          "texte": "Selon la technique utilisée, cette dernière étape se passe de deux façons. Soit les deux parts sont réassemblées sur ton appareil le temps de signer, et la clé complète existe alors, un instant, à un endroit. Soit chaque part participe à la signature de son côté, et la clé n'est jamais réunie : c'est ce qu'on appelle le MPC."
        },
        {
          "type": "def",
          "terme": "MPC (Multi-Party Computation)",
          "slug": "mpc",
          "texte": "Calcul multipartite : une technique qui permet à plusieurs parties de produire ensemble une signature sans jamais réunir la clé privée en un seul endroit."
        },
        {
          "type": "st",
          "texte": "En théorie, personne ne tient ta clé seul. En pratique…"
        },
        {
          "type": "p",
          "texte": "En théorie, ce découpage protège bien : un pirate qui vole ton téléphone n'a qu'une part, et le fournisseur n'en a qu'une autre. C'est pourquoi ces wallets sont présentés comme non-custodial : personne d'autre que toi n'est censé pouvoir déplacer tes fonds."
        },
        {
          "type": "p",
          "texte": "En pratique, le fournisseur ne garde pas seulement une part. Il écrit aussi le logiciel qui crée la clé et la découpe, et il fait tourner les serveurs qui délivrent sa part à chaque connexion. Si ce système a une faille, les protections du découpage peuvent tomber d'un coup, quel que soit le soin que tu mets à protéger ton compte Google."
        },
        {
          "type": "p",
          "texte": "Dit simplement : ta sécurité ne dépend plus seulement de toi, mais aussi de l'infrastructure du fournisseur."
        },
        {
          "type": "st",
          "texte": "Le cas Keplr / Web3Auth"
        },
        {
          "type": "p",
          "texte": "Ce qui est établi à ce jour :"
        },
        {
          "type": "liste",
          "items": [
            "Le 6 novembre au soir, Web3Auth, le fournisseur de ces comptes (filiale de Consensys, la société derrière MetaMask, depuis 2025), suspend ses embedded wallets.",
            "Le 7 novembre, Keplr suspend la connexion par Google et Apple après des transactions non autorisées.",
            "Le même jour, Web3Auth attribue la cause à une faille de son infrastructure ayant exposé des clés privées.",
            "Le 8 novembre, Web3Auth indique avoir lui-même déplacé les fonds des wallets encore exposés vers des adresses de récupération, avant que l'attaquant ne les atteigne : environ 5,6 M$, qu'il prépare à restituer avec Keplr. Dit simplement : le fournisseur a pu agir sur ces comptes sans leurs propriétaires, ce qui est impossible sur un wallet à seed phrase."
          ]
        },
        {
          "type": "p",
          "texte": "Ce qui ne l'est pas :"
        },
        {
          "type": "liste",
          "items": [
            "Les pertes : aucun montant volé ni nombre de comptes touchés n'a été confirmé officiellement, et aucun rapport détaillé de l'incident n'a été publié."
          ]
        },
        {
          "type": "st",
          "texte": "Embedded wallet ou wallet à seed phrase : ce qui change"
        },
        {
          "type": "tableau",
          "entetes": [
            "",
            "Wallet à seed phrase",
            "Embedded wallet"
          ],
          "lignes": [
            [
              "Qui crée la clé",
              "Ton appareil",
              "Le fournisseur et ton appareil, en plusieurs parts"
            ],
            [
              "Ce qui te donne accès",
              "Ta seed phrase, toi seul",
              "Ton compte Google ou Apple + ton appareil (ou la part de secours)"
            ],
            [
              "Si tu perds ton accès",
              "Seed phrase perdue = fonds perdus",
              "Récupération via la part de secours, si tu l'as configurée"
            ],
            [
              "De qui tu dépends",
              "De toi",
              "De toi, du fournisseur et de ses serveurs"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Dit simplement : l'embedded wallet échange le risque de perdre ta seed phrase contre le risque lié au fournisseur."
        },
        {
          "type": "p",
          "texte": "À ne pas confondre avec les smart accounts de notre numéro 7, qui changent les règles du compte, pas la garde de la clé ; les deux peuvent se combiner : un embedded wallet peut servir de signataire à un smart account."
        },
        {
          "type": "st",
          "texte": "Les bons réflexes si tu utilises un embedded wallet"
        },
        {
          "type": "liste",
          "items": [
            "Savoir qui garde ta clé. Le nom du fournisseur apparaît souvent sur l'écran de connexion ou dans la documentation de l'application (par exemple Web3Auth, devenu MetaMask Embedded Wallets, ou Privy). Si une faille est annoncée chez lui, tu sauras que tu es concerné.",
            "Exporter ta clé quand c'est possible, et la ranger comme une seed phrase. Tu retrouves ainsi tes fonds même si le fournisseur suspend son service. Si ton compte est concerné par une faille, ne garde pas cette clé : déplace tes fonds vers une nouvelle seed phrase.",
            "Pour ne plus dépendre du fournisseur, transférer tes fonds vers un wallet à seed phrase créée par toi. Exporter la clé ne suffit pas : le fournisseur en garde toujours une part.",
            "Y laisser de petites sommes. L'embedded wallet est pratique pour tester une application ou payer de petits montants."
          ]
        },
        {
          "type": "avis",
          "texte": "l'embedded wallet échange une garde par toi seul contre une garde partagée avec un fournisseur : il convient aux montants que tu acceptes d'exposer à son infrastructure, pas à ce que tu tiens à garder. L'incident Keplr ne condamne pas la technique du découpage, mais montre que sa sécurité vaut celle de l'infrastructure qui l'entoure."
        }
      ]
    },
    "actus": [
      {
        "titre": "Aave Labs rachète Avon pour proposer des prêts à taux fixe",
        "corps": [
          {
            "type": "p",
            "texte": "Le 6 novembre 2026, Aave Labs, la société qui développe Aave, a annoncé le rachat d'Avon, une jeune société spécialisée dans les prêts à taux fixe."
          },
          {
            "type": "st",
            "texte": "1. Ce qu'Aave Labs achète"
          },
          {
            "type": "p",
            "texte": "Sur Aave, le taux d'emprunt est variable : il dépend de la part de la réserve commune déjà empruntée, et peut changer d'une heure à l'autre. Avec un taux fixe, le taux et la date de remboursement sont fixés dès le départ : l'emprunteur sait ce qu'il paiera, le prêteur ce qu'il touchera."
          },
          {
            "type": "p",
            "texte": "Avon avait construit des marchés de prêt à taux fixe et à taux variable, et un carnet d'ordres sur la blockchain, où prêteurs et emprunteurs affichent le taux qu'ils acceptent. Aave Labs récupère la technologie et l'équipe."
          },
          {
            "type": "st",
            "texte": "2. Pourquoi racheter plutôt que construire"
          },
          {
            "type": "p",
            "texte": "Stani Kulechov, fondateur et patron d'Aave Labs, explique que l'équipe d'Avon a travaillé sur « certains des problèmes les plus difficiles du prêt sur la blockchain ». Selon l'annonce, il s'agit surtout de fixer le prix d'un prêt (son taux) par la rencontre entre prêteurs et emprunteurs et d'isoler le risque de chaque marché, pour qu'un défaut sur l'un ne touche pas les autres."
          },
          {
            "type": "p",
            "texte": "Ce rachat suit celui de Stable Finance, une application d'épargne en stablecoins, en octobre 2025. Les deux vont dans le même sens : Aave Labs ne se contente plus de développer un protocole, et dit vouloir apporter Aave aux institutions, aux fintechs et aux particuliers."
          },
          {
            "type": "p",
            "texte": "Côté calendrier, Aave Labs n'annonce ni date, ni forme d'intégration. Mais on sait comment Avon fonctionnait : comme une bourse, pas comme un pool. Prêteurs et emprunteurs y affichent leurs conditions (taux, montant, garantie), et le prêt s'ouvre quand deux offres se rencontrent ; ce ne sont pas un algorithme et le taux d'utilisation qui fixent le prix, comme sur Aave aujourd'hui."
          }
        ],
        "avis": "",
        "source": "Aave Labs (annonce du 06/11, aave.com/blog/avon-acquisition) · The Block (via Crypto Briefing) · PYMNTS · CoinAlertNews",
        "avisItems": [
          "Le taux fixe devient un terrain de concurrence entre les grands du prêt DeFi. En rachetant une équipe déjà formée, Aave Labs gagne du temps et montre qu'il ne veut pas laisser ce segment à d'autres, dont Morpho Midnight, présenté dans SOUS LA LOUPE.",
          "Qui y gagne : d'abord les institutions, qui ont besoin de connaître leur coût d'emprunt.",
          "Durable ou temporaire : l'avantage d'Aave Labs serait la taille de la base de dépôts d'Aave."
        ]
      },
      {
        "titre": "Les perps sur actions validés par la CFTC, mais contestés en justice",
        "corps": [
          {
            "type": "p",
            "texte": "Le 3 novembre 2026, Michael Selig, président de la CFTC, a annoncé que des contrats perpétuels sur des actions individuelles, les equity perps, peuvent désormais s'échanger sur des bourses américaines régulées. C'est une première."
          },
          {
            "type": "def",
            "terme": "Contrat perpétuel (« perp »)",
            "slug": "contrat-perpetuel",
            "texte": "Inventé en 2016 par la plateforme crypto BitMEX, c'est un contrat qui suit le prix d'un actif sans qu'on le possède, souvent avec levier. On choisit un sens : à la hausse (long) ou à la baisse (short). Contrairement à un contrat à terme classique, il n'a pas de date d'expiration, d'où « perpétuel »."
          },
          {
            "type": "p",
            "texte": "Aux États-Unis, la CFTC avait déjà autorisé en mai 2026 un premier perp, sur le bitcoin, chez Kalshi. La décision du 3 novembre étend le produit aux actions (voir notre numéro 4 pour le fonctionnement du perp)."
          },
          {
            "type": "st",
            "texte": "1. Ce que la CFTC autorise"
          },
          {
            "type": "p",
            "texte": "Aucune nouvelle loi n'a été nécessaire. Ces contrats entrent dans une catégorie créée en 2000 : les security futures, des contrats à terme sur des titres financiers, supervisés à la fois par la CFTC et par la SEC (le gendarme de la Bourse américaine). Concrètement :"
          },
          {
            "type": "liste",
            "items": [
              "seules les bourses enregistrées à la fois auprès de la CFTC et de la SEC peuvent les proposer ;",
              "le communiqué ne nomme aucune bourse et ne donne aucune date ;",
              "les règles de marge, donc le levier maximum autorisé, ne figurent pas dans le communiqué."
            ]
          },
          {
            "type": "p",
            "texte": "L'argument de Selig : permettre aux Américains d'échanger ces produits « dans le cadre protecteur de la CFTC, plutôt que d'être contraints de se tourner vers des plateformes offshore, souvent non régulées »."
          },
          {
            "type": "p",
            "texte": "La décision est contestée en justice. La Capital Markets Alliance Association, dont font partie Cboe, Citadel Securities et la Healthy Markets Association, a attaqué la CFTC devant le tribunal fédéral de New York : selon elle, ces contrats sont des security-based swaps, qui relèvent de la SEC et non de la CFTC. Le 3 novembre, la juge a refusé de les suspendre en urgence, mais a estimé que l'association avait de bonnes chances de l'emporter. La décision sur le fond de la procédure d'urgence est attendue."
          },
          {
            "type": "st",
            "texte": "2. Ce qui existe déjà côté crypto"
          },
          {
            "type": "p",
            "texte": "Des perps sur actions s'échangent déjà sur la blockchain. Sur Hyperliquid, des sociétés tierces peuvent déployer leurs propres marchés de perps (le dispositif HIP-3), et la principale, trade.xyz, propose des perps sur le S&P 500, Nvidia ou Google (voir notre numéro 7). Ces marchés ne sont pas supervisés par la CFTC."
          },
          {
            "type": "p",
            "texte": "La CFTC veut ramener ces échanges sur des bourses qu'elle supervise."
          },
          {
            "type": "p",
            "texte": "Pour un lecteur en France, rien ne change à court terme : ces bourses sont conçues pour le marché américain."
          }
        ],
        "avis": "",
        "source": "CFTC (communiqué n° 9319-26 et déclaration de Michael Selig, 03/11) · Coin Academy (04/11, d'après le Financial Times) · Ledger Insights · Cleary Gottlieb · The Block (10/11) · notre numéro 7 (HIP-3)",
        "avisItems": [
          "Qui peut y gagner : les bourses enregistrées à la fois auprès de la CFTC et de la SEC. Des acteurs comme Coinbase et Kalshi soutiennent la CFTC devant le tribunal, mais la première lecture de la juge leur est défavorable : rien n'est acquis.",
          "C'est aussi une consécration : un produit inventé par la crypto entre dans la finance régulée américaine."
        ]
      },
      {
        "titre": "Aave va accepter le bitcoin natif comme garantie, sans wrapper",
        "corps": [
          {
            "type": "p",
            "texte": "Le 9 novembre 2026, les détenteurs d'AAVE ont approuvé une proposition de Babylon Labs : accepter du bitcoin natif comme garantie sur Aave V4, grâce aux Trustless Bitcoin Vaults (TBV) de Babylon. Un dernier vote, exécuté sur la blockchain, reste nécessaire avant tout lancement, visé d'ici fin 2026 selon TokenPost."
          },
          {
            "type": "st",
            "texte": "1. Jusqu'ici, il fallait passer par un émetteur"
          },
          {
            "type": "p",
            "texte": "Le bitcoin ne circule pas sur Ethereum. Pour l'utiliser comme garantie sur Aave, il faut le confier à un émetteur, qui le conserve et crée en échange un jeton sur Ethereum : WBTC, cbBTC (Coinbase) ou tBTC (Threshold)."
          },
          {
            "type": "def",
            "terme": "Bitcoin wrappé (wrapped BTC)",
            "slug": "wrapped-btc",
            "texte": "Un jeton qui représente, sur une autre blockchain (le plus souvent Ethereum), un bitcoin conservé ailleurs, par un dépositaire ou un réseau d'opérateurs. Il vaut un bitcoin tant que l'émetteur garde la réserve et permet de la récupérer."
          },
          {
            "type": "p",
            "texte": "Ce maillon ajoute des risques par rapport au bitcoin natif : piratage du bridge ou de l'émetteur, réserves insuffisantes ou gelées."
          },
          {
            "type": "st",
            "texte": "2. Ce que change Babylon"
          },
          {
            "type": "p",
            "texte": "Avec Babylon, ton bitcoin reste sur la blockchain Bitcoin, verrouillé dans un vault (une adresse Bitcoin dont les conditions de sortie sont inscrites d'avance). Pas de BTC wrappé, pas de bridge, pas de dépositaire. Côté Ethereum, Aave le compte grâce à un jeton comptable que personne ne peut échanger ni transférer. Tu empruntes contre lui des stablecoins, comme l'USDT ou l'USDC."
          },
          {
            "type": "p",
            "texte": "Ce marché est isolé du reste d'Aave, avec ses propres plafonds : au départ, 300 BTC au plus, avec une garantie retenue à 78 % de sa valeur pour calculer ce qu'on peut emprunter, selon la proposition."
          },
          {
            "type": "st",
            "texte": "3. Le compromis"
          },
          {
            "type": "p",
            "texte": "Le risque d'émetteur disparaît, mais deux points deviennent plus complexes :"
          },
          {
            "type": "liste",
            "items": [
              "La liquidation. Sortir des bitcoins d'un vault prend plusieurs jours, selon la proposition : c'est le délai pendant lequel un retrait frauduleux peut être contesté. Pour que la liquidation reste immédiate, le liquidateur est payé tout de suite en WBTC ; des intermédiaires agréés rachètent ensuite le vault et récupèrent les bitcoins quelques jours plus tard.",
              "Deux groupes de signataires, dont Babylon et Aave Labs, peuvent mettre les vaults en pause : tes bitcoins y restent, mais bloqués. C'est un risque de centralisation : quelques signataires peuvent geler ta garantie."
            ]
          },
          {
            "type": "p",
            "texte": "Selon LlamaRisk, le gestionnaire de risque d'Aave, les premiers audits avaient relevé des failles graves, déclarées corrigées ; comme pour tout protocole neuf, le risque de bug demeure."
          }
        ],
        "avis": "Beaucoup de détenteurs de bitcoin ont confiance dans le bitcoin lui-même, mais pas dans les jetons qui le représentent sur Ethereum : ils refusaient de le confier à un émetteur, et restaient donc à l'écart de la DeFi. En leur permettant d'emprunter sans s'en séparer, Aave peut aller chercher cette nouvelle clientèle.",
        "source": "Forum de gouvernance Aave (ARFC de Babylon Labs du 14/10, avis de LlamaRisk et d'Aave Labs) · PANews (09/11) · TokenPost (10/11) · Cointelegraph (09/11)"
      }
    ],
    "protocole": {
      "nom": "Morpho Midnight",
      "slug": "morpho",
      "bref": "Morpho est le numéro 2 du prêt DeFi, derrière Aave. Il a été cofondé notamment par deux Français. Sur son protocole principal, comme sur Aave, le taux d'un prêt est variable : il bouge en permanence selon l'offre et la demande.",
      "etapes": [],
      "etapesCorps": [
        {
          "type": "p",
          "texte": "Midnight est sa version à taux fixe. Lancé sur Base (la blockchain de Coinbase) le 21 juillet 2026, puis sur Ethereum en septembre, il permet de prêter ou d'emprunter à un taux connu dès le départ, jusqu'à une date fixée à l'avance."
        },
        {
          "type": "def",
          "terme": "Taux fixe",
          "slug": "taux-fixe",
          "texte": "Un taux d'intérêt connu dès le départ, qui ne bouge plus jusqu'à la date de remboursement prévue, l'échéance. L'emprunteur sait ce qu'il paiera, le prêteur ce qu'il touchera."
        },
        {
          "type": "st",
          "texte": "1. Des offres plutôt qu'une formule"
        },
        {
          "type": "p",
          "texte": "Sur Midnight, ce sont les participants qui proposent des offres : un prêteur publie une offre (« je prête tant d'USDC, à tel taux, jusqu'à telle date »), un emprunteur aussi. Le taux naît de la rencontre entre l'offre et la demande."
        },
        {
          "type": "p",
          "texte": "Chaque offre porte sur un marché précis, défini par trois éléments qui ne changent jamais :"
        },
        {
          "type": "liste",
          "items": [
            "l'actif prêté, le plus souvent de l'USDC ;",
            "les garanties acceptées : du bitcoin, de l'ETH… ;",
            "l'échéance, en pratique le dernier vendredi d'un mois : 27 novembre, 25 décembre, 26 mars 2027…"
          ]
        },
        {
          "type": "image",
          "src": "/numeros/10/04-midnight-echeances-usdc-cbbtc.jpg",
          "legende": "Sur l'app Morpho le 10 novembre, le prêt d'USDC contre du bitcoin (cbBTC) sur Ethereum se décline en un marché par échéance : 5,48 M$ prêtés au 27 novembre, 37,23 M$ au 25 décembre, rien encore au 26 mars 2027."
        },
        {
          "type": "st",
          "texte": "2. Le taux est fixé au moment de l'échange"
        },
        {
          "type": "p",
          "texte": "Quand quelqu'un accepte une offre, le taux est verrouillé. En réalité, Midnight n'enregistre pas un taux mais un prix : prêter, c'est acheter aujourd'hui, un peu moins cher, le droit de recevoir 1 USDC à l'échéance. Tu prêtes 99 USDC, on t'en rend 100 dans trois mois : ton gain d'environ 1 % sur la période (environ 4 % par an) est connu dès le départ."
        },
        {
          "type": "p",
          "texte": "C'est le principe d'une obligation zéro-coupon : aucun intérêt en cours de route, ton gain est l'écart entre le prix payé et ce qui est remboursé. Sur l'app Morpho le 10 novembre, les prêteurs proposaient de payer 0,9948 USDC pour en recevoir 1 au 25 décembre, soit environ 4,3 % par an."
        },
        {
          "type": "p",
          "texte": "Tu ne prêtes pas à une personne en particulier : ta créance porte sur l'ensemble du marché, partagé avec tous les autres prêteurs du même marché (même actif, même garantie, même échéance), quel que soit le taux que chacun a obtenu : chacun a payé son propre prix, mais toutes les créances valent 1 USDC à l'échéance."
        },
        {
          "type": "st",
          "texte": "3. Pendant le prêt"
        },
        {
          "type": "p",
          "texte": "Comme sur Aave, l'emprunteur dépose une garantie, le collatéral, qui vaut plus que ce qu'il emprunte. Si sa valeur baisse trop, il est liquidé, même avant l'échéance : le taux est fixe, pas la valeur de la garantie. Il peut aussi rembourser à tout moment."
        },
        {
          "type": "st",
          "texte": "4. À l'échéance, l'emprunteur doit rembourser"
        },
        {
          "type": "p",
          "texte": "Il n'y a pas de prolongation automatique : passé la date, un prêt non remboursé est liquidé, même s'il est sain. Pour continuer, l'emprunteur peut reconduire son prêt sur l'échéance suivante, s'il trouve en face l'offre d'un prêteur, au taux que propose cette offre, qui n'est pas forcément celui de son premier prêt. Le prêteur récupère ses 100 USDC une fois les emprunteurs remboursés ou liquidés (voir les risques)."
        },
        {
          "type": "st",
          "texte": "5. Le prêteur peut sortir avant l'échéance"
        },
        {
          "type": "p",
          "texte": ", en revendant sa créance à quelqu'un qui veut prêter à sa place. Le risque : si les taux montent juste après ton achat, par exemple si les prêteurs exigent désormais 5 % au lieu de 4 %, personne ne rachètera ta créance à 4 % au prix que tu l'as payée. Pour qu'elle rapporte 5 % à son acheteur, il faut la lui céder moins cher : environ 98,8 au lieu de 99, et tu sors à perte. Et encore faut-il trouver un acheteur."
        }
      ],
      "rendement": "",
      "rendementCorps": [
        {
          "type": "st",
          "texte": "Le taux du moment"
        },
        {
          "type": "p",
          "texte": "Relevés sur l'app Morpho le 10 novembre, pour le marché le plus actif (prêt d'USDC contre du bitcoin, sur Ethereum), face à l'USDC sur Aave le même jour :"
        },
        {
          "type": "tableau",
          "entetes": [
            "",
            "Prêter",
            "Emprunter"
          ],
          "lignes": [
            [
              "Midnight (taux fixe)",
              "environ 4,1 % (27/11) ; aucune offre à saisir au 25/12 ce jour-là",
              "4,26 % (27/11) ; 4,27 % (25/12)"
            ],
            [
              "Aave (taux variable)",
              "3,73 %",
              "4,45 %"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Les deux taux sont proches du taux variable d'Aave. L'emprunteur paie à peu près le même prix, mais il le connaît à l'avance. Le prêteur gagne un peu plus (4,1 % contre 3,73 %), en échange d'un argent bloqué jusqu'à l'échéance, sauf revente : l'écart est mince."
        },
        {
          "type": "p",
          "texte": "Plus l'échéance est lointaine, plus emprunter coûte cher, comme pour les obligations : 5,27 % jusqu'au 26 mars 2027."
        },
        {
          "type": "image",
          "src": "/numeros/10/06-midnight-courbe-taux.jpg",
          "legende": "La courbe des taux du même marché, sur l'app Morpho le 10 novembre : 4,26 % pour emprunter à 16 jours, 4,27 % à 44 jours, 5,27 % à 135 jours. Côté prêteur, une seule échéance proposait un taux ce jour-là : 4,09 % à 16 jours."
        },
        {
          "type": "p",
          "texte": "Ce ne sont pas des moyennes : ce sont les meilleures offres disponibles ce jour-là sur ce marché précis (même garantie, même échéance). Chaque prêt se conclut au taux de l'offre acceptée, et ces taux changent à chaque nouvelle offre."
        },
        {
          "type": "st",
          "texte": "La taille"
        },
        {
          "type": "p",
          "texte": "Le 10 novembre, Midnight comptait 92 M$ de prêts en cours (DeFiLlama), dont environ les trois quarts sur une seule échéance, le 25 décembre. C'est encore peu : environ 1,6 % des prêts en cours sur Morpho Blue, le protocole à taux variable de Morpho (5,6 Md$)."
        }
      ],
      "risqueNiveau": "moyen",
      "risqueSens": "moyen",
      "risques": "Moyen pour les marchés principaux (prêter de l'USDC contre du bitcoin ou de l'ETH) : les garanties sont liquides et valent plus que les prêts, mais le produit est neuf et la sortie avant l'échéance n'est pas garantie. Les marchés sur des jetons plus confidentiels, que n'importe qui peut créer, relèvent d'un risque élevé.",
      "risquesCorps": [
        {
          "type": "liste",
          "items": [
            "Une sortie anticipée qui dépend des acheteurs. Pour sortir avant l'échéance, il faut revendre ta créance à un nouveau prêteur. Morpho l'écrit lui-même : cette sortie « dépend de la demande ». Le 10 novembre, sur le marché du 25 décembre, les offres de prêteurs couvraient environ 6 M$ au prix du marché ; au-delà, le prix proposé chutait nettement.",
            "Rembourser à la date, quoi qu'il arrive. L'emprunteur qui n'a pas ses USDC le jour J est liquidé, même avec un prêt sain.",
            "Des pertes partagées. Si la vente d'une garantie ne couvre pas la dette, la perte (la bad debt) est répartie entre tous les prêteurs du marché, au prorata. Les autres marchés ne sont pas touchés.",
            "Des contrats neufs que personne ne peut modifier. Le code a été audité à plusieurs reprises. Il est immuable : personne, pas même Morpho, ne peut changer les règles d'un marché ni mettre le protocole en pause si une faille apparaît.",
            "Une activité concentrée. Le 25 décembre, beaucoup d'emprunteurs devront rembourser ou reconduire leur prêt au même moment."
          ]
        },
        {
          "type": "image",
          "src": "/numeros/10/05-midnight-carnet-ordres-25dec.jpg",
          "legende": "Les offres du marché du 25 décembre sur l'app Morpho, le 10 novembre (un instantané). Seulement des offres de prêteurs : environ 6 M$ à 4,3 % (prix de 0,99476 USDC pour 1 USDC à l'échéance), puis quelques centaines de dollars à 6,9 % et 0,5 M$ à 17 %. Plus le taux est élevé, plus le prix est bas."
        }
      ],
      "importance": "Aux États-Unis, environ 96 % des crédits immobiliers en cours sont à taux fixe (FHFA) ; en DeFi, plus de 95 % des prêts sont à taux variable (Four Pillars). Les deux crédits ne sont pas de même nature. Pourquoi le taux fixe n'a-t-il jamais pris en DeFi ?",
      "importanceCorps": [
        {
          "type": "st",
          "texte": "Les échecs passés"
        },
        {
          "type": "p",
          "texte": "Yield Protocol a fermé fin 2023 faute de demande durable, Notional V3 a quasiment cessé son activité fin 2025, et Aave a coupé en 2023 son « taux stable », réajustable, après un bug. Pour le cabinet d'analyse Four Pillars, la cause de fond est que les emprunteurs, surtout des spéculateurs, voulaient pouvoir sortir à tout moment, et qu'un prêteur gagnait à peu près autant sur Aave sans bloquer son argent."
        },
        {
          "type": "st",
          "texte": "Ce qui change cette fois"
        },
        {
          "type": "liste",
          "items": [
            "Le prêteur ne bloque plus son argent en attendant : tant que son offre n'est pas acceptée, ses fonds peuvent continuer de rapporter le taux variable de Morpho.",
            "Un distributeur grand public : depuis le 22 septembre, Coinbase propose à ses clients d'emprunter de l'USDC contre leur bitcoin, à taux fixe et à rembourser en fin de mois ; les prêts passent par Midnight.",
            "Les concurrents bougent, en cinq jours :",
            "le 6 novembre, Aave rachète Avon (voir DANS LE FAISCEAU) ; Stani Kulechov dit que l'équipe bâtira le crédit sur Aave V4, sans calendrier ni forme précise annoncés ;",
            "le 9, Spark (l'écosystème Sky, ex-MakerDAO) annonce IRIS, une couche à taux fixe posée sur son protocole de prêt SparkLend : d'après son annonce, l'emprunteur demande une cotation et obtient un taux fixe pour une durée donnée (annonce) ;",
            "le 10, Pendle et Ethena ouvrent des échéances à 3, 6, 9 et 12 mois sur l'USDe : on achète un jeton moins cher aujourd'hui, remboursé 1 pour 1 à l'échéance. C'est le même principe zéro-coupon que Midnight, mais côté épargne seulement : on ne peut pas y emprunter (annonce)."
          ]
        },
        {
          "type": "avis",
          "texte": "Le taux fixe de Midnight coûte à peu près le prix du variable d'Aave et apporte de la certitude : entrer est désormais simple. Le vrai test, c'est de sortir. Tant que revendre sa créance avant l'échéance repose sur quelques millions de dollars d'offres par marché, c'est à nos yeux un outil pour qui peut attendre l'échéance, pas encore un placement qu'on quitte quand on veut."
        }
      ]
    },
    "cours": [
      {
        "actif": "BTC",
        "nom": "Bitcoin",
        "prix": "~73 900 $",
        "var7j": "▼ −5 %",
        "sens": "down"
      },
      {
        "actif": "ETH",
        "nom": "Ether",
        "prix": "~2 060 $",
        "var7j": "▼ −10 %",
        "sens": "down"
      },
      {
        "actif": "SOL",
        "nom": "Solana",
        "prix": "~84 $",
        "var7j": "▼ −11 %",
        "sens": "down"
      },
      {
        "actif": "HYPE",
        "nom": "Hyperliquid",
        "prix": "~73 $",
        "var7j": "▼ −15 %",
        "sens": "down"
      },
      {
        "actif": "BNB",
        "nom": "",
        "prix": "~678 $",
        "var7j": "▼ −3 %",
        "sens": "down"
      }
    ],
    "cours7jLabel": "Depuis notre n°9 (7 jours)",
    "coursHeure": "22h08",
    "coursAvisCorps": [
      {
        "type": "st",
        "texte": "Ce qui a fait bouger les prix"
      },
      {
        "type": "p",
        "texte": "Semaine rouge pour toute la sélection. Le bitcoin est passé sous les 75 000 $ ce week-end, jusqu'à 73 500 $ environ, son plus bas depuis le 21 août, puis vers 72 800 $ le 10 novembre. Les autres cryptos ont baissé plus fort, jusqu'à −15 % pour l'HYPE. Trois mouvements se sont additionnés :"
      },
      {
        "type": "liste",
        "items": [
          "Des sorties des ETF bitcoin américains : environ 1,3 Md$ retirés du 2 au 6 novembre, dont 1,2 Md$ sur le seul fonds de BlackRock (IBIT), leur pire semaine depuis juin.",
          "Une vague de liquidations : plus d'1 Md$ de positions à levier fermées de force le 9 novembre, dont 90 % de paris à la hausse. Chaque vente forcée fait baisser le prix, qui déclenche la liquidation suivante.",
          "L'inflation américaine d'octobre, publiée le 10 novembre, plus forte que prévu : +0,4 % sur un mois, contre +0,3 % attendu. Les marchés parient désormais sur une hausse des taux de la Fed en décembre, ce qui pèse sur les actifs risqués."
        ]
      },
      {
        "type": "avis",
        "texte": "Les acheteurs d'ETF se retirent au moment où une hausse des taux redevient probable, et le levier transforme chaque recul en cascade de liquidations. Tant que les flux des ETF restent négatifs, le marché manque d'acheteurs pour absorber ces ventes forcées."
      }
    ],
    "data": {
      "titre": "Strategy rachète plus de STRC qu'elle n'achète de bitcoin",
      "texte": "Strategy (ex-MicroStrategy) est la société cotée qui détient le plus de bitcoins : environ 850 000. Pour en acheter, elle vend notamment du STRC, une action privilégiée qui verse un dividende mensuel : chaque STRC vendu 100 $, ce sont 100 $ pour acheter du bitcoin. Or du 26 octobre au 8 novembre, elle a fait l'inverse : 397 M$ de STRC rachetés, contre 147 M$ de bitcoin achetés, selon ses déclarations à la SEC.",
      "corps": [
        {
          "type": "st",
          "texte": "Pourquoi racheter plutôt qu'acheter du bitcoin"
        },
        {
          "type": "liste",
          "items": [
            "Le STRC vise un cours de 100 $ : Strategy ajuste son dividende chaque mois pour l'y maintenir (12 % par an en novembre).",
            "Il cotait sous les 100 $ depuis mai, et Strategy n'en émet pas sous ce prix, selon la presse. Plus de nouveau STRC à vendre, donc moins d'argent pour le bitcoin.",
            "Racheter sous 100 $ soutient le cours : Strategy a payé en moyenne 99,5 à 99,8 $ par action. Le STRC a touché les 100 $ le 4 novembre, une première depuis mai, sans encore s'y tenir.",
            "Pour payer ces rachats, Strategy vend de nouvelles actions ordinaires (cotées sous le code MSTR) et puise dans sa trésorerie en dollars."
          ]
        },
        {
          "type": "avis",
          "texte": "sur l'argent levé en vendant des actions MSTR ces deux semaines, à peine un tiers est allé au bitcoin. Strategy dilue d'abord ses actionnaires pour défendre son action privilégiée. Tant que le STRC ne tient pas seul ses 100 $, le premier acheteur de bitcoin coté achète à un rythme réduit : 1 847 BTC en deux semaines."
        },
        {
          "type": "p",
          "texte": "Sources : Strategy, formulaires 8-K du 2/11 et du 9/11/2026 (SEC EDGAR) · strategy.com/strc · Bitcoin Magazine et CryptoTimes (4-5/11)"
        }
      ]
    },
    "jeu": {
      "cta": "Tu emprunterais à taux fixe sur Midnight, ou tu préfères la souplesse du taux variable d'Aave ? Réponds directement à ce mail : je lis tout, et je réponds.",
      "question": "Pour emprunter, tu choisirais…",
      "a": "le taux fixe (je sais ce que je paierai)",
      "b": "le taux variable (je peux rembourser quand je veux)"
    },
    "definitions": [
      {
        "terme": "Action privilégiée perpétuelle",
        "def": "Une action sans date de remboursement qui verse un dividende prioritaire, fixe ou ajustable selon les titres (celui du STRC est revu chaque mois), payé avant celui des actions ordinaires, mais qui ne donne en général pas de droit de vote. Strategy en a fait son principal outil pour financer ses achats de bitcoin (voir ÇA BRILLE).",
        "slug": "action-privilegiee-perpetuelle"
      },
      {
        "terme": "Multisig",
        "def": "Un portefeuille ou un contrat qui ne peut agir qu'avec la signature de plusieurs personnes, par exemple 3 sur 5. Il évite qu'une seule clé volée suffise, mais concentre le pouvoir sur un petit groupe de signataires (voir l'actu Babylon dans DANS LE FAISCEAU).",
        "slug": "multisig"
      }
    ]
  },
  // ===== Numéro 11 (généré par drafts/build_issue.py depuis drafts/issue-11/) =====

  {
    "id": "11",
    "numero": 11,
    "vignette": "/vignettes/stablechains.jpg",
    "date": "Lundi 16 novembre 2026",
    "titre": "Les blockchains de stablecoins : qui innove vraiment, et pourquoi les émetteurs en veulent une ?",
    "excerpt": "Les blockchains de stablecoins (Tron, Plasma, Stable, Arc, Tempo) : ce que coûte un envoi, qui innove vraiment, et ce que cherchent Tether, Circle et Stripe ; la Louisiane contre la CFTC sur les marchés de prédiction ; le Kazakhstan émet des titres tokenisés sur Solana ; les actions et l'or tokenisés perdent leurs utilisateurs actifs.",
    "notion": {
      "titre": "Les blockchains de stablecoins : qui innove vraiment ?",
      "corps": [
        {
          "type": "p",
          "texte": "Tron est le rail historique de l'USDT : un tiers de tous les stablecoins en circulation, soit 93,2 Md$, y vit. Depuis septembre 2025, quatre blockchains conçues spécialement pour les stablecoins, qu'on appelle des stablechains, sont arrivées : Plasma et Stable (dans l'orbite de Tether), Arc (Circle) et Tempo (Stripe et Paradigm). À elles quatre, elles hébergent environ 4 Md$."
        },
        {
          "type": "p",
          "texte": "Trois questions : combien coûte un envoi sur ces chaînes, qu'apportent-elles vraiment de neuf, et pourquoi des émetteurs de stablecoins se donnent-ils la peine d'en construire une ?"
        },
        {
          "type": "st",
          "texte": "Ce que coûte un envoi"
        },
        {
          "type": "p",
          "texte": "Sur Tron, un transfert d'USDT ne se paie pas directement en TRX, le jeton de la chaîne, mais en énergie."
        },
        {
          "type": "def",
          "terme": "Énergie (Tron)",
          "slug": "energie-tron",
          "texte": "Ressource consommée par les smart contracts sur Tron, dont les transferts d'USDT. On l'obtient en stakant des TRX ou en la louant à ceux qui en ont staké, qui touchent alors le loyer. Si ton wallet n'en a pas, le réseau brûle des TRX à la place : ils sont détruits et ne vont à personne."
        },
        {
          "type": "p",
          "texte": "Combien coûte un envoi d'USDT sur Tron, au cours du 16 novembre :"
        },
        {
          "type": "liste",
          "items": [
            "Sans énergie : environ 2,07 $, et environ 4,1 $ vers une adresse qui n'a jamais reçu d'USDT.",
            "Avec de l'énergie louée : environ 0,4 à 1 $ selon le loueur. C'est ainsi, avec de l'énergie louée ou stakée, que sont payés la plupart des envois.",
            "Avec ses propres TRX stakés : presque rien par envoi, mais du capital immobilisé."
          ]
        },
        {
          "type": "p",
          "texte": "Le même jour, un envoi d'USDT sur Ethereum coûtait entre 0,01 et 0,30 $, 0,10 $ en médiane. La réputation de Tron, « la chaîne pas chère pour l'USDT », date des années où Ethereum coûtait plusieurs dollars par envoi : aujourd'hui, sauf à staker ses propres TRX, Tron est plus cher qu'Ethereum."
        },
        {
          "type": "p",
          "texte": "Face à lui, les stablechains, avec trois blockchains généralistes pour repère :"
        },
        {
          "type": "image",
          "src": "/numeros/11/cout-envoi.png",
          "legende": "Coût d'un envoi de stablecoin par blockchain, relevé le 16 novembre 2026. Sur Ethereum, il varie avec l'encombrement du réseau."
        },
        {
          "type": "p",
          "texte": "Plasma, Tempo et Arc se paient en fractions de centime, mais Solana et Base aussi. Le prix bas n'est donc pas une nouveauté des stablechains. Ce qui change, c'est la commodité (envoyer un stablecoin sans détenir un second jeton) et surtout l'émetteur qui est derrière chaque chaîne."
        },
        {
          "type": "p",
          "texte": "Reste que l'écart de prix n'a pas vidé Tron de son activité. L'USDT y circule depuis des années, surtout dans les pays émergents et entre plateformes d'échange ; les plateformes, les services de paiement et les contreparties l'utilisent, et les gros utilisateurs y paient peu grâce à l'énergie."
        },
        {
          "type": "st",
          "texte": "Qui apporte vraiment du neuf ?"
        },
        {
          "type": "tableau",
          "entetes": [
            "Chaîne",
            "Qui est derrière",
            "Stablecoins hébergés (16/11)",
            "Leur particularité"
          ],
          "lignes": [
            [
              "Plasma",
              "Écosystème Tether (Bitfinex), Founders Fund",
              "1,62 Md$",
              "• Frais quasi nuls, en XPL\n• Envois d'USDT gratuits annoncés, mais seulement depuis certaines applications"
            ],
            [
              "Stable",
              "Écosystème Tether",
              "0,03 Md$",
              "L'USDT0 paie lui-même les frais : pas de second jeton à détenir"
            ],
            [
              "Arc",
              "Circle",
              "1,53 Md$",
              "• Frais en USDC\n• Validateurs choisis parmi des institutions régulées"
            ],
            [
              "Tempo",
              "Stripe et Paradigm",
              "0,80 Md$",
              "• Aucun jeton à acheter\n• Frais de transaction payables avec le stablecoin de n'importe quel émetteur"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Plasma, lancée en septembre 2025, annonce des envois d'USDT gratuits. En pratique, ils sont gratuits pour toi seulement si l'application que tu utilises passe par le relais de Plasma, un paymaster qui paie les frais à ta place. Depuis un wallet ordinaire, c'est toi qui paies, en XPL, son jeton : des montants minuscules, mais il faut en détenir. Dans les deux cas, la chaîne encaisse bien des frais : la gratuité veut dire que quelqu'un d'autre les paie. À terme, Plasma prévoit aussi de laisser payer tous les autres frais directement en USDT, sans passer par le XPL."
        },
        {
          "type": "def",
          "terme": "Paymaster",
          "slug": "paymaster",
          "texte": "Smart contract qui paie le gas d'une transaction à la place de l'utilisateur. Il est financé par le protocole ou par une application, ou se rembourse dans un autre jeton."
        },
        {
          "type": "p",
          "texte": "Sur Tron, on peut déjà envoyer de l'USDT sans détenir de TRX grâce au service GasFree, mais il prélève 1,5 USDT par envoi (tarif en vigueur depuis mai 2026). Plasma et Stable n'inventent donc pas la commodité : ils la rendent quasi gratuite et l'intègrent à la chaîne, au lieu d'en faire un service payant ajouté par-dessus."
        },
        {
          "type": "p",
          "texte": "Plasma a atteint environ 6 Md$ de stablecoins à son lancement, attirés par des récompenses en XPL ; il en reste 1,61 Md$, le capital venu pour les récompenses étant sans doute reparti avec leur baisse."
        },
        {
          "type": "p",
          "texte": "Stable fait la même proposition, avec des frais payés en USDT0 (la version de l'USDT émise par Tether pour circuler entre blockchains). Un envoi y coûte environ 0,00002 $, et n'est gratuit que si une application prend les frais à sa charge. Surtout, la chaîne tourne presque à vide : quelques dizaines de millions de dollars y sont placés dans des vaults et des marchés de prêt (Morpho), mais ils ne circulent pas. Ses blocs sont remplis à 0,03 %, et les 200 derniers ne contenaient aucun envoi d'utilisateur."
        },
        {
          "type": "p",
          "texte": "Arc, lancée par Circle en septembre 2026, est pensée pour les institutions : frais en USDC, transaction définitive annoncée en moins d'une seconde, service de change entre stablecoins (StableFX). Ses validateurs sont choisis parmi des institutions régulées."
        },
        {
          "type": "def",
          "terme": "Proof of Authority (validateurs permissionnés)",
          "slug": "proof-of-authority",
          "texte": "Mode de fonctionnement où les blocs sont validés par une liste fermée d'acteurs identifiés et choisis à l'avance, au lieu de validateurs qui entrent librement en mettant des jetons en jeu."
        },
        {
          "type": "p",
          "texte": "Le but est de rassurer des institutions régulées, qui savent qui valide leurs transactions. La contrepartie : une liste fermée peut aussi décider de bloquer des transactions."
        },
        {
          "type": "p",
          "texte": "Tempo, lancée en mars 2026, n'a pas de jeton natif : on paie les frais avec n'importe quel stablecoin en dollars, converti automatiquement en coulisse. Ses validateurs sont, eux aussi, une liste fermée de partenaires choisis (Stripe, Visa, Zodia Custody, filiale de Standard Chartered, MoneyGram) : sur ce point, Tempo ressemble à Arc."
        },
        {
          "type": "p",
          "texte": "La différence est ailleurs : là où Arc fait payer en USDC et Stable en USDT0, Tempo ne favorise aucun émetteur. Stripe a pourtant son propre stablecoin, l'OUSD, mais il ne lie pas sa chaîne à lui : l'OUSD circule aussi sur Ethereum, Solana et Base, et Tempo accepte les stablecoins de tous les émetteurs."
        },
        {
          "type": "st",
          "texte": "Notre lecture : pourquoi chaque émetteur veut sa chaîne"
        },
        {
          "type": "p",
          "texte": "Un émetteur gagne sa vie sur les intérêts de ses réserves : tu lui donnes 100 $, il te remet 100 USDT ou 100 USDC, et il place tes 100 $ en bons du Trésor. Les intérêts sont pour lui ; toi, tu ne touches rien. Tether en a tiré environ 5,96 Md$ de revenus sur douze mois, d'après DeFiLlama."
        },
        {
          "type": "p",
          "texte": "Pour que son stablecoin soit utilisé, un émetteur peut aussi partager ces intérêts avec les plateformes qui le distribuent. Prenons Circle et Coinbase. Si tu gardes 1 000 USDC sur Coinbase :"
        },
        {
          "type": "liste",
          "items": [
            "Circle place 1 000 $ en bons du Trésor, qui lui rapportent environ 35 $ par an au taux actuel.",
            "Selon l'accord publié lors de l'entrée en Bourse de Circle, en 2025, Coinbase récupère la totalité de ces intérêts tant que tes USDC restent chez lui, et la moitié de ceux des USDC détenus ailleurs.",
            "Coinbase en reverse une partie à ses clients sous forme de récompenses : c'est ce qui l'incite à pousser l'USDC plutôt qu'un autre stablecoin."
          ]
        },
        {
          "type": "p",
          "texte": "Les frais de transfert, eux, reviennent à la chaîne, pas à l'émetteur : ces projets visent donc autre chose que les frais."
        },
        {
          "type": "liste",
          "items": [
            "Tether défend l'usage de l'USDT. Chaque envoi sur Tron profite à l'écosystème Tron (TRX brûlés ou énergie louée), pas à Tether. Plasma et Stable sont une tentative de reprendre la route sur laquelle roule son produit. Pour l'instant, la migration n'a pas eu lieu : Plasma et Stable réunis hébergent 1,65 Md$ de stablecoins, quand Tron garde environ la moitié de tous les USDT (92 Md$ sur 175).",
            "Circle cherche des revenus qui ne dépendent pas des taux. Ses revenus de réserves (658 M$ au troisième trimestre 2026) baissent quand la Fed baisse ses taux, et il en reverse une grosse part : 412 M$ de coûts de distribution, de transaction et autres au T3, l'équivalent de près des deux tiers, surtout à Coinbase, selon un contrat qui s'applique quelle que soit la chaîne. Arc ne réduit donc pas cette facture. Il ouvre à Circle d'autres recettes : la prévente de son jeton (182 M$, ponctuelle), des services comme StableFX, et une place directe auprès des institutions et des paiements branchés sur sa chaîne.",
            "Stripe rend la rente pour gagner sur les paiements. Stripe n'est pas d'abord un émetteur mais un service de paiement : il prélève une commission sur chaque paiement qu'il traite pour un commerçant, par exemple 1,5 % du montant pour un paiement en stablecoin (contre 2,9 % + 0,30 $ pour une carte aux États-Unis). Sa filiale Bridge émet bien un stablecoin, l'Open USD (OUSD), mais celui-ci reverse la totalité des revenus des réserves, moins de petits frais de gestion, aux entreprises qui le distribuent (plus de 200 aujourd'hui). Stripe renonce à la rente pour attirer les entreprises sur ses services, là où il touche ses commissions, comme un supermarché qui vend le lait à prix coûtant pour remplir les caddies."
          ]
        },
        {
          "type": "avis",
          "texte": "le prix d'un envoi ne départage plus grand-chose : quelques centimes sur Ethereum, une fraction de centime sur les autres, et seul Tron coûte encore 0,4 à 2 $ à qui ne stake pas ses TRX. Ce qui compte, c'est ce que chaque promoteur attend de sa chaîne. Tether et Circle gagnent sur les réserves de leur stablecoin : leur chaîne sert d'abord à faire circuler le leur, l'USDT pour Plasma et Stable, l'USDC pour Arc. Stripe gagne sa commission sur le paiement, quel que soit le stablecoin utilisé : c'est pourquoi Tempo est la seule à accepter ceux de tous les émetteurs."
        }
      ]
    },
    "actus": [
      {
        "titre": "Marchés de prédiction : la Louisiane ou la CFTC, qui fixe les règles ?",
        "corps": [
          {
            "type": "p",
            "texte": "Le 12 novembre 2026, la procureure générale de Louisiane a obtenu d'un tribunal de l'État une ordonnance temporaire contre 31 entités liées à onze groupes, dont Kalshi et Polymarket. Motif : proposer aux habitants des contrats sur le résultat d'événements (matchs, élections…) sans licence de jeu de l'État."
          },
          {
            "type": "p",
            "texte": "Le lendemain, la CFTC a répliqué en poursuivant la Louisiane pour empêcher l'application de cette ordonnance."
          },
          {
            "type": "st",
            "texte": "1. Un même contrat, deux lectures"
          },
          {
            "type": "p",
            "texte": "Pour la Louisiane, un contrat qui paie si une équipe gagne est un pari : il relève de sa loi sur le jeu. Pour la CFTC, c'est un contrat d'événement, le contrat OUI / NON des marchés de prédiction (voir notre numéro 6) : un produit dérivé, échangé sur des bourses qu'elle agrée, comme Kalshi."
          },
          {
            "type": "p",
            "texte": "La CFTC demande donc au juge de déclarer les lois de la Louisiane sur le jeu préemptées pour les marchés qu'elle régule."
          },
          {
            "type": "def",
            "terme": "Préemption fédérale",
            "slug": "preemption-federale",
            "texte": "Principe du droit américain : quand une loi fédérale encadre un domaine, elle écarte les lois des États qui la contredisent. Ici, la CFTC soutient que la loi qui lui confie les marchés de dérivés prime sur les lois des États sur le jeu."
          },
          {
            "type": "p",
            "texte": "Cette protection ne vaudrait que pour les marchés agréés par la CFTC : une plateforme qui n'a pas son agrément ne pourrait pas s'en prévaloir."
          },
          {
            "type": "p",
            "texte": "Polymarket illustre la frontière. Sa version pour les Américains est passée sous le contrôle de la CFTC après le rachat d'une bourse agréée, QCEX, en 2025 ; sa version internationale, en USDC sur Polygon, ne l'est pas. D'après notre compréhension du droit, seule la première serait protégée par la préemption."
          },
          {
            "type": "st",
            "texte": "2. Le régulateur passe à l'attaque"
          },
          {
            "type": "p",
            "texte": "La CFTC ne se contente plus de défendre ses bourses : selon elle, la Louisiane est le 12e État qu'elle poursuit, après l'Utah fin octobre."
          },
          {
            "type": "p",
            "texte": "Le sujet a pris un tour politique avec les élections de mi-mandat du 3 novembre : Kalshi et Polymarket brassent des milliards de dollars par semaine, alors que 23 États interdisent totalement les paris sur les élections."
          },
          {
            "type": "p",
            "texte": "Kalshi a coupé l'accès à ses utilisateurs de Louisiane."
          },
          {
            "type": "p",
            "texte": "En France, l'ANJ traite ces plateformes comme des jeux d'argent non autorisés et a fait bloquer Polymarket en juillet 2026."
          }
        ],
        "avis": "Le fond du dossier n'est pas de savoir si c'est un pari, mais qui fixe les règles. C'est désormais un affrontement entre institutions : d'un côté la CFTC et le gouvernement fédéral, qui ont poursuivi douze États depuis avril ; de l'autre, 44 procureurs généraux d'États qui contestent par écrit sa compétence sur les paris sportifs. Deux cours d'appel fédérales ont déjà tranché en sens contraire : la Cour suprême aura sans doute le dernier mot, comme en 2018, quand elle avait laissé aux États le droit d'autoriser les paris sportifs.",
        "source": "The Block (14/11) · casino.org · Invezz (15/11) · Gambling Insider · CDC Gaming · Courthouse News (Arkansas, 12/11) · CNBC (lettre des 44 États, 28/07) · AP et Fortune (élections de mi-mandat) · notre numéro 6"
      },
      {
        "titre": "Le Kazakhstan émet de la dette tokenisée sur Solana",
        "corps": [
          {
            "type": "p",
            "texte": "Le 9 novembre 2026, la Banque nationale du Kazakhstan a émis pour 50 milliards de tenges de notes, dont une tranche de 10 milliards de tenges (≈ 22 M$) sous forme de jetons, via la plateforme d'actifs numériques de la Bourse du Kazakhstan (KASE)."
          },
          {
            "type": "def",
            "terme": "Note (de banque centrale)",
            "slug": "note-banque-centrale",
            "texte": "Un titre de dette court émis par une banque centrale : l'acheteur lui prête de l'argent pour quelques semaines ou quelques mois, et récupère sa mise plus les intérêts à l'échéance. La banque centrale s'en sert pour retirer des liquidités du système et tenir son taux directeur."
          },
          {
            "type": "st",
            "texte": "1. Ce qui a été émis"
          },
          {
            "type": "liste",
            "items": [
              "Durée : 91 jours.",
              "Rendement : 15,72 % en moyenne, juste sous le taux directeur du pays (15,75 %).",
              "Infrastructure : la blockchain Solana, et BitGo pour la garde des jetons, selon la Bourse du Kazakhstan."
            ]
          },
          {
            "type": "p",
            "texte": "Le 13 novembre, le gouverneur de la banque centrale a annoncé la suite : des obligations d'État tokenisées, émises avec le ministère des Finances, « probablement » au premier trimestre 2027."
          },
          {
            "type": "st",
            "texte": "2. Ce que la blockchain change, et ce qu'elle ne change pas"
          },
          {
            "type": "p",
            "texte": "Le 15,72 % ne doit rien à la blockchain. Un titre de la banque centrale rapporte à peu près son taux directeur, et ce taux est élevé parce qu'il compense l'inflation du pays et le risque que le tenge perde de la valeur. La preuve : la banque centrale a proposé ces notes en même temps sous forme classique et sous forme de jetons, avec les mêmes règles de prix."
          },
          {
            "type": "p",
            "texte": "Ce que la blockchain change ici, c'est l'infrastructure : la propriété des notes est inscrite sur la plateforme de la Bourse du Kazakhstan, et reprise dans le registre du dépositaire central, comme pour un titre classique. Le tout est mis à l'essai sur une tranche de 10 milliards de tenges avant les obligations d'État de 2027."
          }
        ],
        "avis": "Le signal n'est pas le taux, c'est le choix d'une blockchain publique par une banque centrale. Les essais de banques centrales se font le plus souvent sur des réseaux privés qu'elles contrôlent ; le Kazakhstan accepte de s'appuyer sur un réseau ouvert, Solana, tout en gardant le registre officiel chez son dépositaire central. À 22 M$, c'est un test : la vraie mesure viendra avec les obligations d'État de 2027.",
        "source": "CoinDesk (14/11) · Trend.az · Caspian Post · Solana Compass · Grafa · Spendnode · Coinpaprika"
      }
    ],
    "cours": [
      {
        "actif": "BTC",
        "nom": "Bitcoin",
        "prix": "~64 900 $",
        "var7j": "▼ −13,2 %",
        "sens": "down"
      },
      {
        "actif": "ETH",
        "nom": "Ether",
        "prix": "~1 820 $",
        "var7j": "▼ −14,5 %",
        "sens": "down"
      },
      {
        "actif": "SOL",
        "nom": "Solana",
        "prix": "~71 $",
        "var7j": "▼ −17,6 %",
        "sens": "down"
      },
      {
        "actif": "HYPE",
        "nom": "Hyperliquid",
        "prix": "~68 $",
        "var7j": "▼ −9,1 %",
        "sens": "down"
      },
      {
        "actif": "BNB",
        "nom": "",
        "prix": "~591 $",
        "var7j": "▼ −14,3 %",
        "sens": "down"
      }
    ],
    "cours7jLabel": "Depuis notre n°10 (7 jours)",
    "coursHeure": "21h48",
    "coursAvisCorps": [
      {
        "type": "st",
        "texte": "Ce qui a fait bouger les prix"
      },
      {
        "type": "p",
        "texte": "Deuxième semaine rouge d'affilée : le bitcoin a perdu plus de 13 % et est passé sous les 65 000 $, l'ether sous les 1 850 $. Une cause principale, et deux accélérateurs :"
      },
      {
        "type": "liste",
        "items": [
          "L'inflation d'octobre a surpris à la hausse : +0,4 % sur un mois, contre +0,3 % attendu. Elle a relancé la crainte d'une Fed plus dure à sa réunion des 8 et 9 décembre. Quand le placement sans risque rapporte plus, les actifs risqués perdent des acheteurs.",
          "Les ETF bitcoin américains ont continué de se vider : environ 1,9 Md$ retirés du 5 au 13 novembre, selon The Block (données Farside et SoSoValue).",
          "Les liquidations ont accéléré la chute : sur certaines journées, des centaines de millions de dollars de paris à la hausse sur le bitcoin ont été fermés de force. Chaque vente forcée fait baisser le prix, qui déclenche la suivante."
        ]
      },
      {
        "type": "avis",
        "texte": "la baisse ne vient pas d'un problème propre à la crypto mais du prix de l'argent. Tant que le marché craint une Fed plus dure en décembre, les acheteurs restent à l'écart. Le prochain repère est la réunion de la Fed des 8 et 9 décembre."
      }
    ],
    "data": {
      "titre": "Actions et or tokenisés : plus de détenteurs, beaucoup moins d'adresses actives",
      "texte": "Sur les trente derniers jours, selon rwa.xyz, les jetons d'actions et d'or gagnent des détenteurs mais perdent une bonne part de leurs adresses actives.",
      "corps": [
        {
          "type": "liste",
          "items": [
            "Actions tokenisées : détenteurs +7 % (4,8 millions d'adresses), adresses actives −32 %, volume stable.",
            "Or et autres matières premières tokenisés : détenteurs +2 %, adresses actives −47 %, volume divisé par deux."
          ]
        },
        {
          "type": "st",
          "texte": "Ce que disent ces deux chiffres"
        },
        {
          "type": "liste",
          "items": [
            "Détenir n'est pas utiliser : un détenteur est une adresse qui possède le jeton ; une adresse active en a fait au moins une transaction dans le mois.",
            "Pour l'or, l'activité suit l'emballement du cours, pas l'usage : on échange surtout l'or tokenisé quand le prix de l'or s'envole. Il s'est calmé depuis septembre (le PAXG, jeton adossé à de l'or, est passé d'environ 4 330 $ début septembre à environ 3 840 $ l'once), et les échanges ont été divisés par deux.",
            "Pour les actions, l'activité se concentre : autant de volume avec un tiers d'adresses actives en moins, ce qui laisse penser que moins d'acteurs, plus gros, font l'essentiel des échanges. C'est une hypothèse : les sources n'en donnent pas la cause."
          ]
        },
        {
          "type": "avis",
          "texte": "la tokenisation recrute des détenteurs, pas encore des utilisateurs. Tant que l'activité dépend du cours ou de quelques gros acteurs plutôt que de ce qu'on en fait (le prêter, le placer en garantie, l'utiliser dans une application), l'argument « un actif tokenisé devient programmable » reste surtout une promesse."
        },
        {
          "type": "p",
          "texte": "Sources : rwa.xyz (pages Stocks et Commodities, relevées le 16/11/2026, variations sur 30 jours) · DeFiLlama (cours du PAXG)"
        }
      ]
    },
    "jeu": {
      "cta": "Tu envoies déjà des stablecoins ? Sur quelle blockchain, et pourquoi celle-là ? Réponds directement à ce mail : je lis tout, et je réponds."
    },
    "definitions": [
      {
        "terme": "Stablechain",
        "def": "Une blockchain conçue d'abord pour faire circuler des stablecoins, avec des frais souvent payables en stablecoin. Plusieurs sont portées par un émetteur (Arc par Circle) ou par son écosystème (Plasma pour Tether) ; Tempo, de Stripe, accepte tous les stablecoins. Voir ON ÉCLAIRE.",
        "slug": "stablechain"
      },
      {
        "terme": "Revenus de réserves",
        "def": "Les intérêts qu'un émetteur de stablecoin touche en plaçant les dollars reçus en échange de ses jetons, surtout en bons du Trésor américain. C'est l'essentiel du modèle économique de Tether et de Circle, et ce revenu suit les taux de la Fed. En général, le détenteur n'en touche rien directement.",
        "slug": "revenus-de-reserves"
      }
    ]
  },
  // ===== Numéro 12 (généré par drafts/build_issue.py depuis drafts/issue-12/) =====

  {
    "id": "12",
    "numero": 12,
    "vignette": "/vignettes/aave-actions.jpg",
    "date": "Mardi 24 novembre 2026",
    "titre": "Emprunter contre une action tokenisée sur Aave : ce qui change par rapport à l'ETH",
    "excerpt": "Emprunter contre des actions tokenisées sur Aave V4 et le risque du week-end ; Chainflip vidé par une faille commune à ses validateurs ; Kalshi face à l'État de New York ; Strata et ses tranches senior et junior sous la loupe ; le bitcoin qui suit la Bourse tech ; Strategy qui puise dans sa réserve pour son STRC.",
    "notion": {
      "titre": "Emprunter contre une action tokenisée sur Aave",
      "corps": [
        {
          "type": "p",
          "texte": "Sur Aave V4, l'un des marchés accepte en collatéral huit actions tokenisées par Coinbase (c'est Coinbase qui émet les jetons et peut les échanger contre les vraies actions) : Apple, Amazon, Alphabet (Google), Meta, Microsoft, Nvidia, Tesla et SpaceX. Contre elles, tu ne peux emprunter qu'un actif, de l'USDC, et en petite quantité : au total, les emprunteurs de ce marché ne peuvent pas emprunter plus de 21 M$ d'USDC aux prêteurs d'Aave."
        },
        {
          "type": "p",
          "texte": "Pour rappel, le principe d'Aave : tu déposes une garantie sur le protocole, en échange de quoi tu peux emprunter un actif (par exemple de l'USDC) pour une valeur moindre. Si tu ne rembourses pas, ta garantie est vendue pour rembourser ta dette ; et si elle baisse trop, c'est la même chose : tu es liquidé. Mais presque chaque réglage change. Un terme d'abord : le collateral factor."
        },
        {
          "type": "def",
          "terme": "Collateral factor",
          "slug": "collateral-factor",
          "texte": "La part de la valeur de ta garantie que tu peux emprunter. Avec un facteur de 65 %, 1 000 $ d'actions te permettent d'emprunter au plus 650 $. Plus l'actif est jugé risqué et volatile, plus le facteur est bas."
        },
        {
          "type": "st",
          "texte": "Aave classique contre Aave actions"
        },
        {
          "type": "tableau",
          "entetes": [
            "",
            "Aave classique (ETH, Aave V3)",
            "Aave actions (V4, sur Base)"
          ],
          "lignes": [
            [
              "Prix de la garantie",
              "Bouge en continu, 7 jours sur 7",
              "• Bouge en semaine, jour et nuit\n• Figé le week-end et les jours fériés américains"
            ],
            [
              "Combien tu peux emprunter",
              "• 81 % de ta garantie\n• Liquidation à 84 %",
              "• 55 à 79 % selon l'action\n• Liquidation dès ce même seuil"
            ],
            [
              "Bonus du liquidateur",
              "5 %",
              "4,95 à 5,5 %"
            ],
            [
              "Qui revend ta garantie liquidée",
              "Le liquidateur, aussitôt, sur un DEX",
              "Le liquidateur, qui ne peut pas échanger les jetons contre les vraies actions auprès de Coinbase : il doit les revendre ou se couvrir"
            ],
            [
              "Pouvoirs de l'émetteur",
              "Aucun : l'ETH n'a pas d'émetteur",
              "Coinbase peut geler des jetons, bloquer les transferts, arrêter le prix"
            ],
            [
              "Accès",
              "Ouvert à tous",
              "• Interdit aux Américains\n• Offert publiquement seulement à Abu Dhabi\n• Statut incertain en France"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "ETH : paramètres d'Aave V3 Ethereum lus on-chain le 23/11. Actions : facteurs en vigueur au 23/11, avant la proposition de baisse."
        },
        {
          "type": "st",
          "texte": "Le prix s'arrête le week-end"
        },
        {
          "type": "p",
          "texte": "Sur Aave, le prix de ta garantie est fourni par un oracle Chainlink. Pour l'ETH, il suit un marché qui ne ferme jamais. Pour une action, il suit la Bourse américaine, avec ses séances avant l'ouverture, après la clôture et de nuit : il publie du dimanche 20 h au vendredi 20 h, heure de New York (de 2 h le lundi à 2 h le samedi à Paris, en ce moment), soit 120 heures sur les 168 d'une semaine."
        },
        {
          "type": "image",
          "src": "/numeros/12/semaine-prix.png",
          "legende": "La semaine d'une action tokenisée sur Aave : le prix bouge du dimanche 20 h au vendredi 20 h (heure de New York), soit 120 heures sur 168 ; il reste figé le week-end et les jours fériés américains."
        },
        {
          "type": "p",
          "texte": "Le reste du temps, l'oracle affiche le dernier prix du vendredi soir. Tout ce qui arrive à l'action pendant le week-end atteint ton prêt d'un seul coup, à la reprise du prix le dimanche soir."
        },
        {
          "type": "st",
          "texte": "Un seul seuil au lieu de deux"
        },
        {
          "type": "p",
          "texte": "Sur Aave V3, deux chiffres sont séparés : tu peux emprunter jusqu'à 81 % de la valeur de ton ETH, et tu n'es liquidé qu'à 84 %. Même en empruntant au maximum, tu gardes un coussin de 3 points."
        },
        {
          "type": "p",
          "texte": "Sur Aave V4, dont ce marché fait partie, le collateral factor fait les deux : c'est à la fois ta limite d'emprunt et ton seuil de liquidation. Emprunter au maximum, c'est se placer exactement sur le seuil. La marge de sécurité, c'est toi qui la fixes, en empruntant moins que le facteur."
        },
        {
          "type": "st",
          "texte": "Le risque du week-end, en chiffres"
        },
        {
          "type": "p",
          "texte": "Aave mesure la santé d'un prêt avec un seul chiffre, le health factor : la valeur de ta garantie multipliée par le collateral factor, divisée par ta dette. Au-dessus de 1, tout va bien ; sous 1, tu es liquidable."
        },
        {
          "type": "liste",
          "items": [
            "Au départ : tu déposes 1 000 $ d'actions Tesla tokenisées (ta garantie, collateral factor de 65 %) et tu empruntes 600 USDC (ta dette), un peu sous le maximum de 650 $. Health factor : 1 000 × 0,65 ÷ 600 = 1,08.",
            "Ton seuil : tu es liquidé quand ta dette dépasse 65 % de ta garantie. Tant que l'action vaut 1 000 $, ce plafond est de 650 $ ; mais ici c'est la garantie qui baisse, et ta dette de 600 $ le touche quand la garantie ne vaut plus que 923 $ (600 ÷ 0,65), soit une baisse d'environ 8 %.",
            "Vendredi, 20 h à New York : le prix se fige à 1 000 $.",
            "Pendant le week-end, une mauvaise nouvelle tombe. Sur Aave, rien ne bouge : ton health factor reste à 1,08.",
            "Dimanche soir, le prix reprend directement à 900 $ (−10 %). Health factor : 900 × 0,65 ÷ 600 = 0,975, sous 1 : tu es liquidable dès la première mise à jour.",
            "Ce que tu perds : la liquidation est partielle. D'après notre calcul, tu perds environ 15 $, le bonus du liquidateur, et tu gardes le reste."
          ]
        },
        {
          "type": "image",
          "src": "/numeros/12/weekend-tesla-nuit.png",
          "legende": "Le même exemple en image : le prix reste figé tout le week-end, puis saute sous le seuil d'un coup."
        },
        {
          "type": "p",
          "texte": "Tu aurais pu rembourser pendant le week-end, à condition de suivre l'action ailleurs (sur un perp, par exemple). Mais tu n'as jamais eu de prix intermédiaire, à 950 $ ou à 930 $, pour te signaler le danger. Avec de l'ETH, la même baisse de 10 % se serait faite par étapes, sous tes yeux, et ton health factor aurait baissé au fil des heures."
        },
        {
          "type": "st",
          "texte": "Pourquoi liquider une action est plus délicat"
        },
        {
          "type": "liste",
          "items": [
            "Le liquidateur ne peut pas rendre l'action. Sur l'ETH, il saisit ta garantie et la revend dans la seconde sur un DEX. Ici, il ne peut en pratique pas échanger les jetons contre les vraies actions auprès de Coinbase : ce rachat est réservé à des participants agréés par l'émetteur. Il doit donc revendre les jetons sur le marché, ou se couvrir avec un perp sur la même action (voir notre numéro 10) en attendant de pouvoir vendre. Son bonus reste proche de celui de l'ETH (4,95 à 5,5 % contre 5 %) : ce risque en plus est payé par une part empruntable plus basse, pas par le bonus.",
            "L'émetteur peut tout arrêter. Coinbase peut mettre un wallet sur liste noire, geler des jetons ou suspendre leurs transferts. Une suspension bloque tout sur Aave : ni dépôt, ni retrait, ni liquidation. Lors d'une division d'action, Coinbase arrête aussi le prix, et Aave gèle le marché de l'action le temps de l'opération."
          ]
        },
        {
          "type": "st",
          "texte": "Pourquoi Aave veut prêter moins cette semaine"
        },
        {
          "type": "p",
          "texte": "Le saut du dimanche soir menace aussi les prêteurs d'USDC. Si l'action reprend si bas que ta garantie ne couvre plus ta dette et le bonus du liquidateur, personne n'a intérêt à te liquider, et la perte reste au marché : c'est la bad debt (une dette que plus aucune garantie ne couvre). Le collateral factor sert à l'éviter."
        },
        {
          "type": "p",
          "texte": "Il est calculé par LlamaRisk, le cabinet qui conseille Aave sur ses risques, pour encaisser le bonus du liquidateur et un saut de prix qu'une action ne fait qu'une nuit sur dix ans. Plus l'action est volatile, plus ce calcul donne un facteur bas. Dans la version actuelle de sa méthode, le résultat est en outre plafonné à 65 %."
        },
        {
          "type": "p",
          "texte": "Le 23 novembre, LlamaRisk a proposé de baisser six des huit facteurs :"
        },
        {
          "type": "tableau",
          "entetes": [
            "Action",
            "Aujourd'hui",
            "Proposé"
          ],
          "lignes": [
            [
              "Microsoft",
              "79 %",
              "65 % (−14 points)"
            ],
            [
              "Apple",
              "78 %",
              "65 % (−13 points)"
            ],
            [
              "Alphabet",
              "76 %",
              "65 % (−11 points)"
            ],
            [
              "Amazon",
              "73 %",
              "65 % (−8 points)"
            ],
            [
              "Nvidia",
              "70 %",
              "65 % (−5 points)"
            ],
            [
              "SpaceX",
              "55 %",
              "53 % (−2 points)"
            ],
            [
              "Meta, Tesla",
              "65 %",
              "65 % (inchangé)"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Cette baisse a deux causes :"
        },
        {
          "type": "liste",
          "items": [
            "La volatilité a monté depuis début 2026 : de 27,9 % à 34,1 % par an pour l'action typique du S&P 500, de 19,4 % à 33,5 % pour Microsoft. Le facteur de Microsoft passerait ainsi de 79 % à environ 72 %.",
            "Le plafond de la méthode actuelle : il ramène ces 72 % à 65 %. Les 79 % dataient de la mise en ligne du marché, avant ce plafond, et LlamaRisk ne publie pas la raison de ce plafond."
          ]
        },
        {
          "type": "p",
          "texte": "Seules les actions les plus volatiles, comme SpaceX, passent sous le plafond ; l'action d'Anthropic, que LlamaRisk propose aussi d'ajouter et qui cote depuis le 19 novembre, serait à 45 %."
        },
        {
          "type": "p",
          "texte": "Prenons un emprunt au maximum contre Microsoft. À 79 %, il ne supportait qu'une chute d'environ 17 % en un seul saut avant que la garantie ne couvre plus la dette et le bonus maximal de 5,5 % (0,79 × 1,055 ≈ 0,83), le point où apparaît la bad debt. À 65 %, il en supporte environ 31 % (0,65 × 1,055 ≈ 0,69). Le marché encaisserait un saut presque deux fois plus grand ; en échange, 1 000 $ de Microsoft ne permettraient plus d'emprunter que 650 $, contre 790 $."
        },
        {
          "type": "p",
          "texte": "Aucune position ne serait liquidée par ce changement : un emprunt existant garde l'ancien facteur tant que tu n'y touches pas. Ces propositions sont publiées sur le forum d'Aave et ne sont pas encore votées."
        },
        {
          "type": "avis",
          "texte": "la baisse proposée cette semaine protège d'abord les prêteurs d'USDC, pas l'emprunteur. Pour lui, la vraie marge se mesure au saut que l'action peut faire d'ici au dimanche soir, pas au health factor affiché le vendredi."
        }
      ]
    },
    "actus": [
      {
        "titre": "Chainflip vidé d'environ 12,6 M$ par une faille commune à tous ses validateurs",
        "corps": [
          {
            "type": "p",
            "texte": "Le 21 novembre 2026, environ 12,6 M$ ont été volés à Chainflip, un bridge, concurrent de THORChain."
          },
          {
            "type": "st",
            "texte": "1. Un vault gardé par une centaine de validateurs"
          },
          {
            "type": "p",
            "texte": "Chainflip tient un vault, le portefeuille du protocole, sur chaque blockchain : une adresse sur Bitcoin, un contrat sur Ethereum, etc. Quand tu échanges du BTC contre de l'ETH, tu envoies tes BTC dans le vault Bitcoin, et le vault Ethereum t'envoie les ETH."
          },
          {
            "type": "p",
            "texte": "Personne ne détient la clé de ces vaults : elle est découpée en morceaux, répartis entre les validateurs du réseau (jusqu'à 150), des opérateurs qui immobilisent des jetons FLIP pour obtenir leur place. Pour sortir des fonds, il faut qu'environ 100 d'entre eux signent ensemble. Pour voler un vault, il faudrait donc en corrompre les deux tiers en même temps."
          },
          {
            "type": "def",
            "terme": "Threshold signature* (signature à seuil)",
            "slug": "threshold-signature",
            "texte": "Une signature produite à plusieurs sans que la clé privée existe jamais en entier : chaque participant détient un morceau de clé, et un nombre minimum d'entre eux (le seuil) doit coopérer pour signer. Chaque morceau reste sur la machine de son validateur : c'est donc une cible. Contrairement à un multisig, la blockchain ne voit qu'une seule signature ordinaire : elle ne sait pas combien de participants l'ont produite. C'est une application du MPC."
          },
          {
            "type": "st",
            "texte": "2. Ce qui s'est passé"
          },
          {
            "type": "p",
            "texte": "D'après le rapport publié par Chainflip le 23 novembre, un compte de validateur enregistré la veille du vol, avec la mise minimale, a servi de point d'entrée : il permettait de se connecter aux autres validateurs. Via une faille dans une bibliothèque réseau commune à tous les nœuds, l'attaquant a pris la main sur des machines de validateurs et en a extrait les morceaux de clé."
          },
          {
            "type": "p",
            "texte": "Avec assez de morceaux pour atteindre le seuil, il a fabriqué hors du réseau une signature que celui-ci n'avait jamais demandée : elle était valide. Les vaults n'avaient donc aucun moyen de refuser le retrait."
          },
          {
            "type": "p",
            "texte": "Le vault Bitcoin a été vidé, puis le vault Ethereum peu après :"
          },
          {
            "type": "liste",
            "items": [
              "133,34 BTC côté Bitcoin ;",
              "520,2 ETH, ≈ 3,25 M USDC et ≈ 758 000 USDT côté Ethereum."
            ]
          },
          {
            "type": "p",
            "texte": "Cet argent était d'abord celui des fournisseurs de liquidité, qui déposent leurs jetons dans les vaults pour servir les échanges : d'après Chainflip, la perte touche ces fournisseurs, les acteurs de l'écosystème et les détenteurs de FLIP. L'indemnisation n'est pas encore annoncée."
          },
          {
            "type": "st",
            "texte": "3. La réponse"
          },
          {
            "type": "p",
            "texte": "Chainflip a suspendu les échanges, les dépôts et les retraits, puis publié un correctif le 21 novembre, actif chez tous les validateurs le 23. Une alerte avait sonné côté Bitcoin 8 minutes après le vol, sans déclencher d'arrêt : elle n'était pas reliée à la procédure d'arrêt automatique. Le FLIP, le jeton que les validateurs immobilisent, est passé d'environ 0,48 $ à 0,31 $ le jour du vol, puis à 0,20 $ le 24 novembre."
          }
        ],
        "avis": "Le seuil protège contre des validateurs qui trichent un par un, pas contre un défaut commun à tous les nœuds. Ajouter des validateurs n'y change rien. Pour juger un bridge qui se dit décentralisé, la question utile n'est donc pas seulement « combien de signataires ? », mais « tournent-ils tous le même logiciel ? ».",
        "source": "Chainflip, rapport d'incident partie 1 (23/11, chainflip.io/blog/incident-report-vault-exploit-21-november-2026-part-1) · The Block (22/11) · FinanceFeeds · Cryptoticker"
      },
      {
        "titre": "Marchés de prédiction : Kalshi peut rester à New York, pour l'instant",
        "corps": [
          {
            "type": "p",
            "texte": "Notre numéro 11 racontait le procès de la CFTC contre la Louisiane : le régulateur fédéral y défend la préemption fédérale, le principe selon lequel sa loi sur les produits dérivés l'emporte sur les lois des États sur le jeu. Le même conflit se joue désormais à New York : Kalshi, plateforme de marchés de prédiction agréée par la CFTC, y a son siège."
          },
          {
            "type": "st",
            "texte": "1. Ce que veut l'État de New York"
          },
          {
            "type": "p",
            "texte": "La procureure générale de New York poursuit Kalshi et demande au juge de lui interdire d'opérer depuis New York, et pas seulement auprès des New-Yorkais. Elle lui reproche notamment :"
          },
          {
            "type": "liste",
            "items": [
              "d'accepter des utilisateurs de 18 à 20 ans, alors que l'âge minimum pour parier sur le sport en ligne est de 21 ans dans l'État ;",
              "de proposer des contrats sur des équipes universitaires new-yorkaises, sur lesquelles l'État interdit les paris."
            ]
          },
          {
            "type": "p",
            "texte": "Comme Kalshi est installé à New York, il affirme qu'une telle interdiction le fermerait dans tout le pays. La procureure assure que ce n'est pas son but."
          },
          {
            "type": "st",
            "texte": "2. Une semaine devant les tribunaux"
          },
          {
            "type": "p",
            "texte": "Comme en Louisiane, la CFTC est intervenue devant un juge fédéral pour bloquer l'action de l'État. Quatre décisions sont tombées en une semaine :"
          },
          {
            "type": "liste",
            "items": [
              "18 novembre : la cour d'appel fédérale du 4e circuit donne tort à Kalshi face au Maryland sur la préemption : la loi du Maryland sur le jeu peut s'appliquer.",
              "19 novembre : un juge fédéral renvoie le dossier new-yorkais devant le tribunal de l'État, faute de compétence fédérale. C'est donc un juge de l'État, et non un juge fédéral, qui tranchera.",
              "Dans la foulée : dans un autre dossier, une juge fédérale refuse la demande d'urgence de la CFTC, qui voulait bloquer la procédure de l'État.",
              "23 novembre : la Cour suprême de l'État de New York, qui est malgré son nom un tribunal de première instance, refuse l'interdiction temporaire demandée par la procureure."
            ]
          },
          {
            "type": "p",
            "texte": "Kalshi continue donc d'opérer. Ce refus ne tranche pas le fond : les deux parties reviennent devant la juge le 30 novembre sur l'accès des 18-20 ans, et une audience sur une interdiction valable pendant toute la durée du procès est prévue en janvier."
          }
        ],
        "avis": "Le conflit change d'échelle : ailleurs, Kalshi risquait de perdre les clients d'un État ; à New York, la demande telle qu'elle est écrite vise son siège. Et cette semaine, les juges fédéraux ont laissé les États décider. Tant que la Cour suprême des États-Unis ne tranche pas, c'est État par État que se dessine la carte de Kalshi.",
        "source": "CoinDesk (23/11) · Sports Betting Dime · Cointelegraph · notre numéro 11"
      }
    ],
    "cours": [
      {
        "actif": "BTC",
        "nom": "Bitcoin",
        "prix": "~60 000 $",
        "var7j": "▼ −5,8 %",
        "sens": "down"
      },
      {
        "actif": "ETH",
        "nom": "Ether",
        "prix": "~1 680 $",
        "var7j": "▼ −5,6 %",
        "sens": "down"
      },
      {
        "actif": "SOL",
        "nom": "Solana",
        "prix": "~70 $",
        "var7j": "▼ −3,7 %",
        "sens": "down"
      },
      {
        "actif": "HYPE",
        "nom": "Hyperliquid",
        "prix": "~61 $",
        "var7j": "▼ −10,4 %",
        "sens": "down"
      },
      {
        "actif": "BNB",
        "nom": "",
        "prix": "~549 $",
        "var7j": "▼ −6,2 %",
        "sens": "down"
      }
    ],
    "cours7jLabel": "Depuis notre n°11 (7 jours)",
    "coursHeure": "18h58",
    "coursAvisCorps": [
      {
        "type": "st",
        "texte": "Ce qui a fait bouger les prix"
      },
      {
        "type": "p",
        "texte": "Encore une semaine rouge : le bitcoin a perdu près de 6 % et tourne autour de 60 000 $. La semaine dernière, on pointait l'inflation et la Fed ; cette semaine, c'est la Bourse américaine qui a donné le ton."
      },
      {
        "type": "image",
        "src": "/numeros/12/btc-nasdaq.png",
        "legende": "Bitcoin et Nasdaq 100 depuis le 1er octobre (base 100)"
      },
      {
        "type": "liste",
        "items": [
          "La Bourse doute de l'IA. Le Nasdaq 100 (les cent plus grosses valeurs du Nasdaq, surtout technologiques) recule depuis début novembre sur des doutes quant à la rentabilité des dépenses dans l'IA. Le 23, il a rebondi quand Nvidia a annoncé le retour de son patron, Jensen Huang.",
          "Le bitcoin a bougé les mêmes jours. Sur les 30 dernières séances la correlation est très forte  (0,71, contre 0,46 sur un an. à 1, les deux bougeraient toujours ensemble ; à 0, aucun lien)."
        ]
      },
      {
        "type": "tableau",
        "entetes": [
          "Séance",
          "Nasdaq 100",
          "Bitcoin"
        ],
        "lignes": [
          [
            "5 novembre",
            "−6,4 %",
            "−5,5 %"
          ],
          [
            "20 novembre",
            "−5,6 %",
            "−5,0 %"
          ],
          [
            "23 novembre",
            "+6,9 %",
            "+4,0 %"
          ]
        ]
      },
      {
        "type": "liste",
        "items": [
          "Et la crypto a ajouté ses propres ventes. Au même moment, les ETF bitcoin américains se vident : 1,8 Md$ retirés du 16 au 20 novembre, dont 669 M$ le seul 20 novembre, leur pire journée du mois, et 4,7 Md$ depuis le 1er novembre. Ces ventes s'ajoutent à celles qui suivent la Bourse, d'où une baisse plus forte que celle du Nasdaq."
        ]
      },
      {
        "type": "avis",
        "texte": "en ce moment, le bitcoin & plus largement les cryptos se négocient comme des valeurs tech plus risquées. Même le rebond est venu d'une nouvelle de Nvidia. Tant que ce lien tient, le premier signal à suivre pour le bitcoin est la Bourse tech américaine."
      }
    ],
    "data": {
      "titre": "Strategy pioche dans sa réserve à dividendes pour défendre son STRC",
      "texte": "Le STRC est l'action privilégiée de Strategy, la société cotée qui détient le plus de bitcoins : il verse un dividende mensuel, 12 % par an, et Strategy cherche à maintenir son cours à 100 $ (on a détaillé le mécanisme dans notre dossier sur les DAT). Son cours baisse pourtant : Strategy le rachetait entre 99,5 et 99,9 $ en moyenne début novembre, 97 $ la semaine dernière.",
      "corps": [
        {
          "type": "liste",
          "items": [
            "Un STRC sous 100 $ coupe une source d'argent : il baisse avec le bitcoin, puisque ses dividendes sont versés par une société dont l'actif principal est du bitcoin. Or Strategy ne vend pas de STRC sur le marché primaire lorsque sa valeur est en dessous de 100 $. D'où les rachats, pour tenter de le faire remonter.",
            "Strategy dépense quatre fois plus pour racheter du STRC que pour acheter du bitcoin : sur quatre semaines, 836 M$ contre 210 M$, d'après ses déclarations à la SEC. Le taux reste de 12 % par action ; c'est le total versé qui baisse, puisqu'une action rachetée ne touche plus de dividende : d'après Strategy, 353 M$ de dividendes annuels en moins grâce à ses rachats d'actions privilégiées des derniers mois.",
            "Ces rachats sont payés surtout en nouvelles actions : la semaine dernière, 147 M$ sur 212 M$ venaient de la vente de nouvelles actions MSTR (ses actions ordinaires, cotées en Bourse), ce qui dilue ses actionnaires ; le reste, de sa trésorerie.",
            "Et maintenant, par la réserve : Strategy garde une réserve en dollars pour payer les dividendes de ses actions privilégiées et les intérêts de sa dette. Le 23 novembre, son conseil a autorisé à en transférer jusqu'à 1 Md$ vers la trésorerie qui finance les rachats : la réserve passe d'environ 4,7 à 3,73 Md$. Avant ce transfert, ses dollars couvraient environ 3,4 ans de dividendes, d'après Strategy, qui juge cette marge suffisante pour en déplacer une partie."
          ]
        },
        {
          "type": "avis",
          "texte": "racheter ses propres actions STRC sous 100 $ a du sens pour Strategy, puisque cela réduit les dividendes à verser. Mais pour soutenir ce cours, Strategy entame la réserve qui garantit justement ces dividendes, et ce soutien coûte plus cher quand le bitcoin baisse : il faut alors vendre davantage d'actions MSTR, qui baissent avec lui. La marge est large, mais elle vient de raccourcir. Le chiffre à suivre n'est plus son stock de bitcoins : c'est le nombre d'années de dividendes qu'elle garde en caisse."
        },
        {
          "type": "p",
          "texte": "Sources : Strategy, formulaires 8-K du 2, 9, 16 et 23 novembre 2026 (SEC EDGAR) · compte X de Strategy (23/11)"
        }
      ]
    },
    "jeu": {
      "cta": "Chez Strata, tu choisirais quelle tranche : la senior, qui rapporte moins mais passe après le junior en cas de perte, ou le junior, qui rapporte plus mais encaisse les pertes en premier ? Réponds directement à ce mail : je lis tout, et je réponds."
    },
    "definitions": [
      {
        "terme": "Collateral factor",
        "def": "La part de la valeur de ta garantie que tu peux emprunter sur un protocole de prêt. Avec un collateral factor de 65 %, 1 000 $ de garantie permettent d'emprunter au plus 650 $. Sur Aave V4, c'est aussi le seuil de liquidation : emprunter le maximum, c'est être liquidable à la moindre baisse. Voir ON ÉCLAIRE.",
        "slug": "collateral-factor"
      },
      {
        "terme": "Ratio de couverture",
        "def": "Dans un produit découpé en tranches, le total des dépôts divisé par les dépôts de la tranche protégée (la senior). À 125 %, la senior a 25 % de dépôts en plus derrière elle et ne perd rien tant que la perte reste sous 20 % du total. Voir SOUS LA LOUPE.",
        "slug": "ratio-de-couverture"
      }
    ],
    "protocole": {
      "nom": "Strata",
      "slug": "strata",
      "bref": "Strata découpe un placement à rendement en deux jetons : une tranche senior, moins payée mais protégée en priorité, et une tranche junior, mieux payée, qui encaisse les pertes en premier. Le protocole propose sept placements, des dollars synthétiques au crédit immobilier américain. Il est développé par Frontera Labs, qui a levé 3 M$ en décembre 2025.",
      "etapes": [],
      "etapesCorps": [
        {
          "type": "p",
          "texte": "On a présenté le principe du tranching dans notre numéro 2, avec Re : un même placement, découpé en tranches qui n'ont pas la même priorité face aux pertes. Strata applique ce découpage à des placements existants, qu'il ne gère pas lui-même."
        },
        {
          "type": "st",
          "texte": "1. Tu choisis ta tranche"
        },
        {
          "type": "p",
          "texte": "Tu déposes l'actif du marché sur l'application de Strata, par exemple de l'USDe pour le marché Ethena, Strata le place dans le produit à rendement (ici le sUSDe) et te remet un jeton : srUSDe si tu choisis la senior, jrUSDe si tu choisis le junior. Les deux tranches partagent le même pot."
        },
        {
          "type": "st",
          "texte": "2. Le rendement est partagé"
        },
        {
          "type": "p",
          "texte": "La senior cède au junior une prime : un pourcentage du rendement, environ 21 % aujourd'hui sur le marché USDe. Plus la senior pèse lourd dans le pot, plus cette prime augmente. La senior touche donc :"
        },
        {
          "type": "liste",
          "items": [
            "le rendement du placement, moins la prime ;",
            "mais jamais moins qu'un plancher : un taux minimum propre à chaque marché (pour l'USDe, ce que rapporte un prêt d'USDC ou d'USDT sur Aave). Si le placement rapporte moins que ce plancher, c'est le junior qui paie la différence, sur son propre capital. Donc la tanche junior protège d'une baisse de valeur, mais également d'une absence de rendement, puisqu'elle paiera sur son capital la tranche senior s'il y a une absence de rendement."
          ]
        },
        {
          "type": "p",
          "texte": "Exemple en chiffres ronds : un pot commun de 100 $, dont 80 $ en senior et 20 $ en junior, dans un placement qui rapporte 10 % par an, avec une prime de 20 %. Le pot commun gagne 10 $ par an (10% de 100$). La senior touchera donc 8 % (10 % moins 20 % de 10 %), soit 6,40 $ sur 80 $. Le junior garde le reste, 3,60 $ sur 20 $, soit 18 %."
        },
        {
          "type": "p",
          "texte": "Une année faible, avec le même pot : le placement ne rapporte que 2 % et le plancher est à 3 %. Le pot gagne 2 $, mais la senior doit toucher 3 % de 80 $, soit 2,40 $. Les 0,40 $ manquants sont pris sur le capital du junior, qui passe de 20 $ à 19,60 $ : il perd de l'argent alors que le placement en a gagné. Le junior ne protège donc pas seulement la senior contre les pertes (étape 3) : il lui garantit aussi un rendement minimum. Une fois le junior vidé, la senior ne touche plus que ce que rapporte le placement."
        },
        {
          "type": "st",
          "texte": "3. Les pertes suivent l'ordre inverse"
        },
        {
          "type": "p",
          "texte": "Si le placement perd de la valeur, le junior absorbe la perte en premier. La senior n'est touchée qu'une fois le junior vidé. Avec le même pot :"
        },
        {
          "type": "liste",
          "items": [
            "une perte de 15 % : les 15 $ sont pris sur la partie junior, à qui il reste 5 $. La senior n'est pas touchée ;",
            "une perte de 30 % : le junior perd ses 20 $, les 10 $ restants tombent sur la senior, qui perd 12,5 % (10 sur 80)."
          ]
        },
        {
          "type": "def",
          "terme": "Ratio de couverture",
          "slug": "ratio-de-couverture",
          "texte": "Le total des dépôts d'un marché divisé par les dépôts de la senior. Dans l'exemple, 100 $ ÷ 80 $ = 125 % : derrière les 80 $ de la senior, il y a 25 % de dépôts en plus, les 20 $ du junior. En pratique, la senior ne perd rien tant que la perte du pot ne dépasse pas ces 20 $, soit 20 % du pot. Plus la couverture est haute, plus ce coussin est épais."
        },
        {
          "type": "st",
          "texte": "4. Des garde-fous sur les sorties"
        },
        {
          "type": "p",
          "texte": "Quand la couverture baisse, Strata retient le junior ou empêche de déposer sur la senior, afin que le coussin ne disparaisse pas au moment où il sert. Les seuils et les délais de sortie de la tranche junior varient selon le marché :"
        },
        {
          "type": "liste",
          "items": [
            "mHYPER : sortie du junior immédiate au-dessus de 120 % de couverture, 7 jours entre 110 et 120 %, 21 jours en dessous ;",
            "USDat : 7 jours même au-dessus de 130 %, jusqu'à 28 jours sous 115 % ;",
            "USDe : pas de délai progressif, mais sous 105 % de couverture, les rachats du junior et les nouveaux dépôts en senior sont suspendus."
          ]
        },
        {
          "type": "p",
          "texte": "La senior sort sans délai chez Strata, mais elle reçoit l'actif du placement (du sUSDe sur le marché USDe) : pour récupérer des dollars, il faut ensuite passer par le délai de cet actif, 7 jours pour le sUSDe."
        },
        {
          "type": "st",
          "texte": "Les sept marchés"
        },
        {
          "type": "p",
          "texte": "Le même mécanisme s'applique à des placements très différents, d'après la documentation de Strata :"
        },
        {
          "type": "tableau",
          "entetes": [
            "Marché",
            "Le placement",
            "Plancher de la senior"
          ],
          "lignes": [
            [
              "Ethena USDe",
              "Dollar synthétique d'Ethena, rémunéré par des positions delta-neutres",
              "Taux de prêt USDC/USDT sur Aave"
            ],
            [
              "Neutrl NUSD",
              "Dollar synthétique de Neutrl : arbitrages de gré à gré, funding, DeFi",
              "Rendement du sUSDe"
            ],
            [
              "Midas mHYPER",
              "Stratégie sur stablecoins, sur plusieurs blockchains, gérée par Hyperithm",
              "Taux Aave + 3 points"
            ],
            [
              "Midas mM1-USD",
              "Fonds neutre au marché de M1 Capital",
              "Aucun"
            ],
            [
              "Saturn USDat",
              "Dividendes du STRC, l'action privilégiée de Strategy",
              "• 65 % du dividende du STRC\n• le junior encaisse les variations de prix"
            ],
            [
              "Hastra PRIME",
              "Lignes de crédit adossées à la valeur de logements américains, accordées par Figure",
              "Aucun"
            ],
            [
              "Plume nOPAL",
              "Créances de cartes bancaires brésiliennes (paiements en plusieurs fois)",
              "Aucun"
            ]
          ]
        },
        {
          "type": "st",
          "texte": "L'épreuve Neutrl : la protection a-t-elle joué ?"
        },
        {
          "type": "p",
          "texte": "Ce n'est pas un piratage : une partie de la stratégie derrière le NUSD a perdu de la valeur et ne pouvait plus être revendue. Le 13 août, Neutrl a suspendu les créations et les rachats de NUSD ; le 17 septembre, les rachats ont rouvert à 0,51 USDC par NUSD."
        },
        {
          "type": "p",
          "texte": "D'après Strata, le srNUSD (tranche senior) a été réglé 0,63 $ par part, contre 0,54 $ pour le sNUSD détenu en direct. Le jrNUSD (tranche junior) doit être ramené à zéro, d'après The Defiant."
        },
        {
          "type": "image",
          "src": "/numeros/12/neutrl-reglement.png",
          "legende": "Ce qu'a récupéré chaque détenteur pour 1 $ de départ, d'après Strata et Neutrl."
        },
        {
          "type": "p",
          "texte": "La senior a perdu environ 37 %, contre environ 46 % en direct : la protection a fonctionné, mais elle n'a couvert qu'une petite partie de la perte. Pour qu'une perte de l'ordre de 46 % épargne la senior, il aurait fallu un junior d'au moins 46 % du pot, soit une couverture d'au moins 185 % (100 ÷ 54). Depuis le 19 septembre, ce marché est fermé aux nouveaux dépôts en senior, d'après Yearn, qui note les protocoles avant d'y placer ses fonds."
        },
        {
          "type": "st",
          "texte": "Ce qui fait vraiment la protection : trois chiffres"
        },
        {
          "type": "liste",
          "items": [
            "La couverture du marché, qui donne l'épaisseur du coussin (voir l'encadré plus haut).",
            "Ce que le placement peut perdre dans un mauvais scénario, à comparer au coussin. Pour un dollar synthétique qui dépend de stratégies hors blockchain, Neutrl a montré que la perte peut dépasser 40 %.",
            "Le délai de sortie du junior quand la couverture baisse : plus il est long, moins le coussin peut partir juste avant une perte."
          ]
        }
      ],
      "rendement": "",
      "rendementCorps": [
        {
          "type": "p",
          "texte": "Sur le marché USDe, le plus simple à comparer, au 24 novembre d'après DeFiLlama :"
        },
        {
          "type": "liste",
          "items": [
            "le sUSDe détenu en direct rapporte environ 4,9 % par an ;",
            "la senior (srUSDe), environ 3,9 % ;",
            "le junior (jrUSDe), environ 5,9 %."
          ]
        },
        {
          "type": "p",
          "texte": "La senior cède environ un point (21 % d'un USDe à 4,9 %) ; le junior en gagne environ un. Le plancher n'intervient pas aujourd'hui : la senior touche plus que le taux d'Aave. Sur un an, d'après DeFiLlama, la senior a rapporté le plus souvent entre 2,7 et 4,1 %, le junior entre 5,6 et 11,5 %."
        },
        {
          "type": "tableau",
          "entetes": [
            "Marché",
            "Senior",
            "Junior",
            "Couverture (au 24/11)"
          ],
          "lignes": [
            [
              "Ethena USDe",
              "3,9 %",
              "5,9 %",
              "168 %"
            ],
            [
              "Saturn USDat",
              "8,1 %",
              "Varie avec le prix du STRC",
              "119 %"
            ],
            [
              "Midas mHYPER",
              "6,3 %",
              "environ 8 %",
              "106 %"
            ],
            [
              "Midas mM1-USD",
              "6,4 %",
              "9,2 %",
              "353 %"
            ],
            [
              "Hastra PRIME",
              "6,8 %",
              "7,3 %",
              "357 %"
            ],
            [
              "Plume nOPAL",
              "8,7 %",
              "11,0 %",
              "453 %"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Rendements annuels et dépôts au 24 novembre, d'après DeFiLlama ; couverture = dépôts totaux ÷ dépôts de la senior. NUSD est fermé aux dépôts senior. Junior mHYPER : moyenne sur 30 jours (le taux du jour, sur 30 000 $ de dépôts, n'est pas représentatif)."
        },
        {
          "type": "p",
          "texte": "Le marché où la senior détient le plus d'argent, USDat (environ 4,3 M$), est aussi l'un des moins couverts : son coussin absorbe une perte d'environ 16 % du pot. La prime dépend du seul poids de la senior, pas de ce que le placement peut perdre : sur PRIME, du crédit immobilier hors blockchain, le junior ne touche qu'environ un demi-point de plus que la senior."
        }
      ],
      "risqueNiveau": "moyen",
      "risqueSens": "moyen",
      "risques": "Le risque dépend d'abord du marché, pour deux raisons : le placement de départ (ce que fait le jeton de ton argent, et ce qu'il peut perdre) et la couverture (l'épaisseur du coussin). On le note ici sur la senior du marché USDe.",
      "risquesCorps": [
        {
          "type": "p",
          "texte": "🟡 Moyen pour la senior du marché USDe : son coussin absorbe une perte d'environ 40 % du pot. 🔴 Élevé pour les juniors, qui peuvent perdre tout leur capital (c'est leur rôle), et pour les marchés adossés à des placements risqués."
        },
        {
          "type": "liste",
          "items": [
            "Le placement de départ. Strata n'en gère aucun : chaque marché ajoute les risques de son émetteur, dont des stratégies et des crédits hors blockchain qu'on ne peut pas vérifier soi-même.",
            "Un coussin qui peut fondre. Il s'use quand des juniors partent, mais aussi quand le placement rapporte moins que le plancher, puisque le junior paie alors la différence sur son capital.",
            "Des marchés petits. Quelques millions de dollars par marché, parfois moins : un gros retrait suffit à déplacer la couverture et les rendements.",
            "Les contrats et l'équipe. Les contrats de Strata ont été audités plusieurs fois ; d'après Yearn, aucun audit public ne couvre les marchés Neutrl, Midas, Saturn et Hastra. L'équipe garde la main sur les réglages, délais de sortie compris, avec un préavis d'un à deux jours, et peut tout mettre en pause sans délai."
          ]
        }
      ],
      "badges": [
        {
          "label": "senior USDe",
          "niveau": "moyen",
          "sens": "moyen"
        },
        {
          "label": "juniors, autres marchés",
          "niveau": "élevé",
          "sens": "eleve"
        }
      ],
      "importance": "Strata a compté 276 M$ de dépôts en mars, d'après DeFiLlama ; il en reste 13,3 M$. Avec si peu d'argent en jeu, la couverture et les rendements de chaque marché peuvent bouger vite.",
      "importanceCorps": [
        {
          "type": "image",
          "src": "/numeros/12/strata-tvl.png",
          "legende": "Dépôts sur Strata, d'après DeFiLlama, relevés le 23 novembre 2026. La ligne pointillée marque le gel des rachats de Neutrl."
        },
        {
          "type": "st",
          "texte": "Un nouveau concurrent : Mezzanine"
        },
        {
          "type": "p",
          "texte": "En ligne depuis fin octobre, Mezzanine compte 6,4 M$ de dépôts sur Ethereum et Solana, d'après DeFiLlama. Il fonctionne sur le même modèle. Son premier marché porte sur Hastra PRIME, le même placement que le marché PRIME de Strata, avec un junior qui pèse 20 % du vault (le fonds commun où sont déposées les deux tranches) d'après son fondateur, soit une couverture de 125 %. Au 23 novembre, d'après DeFiLlama (un relevé sur quelques semaines d'existence) :"
        },
        {
          "type": "liste",
          "items": [
            "PRIME détenu en direct rapporte environ 7,3 % ;",
            "la senior de Mezzanine, environ 10,5 % ;",
            "son junior, environ 26 %."
          ]
        },
        {
          "type": "p",
          "texte": "Ces taux plus élevés viennent du levier : Mezzanine emprunte pour racheter du PRIME (environ 15 M$ empruntés pour 6,4 M$ de dépôts, d'après DeFiLlama), ce que Strata ne fait pas sur ce marché."
        },
        {
          "type": "avis",
          "texte": "Aucun des marchés où les seniors ont vraiment déposé n'aurait couvert une perte de type Neutrl : les coussins vont d'environ 16 % (USDat) à 40 % (USDe). Les seuls assez épais, sur PRIME, nOPAL et mM1-USD, protègent environ 600 000 $ de seniors à eux trois. Le tranching de Strata amortit aujourd'hui les petites pertes et les années de rendement faible, pas l'effondrement d'un placement."
        }
      ]
    }
  },
  // ===== Numéro 13 (généré par drafts/build_issue.py depuis drafts/issue-13/) =====

  {
    "id": "13",
    "numero": 13,
    "vignette": "/vignettes/aave-app.jpg",
    "date": "Mardi 1er décembre 2026",
    "titre": "L'Aave App promet jusqu'à 7,25 % et une protection : qui paie vraiment ?",
    "excerpt": "L'Aave App et son taux fixe : qui paie l'écart, et ce que couvre la protection ; le Sénat écarte les taxes crypto, World Liberty sauve un prêt garanti par son propre jeton, l'Ethereum Foundation se prépare à l'IA ; stUSDS de Sky sous la loupe, ou pourquoi des déposants payés jusqu'à 50 % sont restés bloqués ; les ETF bitcoin et la Fed ; l'offre d'USDS fondue de moitié.",
    "notion": {
      "titre": "L'Aave App promet jusqu'à 7,25 % : qui paie vraiment ?",
      "corps": [
        {
          "type": "p",
          "texte": "Le 25 novembre, Aave a lancé son application mobile, sur iOS et Android. L'inscription se fait via un e-mail ou un numéro de téléphone, pas de seed phrase, on peut déposer des euros ou de la crypto. L'appli affiche « jusqu'à 7,25 % » par an, versés chaque seconde. L'annonce promet des retraits à tout moment et sans frais. Le vocabulaire est celui d'un livret d'épargne."
        },
        {
          "type": "p",
          "texte": "Derrière l'écran, l'appli assemble deux briques :"
        },
        {
          "type": "liste",
          "items": [
            "un wallet auto-hébergé, créé pour toi à l'inscription : toi seul peux autoriser les transactions qui en sortent ;",
            "un vault, dans lequel tes stablecoins sont déposés automatiquement, et qui les place pour toi."
          ]
        },
        {
          "type": "def",
          "terme": "Vault",
          "slug": "vault",
          "texte": "Un ensemble de smart contracts qui reçoit les dépôts de nombreux utilisateurs et les place selon des règles écrites à l'avance. Chaque déposant détient une part du vault ; le rendement des placements fait monter la valeur de ces parts. Celui de l'Aave App, le Stable Vault, est construit par Aave Labs, la société qui développe l'appli, et suit les paramètres fixés par la DAO d'Aave : taux versés aux déposants, répartition des placements."
        },
        {
          "type": "st",
          "texte": "La promesse, et ce que montre la chaîne"
        },
        {
          "type": "p",
          "texte": "L'annonce de lancement le dit ainsi : l'appli place tes dépôts « sur les marchés de prêt d'Aave, où des emprunteurs paient des intérêts qui deviennent tes gains ». La chaîne montre autre chose :"
        },
        {
          "type": "tableau",
          "entetes": [
            "",
            "Ce que dit l'annonce",
            "Ce que montre la chaîne (au 30/11)"
          ],
          "lignes": [
            [
              "Où va ton argent",
              "Prêté aux emprunteurs d'Aave",
              "• 89 % en sGHO\n• 11 % non placés, en réserve pour les retraits\n• 0 % prêté directement en USDC ou USDT"
            ],
            [
              "Ce que rapportent les placements",
              "—",
              "≈ 4 % par an (89 % placés à 4,5 %, le taux de sGHO au 30/11)"
            ],
            [
              "Ce que l'appli te verse",
              "« Jusqu'à 7,25 % »",
              "≈ 5,6 % en moyenne, 6,25 % le plus souvent"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Comptes du vault lus sur Ethereum et Arbitrum le 30/11 (70,4 M$ déposés)."
        },
        {
          "type": "def",
          "terme": "GHO et sGHO",
          "slug": "sgho",
          "texte": "GHO est le stablecoin d'Aave : il est créé quand un utilisateur l'emprunte sur Aave contre une garantie. sGHO, c'est du GHO déposé dans le module d'épargne d'Aave. Il rapporte un taux fixé par la gouvernance d'Aave : 4,5 % au 30/11."
        },
        {
          "type": "p",
          "texte": "Le vault verse donc plus qu'il ne gagne. Deux questions en découlent :"
        },
        {
          "type": "liste",
          "items": [
            "qui paie l'écart entre les ≈ 4 % encaissés et les ≈ 5,6 % versés ?",
            "les 4 % eux-mêmes sont-ils payés par des emprunteurs, comme le dit l'annonce ?"
          ]
        },
        {
          "type": "st",
          "texte": "Première question : qui paie l'écart ?"
        },
        {
          "type": "p",
          "texte": "Sur Aave, les taux sont variables : ils montent et descendent avec la demande d'emprunt. L'appli, elle, affiche un taux stable. Chaque déposant reçoit un taux attribué à l'avance (un yield bucket, un groupe de déposants rémunérés au même taux), fixé du côté de la DAO d'Aave ; personne ne le garantit. D'après la page de l'appli, ce taux s'additionne en trois morceaux :"
        },
        {
          "type": "liste",
          "items": [
            "un taux de base de 6 %, variable, sur les 100 000 premiers dollars ; la part au-delà ne touche que 4,5 % ;",
            "+0,25 % si tu programmes au moins 1 000 $ de dépôts par mois ;",
            "+1 % pendant 90 jours avec un code de parrainage, un bonus réservé aux résidents américains qui ont vérifié leur identité."
          ]
        },
        {
          "type": "p",
          "texte": "Le « jusqu'à 7,25 % » est donc la somme des trois : depuis la France, sans le bonus de parrainage, le maximum est de 6,25 %. Et la proposition de lancement précise que les premiers inscrits gardent un taux de base plus élevé pendant la période d'incitation."
        },
        {
          "type": "image",
          "src": "/numeros/13/cases-de-taux.png",
          "legende": "Dépôts du vault de l'Aave App selon le taux attribué, au 30/11. La ligne marque les ≈ 4 % que rapportent les placements : tous les dépôts sont rémunérés au-dessus."
        },
        {
          "type": "p",
          "texte": "Sur la chaîne, le taux le plus courant est 6,25 % (28 % des dépôts) : la base plus le bonus de dépôts programmés. Les taux entre 4,5 et 6 % correspondent sans doute aux gros soldes, dont la part au-delà de 100 000 $ ne touche que 4,5 %. Aucun dépôt n'est sous 4,50 %. Même le taux le plus bas dépasse donc ce que rapportent les placements : ce n'est pas seulement le bonus, c'est le taux de base lui-même qui est subventionné."
        },
        {
          "type": "p",
          "texte": "L'écart est payé par un budget de lancement de 500 000 $ que la DAO a prévu pour environ 180 jours. Avec 10 000 $ déposés au taux le plus courant, sur un an :"
        },
        {
          "type": "liste",
          "items": [
            "ce que rapportent les placements : environ 400 $ (10 000 × 4 %) ;",
            "ce que tu touches : 625 $ (10 000 × 6,25 %) ;",
            "l'écart : 225 $, payés par le budget de lancement."
          ]
        },
        {
          "type": "p",
          "texte": "Sur tout le vault, le 30/11, les intérêts promis (≈ 3,97 M$ par an) dépassaient ceux encaissés (≈ 2,84 M$) d'environ 1,1 M$ par an, soit environ 3 100 $ par jour. Le budget entier couvrirait au mieux 160 jours de ce déficit."
        },
        {
          "type": "p",
          "texte": "Pourquoi la DAO paie-t-elle ? Elle tente d'attirer des dépôts et de faire grossir GHO ; plus tard, elle compte encaisser l'écart entre ce que rapporte le vault et ce qu'il verse, qui lui revient. La proposition prévoit d'ailleurs la suite : « une fois le budget d'incitation épuisé, le taux de base est abaissé pour rendre le système plus durable, ou de nouvelles incitations sont demandées ». Le taux baissera. Les mentions légales le disent aussi : le taux affiché est « indicatif » et « peut être nul »."
        },
        {
          "type": "st",
          "texte": "Deuxième question : les 4 % sont-ils payés par des emprunteurs ?"
        },
        {
          "type": "p",
          "texte": "En partie seulement. Le taux de sGHO est fixé par la gouvernance d'Aave et payé par la DAO, qui le finance avec les intérêts des emprunteurs de GHO, le rendement de ses réserves et son trésor. Au 30/11, sur le principal marché d'emprunt de GHO :"
        },
        {
          "type": "liste",
          "items": [
            "les emprunteurs (environ 95 M$ de dette à 4,5 %) versaient ≈ 4,3 M$ par an ;",
            "sGHO (environ 198 M$ déposés à 4,5 %) coûtait ≈ 8,9 M$ par an."
          ]
        },
        {
          "type": "p",
          "texte": "Les emprunteurs de ce marché couvrent donc environ la moitié ; le reste vient des autres marchés de GHO, des réserves et du trésor. Ton rendement dépend ainsi de la DAO à deux niveaux : elle fixe et paie les 4 % de sGHO, et elle comble l'écart jusqu'au taux affiché."
        },
        {
          "type": "st",
          "texte": "Ce que tu peux retirer, et ce qui est protégé"
        },
        {
          "type": "p",
          "texte": "Le code du vault sépare ton capital et tes intérêts. Ton capital est toujours réclamable. Tes intérêts, eux, ne sont versés qu'à partir du surplus que le vault a réellement encaissé, un surplus commun à tous les déposants. Par exemple :"
        },
        {
          "type": "liste",
          "items": [
            "le vault détient 300 000 $ de plus que le capital qu'il doit : c'est le surplus disponible pour payer les intérêts ;",
            "les soldes affichés des déposants, qui montent chaque seconde, totalisent 400 000 $ d'intérêts ;",
            "les premiers à retirer leurs intérêts sont payés jusqu'à épuisement des 300 000 $ ; au-delà, une demande de retrait d'intérêts est refusée tant que le surplus ne s'est pas reconstitué ;",
            "ton capital, lui, sort toujours : 10 000 $ déposés, 10 000 $ réclamables."
          ]
        },
        {
          "type": "p",
          "texte": "Ton solde affiché n'est donc retirable en entier que si le vault a encaissé assez : seul ton capital l'est toujours. Et ce capital réclamable reste une créance sur ce que détient le vault, pas une garantie de valeur : si GHO perdait de sa valeur, les 89 % placés en sGHO vaudraient moins. GHO a été sous 0,999 $ en août et en septembre, d'après les rapports publiés au forum d'Aave."
        },
        {
          "type": "p",
          "texte": "Reste la « protection du solde » que l'appli met en avant. Elle repose sur 5 M$ engagés au lancement, qui absorbent les premières pertes, et sur des assureurs en complément. Elle couvre jusqu'à 100 000 $ par client, à trois conditions : au moins 1 000 $ de solde, une application d'authentification (pas de code par SMS) et la récupération de compte activée ; un niveau à 1 M$ est annoncé, mais pas encore ouvert. Toutes les demandes réunies ne peuvent pas dépasser 10 M$ par an : au-delà, chacun est remboursé au prorata. Surtout, ses conditions la décrivent comme un programme de remboursement « discrétionnaire », qui « ne garantit un remboursement en aucune circonstance »."
        },
        {
          "type": "liste",
          "items": [
            "Ce qu'elle couvre : une faille de sécurité dans les systèmes et dans Aave V3 et V4 ; une défaillance technique ; un retrait impossible pendant plus de 30 jours d'affilée parce que des clés nécessaires pour le signer sont perdues ou inaccessibles. D'après notre lecture des conditions, un piratage du vault ou de sGHO, des contrats gérés par la DAO, n'est pas clairement couvert.",
            "Ce qu'elle exclut : le vol après compromission de ton téléphone, de tes identifiants ou de tes clés ; un retrait vers une adresse hors de ta liste blanche (les adresses de retrait que tu as autorisées) ; toute baisse de valeur d'un stablecoin, GHO compris.",
            "Pour être remboursé, une vérification d'identité (KYC) est obligatoire."
          ]
        },
        {
          "type": "tableau",
          "entetes": [
            "",
            "Livret bancaire",
            "Aave App"
          ],
          "lignes": [
            [
              "Garantie des dépôts",
              "FGDR : jusqu'à 100 000 € par déposant et par banque, remboursement garanti par la loi",
              "« Protection du solde » : jusqu'à 100 000 $ par client, 10 M$ par an pour tous ; remboursement discrétionnaire, jamais garanti"
            ],
            [
              "Qui fixe le taux",
              "La banque, ou l'État pour le livret A",
              "La DAO d'Aave"
            ],
            [
              "Qui supervise",
              "L'ACPR, le superviseur bancaire français",
              "Personne pour l'appli et le vault"
            ],
            [
              "Contrat et droit applicable",
              "Droit français",
              "Aave Interfaces Ltd, droit des îles Caïmans, arbitrage aux îles Caïmans"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "FGDR : fgdr.fr. Aave App : conditions générales, mentions légales et conditions de la protection, au 30/11. Les mentions légales précisent que l'agrément de Push ne s'étend ni à l'appli ni au vault."
        },
        {
          "type": "st",
          "texte": "En pratique : deux façons d'alimenter l'appli"
        },
        {
          "type": "liste",
          "items": [
            "Des stablecoins depuis un autre wallet : de l'USDC, de l'USDT ou du GHO, envoyés depuis l'un des 8 réseaux acceptés (Ethereum, Arbitrum, Base, BNB Chain, HyperEVM, Monad, Optimism, Tron) vers l'adresse que donne l'appli.",
            "Un virement bancaire, via Push by Aave Labs, le service de paiement d'Aave Labs. En Europe, la société qui le fournit, Push Virtual Assets Ireland Limited, est agréée par la Banque centrale d'Irlande comme prestataire de services sur crypto-actifs sous MiCA. Il passe par une vérification d'identité, et l'appli ne prend pas de frais. La France figurait parmi les premiers pays ouverts."
          ]
        },
        {
          "type": "p",
          "texte": "Les retraits suivent le chemin inverse, vers une adresse de ta liste blanche ou vers ton compte bancaire."
        },
        {
          "type": "avis",
          "texte": "le taux de l'Aave App est en partie une incitation de lancement. Près d'un tiers de ce que tu touches est payé par le budget de la DAO, pas par les placements, qui rapportent environ 4 %. La vraie question est le taux une fois ce budget épuisé : la DAO se rémunère sur l'écart entre ce que rapportent les placements et ce qu'elle verse, donc ce taux devrait alors passer sous les 4 % de sGHO."
        }
      ]
    },
    "actus": [
      {
        "titre": "Budget 2027 : le Sénat écarte les trois taxes crypto",
        "corps": [
          {
            "type": "p",
            "texte": "Notre numéro 7 suivait l'examen du budget 2027 à l'Assemblée : les députés avaient adopté en octobre, en séance ou en commission, trois mesures visant les cryptos. Elles sont toutes tombées le 4 novembre, quand l'Assemblée a rejeté l'ensemble de la partie recettes (458 voix contre). Le texte est parti au Sénat dans sa version initiale, et des sénateurs les ont redéposées."
          },
          {
            "type": "st",
            "texte": "1. Qu'a décidé le Sénat ?"
          },
          {
            "type": "p",
            "texte": "Le 24 novembre, le Sénat a rejeté les trois, avec l'avis défavorable du gouvernement et de la commission des finances du Sénat. Le 28 novembre, il a en revanche adopté un alourdissement de l'amende des plateformes."
          },
          {
            "type": "tableau",
            "entetes": [
              "Mesure",
              "Au Sénat",
              "Pour toi"
            ],
            "lignes": [
              [
                "Taxer la conversion d'une crypto en stablecoin (USDC, EURC…)",
                "Rejetée (24/11)",
                "Passer ton ETH en USDC reste sans impôt immédiat : le sursis d'imposition continue"
              ],
              [
                "Déclarer ses wallets auto-hébergés au-delà de 100 000 €",
                "Rejetée (24/11)",
                "Aucune déclaration de plus"
              ],
              [
                "Étendre aux cryptos l'exit tax (l'impôt sur les plus-values latentes dû quand on quitte la France), au-delà de 800 000 €",
                "Rejetée (24/11)",
                "Rien ne change en cas de départ à l'étranger"
              ],
              [
                "Amende des plateformes qui ne répondent pas au fisc : de 10 000 à 50 000 €",
                "Adoptée (28/11)",
                "Ta plateforme a cinq fois plus intérêt à transmettre ce que le fisc lui demande sur ton compte"
              ]
            ]
          },
          {
            "type": "st",
            "texte": "2. Qu'est-ce qui peut encore bouger ?"
          },
          {
            "type": "p",
            "texte": "Les trois taxes ne seront plus dans le texte que le Sénat vote le 9 décembre. Une commission mixte paritaire, sept députés et sept sénateurs, cherchera ensuite une version commune aux deux chambres."
          }
        ],
        "avis": "Le budget 2027 ne taxe pas davantage la crypto : son seul ajout est un contrôle renforcé, qui doit encore passer la commission mixte paritaire. Les trois taxes, passées à l'Assemblée, sont tombées au Sénat, où le gouvernement s'y oppose : déposées deux fois cette année, elles reviendront sans doute au prochain budget.",
        "source": "Sénat (amendements du budget 2027) · Cryptonaute · CryptoNews"
      },
      {
        "titre": "World Liberty vend de l'ETH à perte pour sauver un prêt garanti par son propre jeton",
        "corps": [
          {
            "type": "p",
            "texte": "World Liberty Financial, émetteur du jeton WLFI, emprunte des stablecoins sur Dolomite, un protocole de prêt DeFi, avec ses propres WLFI en garantie. Le protocole est proche du projet : il fait fonctionner World Liberty Markets, sa plateforme de prêt, et son cofondateur est cité comme directeur technique dans le document de présentation de World Liberty."
          },
          {
            "type": "st",
            "texte": "1. Pourquoi un prêt garanti par son propre jeton est-il fragile ?"
          },
          {
            "type": "p",
            "texte": "Parce que World Liberty a mis en garantie son propre jeton, le WLFI. Or ce jeton chute justement quand le projet va mal : la garantie perd donc sa valeur au moment où le risque que le prêt ne soit pas remboursé est le plus grand."
          },
          {
            "type": "p",
            "texte": "Le 27 novembre au soir, avant le renflouement, le projet avait mis en garantie environ 103 M$ de jetons WLFI pour 42,2 M$ de dette : la garantie valait 2,4 fois le prêt. Selon les calculs de The Block, elle doit toujours valoir au moins 1,5 fois la dette, soit 63 M$ ici. Le raisonnement se suit en quatre étapes :"
          },
          {
            "type": "liste",
            "items": [
              "Le jeton baisse, la garantie fond avec lui. Il suffit que le WLFI tombe à 0,021 $ pour que ces jetons ne vaillent plus que 63 M$, le minimum exigé : c'est le seuil.",
              "Sous ce seuil, Dolomite vend la garantie pour se rembourser : c'est la liquidation.",
              "Mais il faudrait vendre des milliards de WLFI d'un coup, sans savoir si le marché peut les absorber. Chaque vente fait encore baisser le prix, donc la valeur des jetons qui restent à vendre.",
              "Si le prix passe sous la valeur de la dette avant la fin des ventes, les ventes ne remboursent pas tout : la différence devient de la bad debt (une dette que plus aucune garantie ne couvre), et ce sont les autres utilisateurs de Dolomite qui la supportent."
            ]
          },
          {
            "type": "p",
            "texte": "C'est pour absorber cette chute pendant la vente qu'on exige 1,5 fois et pas 1."
          },
          {
            "type": "st",
            "texte": "2. Qu'a fait World Liberty ?"
          },
          {
            "type": "p",
            "texte": "Sa réserve stratégique a vendu environ 20 M$ d'ETH via CoW Swap, avec une perte estimée à 19,3 M$ sur le prix d'achat selon l'analyste EmberCN. De quoi financer l'essentiel de deux remboursements :"
          },
          {
            "type": "tableau",
            "entetes": [
              "Moment",
              "Ce que fait le projet",
              "Garantie · dette",
              "Seuil"
            ],
            "lignes": [
              [
                "Avant (27/11)",
                "—",
                "3 Md WLFI · 42,2 M$",
                "≈ 0,021 $"
              ],
              [
                "27/11",
                "• rembourse 10,7 M$ d'USDC\n• ajoute 990 M WLFI",
                "≈ 4 Md WLFI · ≈ 31,5 M$",
                "≈ 0,0118 $"
              ],
              [
                "28/11",
                "• rembourse 10 M$ d'USD1\n• ajoute 1 Md WLFI",
                "4,99 Md WLFI · 21,5 M$",
                "≈ 0,0063 $"
              ]
            ]
          },
          {
            "type": "p",
            "texte": "Dans la nuit du 27, une vente massive sur Binance a fait chuter le WLFI de près de 40 % en 15 minutes, puis jusqu'à 0,0158 $. Ce plus bas est resté au-dessus du seuil de 0,0118 $ : pas de liquidation."
          },
          {
            "type": "p",
            "texte": "Le 1er décembre, World Liberty a annoncé avoir remboursé toute la dette garantie par du WLFI et retiré tous ses jetons de Dolomite, en précisant ne plus vouloir utiliser le WLFI en garantie. Il lui reste un prêt de 7,4 M$, garanti cette fois par 9 M$ d'USDC. Le WLFI a rebondi de plus de 33 % dans la journée."
          }
        ],
        "avis": "Un prêt de cette taille, garanti par le jeton de l'emprunteur, est d'abord un risque pour le protocole qui prête. Si le WLFI avait continué de chuter, Dolomite aurait dû vendre des milliards de jetons sur un marché qui ne pouvait sans doute pas les absorber : la vente aurait encore fait baisser le prix, et la dette non couverte serait devenue de la bad debt pour ses prêteurs. Cette fois, l'ETH vendu à perte par World Liberty a permis d'éviter le problème, et le prêt est désormais remboursé. Mais il faut rester méfiant vis-à-vis des protocoles qui acceptent d'énormes dettes concentrées sur un acteur.",
        "source": "The Block (28/11, 01/12) · World Liberty · EmberCN · DeFiLlama"
      },
      {
        "titre": "Ethereum : l'IA jugée plus urgente que l'ordinateur quantique",
        "corps": [
          {
            "type": "p",
            "texte": "Les 23 et 24 novembre, l'Ethereum Foundation (EF) a publié deux billets sur un même chantier : remplacer les signatures d'Ethereum avant que l'IA ne les fragilise."
          },
          {
            "type": "st",
            "texte": "1. Pourquoi l'IA plutôt que l'ordinateur quantique ?"
          },
          {
            "type": "p",
            "texte": "Parce qu'une IA pourrait trouver un raccourci mathématique qui pourrait casser la sécurité de la blockchain bien avant qu'un ordinateur quantique assez puissant existe."
          },
          {
            "type": "p",
            "texte": "Les signatures d'Ethereum, celles de ton wallet comme celles des validateurs, reposent sur les courbes elliptiques : leur sécurité tient à un problème mathématique qu'on ne sait pas résoudre, à savoir retrouver une clé privée à partir de la clé publique, visible sur la chaîne. Un ordinateur quantique assez puissant saurait le faire ; l'EF s'y prépare depuis plusieurs années."
          },
          {
            "type": "p",
            "texte": "Ce qui a changé, selon l'EF : les modèles d'IA trouvent des failles de plus en plus vite et de plus en plus poussées. Une IA qui trouverait un raccourci contre les courbes elliptiques n'aurait pas besoin d'ordinateur quantique. L'EF précise que cela ne signifie pas que l'IA cassera ces protections : elle gère un risque."
          },
          {
            "type": "st",
            "texte": "2. Que prépare l'EF ?"
          },
          {
            "type": "p",
            "texte": "Passer aux signatures à base de hachage, qui ne dépendent plus des courbes elliptiques."
          },
          {
            "type": "def",
            "terme": "Hash-based signature* (signature à base de hachage)",
            "slug": "hash-based-signature",
            "texte": "Une signature dont la sécurité repose uniquement sur une fonction de hachage, qui transforme n'importe quelle donnée en une empreinte de taille fixe qu'on ne sait pas inverser. On ne leur connaît pas d'attaque efficace, quantique ou classique. Contrepartie : ces signatures sont bien plus grosses que celles d'aujourd'hui et pourraient donc coûter plus cher à enregistrer sur la chaîne."
          },
          {
            "type": "st",
            "texte": "3. Combien ça coûte, et pour quand ?"
          },
          {
            "type": "liste",
            "items": [
              "des fonctionnalités prévues repoussées ;",
              "des contrats, wallets, multisigs et staking pools à adapter ;",
              "des signatures plus grosses, qui alourdissent les blocs et le matériel des nœuds."
            ]
          },
          {
            "type": "p",
            "texte": "Le calendrier est débattu ; l'échéance interne de l'EF, 2029, sera revue en janvier."
          }
        ],
        "avis": "Ethereum prend de l'avance, et c'est une bonne nouvelle pour ses utilisateurs. L'EF a un plan, une équipe renforcée et une échéance interne (2029, peut-être avant), et elle traite l'IA en plus du quantique. Côté bitcoin, sans fondation pour coordonner, aucune migration n'est encore adoptée : la proposition BIP-360 est publiée mais pas activée, et le débat y porte surtout sur le quantique. Le plus long restera la migration des comptes : chaque wallet, multisig ou contrat devra changer de signature lui-même.",
        "source": "Ethereum Foundation (billets PQAI, 23 et 24/11) · BIP-360 · Cointelegraph"
      }
    ],
    "cours": [
      {
        "actif": "BTC",
        "nom": "Bitcoin",
        "prix": "~60 300 $",
        "var7j": "▲ +0,8 %",
        "sens": "up"
      },
      {
        "actif": "ETH",
        "nom": "Ether",
        "prix": "~1 680 $",
        "var7j": "0,0 %",
        "sens": "flat"
      },
      {
        "actif": "SOL",
        "nom": "Solana",
        "prix": "~73 $",
        "var7j": "▲ +5,5 %",
        "sens": "up"
      },
      {
        "actif": "HYPE",
        "nom": "Hyperliquid",
        "prix": "~68 $",
        "var7j": "▲ +13,6 %",
        "sens": "up"
      },
      {
        "actif": "BNB",
        "nom": "",
        "prix": "~570 $",
        "var7j": "▲ +3,8 %",
        "sens": "up"
      }
    ],
    "cours7jLabel": "Depuis notre n°12 (7 jours)",
    "coursHeure": "23h00",
    "coursAvisCorps": [
      {
        "type": "st",
        "texte": "Ce qui a fait bouger les prix"
      },
      {
        "type": "p",
        "texte": "Une semaine presque immobile pour le bitcoin : il finit autour de 60 300 $, en hausse de 0,8 % sur sept jours, après un mois de novembre où il a perdu 23 % ; seul HYPE se détache (+14 %), sans annonce précise pour l'expliquer. Les deux forces qui pesaient sur le bitcoin n'ont pourtant pas disparu."
      },
      {
        "type": "liste",
        "items": [
          "Les investisseurs continuent de sortir des ETF bitcoin. Sur la dernière semaine de novembre, 2,1 Md$ de plus en sont sortis, ce qui porte le total de novembre à 6,2 Md$. Ces retraits obligent les ETF à vendre du bitcoin ;",
          "La Fed s'apprête à remonter ses taux. Le 9 décembre, la banque centrale américaine devrait relever son taux directeur de 3,75-4 % à 4-4,25 % : les contrats à terme sur les taux donnent une hausse à 100 % : 89 % de chances pour ce quart de point, 11 % pour un demi-point (CME FedWatch, 1er décembre). Un taux plus haut rend les placements sans risque en dollars mieux payés, ce qui détourne une partie de l'argent des actifs risqués comme le bitcoin."
        ]
      },
      {
        "type": "avis",
        "texte": "la hausse du 9 décembre est déjà dans les prix, puisque presque tout le monde l'attend. Ce qui peut encore faire bouger le bitcoin, c'est ce que la Fed laissera entendre pour la suite. Une Fed qui signalerait une pause, alors que le marché s'attend à d'autres hausses, pourrait freiner les retraits des ETF."
      }
    ],
    "data": {
      "titre": "L'offre d'USDS a fondu de moitié en sept semaines, et l'USDS est resté à 1 $",
      "texte": "L'USDS, le stablecoin de Sky, comptait 6,9 Md$ en circulation à la mi-octobre. Le 30 novembre, il n'en restait que 3,1 Md$, d'après DeFiLlama : −55 %. Sur la même période, l'USDT et l'USDC n'ont perdu qu'environ 5 %.",
      "corps": [
        {
          "type": "liste",
          "items": [
            "D'abord une lente érosion, puis une chute : de 6,9 à 5,2 Md$ entre la mi-octobre et le 18 novembre, dont 0,9 Md$ en une seule journée le 7 novembre. Aucune cause identifiée.",
            "Le 19 novembre, un rapport inquiète. La société d'analyse Inca Digital affirme que 518 M$ d'échanges sont passés par le PSM de Sky depuis des wallets liés à des piratages, dont 102 M$ attribués à la Corée du Nord. Le PSM, c'est la réserve d'USDC qui permet d'échanger 1 USDS contre 1 USDC à tout moment. Sky en relativise la portée : selon sa fondation, ces flux pèsent moins de 0,06 % du volume du PSM.",
            "La crainte : un gel de cette réserve. Parce que des fonds piratés y sont passés, Circle, l'émetteur de l'USDC, pourrait geler les USDC du PSM, logés à une seule adresse : un seul gel bloquerait toute la réserve, et avec elle l'échange à 1 $.",
            "Un gros détenteur sort, d'autres suivent. Quelques heures plus tard, un wallet qu'Etherscan étiquette « Poloniex 9 » retire 1,49 Md$ de l'épargne sUSDS et d'un programme de récompenses de Sky, et les échange contre de l'USDC. Au total, 2 Md$ sortent ce jour-là.",
            "L'USDS est resté à 1 $. Le PSM a servi toutes les demandes à 1 USDC pour 1 USDS. Pour remplir à nouveau sa réserve, Sky a ensuite récupéré des USDC qu'il avait placés ailleurs dans la DeFi, d'après des analystes de la chaîne.",
            "Un premier retour le 1er décembre. Un seul wallet a échangé 600 M$ d'USDC contre des USDS via le PSM ; avec d'autres échanges d'USDC contre des USDS, l'offre est remontée à 3,8 Md$ dans la journée."
          ]
        },
        {
          "type": "image",
          "src": "/numeros/13/usds-offre.png",
          "legende": "USDS en circulation du 1er octobre au 1er décembre, d'après DeFiLlama."
        },
        {
          "type": "avis",
          "texte": "l'ancrage a tenu face à 2 Md$ de sorties en une journée, mais il repose sur des USDC que Circle peut geler. C'est le paradoxe de Sky : l'héritier de MakerDAO se veut décentralisé, mais son échange à 1 $ dépend d'une entreprise. Si Circle gelait ces USDC, les détenteurs perdraient cet échange immédiat, et le prix de l'USDS ne tiendrait plus que par ses autres garanties, qui ne se revendent pas en quelques minutes."
        },
        {
          "type": "p",
          "texte": "Sources : DeFiLlama · Inca Digital via Crypto Briefing · The Defiant · lecture de la chaîne (01/12)"
        }
      ]
    },
    "jeu": {
      "cta": "Avec un taux monté à 50 % par an, tu aurais déposé tes USDS dans stUSDS, en sachant que tu pouvais rester bloqué plusieurs semaines ? Réponds directement à ce mail : je lis tout, et je réponds."
    },
    "definitions": [
      {
        "terme": "PSM (Peg Stability Module)",
        "def": "La réserve d'un stablecoin qui échange à tout moment 1 de ses jetons contre 1 dollar numérique, le plus souvent de l'USDC. Chez Sky, c'est elle qui a permis de sortir 2 Md$ d'USDS en une journée sans que son prix quitte 1 $. Sa limite : elle ne rend que les USDC qu'elle détient. Voir ÇA BRILLE.",
        "slug": "psm"
      },
      {
        "terme": "First loss",
        "def": "La position de celui qui encaisse une perte avant tous les autres, en échange d'un rendement plus élevé. Chez stUSDS, ce sont les déposants : si la garantie d'un emprunteur ne couvre plus sa dette, la différence est prélevée sur leurs dépôts. Voir SOUS LA LOUPE.",
        "slug": "first-loss"
      }
    ],
    "protocole": {
      "nom": "stUSDS (Sky)",
      "slug": "stusds",
      "bref": "Sky propose trois jetons au nom presque identique, qui n'ont pas du tout le même risque :",
      "etapes": [],
      "etapesCorps": [
        {
          "type": "tableau",
          "entetes": [
            "",
            "USDS",
            "sUSDS",
            "stUSDS"
          ],
          "lignes": [
            [
              "Ce que c'est",
              "Le stablecoin de Sky, successeur du DAI",
              "L'épargne de Sky : tu y places tes USDS",
              "Un prêt : tes USDS financent des emprunteurs qui bloquent du SKY en garantie"
            ],
            [
              "D'où vient le rendement",
              "Aucun",
              "Les revenus de Sky : intérêts de ses emprunteurs et placements (bons du Trésor américain, prêts DeFi), reversés au taux fixé par sa gouvernance",
              "• Les intérêts payés par les emprunteurs\n• complétés par Sky"
            ],
            [
              "Retrait",
              "Sans objet : tu le détiens directement",
              "À tout moment",
              "Seulement la part qui n'est pas empruntée"
            ],
            [
              "Taux (au 01/12)",
              "0 %",
              "3,8 %",
              "45 % (50 % jusqu'au 30/11)"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Taux lus sur la chaîne le 30/11 (sUSDS) et le 01/12 au soir (stUSDS)."
        },
        {
          "type": "p",
          "texte": "Avec stUSDS, Sky (ex-MakerDAO) te propose de prêter tes USDS, son stablecoin, à des emprunteurs qui bloquent du SKY (le jeton de gouvernance de Sky) en garantie. En échange de ton dépôt, tu reçois des jetons stUSDS, qui représentent ta part et ses intérêts. Sky te verse un taux élevé, mais tu ne peux retirer que la part qui n'est pas empruntée, et si un emprunteur ne rembourse pas, c'est toi qui encaisses la perte. En novembre, les déposants n'ont presque rien pu retirer pendant plusieurs semaines ; les retraits ont repris en partie le 30 novembre, quand le plus gros emprunteur a remboursé."
        },
        {
          "type": "st",
          "texte": "À quoi sert ton dépôt ?"
        },
        {
          "type": "p",
          "texte": "Ton dépôt finance des emprunts, comme dans un pool de prêt classique. De l'autre côté, des détenteurs de SKY bloquent leurs jetons en garantie et empruntent des USDS en échange : c'est le principe d'un CDP."
        },
        {
          "type": "p",
          "texte": "Une subtilité technique, sans effet pour toi : les USDS que reçoivent les emprunteurs ne sont pas les tiens. Sky les crée au moment de l'emprunt, mais jamais au-delà du total des dépôts, et il garde tes USDS de côté tant que la dette court. Le résultat est le même que si tu les avais prêtés."
        },
        {
          "type": "p",
          "texte": "Comme sur tout pool de prêt, tu ne peux retirer que ce qui n'est pas emprunté : la part de ton dépôt qui correspond à une dette ne se libère que quand un emprunteur rembourse. Une différence avec un pool classique : tu es en première ligne. Si un jour le SKY d'un emprunteur ne suffit plus à couvrir sa dette, la perte est prélevée sur les dépôts de tous, au prorata."
        },
        {
          "type": "def",
          "terme": "First loss",
          "slug": "first-loss",
          "texte": "La position de celui qui encaisse une perte avant tous les autres. C'est le rôle de la tranche junior dans un tranching."
        },
        {
          "type": "p",
          "texte": "Prenons 100 M USDS déposés au total :"
        },
        {
          "type": "liste",
          "items": [
            "les emprunteurs doivent 70 M : les déposants peuvent retirer 30 M ;",
            "la dette monte à 100 M : plus personne ne peut retirer, même si les 100 M d'USDS sont toujours là ;",
            "un emprunteur rembourse 10 M : 10 M redeviennent disponibles, et le premier déposant qui les demande les récupère."
          ]
        },
        {
          "type": "p",
          "texte": "Quand la dette atteint le total des dépôts, personne ne peut retirer. Les retraits ne reprennent que si un emprunteur rembourse ou si un nouveau déposant apporte des USDS."
        },
        {
          "type": "def",
          "terme": "Taux d'utilisation",
          "slug": "taux-utilisation",
          "texte": "La dette des emprunteurs divisée par les dépôts. À 70 %, 30 % des dépôts peuvent être retirés ; à 100 %, aucun."
        },
        {
          "type": "p",
          "texte": "En résumé : avec sUSDS, tu épargnes et tu retires quand tu veux ; avec stUSDS, tu prêtes, tu es mieux payé, mais tu supportes les défauts des emprunteurs et la part prêtée reste bloquée tant qu'ils n'ont pas remboursé."
        },
        {
          "type": "st",
          "texte": "Que s'est-il passé en novembre ?"
        },
        {
          "type": "p",
          "texte": "Le taux d'utilisation est passé d'environ 88 % à 99 % entre le 29 octobre et le 2 novembre, d'après les relevés publiés sur le forum de Sky par son conseiller en risques, puis il est resté autour de 100 %. Les retraits sont devenus presque impossibles. Chaque remboursement était aussitôt raflé par des robots : les 3 M remboursés le 23 novembre ont été retirés en moins d'une minute, d'après le forum."
        },
        {
          "type": "p",
          "texte": "Les emprunts reposaient sur très peu d'acteurs. Le plus gros, la société de Rune Christensen, le fondateur de MakerDAO, devait à lui seul environ 75 M USDS, près de la moitié de la dette totale."
        },
        {
          "type": "st",
          "texte": "Pourquoi personne n'a forcé les emprunteurs à rembourser ?"
        },
        {
          "type": "p",
          "texte": "Parce que, dans ce type de prêt, rien ne les y oblige. Un CDP n'a pas de date d'échéance : l'emprunteur garde sa dette aussi longtemps qu'il le veut, tant que sa garantie la couvre. Le seul moyen de le faire rembourser de force, c'est la liquidation : si la valeur de son SKY tombe trop bas, le protocole le vend pour rembourser la dette."
        },
        {
          "type": "p",
          "texte": "Or le prix du SKY n'a jamais approché ce seuil. Pour calculer ce qu'un emprunteur peut emprunter, Sky compte le SKY au plus à 0,025 $, même quand il cote plus cher, et exige une garantie d'au moins 120 % de la dette : cette marge protège les déposants. Un emprunteur qui bloque 1 000 SKY peut donc emprunter au plus environ 21 USDS (1 000 × 0,025 $ ÷ 1,2). Au cours du 1er décembre, 0,051 $ d'après DeFiLlama, ces 1 000 SKY valent 51 $, soit 2,5 fois cette dette ; même au plus bas du mois, 0,040 $ le 23 novembre, ils en valaient environ deux fois."
        },
        {
          "type": "p",
          "texte": "Et même si le prix avait chuté jusque-là, rien ne se serait passé : chez stUSDS, les liquidations sont désactivées depuis le lancement, en octobre 2025, quel que soit le prix du SKY. Un emprunteur dont la garantie ne couvre plus sa dette garde simplement sa position ouverte. La gouvernance avait prévu de déclencher des liquidations à la main en cas de besoin ; d'après la chaîne, elle ne l'a jamais fait."
        },
        {
          "type": "p",
          "texte": "Restait le taux. Monté à 50 %, il rend l'emprunt très cher, mais n'oblige à rien : les intérêts impayés s'ajoutent simplement à la dette."
        },
        {
          "type": "p",
          "texte": "Ni le prix, ni le protocole, ni le taux ne pouvaient donc contraindre un emprunteur à rembourser : les déposants dépendaient de leur bonne volonté."
        },
        {
          "type": "st",
          "texte": "Comment les retraits ont-ils repris ?"
        },
        {
          "type": "p",
          "texte": "Par la décision du plus gros emprunteur. Le 30 novembre, la société de Rune Christensen a signé la vente d'environ 3,2 milliards de SKY, soit 14 % de tous les SKY en circulation, à un groupe d'investisseurs mené par Galaxy Digital, pour environ 103 M$, d'après la Sky Frontier Foundation. Tout l'argent sert à rembourser ses dettes :"
        },
        {
          "type": "liste",
          "items": [
            "environ 69 M$ pour sa dette envers les déposants de stUSDS ;",
            "environ 34 M$ pour un prêt que la fondation lui avait accordé."
          ]
        },
        {
          "type": "p",
          "texte": "Les acheteurs paient environ 0,032 $ le SKY, quelque 40 % sous le cours du 1er décembre. Ce rabais va avec un engagement : ils ne pourront pas revendre ces SKY avant le 31 août 2027, puis les récupéreront en six tranches mensuelles, jusqu'en février 2028. La vente se règle en plusieurs étapes et doit se terminer dans la semaine."
        },
        {
          "type": "p",
          "texte": "Au 1er décembre au soir, sur la chaîne :"
        },
        {
          "type": "liste",
          "items": [
            "la dette est passée d'environ 161,6 M le 23 novembre, d'après le forum, à 89,9 M sur la chaîne ;",
            "les dépôts sont passés de 129,5 à 212 M dans la journée : de nouveaux déposants arrivent, attirés par le taux ;",
            "le taux d'utilisation est tombé à 42 % : les déposants peuvent de nouveau retirer environ 122 M USDS au total ;",
            "les nouveaux emprunts sont fermés : personne ne peut emprunter davantage."
          ]
        },
        {
          "type": "p",
          "texte": "C'est donc la bonne volonté d'un emprunteur qui a débloqué la situation : il a vendu ses SKY à prix cassé pour rembourser. Les nouveaux dépôts, attirés par le taux, ont fait le reste."
        }
      ],
      "rendement": "",
      "rendementCorps": [
        {
          "type": "p",
          "texte": "Le taux de stUSDS suit une formule fixée par Sky, qui vise un taux d'utilisation de 90 %. Au-dessus, le taux monte, pour pousser les emprunteurs à rembourser et attirer de nouveaux dépôts ; en dessous, il redescend progressivement."
        },
        {
          "type": "p",
          "texte": "Emprunteurs et déposants ont le même taux, mais il ne s'applique pas à la même somme. À 45 %, le 1er décembre au soir :"
        },
        {
          "type": "liste",
          "items": [
            "les déposants touchent 45 % sur tous les dépôts (212 M) : environ 95 M USDS par an ;",
            "les emprunteurs paient 45 % sur leur seule dette (89,9 M) : environ 40 M par an ;",
            "l'écart, environ 55 M par an, est payé par Sky sur ses réserves, la même caisse qui paie l'épargne sUSDS. Il disparaît quand le taux d'utilisation atteint 100 %, puisque dette et dépôts sont alors égaux."
          ]
        },
        {
          "type": "image",
          "src": "/numeros/13/stusds-taux.png",
          "legende": "Taux versé aux déposants de stUSDS, du 1er septembre au 30 novembre, d'après DeFiLlama. En rouge, la période où plus aucun retrait n'était possible ; le taux plafonne à 50 %."
        },
        {
          "type": "p",
          "texte": "D'après DeFiLlama, dont l'historique commence en juillet 2026, le taux est resté entre 5 et 11 % jusqu'à début novembre, puis il a atteint 50 %, le maximum que permet la formule, le 23 novembre ; il est redescendu à 45 % le 1er décembre, avec l'arrivée des nouveaux dépôts. Ce taux mesure la difficulté à retirer, pas la qualité du placement."
        },
        {
          "type": "p",
          "texte": "Au 1er décembre :"
        },
        {
          "type": "liste",
          "items": [
            "sUSDS : 3,8 %, payés par Sky sur ses revenus ; retirable à tout moment ;",
            "stUSDS : 45 %, retirable seulement dans la limite de ce qui n'est pas emprunté (environ 122 M USDS, à partager entre tous les déposants) ; on peut toujours y déposer."
          ]
        }
      ],
      "risqueNiveau": "élevé",
      "risqueSens": "eleve",
      "risques": "Le risque dépend du jeton que tu détiens : sUSDS et stUSDS partent du même USDS, mais l'un est une épargne, l'autre un prêt.",
      "risquesCorps": [
        {
          "type": "p",
          "texte": "🟢 Faible pour sUSDS : il est rémunéré par Sky et se retire à tout moment ; faible ne veut pas dire nul (contrats, décisions de gouvernance, maintien de l'USDS à 1 $). 🔴 Élevé pour stUSDS : en plus des retraits qui dépendent des remboursements, pour trois raisons :"
        },
        {
          "type": "liste",
          "items": [
            "Peu d'emprunteurs, et qui sont proches de Sky. Le document des risques de sky.money mentionne lui-même « un petit nombre de gros emprunteurs » ; le plus gros était la société du fondateur de MakerDAO (on retrouve la problématique évoquée dans l'article sur WLFI)",
            "Des liquidations désactivées, même si le SKY chute. Si sa valeur passait sous celle d'une dette, personne ne vendrait la garantie, et la perte grossirait avec le temps. Les liquidations ne reprendront que sur décision de la gouvernance, qui n'a rien annoncé (le document des risques de sky.money le précise depuis le 19 novembre). En attendant, les intérêts impayés grossissent la dette : à 50 % par an et à prix du SKY inchangé, une garantie qui vaut 2,5 fois la dette n'en vaut plus que 1,7 fois au bout d'un an sans remboursement (2,5 ÷ 1,5).",
            "Une perte partagée par tous. Si une garantie ne couvre plus sa dette, c'est la gouvernance qui décide quand prélever la différence sur les dépôts, et tous les déposants la supportent au prorata, y compris ceux qui n'ont pas pu retirer à temps."
          ]
        },
        {
          "type": "avis",
          "texte": "Le taux de stUSDS, monté à 50 %, ne rémunère pas un placement sûr en dollars : il compense le risque de rester bloqué. Et plus de la moitié de ce rendement est payée par Sky, pas par les emprunteurs, tant que la dette reste inférieure aux dépôts. Le signal à surveiller n'est donc pas le taux, mais le retour des liquidations, ou un taux d'utilisation qui reste durablement sous 90 %. D'ici là, une fois les quelque 122 M disponibles retirés, les retraits dépendront à nouveau du prochain remboursement."
        }
      ],
      "badges": [
        {
          "label": "stUSDS",
          "niveau": "élevé",
          "sens": "eleve"
        },
        {
          "label": "sUSDS",
          "niveau": "faible",
          "sens": "faible"
        }
      ],
      "importance": "",
      "importanceCorps": []
    }
  },
  // ===== Numéro 14 (généré par drafts/build_issue.py depuis drafts/issue-14/) =====

  {
    "id": "14",
    "numero": 14,
    "vignette": "/vignettes/cles.png",
    "date": "Mardi 8 décembre 2026",
    "titre": "Panique sur la cryptographie : tes cryptos sont-elles en danger ?",
    "excerpt": "Ce qui est confirmé et ce qui ne l'est pas après l'alerte sur la cryptographie, le lien entre clé privée, clé publique et adresse, les blockchains exposées, le cas de Tornado Cash ; Bitcoin prépare ses nouvelles signatures ; Chainlink SVR sous la loupe ; le krach expliqué ; les revenus d'Hyperliquid qui bondissent.",
    "notion": {
      "titre": "Panique sur la cryptographie : tes cryptos sont-elles en danger ?",
      "corps": [
        {
          "type": "p",
          "texte": "À ce jour, aucun résultat public ne montre qu'on peut voler des cryptos en cassant la clé d'un wallet, que ce soit sur Bitcoin, Ethereum ou Solana. Si tes fonds sont dans un wallet ordinaire, rien n'impose d'agir dans l'urgence (Tornado Cash est un cas à part, expliqué plus bas). Mais l'inquiétude a une base réelle : des faiblesses ont été trouvées dans une partie de la cryptographie actuelle, et on ne sait pas encore jusqu'où elles vont."
        },
        {
          "type": "st",
          "texte": "Que s'est-il passé ?"
        },
        {
          "type": "p",
          "texte": "Le 2 décembre, trois organismes américains chargés de la cybersécurité, dont la NSA, ont annoncé que des entreprises d'IA leur avaient signalé des découvertes touchant « une partie de la cryptographie utilisée aujourd'hui ». Huit géants de la tech, dont Google, Apple, OpenAI et Anthropic, ont soutenu leur appel à changer de cryptographie au plus vite. Le 5, OpenAI et Anthropic ont confirmé être à l'origine des découvertes. Voici ce qui est établi au 7 décembre :"
        },
        {
          "type": "liste",
          "items": [
            "des faiblesses existent dans les mathématiques elles-mêmes, pas dans un logiciel qu'il suffirait de corriger ;",
            "elles ne sont pas une menace immédiate pour le public, selon OpenAI, Anthropic et les agences américaines ;",
            "les nouveaux standards conçus pour résister à l'ordinateur quantique ne sont pas touchés ;",
            "aucun communiqué ne dit quels algorithmes sont touchés. Seul indice : la NSA demande aux administrations américaines de remplacer certains algorithmes, dont des courbes elliptiques et EdDSA, la signature de Solana, sans dire s'ils font partie de ceux qui sont touchés."
          ]
        },
        {
          "type": "p",
          "texte": "Ce dernier point explique l'inquiétude. Jusqu'ici, la menace connue venait de l'ordinateur quantique, une machine assez puissante qui n'existe pas encore. Elle pourrait faire tomber la cryptographie actuelle grâce à une méthode connue depuis 1994, l'algorithme de Shor ; d'où les nouveaux standards dits post-quantiques, conçus pour lui résister. Les blockchains pensaient avoir des années pour s'y préparer, et l'Ethereum Foundation s'y employait déjà, comme on l'expliquait dans notre numéro 13. Or certains chercheurs, en lisant entre les lignes de ces communiqués, soupçonnent cette fois une attaque classique, qui tournerait sur des ordinateurs ou des puces qu'on sait déjà fabriquer. Si c'est le cas, ce délai disparaît."
        },
        {
          "type": "st",
          "texte": "Clé privée, clé publique, adresse : qui protège quoi ?"
        },
        {
          "type": "p",
          "texte": "Un wallet repose sur trois éléments, calculés l'un à partir de l'autre :"
        },
        {
          "type": "liste",
          "items": [
            "la clé privée : un très grand nombre, secret, que ta seed phrase permet de retrouver. Elle signe tes transactions : celui qui la connaît peut tout envoyer à ta place ;",
            "la clé publique : elle est calculée à partir de la clé privée. Elle permet au réseau de vérifier que ta signature est valable, sans jamais voir ta clé privée ;",
            "l'adresse : celle que tu donnes pour recevoir des fonds. Pour Ethereum et la plupart des adresses Bitcoin, elle est obtenue par hachage de la clé publique : une empreinte à partir de laquelle on ne sait pas retrouver l'original."
          ]
        },
        {
          "type": "image",
          "src": "/numeros/14/cles.png",
          "legende": "La courbe elliptique permet de passer de la clé privée à la clé publique. Faire l'inverse, retrouver la clé privée à partir de la clé publique, est pour l'instant impossible : c'est le cœur de la sécurité, et de l'inquiétude actuelle."
        },
        {
          "type": "def",
          "terme": "Courbe elliptique",
          "slug": "courbe-elliptique",
          "texte": "L'outil mathématique qui relie la clé privée à la clé publique. Dans un sens, le calcul est immédiat ; dans l'autre, il est hors de portée avec les méthodes connues publiquement. Bitcoin et Ethereum utilisent la même courbe, secp256k1 ; Solana en utilise une autre, Ed25519."
        },
        {
          "type": "p",
          "texte": "Une image aide à le retenir : mélanger deux pots de peinture prend une seconde, retrouver les deux couleurs de départ à partir du mélange est impossible en pratique. La courbe joue le rôle du mélange : ta clé publique est la couleur obtenue, ta clé privée le secret de départ. Le hachage, lui, est une autre opération à sens unique, qui fabrique l'adresse."
        },
        {
          "type": "p",
          "texte": "Ce qui inquiète cette semaine, c'est la courbe, pas le hachage : la question est de savoir si quelqu'un a trouvé comment « démélanger » la peinture, c'est-à-dire remonter de la clé publique à la clé privée."
        },
        {
          "type": "p",
          "texte": "Quand tu envoies des cryptos, ton wallet signe la transaction avec ta clé privée, sans la montrer. Pour vérifier la signature, le réseau a besoin de ta clé publique. C'est pour cela qu'une clé publique cachée derrière une adresse devient visible quand tu dépenses."
        },
        {
          "type": "p",
          "texte": "Pour vider ton wallet sans te voler ta seed phrase, un attaquant devrait donc réussir trois étapes :"
        },
        {
          "type": "liste",
          "items": [
            "1. Obtenir ta clé publique. Si elle est inscrite sur la blockchain, il lui suffit de la copier. S'il ne voit qu'une adresse issue du hachage, il est bloqué : les soupçons portent sur les courbes, pas sur le hachage.",
            "2. Remonter de la clé publique à la clé privée. C'est l'étape que personne n'a montrée publiquement.",
            "3. Signer une transaction à ta place. Le réseau l'accepterait, car la signature serait valable. Un hardware wallet n'y changerait rien : il empêche de voler ta clé privée, pas de la recalculer."
          ]
        },
        {
          "type": "p",
          "texte": "Tu n'as aucune prise sur l'étape 2. La première, elle, dépend de ta blockchain et de l'usage que tu fais de ton adresse. La question à te poser est donc : ma clé publique est-elle déjà visible ?"
        },
        {
          "type": "st",
          "texte": "Étape 1 : ta clé publique est-elle visible ?"
        },
        {
          "type": "image",
          "src": "/numeros/14/cles-chaines.png",
          "legende": "Toutes ces blockchains passent par une courbe. Seules certaines ajoutent un hachage, qui cache la clé publique jusqu'à ce que tu signes."
        },
        {
          "type": "p",
          "texte": "La règle est simple : quand ton adresse est une empreinte de ta clé, recevoir des fonds ne montre rien. Les autres ne voient que l'adresse. C'est la première fois que tu envoies des fonds depuis cette adresse, ou que tu signes quelque chose avec elle, que ta clé publique apparaît. Mais sur certaines blockchains, l'adresse est la clé elle-même : elle est alors visible dès le départ."
        },
        {
          "type": "tableau",
          "entetes": [
            "Blockchain",
            "Quand ta clé publique devient visible",
            "Ce qui est prévu"
          ],
          "lignes": [
            [
              "Bitcoin",
              "• Adresse courante : tant que tu n'as fait que recevoir, elle reste cachée ; elle devient visible au premier envoi depuis cette adresse\n• Adresse Taproot (elle commence par bc1p) : visible dès la réception, car l'adresse contient la clé",
              "Des propositions de nouvelles signatures d'ici fin janvier 2027 ; rien n'est encore adopté"
            ],
            [
              "Ethereum et blockchains EVM",
              "• Tant que tu n'as fait que recevoir, elle reste cachée\n• Dès que tu signes quelque chose (voir ci-dessous), elle peut être retrouvée à partir de ta signature",
              "Pour Ethereum, sécurité post-quantique visée avant fin 2027 : l'Ethereum Foundation a avancé cet objectif le 2 décembre, sans date de mise à jour fixée"
            ],
            [
              "Solana",
              "Toujours, même si tu n'as fait que recevoir : l'adresse d'un wallet est sa clé publique",
              "Des clés de secours post-quantiques, que chacun pourra ajouter à son compte, visées pour le 31 mars 2027"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Comment savoir si tu as déjà signé ? Le repère est simple : chaque fois que ton wallet t'a ouvert une fenêtre pour confirmer quelque chose, tu as signé avec ta clé privée."
        },
        {
          "type": "liste",
          "items": [
            "Ce qui révèle ta clé publique : tout ce que tu as confirmé dans ton wallet. Envoyer des cryptos, faire un swap, déposer dans un protocole comme Aave, donner une autorisation à une application, voter : chacune de ces actions est une transaction, qui part vers la blockchain avec ta signature, et n'importe qui peut en retrouver ta clé. Interagir avec un smart contract, c'est toujours envoyer une transaction.",
            "Le cas de la connexion à un site. Tu signes un message, qui ne part pas sur la blockchain : en principe, seul ce site peut retrouver ta clé. Sauf quand ce message sert d'autorisation « sans frais » que le site inscrit ensuite lui-même sur la blockchain : elle devient alors publique.",
            "Ce qui ne révèle rien : tout ce qui arrive sans que tu aies à confirmer. Recevoir des cryptos ou des jetons, un airdrop, un jeton dont le solde augmente tout seul (comme le stETH de Lido, dont le nombre grossit chaque jour avec les récompenses), des intérêts qui s'accumulent. C'est l'expéditeur, ou le contrat, qui signe, pas toi."
          ]
        },
        {
          "type": "p",
          "texte": "Un jeton de dépôt, comme le reçu que te rend Aave, ne révèle donc rien en lui-même. Mais pour l'obtenir, tu as dû signer le dépôt : ta clé est déjà visible."
        },
        {
          "type": "p",
          "texte": "Sur Bitcoin, ce qui expose, c'est de laisser des fonds sur une adresse depuis laquelle tu as déjà envoyé."
        },
        {
          "type": "p",
          "texte": "D'après Galaxy Research, près de 7 millions de BTC, environ un tiers des bitcoins en circulation, sont ainsi exposés aujourd'hui : bitcoins restés sur des adresses déjà utilisées pour envoyer, adresses Taproot, et toutes premières adresses des débuts de Bitcoin, qui affichaient directement la clé."
        },
        {
          "type": "p",
          "texte": "Sur Solana, dès que tu as reçu des fonds, ta clé publique est exposée, même si tu n'as jamais rien signé."
        },
        {
          "type": "p",
          "texte": "Si tes cryptos sont sur une plateforme d'échange, c'est elle qui détient les clés : leur protection dépend d'elle, pas de ton wallet."
        },
        {
          "type": "st",
          "texte": "Étape 2 : quels algorithmes sont soupçonnés ?"
        },
        {
          "type": "p",
          "texte": "Pour signer, chaque blockchain utilise un algorithme de signature, qui s'appuie sur une courbe elliptique :"
        },
        {
          "type": "liste",
          "items": [
            "Bitcoin : les algorithmes ECDSA et Schnorr, sur la courbe secp256k1 ;",
            "Ethereum : ECDSA, sur la même courbe secp256k1 ;",
            "Solana : EdDSA, sur la courbe Ed25519."
          ]
        },
        {
          "type": "p",
          "texte": "C'est la courbe qui fait la solidité de l'algorithme : si elle cède, toutes les signatures qui l'utilisent cèdent avec elle."
        },
        {
          "type": "p",
          "texte": "Les soupçons ne visent pas toutes les courbes au même degré. Aucune n'a cédé publiquement :"
        },
        {
          "type": "tableau",
          "entetes": [
            "Ce qui est en jeu",
            "Où on l'utilise",
            "Où on en est au 7 décembre"
          ],
          "lignes": [
            [
              "La courbe Ed25519",
              "Les wallets Solana",
              "Dans la liste des algorithmes que la NSA demande de remplacer, à travers EdDSA ; le cryptographe Filippo Valsorda la juge sans doute affaiblie"
            ],
            [
              "La courbe secp256k1",
              "Les wallets Bitcoin et Ethereum",
              "Pas nommée par la NSA. Justin Drake, chercheur à l'Ethereum Foundation, la pense affaiblie aussi ; des développeurs de Bitcoin le contestent"
            ],
            [
              "La courbe BN254",
              "Les preuves de Tornado Cash, pas les wallets",
              "Jugée non sûre par l'Ethereum Foundation, sans attaque publiée (voir ci-dessous)"
            ],
            [
              "Le hachage (SHA-256, Keccak-256)",
              "Le passage de la clé publique à l'adresse",
              "Pas visé"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Solana est donc la plus directement concernée : ses clés sont toujours visibles, donc l'étape 1 est franchie d'office, et sa courbe est la plus soupçonnée pour l'étape 2. Cela ne prouve pas qu'une attaque existe."
        },
        {
          "type": "st",
          "texte": "Le cas à part : BN254 et Tornado Cash"
        },
        {
          "type": "p",
          "texte": "Une courbe, elle, a été officiellement mise en doute. Le 6 décembre, l'Ethereum Foundation a demandé de considérer BN254 comme non sûre, y compris face à un attaquant sans ordinateur quantique. Aucune attaque n'a été publiée. Cette courbe ne protège pas les clés des wallets : elle sert à vérifier des preuves, des calculs qui démontrent qu'une affirmation est vraie sans révéler le secret qui la rend vraie."
        },
        {
          "type": "p",
          "texte": "Tornado Cash, un service qui rend des ETH intraçables, en dépend. Tu y déposes un montant fixe dans un pot commun, puis tu le retires vers une autre adresse en prouvant que tu as déposé, sans dire quel dépôt est le tien. Si BN254 cédait, un attaquant pourrait fabriquer de fausses preuves et vider le pot, qui contient encore environ 410 M$. Et ses contrats sont immuables : personne ne peut changer la courbe. L'Ethereum Foundation conseille donc à ses utilisateurs de retirer leurs fonds, sans se précipiter."
        },
        {
          "type": "p",
          "texte": "D'autres applications utilisent BN254, dont des rollups comme Base et Lighter, la plateforme de contrats perpétuels, d'après le site de suivi PriFi.info. Eux peuvent changer de système de preuve par une mise à jour, et l'Ethereum Foundation leur demande de revoir leurs protections."
        },
        {
          "type": "st",
          "texte": "Que peux-tu faire ?"
        },
        {
          "type": "p",
          "texte": "Pour savoir s'il faut agir, il faut d'abord savoir qui serait visé. Si l'attaque existe, combien coûterait-elle ? Charles Guillemet, de Ledger, a fait le calcul à partir d'une rumeur, non confirmée, sur la méthode : casser une seule clé de wallet coûterait environ 860 milliards de dollars en puissance de calcul louée, ou de 1,5 à 15 milliards avec des puces dédiées. De quoi viser d'abord les plus gros portefeuilles."
        },
        {
          "type": "p",
          "texte": "Justin Drake, plus prudent, place la barre bien plus bas : le 3 décembre, il estimait qu'en dessous de 10 millions de dollars, aucune action n'est nécessaire pour l'instant. Ce sont des avis, pas des garanties. Si tu veux quand même réduire ton exposition, tout dépend de la blockchain :"
        },
        {
          "type": "liste",
          "items": [
            "Bitcoin, adresse qui a déjà servi à dépenser ou qui commence par bc1p (Taproot) : tu peux envoyer tes bitcoins vers une adresse neuve, hors Taproot, créée dans ton propre wallet. Sa clé publique reste cachée jusqu'à ta prochaine dépense. C'est ce qu'a fait Binance cette semaine : d'après Galaxy Research, la plateforme a déplacé environ 340 000 BTC vers huit adresses neuves de ce type.",
            "Bitcoin, adresse courante qui n'a jamais servi à dépenser : tu n'as rien à changer. Pour le vérifier, colle ton adresse dans un explorateur comme mempool.space : si elle n'a que des transactions entrantes, sa clé est encore cachée. Beaucoup de wallets changent d'ailleurs d'adresse à chaque dépense.",
            "Ethereum et blockchains EVM : pour un wallet dont tu te sers, il n'y a rien d'utile à faire aujourd'hui. Une adresse neuve ne garde sa clé cachée que tant qu'elle se contente de recevoir : dès que tu signes avec elle, pour un swap, un envoi ou une connexion à un site, sa clé peut être retrouvée. La vraie protection viendra des nouvelles signatures.",
            "Solana : changer d'adresse ne sert à rien, puisque l'adresse est la clé publique. Il faut attendre les clés de secours annoncées."
          ]
        },
        {
          "type": "p",
          "texte": "Méfie-toi enfin des escrocs, qui profitent de l'inquiétude pour proposer de fausses solutions : un service de « migration post-quantique », un site qui te demande ta seed phrase pour « protéger » ton wallet. Ce sont des arnaques."
        },
        {
          "type": "avis",
          "texte": "il n'y a pas de raison de déplacer ses cryptos dans la précipitation, mais toutes les blockchains ne sont pas prêtes au même rythme. Ethereum s'est fixé un objectif, Solana prépare des clés de secours, Bitcoin n'a encore rien adopté : si le soupçon d'une attaque classique se confirme, c'est lui qui aura le plus de chemin à faire. Et une attaque d'abord réservée aux plus gros portefeuilles peut devenir moins chère avec le temps : quand ta blockchain proposera de nouvelles signatures, mieux vaudra ne pas tarder à les adopter."
        }
      ]
    },
    "actus": [
      {
        "titre": "Bitcoin prépare ses nouvelles signatures, et le plus long viendra après",
        "corps": [
          {
            "type": "p",
            "texte": "Aujourd'hui, la sécurité de tes bitcoins repose sur le lien à sens unique entre clé privée et clé publique expliqué plus haut. Pour ne plus dépendre de lui seul, il faut une nouvelle signature : le 3 décembre, neuf développeurs de Bitcoin en ont fait leur priorité. Ils précisent n'avoir connaissance d'aucune attaque concrète."
          },
          {
            "type": "st",
            "texte": "1. Qui fait quoi ?"
          },
          {
            "type": "liste",
            "items": [
              "Les développeurs écrivent. Les neuf signataires, qui s'expriment en leur nom propre, veulent rédiger leurs propositions d'ici fin janvier 2027, puis les faire relire en public.",
              "Des entreprises financent. Le Bitcoin Security Consortium, créé en juillet, réunit notamment BlackRock, Fidelity Digital Assets, Coinbase et Strategy. Il a promis 15 M$ sur trois ans et veut aussi faire relire et tester les propositions.",
              "Les utilisateurs décident. Une nouvelle règle ne s'applique que si le réseau l'adopte : ni les développeurs ni le consortium ne peuvent l'imposer. Pour Taproot, la dernière grande mise à jour, il a fallu près de quatre ans entre la première idée (janvier 2018) et l'activation (novembre 2021)."
            ]
          },
          {
            "type": "st",
            "texte": "2. Que faut-il changer ?"
          },
          {
            "type": "p",
            "texte": "Trois choses différentes, et aucune n'est adoptée à ce jour :"
          },
          {
            "type": "tableau",
            "entetes": [
              "Chantier",
              "À quoi il sert",
              "Où il en est"
            ],
            "lignes": [
              [
                "Une signature post-quantique",
                "Autoriser une dépense sans reposer uniquement sur les courbes elliptiques",
                "Propositions attendues d'ici fin janvier"
              ],
              [
                "Un nouveau type d'adresse (BIP-360)",
                "Garder les fonctions de Taproot, le format le plus récent, sans laisser la clé publique visible en permanence",
                "Brouillon"
              ],
              [
                "Une date limite pour les anciennes adresses (BIP-361)",
                "Pousser chacun à déplacer ses bitcoins, puis restreindre les anciennes signatures",
                "Brouillon"
              ]
            ]
          },
          {
            "type": "p",
            "texte": "Les deux brouillons, BIP-360 et BIP-361, viennent d'autres auteurs : les neuf développeurs pourront s'en inspirer ou s'en écarter."
          },
          {
            "type": "def",
            "terme": "BIP (Bitcoin Improvement Proposal)",
            "slug": "bip",
            "texte": "Un document public qui décrit une modification proposée pour Bitcoin. Avoir un numéro de BIP ne veut pas dire être accepté : le texte peut rester à l'état de brouillon ou ne jamais être activé."
          },
          {
            "type": "p",
            "texte": "Le nouveau type d'adresse ne suffit pas seul : BIP-360 ne contient pas de signature post-quantique. Au moment où tu dépenses, ta clé publique apparaît encore, pendant les quelques minutes où la transaction attend d'être inscrite dans un bloc : un attaquant assez rapide pourrait calculer ta clé privée et envoyer sa propre transaction avant la tienne. Il faut donc aussi la nouvelle signature."
          },
          {
            "type": "st",
            "texte": "3. Que faire des bitcoins qui ne bougeront pas ?"
          },
          {
            "type": "p",
            "texte": "Une fois la signature adoptée, tes bitcoins ne seront pas protégés automatiquement : tu devras les envoyer toi-même vers une nouvelle adresse. Certains se réveillent déjà : le 3 décembre, des bitcoins minés en 2009 et 2010, immobiles depuis près de dix-sept ans, ont été déplacés vers des adresses neuves qui cachent leur clé publique. Mais d'autres ne bougeront jamais, par exemple parce que leur propriétaire a perdu sa clé. Parmi eux, ceux dont la clé publique est visible seraient les plus exposés si les courbes elliptiques cédaient. Or on l'a vu plus haut : près d'un tiers des bitcoins ont aujourd'hui une clé visible, perdus ou non."
          },
          {
            "type": "p",
            "texte": "BIP-361 propose de fixer une échéance, en deux temps :"
          },
          {
            "type": "liste",
            "items": [
              "Phase A, environ trois ans après l'activation : plus personne ne peut envoyer de bitcoins vers une ancienne adresse. On peut encore en sortir les siens.",
              "Phase B, deux ans plus tard : l'ancienne signature ne suffit plus pour dépenser. Le propriétaire retardataire doit passer par une procédure de secours, qui reste à concevoir et ne couvrira peut-être pas tous les cas."
            ]
          },
          {
            "type": "p",
            "texte": "Il faut donc choisir entre deux risques. Sans échéance, si les courbes elliptiques cèdent, les bitcoins restés en arrière dont la clé publique est visible pourront être pris par le premier qui calculera leur clé privée. Avec une échéance, un propriétaire légitime peut perdre l'accès aux siens. Le désaccord est déjà public : Michael Saylor, de Strategy, refuse tout gel, c'est-à-dire toute règle qui empêcherait de dépenser d'anciens bitcoins."
          }
        ],
        "avis": "Le sort des anciens bitcoins divisera sans doute plus que la nouvelle signature. Bloquer des bitcoins, même pour les protéger, revient sur une promesse de départ : celui qui a la clé peut toujours dépenser. Une échéance annoncée longtemps à l'avance nous paraît pourtant préférable à un vol massif, et c'est une raison d'ouvrir ce débat tout de suite : même activé dès 2027, BIP-361 ne restreindrait les anciennes signatures qu'en 2032.",
        "source": "Delving Bitcoin (03/12) · BIP-360 et BIP-361 · Bitcoin Security Consortium · The Block"
      }
    ],
    "cours": [
      {
        "actif": "BTC",
        "nom": "Bitcoin",
        "prix": "~47 400 $",
        "var7j": "▼ −19,2 %",
        "sens": "down"
      },
      {
        "actif": "ETH",
        "nom": "Ether",
        "prix": "~1 450 $",
        "var7j": "▼ −11,5 %",
        "sens": "down"
      },
      {
        "actif": "SOL",
        "nom": "Solana",
        "prix": "~59 $",
        "var7j": "▼ −16,2 %",
        "sens": "down"
      },
      {
        "actif": "HYPE",
        "nom": "Hyperliquid",
        "prix": "~58 $",
        "var7j": "▼ −10,3 %",
        "sens": "down"
      },
      {
        "actif": "BNB",
        "nom": "",
        "prix": "~450 $",
        "var7j": "▼ −17,9 %",
        "sens": "down"
      }
    ],
    "cours7jLabel": "Depuis notre n°13 (7 jours)",
    "coursHeure": "22h25",
    "coursAvisCorps": [
      {
        "type": "st",
        "texte": "Ce qui a fait bouger les prix"
      },
      {
        "type": "p",
        "texte": "Le bitcoin est passé d'environ 59 000 $ le 3 décembre à un peu plus de 41 000 $ le 5, avant de remonter vers 47 000 $. Trois forces se sont additionnées."
      },
      {
        "type": "liste",
        "items": [
          "La peur sur la cryptographie. La chute commence le 3 décembre, au lendemain de l'alerte américaine expliquée plus haut. Le 4 au soir, une rumeur l'a accélérée : OpenAI aurait prouvé que des ordinateurs ordinaires peuvent faire le travail d'un ordinateur quantique. OpenAI l'a démentie. Ce qu'OpenAI et Anthropic ont confirmé le 5 est plus limité : des faiblesses mathématiques dans une partie de la cryptographie. La banque Bernstein juge, elle, que les développeurs de Bitcoin ont encore le temps de choisir de nouvelles signatures.",
          "Les positions à effet de levier. En vingt-quatre heures, jusqu'au 5 décembre midi, entre 3,4 et 3,8 Md$ de positions ont été liquidées sur les plateformes de dérivés, surtout des paris à la hausse. Les fermer de force revient à vendre : le prix baisse encore, ce qui déclenche d'autres liquidations.",
          "Les retraits des ETF bitcoin. Du 30 novembre au 4 décembre, 1,8 Md$ en sont sortis, la deuxième plus forte semaine de retraits de leur histoire. Ces retraits obligent les ETF à vendre du bitcoin, ce qui a ajouté à la baisse."
        ]
      },
      {
        "type": "p",
        "texte": "Deux rendez-vous américains arrivent : la décision de la Fed mercredi 9 décembre, puis l'inflation de novembre jeudi 10. Les marchés tiennent pour presque acquise une hausse d'un quart de point, à 4-4,25 %. Des taux plus hauts rendent les placements sans risque mieux payés, ce qui pèse sur le bitcoin. Mais l'économie américaine a perdu 6 000 emplois en novembre, ce qui pourrait inciter la Fed à ralentir ensuite."
      },
      {
        "type": "avis",
        "texte": "la peur a lancé la chute, mais c'est l'effet de levier qui l'a rendue aussi violente. Le rebond vient donc sans doute de la fin des ventes forcées, pas d'une bonne nouvelle sur la cryptographie. Tant qu'on ne sait pas quels algorithmes sont touchés, une simple rumeur peut encore faire chuter les prix."
      }
    ],
    "data": {
      "titre": "Le bitcoin chute, les revenus d'Hyperliquid bondissent de 84 %",
      "texte": "Du 30 novembre au 6 décembre, Hyperliquid, la plateforme de contrats perpétuels, a encaissé 32,8 M$ de revenus, contre 17,8 M$ la semaine précédente : +84 %, d'après DeFiLlama. Pendant cette même semaine, le bitcoin est tombé de 59 000 $ à un peu plus de 41 000 $ en trois jours.",
      "corps": [
        {
          "type": "image",
          "src": "/numeros/14/hyperliquid.png",
          "legende": "Revenus hebdomadaires d'Hyperliquid sur les six dernières semaines, d'après DeFiLlama."
        },
        {
          "type": "liste",
          "items": [
            "Les frais sont les mêmes à la hausse et à la baisse. Hyperliquid prélève un pourcentage du montant échangé. Au tarif de base, un ordre au marché de 10 000 $ coûte 4,50 $ (10 000 × 0,045 %), que tu paries sur la hausse ou sur la baisse du bitcoin.",
            "Une chute brutale multiplie les échanges. Certains ferment leur position, d'autres parient sur la baisse, d'autres encore sur un rebond. Les liquidations s'y ajoutent : quand la garantie d'un trader ne suffit plus, sa position est fermée de force, ce qui crée en général un échange de plus.",
            "Les trois jours de chute ont fait les deux tiers de la semaine : 22,2 M$ du 3 au 5 décembre. Dès le dimanche 6, les revenus étaient redescendus à 2,7 M$, proches des 2,4 M$ du dimanche précédent.",
            "Presque tout cet argent sert à acheter du HYPE, le jeton d'Hyperliquid. Un fonds automatique, l'Assistance Fund, convertit les frais en HYPE, qui sont ensuite brûlés, c'est-à-dire détruits. Cela ne suffit pas à faire monter le cours : le HYPE a perdu environ 10 % en sept jours."
          ]
        },
        {
          "type": "avis",
          "texte": "une plateforme d'échange gagne sur l'agitation, pas sur la hausse. En novembre, le bitcoin avait déjà perdu 23 %, mais sur un mois entier, et les revenus d'Hyperliquid étaient restés entre 16 et 20 M$ par semaine. C'est ce niveau qui permet de juger la plateforme : le bond à 32,8 M$ tient surtout à trois jours de chute brutale."
        },
        {
          "type": "p",
          "texte": "Sources : DeFiLlama · documentation d'Hyperliquid"
        }
      ]
    },
    "jeu": {
      "cta": "Si Bitcoin adopte de nouvelles adresses, des bitcoins resteront sur les anciennes : clé perdue, ou propriétaire qui n'a pas suivi. Et si une attaque devenait possible, une partie pourrait être volée. Réponds directement à ce mail avec A ou B, et dis-moi pourquoi : je lis tout, et je réponds.",
      "question": "Que devrait faire Bitcoin des bitcoins restés sur les anciennes adresses ?",
      "a": "fixer une date limite, puis les bloquer : après cette date, un voleur ne pourrait plus les prendre, mais un propriétaire en retard risquerait de perdre l'accès aux siens",
      "b": "ne jamais les bloquer : celui qui a la clé pourrait toujours dépenser, mais un voleur capable de la recalculer aussi"
    },
    "definitions": [
      {
        "terme": "Contrat immuable",
        "def": "Un smart contract dont personne ne peut modifier le code une fois en ligne, pas même ses créateurs. Personne ne peut donc en changer les règles pour bloquer tes fonds, mais personne ne peut non plus corriger une faille. C'est le cas de Tornado Cash. Voir ON ÉCLAIRE.",
        "slug": "contrat-immuable"
      },
      {
        "terme": "Signature post-quantique",
        "def": "Une signature conçue pour résister aussi aux futurs ordinateurs quantiques. Elle se calcule sur un ordinateur ordinaire : « post-quantique » décrit l'attaque à laquelle elle doit résister, pas la machine qui la produit. Elle remplace les courbes elliptiques par d'autres problèmes mathématiques. Sur Bitcoin, aucune n'est encore adoptée. Voir DANS LE FAISCEAU.",
        "slug": "signature-post-quantique"
      }
    ],
    "protocole": {
      "nom": "Chainlink SVR",
      "slug": "chainlink-svr",
      "bref": "Chainlink SVR (Smart Value Recapture) est un service destiné aux protocoles de prêt comme Aave. Quand un emprunteur est liquidé, il paie un bonus à celui qui le liquide. SVR met aux enchères le droit de liquider juste après une mise à jour du prix, puis partage l'argent de l'enchère entre le protocole et Chainlink. Tu n'as rien à y déposer et il ne te verse aucun rendement, mais il intervient dans les liquidations d'Aave : dans la nuit du 4 au 5 décembre, il y a récupéré 3,99 M$.",
      "etapes": [],
      "etapesCorps": [
        {
          "type": "st",
          "texte": "Qui est payé quand un emprunteur est liquidé ?"
        },
        {
          "type": "p",
          "texte": "Sur Aave, tu déposes une garantie et tu empruntes moins que sa valeur. Si cette garantie baisse trop, ton health factor, qui compare ta garantie à ta dette, passe sous 1 : c'est la liquidation. Un liquidateur, en pratique un robot, rembourse une partie de ta dette à ta place. En échange, il prend dans ta garantie la somme remboursée, plus l'essentiel d'un bonus."
        },
        {
          "type": "def",
          "terme": "Bonus de liquidation",
          "slug": "bonus-de-liquidation",
          "texte": "Le supplément payé par l'emprunteur, sur sa garantie, quand il est liquidé. Avec un bonus de 5 %, 1 000 $ de dette remboursés lui coûtent 1 050 $ de garantie. La plus grande part de ces 50 $ revient au liquidateur, pour le motiver à agir avant que la garantie ne vaille moins que la dette ; Aave en prélève une partie en frais."
        },
        {
          "type": "st",
          "texte": "Pourquoi faut-il passer le premier ?"
        },
        {
          "type": "p",
          "texte": "Aave ne connaît pas le prix de l'ETH par lui-même : il le lit dans un oracle, fourni par Chainlink."
        },
        {
          "type": "def",
          "terme": "Oracle",
          "slug": "oracle",
          "texte": "Le mécanisme qui fournit à une blockchain une information extérieure, comme le prix d'un actif. Pour l'ETH et le bitcoin, Chainlink publie un nouveau prix dès que le cours a bougé de 0,5 %."
        },
        {
          "type": "p",
          "texte": "Pour Aave, une position ne devient donc liquidable qu'au moment où le nouveau prix est publié. Tous les liquidateurs visent alors les mêmes bonus, et pour chaque position, le premier à passer après la mise à jour l'emporte. Pour être ce premier, chacun propose une part de son bonus aux block builders, les acteurs qui choisissent l'ordre des transactions dans un bloc."
        },
        {
          "type": "p",
          "texte": "Sans SVR, cette part du bonus quitte le protocole : elle va à ceux qui construisent les blocs, alors que la liquidation a lieu sur Aave, grâce à un prix fourni par Chainlink. Cet argent, gagné grâce à l'ordre des transactions dans un bloc, s'appelle la MEV (Maximal Extractable Value)."
        },
        {
          "type": "st",
          "texte": "Que change SVR ?"
        },
        {
          "type": "p",
          "texte": "SVR garde la course entre liquidateurs, mais il en fait une enchère dont le produit revient à Aave et à Chainlink :"
        },
        {
          "type": "liste",
          "items": [
            "1. Le même prix part par deux routes. La route publique alimente l'oracle classique de Chainlink. La route privée alimente l'oracle SVR, celui que lit Aave.",
            "2. Les liquidateurs enchérissent. Sur la route privée, ils voient arriver le nouveau prix et proposent un paiement pour liquider juste après sa publication. La meilleure offre l'emporte.",
            "3. Le prix et la liquidation entrent dans le même bloc. Aave lit le nouveau prix, la position devient liquidable, et le gagnant la liquide aussitôt.",
            "4. Le paiement est partagé. Selon la répartition actuelle, Aave en reçoit 65 % et Chainlink 35 %."
          ]
        },
        {
          "type": "image",
          "src": "/numeros/14/svr.png",
          "legende": "Avec SVR, ce que les liquidateurs paient pour passer les premiers revient à Aave et à Chainlink. La route publique ne sert qu'en secours."
        },
        {
          "type": "p",
          "texte": "Et si l'enchère ne fonctionne pas ? Si personne n'enchérit, le prix peut quand même être publié, sans liquidation associée. Si la route privée tombe en panne, la route publique prend le relais : Aave lit le prix de l'oracle classique après un délai réglable, cinq blocs dans la proposition de lancement de mars 2025, soit environ une minute sur Ethereum."
        },
        {
          "type": "p",
          "texte": "Reprenons nos 1 000 $ de dette, garantis par de l'ETH, avec un bonus de 5 %, soit 50 $. Aave prélève 20 % de ce bonus en frais, soit 10 $. Il reste 40 $ au liquidateur. Supposons qu'il soit prêt à en céder 10 pour passer le premier :"
        },
        {
          "type": "tableau",
          "entetes": [
            "",
            "Sans SVR",
            "Avec SVR"
          ],
          "lignes": [
            [
              "L'emprunteur paie",
              "50 $",
              "50 $"
            ],
            [
              "Le liquidateur garde",
              "30 $",
              "30 $"
            ],
            [
              "Les block builders reçoivent",
              "10 $",
              "0 $"
            ],
            [
              "Aave reçoit",
              "10 $",
              "16,50 $ (10 $ de frais + 6,50 $ d'enchère)"
            ],
            [
              "Chainlink reçoit",
              "0 $",
              "3,50 $"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Bonus et frais de l'ETH lus sur Aave V3 le 7 décembre. Exemple simplifié : en réalité, SVR ne récupère qu'une partie de cette valeur, et les block builders en gardent un peu."
        },
        {
          "type": "p",
          "texte": "À bonus égal, l'emprunteur perd 50 $ dans les deux cas. SVR change seulement le destinataire des 10 $ payés pour passer le premier. Il ne réduit pas le bonus, fixé par Aave, et n'évite pas la liquidation, qui dépend toujours du health factor."
        }
      ],
      "rendement": "",
      "rendementLabel": "Qui gagne quoi",
      "rendementCorps": [
        {
          "type": "p",
          "texte": "Dans la nuit du 4 au 5 décembre, le bitcoin et l'ETH ont perdu environ 16 % en cinq heures. En douze heures, 399,1 M$ de dette ont été remboursés par des liquidateurs sur Aave, un record pour le protocole, d'après LlamaRisk, le cabinet qui le conseille sur ses risques. Les emprunteurs ont payé 21,9 M$ de bonus, soit environ 5,5 % de la dette remboursée. Voici où est allé cet argent :"
        },
        {
          "type": "tableau",
          "entetes": [
            "Qui",
            "Montant reçu",
            "Part du bonus"
          ],
          "lignes": [
            [
              "Les liquidateurs",
              "environ 14,2 M$",
              "près des deux tiers"
            ],
            [
              "Aave, par ses frais de liquidation",
              "3,7 M$",
              "17 %"
            ],
            [
              "Aave, par SVR",
              "environ 2,6 M$",
              "12 %"
            ],
            [
              "Chainlink, par SVR",
              "environ 1,4 M$",
              "6 %"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "D'après LlamaRisk, du 4 décembre 18 h au 5 décembre 6 h (UTC). Montants de Chainlink et des liquidateurs : calcul CryptoLuciole."
        },
        {
          "type": "p",
          "texte": "Aave a donc touché 6,3 M$ sur ces liquidations, dont 2,6 M$ grâce à SVR. Deux précisions pour bien lire ces chiffres :"
        },
        {
          "type": "liste",
          "items": [
            "Les 14,2 M$ des liquidateurs ne sont pas un bénéfice net. Ils représentent environ 3,6 % de la dette remboursée, avant ce qu'ils ont pu verser aux block builders hors de SVR. Il faut encore revendre la garantie saisie : cette nuit-là, elle partait environ 2 % sous le prix de l'oracle auprès d'un teneur de marché, et environ 5 % en dessous sur les DEX. De quoi effacer une bonne partie du gain, voire la totalité.",
            "SVR n'a pas tout capté. Environ 119 M$ de dette ont été liquidés hors enchère, alors que la garantie était bien suivie par un oracle SVR. C'est possible quand un liquidateur agit dans un bloc suivant : le prix est déjà publié, il n'y a plus d'enchère à payer, et SVR ne récupère rien."
          ]
        }
      ],
      "risqueNiveau": "faible",
      "risqueSens": "faible",
      "risques": "Ce niveau mesure le risque que SVR ajoute à Aave, pas celui d'Aave lui-même. Il concerne surtout ceux qui y prêtent leurs cryptos. Si un prix arrive en retard pendant une chute, la liquidation commence en retard ; si la garantie finit par valoir moins que la dette, la différence devient de la bad debt, une dette que plus aucune garantie ne couvre.",
      "risquesCorps": [
        {
          "type": "p",
          "texte": "Nous le jugeons faible surtout parce que les seuils d'Aave laissent de la marge pour absorber un retard ; la route de secours, elle, couvre une panne de l'enchère. La nuit du 4 au 5 décembre a été un vrai test : moins de 1 $ de bad debt, alors qu'à un moment, sur le principal marché d'Aave, jusqu'à 272 M$ de dette étaient liquidables sans avoir encore été liquidés. Faible ne veut pas dire nul :"
        },
        {
          "type": "liste",
          "items": [
            "Un prix peut arriver en retard. Il passe désormais par un circuit privé, tenu par des acteurs spécialisés. Cette nuit-là, 78 % des prix passés par SVR ont atteint Aave en un bloc au plus. Mais en pleine chute, une mise à jour du prix de l'ETH a échoué, et Aave a gardé l'ancien prix, avec une mise à jour de retard, pendant environ deux minutes. C'est plus que le délai de secours proposé au lancement ; nous n'avons pas pu vérifier le réglage actuel.",
            "Les deux routes dépendent de Chainlink. Le secours protège d'une panne de l'enchère, pas d'un prix faux. Cette dépendance existait déjà avant SVR."
          ]
        },
        {
          "type": "avis",
          "texte": "SVR est une bonne affaire pour Aave : cette nuit-là, il a ajouté 2,6 M$ aux 3,7 M$ de frais de liquidation, soit 70 % de plus. Mais c'est un partage de revenus, pas une protection. Pour l'emprunteur, seul un bonus plus bas réduirait la facture, au risque d'attirer moins de liquidateurs au moment où Aave en a le plus besoin."
        }
      ],
      "badges": [
        {
          "label": "ce que SVR ajoute à Aave",
          "niveau": "faible",
          "sens": "faible"
        }
      ],
      "importance": "",
      "importanceCorps": []
    }
  },
  // ===== Numéro 15 (généré par drafts/build_issue.py depuis drafts/issue-15/) =====

  {
    "id": "15",
    "numero": 15,
    "vignette": "/vignettes/morpho.jpg",
    "date": "Jeudi 24 décembre 2026",
    "titre": "Un avis de la SEC sur les pools de lending",
    "excerpt": "Ce que dit la SEC sur les pools de lending, et pourquoi ni Aave ni Morpho ne remplissent sa condition ; la faille Ledger et ce qu'il faut faire ; les paris sur la guerre et la mort ; quatre innovations DeFi de 2026 ; l'USDS et ses deux gros détenteurs.",
    "notion": {
      "titre": "Un avis de la SEC sur les pools de lending",
      "corps": [
        {
          "type": "p",
          "texte": "Le 16 décembre, la SEC, le régulateur américain des marchés financiers, a publié un avis sur les pools de lending. La question : y déposer des actifs, est-ce une vente de titres financiers ? Si oui, l'opération devrait être enregistrée auprès de la SEC."
        },
        {
          "type": "p",
          "texte": "L'avis répond que non pour les pools ouverts à tous, à une condition : personne ne doit pouvoir peser de façon importante sur le rendement. Il n'y a alors rien à enregistrer, ni pour ceux qui proposent ou administrent le pool, ni pour les déposants, ni pour les emprunteurs."
        },
        {
          "type": "p",
          "texte": "L'avis n'a pas de force juridique et ne porte que sur le droit américain. Il ne cite aucun protocole, mais si on applique son critère à la lettre, ni Aave ni Morpho, deux des principaux protocoles de lending, ne remplissent la condition."
        },
        {
          "type": "st",
          "texte": "Avant tout, rappelons comment est déterminé le rendement sur ce type de pool (Aave, Morpho, etc.)"
        },
        {
          "type": "p",
          "texte": "Dans un pool de lending, ton rendement vient des intérêts que paient les emprunteurs. Il dépend donc directement de la quantité empruntée. Plus les fonds déposés sont empruntés, plus le taux augmente : cela décourage les nouveaux emprunts et encourage les remboursements. Sur Aave et Morpho, l'objectif est d'environ 90 % de fonds empruntés pour l'USDC : les 10 % restants sont disponibles pour les retraits et pour de nouveaux emprunts."
        },
        {
          "type": "p",
          "texte": "Prenons l'USDC sur Aave (V3, Ethereum). Voici ce que paient les emprunteurs, au 24/12 :"
        },
        {
          "type": "liste",
          "items": [
            "Jusqu'à 90 % empruntés : taux = 1 % + 3,7 % × (part empruntée ÷ 90 %). À 45 % empruntés, cela donne 2,85 %, et 4,7 % à 90 %.",
            "Au-delà de 90 % : le taux prend 1 point de plus à chaque point emprunté. À 95 % empruntés, il atteint 9,7 %."
          ]
        },
        {
          "type": "image",
          "src": "/numeros/15/taux-aave-usdc.png",
          "legende": "Taux payé par les emprunteurs d'USDC sur Aave V3 (Ethereum), selon la part des fonds empruntée. Réglages lus dans le contrat le 24/12."
        },
        {
          "type": "p",
          "texte": "Cette formule fait partie des règles écrites dans le code du protocole, avec des réglages propres à chaque pool. D'autres fixent les garanties acceptées, le montant qu'on peut emprunter avec chacune, et les frais, c'est-à-dire la part des intérêts que le pool garde. Selon le pool, ces règles peuvent être figées, ou quelqu'un peut les modifier après ton dépôt. C'est ce pouvoir que la SEC examine."
        },
        {
          "type": "st",
          "texte": "Que veut dire « peser de façon importante sur le rendement » ?"
        },
        {
          "type": "p",
          "texte": "L'avis ne donne pas de définition, mais il cite cinq exemples de pouvoirs. Si quelqu'un peut en exercer un, directement ou indirectement, le pool ne remplit pas la condition, même si ce pouvoir ne sert jamais :"
        },
        {
          "type": "liste",
          "items": [
            "Régler le taux. Quelqu'un peut modifier la formule : les emprunteurs paient alors plus ou moins, et ton rendement change avec.",
            "Choisir les actifs acceptés. Quelqu'un peut modifier la liste des garanties acceptées.",
            "Changer le LTV. Quelqu'un peut le modifier.",
            "Modifier les frais. Quelqu'un peut les augmenter ou les réduire (reserve factor sur Aave). Plus les frais montent, moins tu gagnes.",
            "Déplacer les fonds vers un autre pool. Quelqu'un peut prêter ton argent ailleurs, à un autre taux et avec un autre risque."
          ]
        },
        {
          "type": "def",
          "terme": "LTV (loan-to-value)",
          "slug": "ltv",
          "texte": "La dette rapportée à la valeur de la garantie : emprunter 60 $ contre 100 $ de garantie donne un LTV de 60 %. Au-delà d'un seuil fixé pour chaque garantie, celle-ci peut être vendue pour rembourser la dette."
        },
        {
          "type": "p",
          "texte": "Prenons les frais. Tu déposes 10 000 USDC dans un pool où 90 % des dépôts sont empruntés, à 5 % par an, et sans frais. Sur un an, tu touches 450 $ (10 000 × 90 % × 5 %). Si les responsables du pool fixent les frais à 20 % des intérêts, il te reste 360 $ (450 − 90). Les emprunteurs paient toujours autant."
        },
        {
          "type": "p",
          "texte": "Ton rendement peut aussi baisser sans que personne ne décide rien. Des emprunteurs remboursent, ou de nouveaux déposants ajoutent des fonds : la part empruntée passe de 90 à 80 %, et le taux suit la formule, de 5 à 4,5 % par exemple. Tu touches là aussi 360 $ (10 000 × 80 % × 4,5 %)."
        },
        {
          "type": "p",
          "texte": "Tu perds 90 $ dans les deux cas, mais le critère de l'avis ne concerne que le premier : quelqu'un a le pouvoir de changer ton rendement."
        },
        {
          "type": "p",
          "texte": "L'avis semble poser plus de questions qu'il ne donne de réponses :"
        },
        {
          "type": "liste",
          "items": [
            "À partir de quel effet est-ce « important » ? L'avis ne fixe aucun seuil : un petit changement de frais compte-t-il autant qu'un gros ?",
            "Et si c'est une DAO qui a le pouvoir de décider d'une modification ? L'avis vise ceux qui proposent ou administrent le pool, et « toute autre personne ». Il ne dit pas si un vote de gouvernance, réparti entre de nombreux votants, compte aussi, et les avocats qui l'ont commenté ne sont pas d'accord entre eux.",
            "Que devient un pool où quelqu'un a un de ces pouvoirs ? L'avis ne donne aucune conséquence.",
            "Et les titres financiers tokenisés, sont-ils soumis à d'autres règles ? Les pools qui en prêtent, ou qui les acceptent en garantie, sont exclus de l'avis."
          ]
        },
        {
          "type": "st",
          "texte": "Qui détient ces pouvoirs sur Aave et Morpho ?"
        },
        {
          "type": "p",
          "texte": "Voici ce que donnent ces cinq exemples sur Aave et Morpho. Ce rapprochement est le nôtre, pas celui de la SEC."
        },
        {
          "type": "p",
          "texte": "Sur Aave, les réglages d'un pool peuvent changer après ton dépôt. La DAO, c'est-à-dire la gouvernance du protocole, les modifie par un vote. Des comités restreints peuvent aussi en changer certains sans vote."
        },
        {
          "type": "p",
          "texte": "Sur Morpho, tu peux prêter de deux façons :"
        },
        {
          "type": "liste",
          "items": [
            "Dans un marché : tu prêtes un seul actif, contre une seule garantie. Les règles sont figées à la création, sauf les frais, que la gouvernance de Morpho peut activer.",
            "Dans un vault : ton dépôt est réparti entre plusieurs de ces marchés, sélectionnés par un curateur."
          ]
        },
        {
          "type": "def",
          "terme": "Curateur",
          "slug": "curateur",
          "texte": "Celui qui décide dans quels marchés un vault peut prêter, et jusqu'à quel montant pour chacun. Dans ces limites, un allocateur (allocator) déplace l'argent d'un marché à l'autre."
        },
        {
          "type": "tableau",
          "entetes": [
            "Pouvoir",
            "Aave",
            "Marché Morpho",
            "Vault Morpho"
          ],
          "lignes": [
            [
              "Régler le taux",
              "La DAO ou un comité",
              "Personne : la formule est figée",
              "Personne directement, mais l'allocateur peut changer de marché"
            ],
            [
              "Choisir les actifs acceptés",
              "La DAO, ou un comité (V4)",
              "Personne",
              "Le curateur, en choisissant les marchés"
            ],
            [
              "Changer le LTV",
              "La DAO ou un comité",
              "Personne",
              "Le curateur, en choisissant les marchés"
            ],
            [
              "Modifier les frais",
              "La DAO, ou un comité (V4)",
              "La gouvernance de Morpho : 0 % aujourd'hui, 25 % au maximum",
              "Le curateur ou le propriétaire du vault"
            ],
            [
              "Déplacer les fonds",
              "Personne aujourd'hui, mais la DAO, ou un comité (V4), peut l'autoriser",
              "Personne",
              "L'allocateur"
            ]
          ]
        },
        {
          "type": "p",
          "texte": "Aave : USDC sur Ethereum, au 22/12. V4 est la version la plus récente d'Aave."
        },
        {
          "type": "p",
          "texte": "À la lettre, aucun des trois ne remplit la condition, car un seul de ces pouvoirs suffit pour en sortir. Sur Aave, la DAO ou un comité peut modifier presque tous les réglages. Dans un vault Morpho, le curateur choisit les marchés. Un marché Morpho s'en rapproche le plus, puisque tout y est figé sauf les frais, mais la gouvernance peut les activer."
        },
        {
          "type": "p",
          "texte": "Même constat sur Fluid, où la gouvernance garde la main sur les réglages, et sur Euler, sauf pour les vaults dont le créateur a renoncé à ses pouvoirs."
        },
        {
          "type": "p",
          "texte": "Les réactions les plus enthousiastes viennent de ceux qui y ont intérêt. Le fonds a16z parle d'une « immense victoire » pour la crypto, et Morpho d'un « pas de géant » pour le lending aux États-Unis. Or Morpho a tout à gagner à être vu comme conforme, et a16z est l'un de ses investisseurs. À l'inverse, l'avocat Yuriy Brisov estime que peu de pools existants remplissent la condition."
        },
        {
          "type": "avis",
          "texte": "cet avis ressemble à une exemption, mais à la lettre, ni Aave ni Morpho n'en profitent tels quels. Il faudrait un pool que personne ne peut modifier, donc que personne ne peut non plus adapter si une garantie s'effondre. Pour tous les autres, la SEC ne dit pas ce qu'ils risquent. L'avis a tout de même une utilité : il montre aux développeurs comment construire un pool qui échappe aux règles des titres financiers. Mais sans force juridique, c'est un signal, pas une protection."
        }
      ]
    },
    "actus": [
      {
        "titre": "Faille Ledger : si tu es concerné, la mise à jour ne suffit pas",
        "corps": [
          {
            "type": "p",
            "texte": "Le 11 décembre, Ledger a alerté ses utilisateurs sur une faille qui touche surtout les adresses Bitcoin Taproot, celles qui commencent par bc1p. Pour chaque signature, le Ledger tire un nombre secret au hasard, qui protège ta clé privée. Or ce tirage était en partie prévisible. Avec une cinquantaine de signatures faites depuis la même adresse, un attaquant peut retrouver la clé privée, sans jamais toucher à ton Ledger."
          },
          {
            "type": "p",
            "texte": "Galaxy Research a repéré 25 retraits suspects, pour un total de 5,67 BTC (environ 280 000 $)."
          },
          {
            "type": "st",
            "texte": "Es-tu concerné ?"
          },
          {
            "type": "liste",
            "items": [
              "Oui, si tu as envoyé des bitcoins depuis une adresse bc1p avec une application Bitcoin antérieure à la version 2.6.0 (2.2.10 sur Nano S).",
              "Oui aussi, si tu utilises l'application Ledger de Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi ou Solar.",
              "Non pour tes bitcoins, si tu n'utilises que des adresses bc1q ou, d'après Bitcoin News, si ton adresse bc1p a seulement reçu des bitcoins."
            ]
          },
          {
            "type": "st",
            "texte": "Que faire ?"
          },
          {
            "type": "liste",
            "items": [
              "Mets à jour ton Ledger et l'application concernée.",
              "Puis déplace tes fonds dès aujourd'hui. Ledger recommande de créer une nouvelle phrase de 24 mots ou, pour le bitcoin, d'utiliser au minimum un autre compte ou une adresse bc1q. L'adresse suivante du même compte Taproot ne suffit pas.",
              "Si tu as des Ordinals ou des Runes, transfère-les en premier, avec un wallet qui les prend en charge."
            ]
          }
        ],
        "avis": "un hardware wallet garde ta clé hors ligne, mais les signatures qu'il produit restent publiques pour toujours. La mise à jour protège les prochaines, pas celles qui sont déjà sur la blockchain.",
        "source": "Ledger · Galaxy Research, via Bitcoin News et BigGo"
      },
      {
        "titre": "Le Congrès américain vote l'interdiction des paris sur la guerre et la mort",
        "corps": [
          {
            "type": "p",
            "texte": "Le 21 décembre, la Chambre des représentants a adopté le DEATH BETS Act, un mois après le Sénat. Il ne manque plus que la signature de Donald Trump. Les marchés de prédiction enregistrés auprès de la CFTC, le régulateur américain des produits dérivés, ne pourraient plus proposer :"
          },
          {
            "type": "liste",
            "items": [
              "un pari qui mentionne la guerre, le terrorisme, un assassinat ou une opération de l'armée américaine ;",
              "un pari dont l'issue dépend surtout de la mort d'une personne."
            ]
          },
          {
            "type": "p",
            "texte": "Une règle de la CFTC écartait déjà les paris sur la guerre, le terrorisme et l'assassinat. Mais début décembre, le régulateur a adopté une version plus souple, pas encore en vigueur, pour pouvoir décider au cas par cas. La loi lui retire ce choix."
          }
        ],
        "avis": "cette loi risque surtout de déplacer ces paris. Kalshi, enregistré aux États-Unis, la soutient, mais ça ne lui coûte pas grand-chose : la plateforme affirme déjà les interdire. La version internationale de Polymarket, elle, n'est pas enregistrée auprès de la CFTC : elle n'est donc pas visée, et propose encore des paris sur des conflits.",
        "source": "Texte de la loi (S. 4035) · StockAnalysis · Cointelegraph · Engadget"
      }
    ],
    "cours": [
      {
        "actif": "BTC",
        "nom": "Bitcoin",
        "prix": "~49 800 $",
        "var7j": "▲ +9 %",
        "sens": "up"
      },
      {
        "actif": "ETH",
        "nom": "Ether",
        "prix": "~1 580 $",
        "var7j": "▲ +8 %",
        "sens": "up"
      },
      {
        "actif": "SOL",
        "nom": "Solana",
        "prix": "~62 $",
        "var7j": "▲ +7 %",
        "sens": "up"
      },
      {
        "actif": "HYPE",
        "nom": "Hyperliquid",
        "prix": "~70 $",
        "var7j": "▲ +6 %",
        "sens": "up"
      },
      {
        "actif": "BNB",
        "nom": "",
        "prix": "~469 $",
        "var7j": "▲ +6 %",
        "sens": "up"
      }
    ],
    "cours7jLabel": "7 jours",
    "coursHeure": "17h49",
    "coursAvisCorps": [
      {
        "type": "liste",
        "items": [
          "Le bitcoin a gagné plus de 4 000 $ en une semaine, sans cause confirmée. La presse évoque des recherches d'Anthropic jugées rassurantes sur la menace quantique, et le peu d'échanges à Noël, qui amplifie les mouvements.",
          "D'après les prévisions des marchés, la Fed devrait encore relever son taux le 27 janvier : les marchés y voient environ 85 % de chances. Ce taux est à 4-4,25 % depuis la hausse du 9 décembre.",
          "La raison est l'inflation : 3,4 % sur un an en novembre, hors énergie et alimentation, alors que la Fed vise toujours 2 %. Néanmoins, le pétrole a perdu environ 23 % depuis son plus haut de l'année, fin mars : si cette baisse se poursuit, elle pourrait aider l'inflation à ralentir."
        ]
      },
      {
        "type": "avis",
        "texte": "la hausse des taux de janvier est déjà en grande partie dans les prix. C'est la suite qui comptera : Goldman Sachs n'attend plus de hausse après janvier, UBS en prévoit une autre en mars."
      }
    ],
    "data": {
      "titre": "Le nombre d'USDS en circulation remonte, mais deux portefeuilles en détiennent plus d'un quart",
      "texte": "Notre numéro 13 revenait sur l'USDS, le stablecoin de Sky : son prix était resté proche de 1 $, mais la quantité en circulation était passée de 6,9 à 3,1 Md$ entre la mi-octobre et fin novembre. Elle est remontée à 4,5 Md$. Sur ces 1,4 Md$ de hausse, l'équivalent de 1,2 Md$ vient de deux portefeuilles, dont on ne connaît pas les propriétaires. Ils détiennent ensemble 27 % des USDS.",
      "corps": [
        {
          "type": "image",
          "src": "/numeros/15/usds-remontee.png",
          "legende": "USDS en circulation depuis le 1er octobre, d'après DeFiLlama. En doré, les échanges des deux portefeuilles."
        },
        {
          "type": "avis",
          "texte": "cette remontée ne prouve pas que la confiance est revenue, seulement que deux gros détenteurs sont arrivés. S'ils repartent, la quantité d'USDS en circulation peut rechuter aussi vite."
        },
        {
          "type": "p",
          "texte": "Sources : DeFiLlama · lecture de la blockchain Ethereum (24/12)"
        }
      ]
    },
    "jeu": {
      "cta": "À la lettre, ni Aave ni Morpho ne remplissent la condition de la SEC, car certaines règles peuvent encore changer. Réponds directement à ce mail avec A ou B, et dis-moi pourquoi : je lis tout, et je réponds.",
      "question": "Pour prêter tes USDC, tu préfères :",
      "a": "un pool que personne ne peut modifier, même si une garantie s'effondre",
      "b": "un pool que quelqu'un peut adapter en cas de problème, mais dont il peut aussi changer les règles"
    },
    "definitions": [
      {
        "terme": "Curateur",
        "def": "Celui qui décide dans quels marchés un vault peut prêter, et jusqu'à quel montant pour chacun. Quand tu déposes dans ce vault, c'est donc à lui que tu fais confiance. Voir ON ÉCLAIRE.",
        "slug": "curateur"
      },
      {
        "terme": "Nonce (signature)",
        "def": "Un nombre secret, tiré au hasard et utilisé une seule fois, qui protège la clé privée à chaque signature. S'il est en partie prévisible, chaque signature révèle un peu d'information sur la clé. C'est la cause de la faille Ledger. Voir DANS LE FAISCEAU.",
        "slug": "nonce"
      }
    ],
    "protocole": {
      "nom": "4 innovations DeFi",
      "slug": "",
      "bref": "Quatre protocoles ont changé cette année une chose précise dans la DeFi : la façon de séparer les risques, de fixer un taux, d'utiliser ses cryptos en garantie et de calculer un prix.",
      "etapes": [],
      "etapesCorps": [
        {
          "type": "st",
          "texte": "Aave V4 : séparer les risques sans séparer l'argent"
        },
        {
          "type": "p",
          "texte": "Sur Aave V3, toutes les garanties d'un marché partagent le même grand pool. Ajouter un actif risqué augmente donc le risque de tous les déposants, et tous les emprunteurs paient le même taux, que leur garantie soit solide ou non. Aave pouvait ouvrir un marché à part, mais il fallait alors y attirer de nouveaux dépôts."
        },
        {
          "type": "p",
          "texte": "Aave V4, lancé en mars, garde une réserve d'argent commune, le Hub, mais crée des marchés séparés, les Spokes, chacun avec ses garanties, ses règles et un plafond d'emprunt. Tu déposes et tu empruntes dans un Spoke, mais l'argent est conservé dans le Hub."
        },
        {
          "type": "p",
          "texte": "Imagine un Hub de 100 M$ d'USDC : un Spoke prudent pourrait en emprunter jusqu'à 80 M$, un nouveau Spoke plus risqué seulement 10 M$."
        },
        {
          "type": "image",
          "src": "/numeros/15/loupe-aave-v4.png",
          "legende": "Exemple avec trois Spokes : plus un marché est risqué, plus son plafond est bas."
        },
        {
          "type": "p",
          "texte": "Deux choses changent :"
        },
        {
          "type": "liste",
          "items": [
            "Un nouveau marché ne part plus de zéro. Il peut prêter l'argent de la réserve dès son ouverture, dans la limite de son plafond. Aave peut donc accepter une nouvelle garantie sans y exposer toute la réserve.",
            "Chacun paie selon sa garantie. Par exemple, si le taux de base est de 5 %, tu paies 5 % avec de l'ETH en garantie, mais 6,5 % avec un actif plus risqué. Avant, celui qui apportait une bonne garantie payait aussi pour le risque des autres."
          ]
        },
        {
          "type": "p",
          "texte": "La limite : le plafond limite la perte possible, il ne l'annule pas. Si un marché risqué laisse une dette impayée, elle peut encore retomber sur les déposants de la réserve commune. Et comme tout l'argent passe par cette réserve, une faille à cet endroit toucherait tout le monde, rappelle Sherlock, qui a audité le code."
        },
        {
          "type": "st",
          "texte": "Morpho Midnight : prêter et emprunter à taux fixe"
        },
        {
          "type": "p",
          "texte": "Sur Aave ou Morpho Blue, une formule fait varier le taux en permanence. Midnight, lancé en juillet, permet de prêter ou d'emprunter à un taux fixe, jusqu'à une date connue d'avance. Ici, pas de formule : prêteurs et emprunteurs publient des offres, et le taux est fixé quand ils se mettent d'accord."
        },
        {
          "type": "image",
          "src": "/numeros/15/loupe-midnight.png",
          "legende": "Tu prêtes 98 USDC, tu en reçois 100 six mois plus tard : environ 4,1 % par an"
        },
        {
          "type": "p",
          "texte": "L'autre nouveauté se voit moins : une offre ne bloque pas l'argent. Sur d'anciens protocoles à taux fixe, comme Notional, l'argent attendait un emprunteur sans rien rapporter, et les prêteurs sont partis, selon l'analyste aixbt. Ici, un vault Morpho peut proposer les mêmes fonds sur des centaines de marchés à la fois. En attendant, ils continuent de rapporter le taux variable. Cette possibilité est toute récente : elle date de la mi-décembre."
        },
        {
          "type": "p",
          "texte": "La limite : pour récupérer ton argent avant la date prévue, tu dois trouver quelqu'un qui rachète ton prêt, parfois moins cher. Au bout de trois mois, si les taux sont montés à 6 %, tes 98 USDC prêtés se revendent environ 98,50 USDC, contre 99 si les taux n'avaient pas bougé. Et si la garantie d'un emprunteur s'effondre, les prêteurs peuvent perdre une partie de leur argent. On détaille tout dans notre numéro 10."
        },
        {
          "type": "st",
          "texte": "Hyperliquid : tout ton compte sert de garantie"
        },
        {
          "type": "p",
          "texte": "Avant, pour trader en dollars sans vendre tes bitcoins, tu devais les déposer dans un protocole de lending, emprunter des USDC, puis les envoyer sur Hyperliquid. Avec le portfolio margin, tes cryptos garantissent directement tes trades, dans un seul compte : si tu manques d'USDC pour trader, le compte les emprunte automatiquement."
        },
        {
          "type": "image",
          "src": "/numeros/15/loupe-hyperliquid.png",
          "legende": "Le lending est intégré à la plateforme : les USDC viennent d'autres utilisateurs, qui touchent des intérêts."
        },
        {
          "type": "p",
          "texte": "Avec 20 000 $ de BTC, tu peux emprunter jusqu'à 10 000 USDC (50 %) sans rien vendre. Pour un emprunt simple, sans trade ouvert, une partie de ta garantie est vendue si ta dette dépasse 75 % de sa valeur : ici, si tes BTC ne valent plus que 13 300 $ environ, soit une baisse d'un tiers. Et les USDC que tu n'utilises pas rapportent des intérêts."
        },
        {
          "type": "p",
          "texte": "Surtout, les gains d'un côté compensent les pertes de l'autre. Imagine que tu détiens 1 BTC et que tu ouvres un pari à la baisse sur 1 BTC. Si le bitcoin prend 5 000 $, ton pari perd 5 000 $, mais ton bitcoin les gagne : ton compte n'a presque pas bougé. Avant, le pari était garanti à part, en USDC, et pouvait être liquidé alors que tu n'avais rien perdu au total. Des traders utilisent cette combinaison pour toucher le funding, les intérêts que les parieurs à la hausse versent souvent aux parieurs à la baisse."
        },
        {
          "type": "p",
          "texte": "La limite : le BTC déposé est en fait de l'UBTC, un jeton émis par le pont Unit, dont tu dépends aussi. Et si tes bitcoins baissent pendant que tes trades perdent, c'est tout le compte qui risque la liquidation. Il faut aussi avoir plus de 10 000 $ sur son compte ou un gros volume d'échanges."
        },
        {
          "type": "st",
          "texte": "Metric : un pool qui suit le prix du marché"
        },
        {
          "type": "p",
          "texte": "Un pool classique, comme ceux d'Uniswap, calcule son prix à partir de ses réserves. Quand l'ETH monte ailleurs, il le vend encore à l'ancien prix : des arbitragistes en profitent, et ce sont les déposants qui perdent. Un pool Metric ne calcule pas son prix : il reçoit celui du marché par un oracle, puis ajoute une petite marge qui rémunère les déposants."
        },
        {
          "type": "image",
          "src": "/numeros/15/loupe-metric.png",
          "legende": "Exemple avec 1 ETH, qui vient de passer de 1 500 à 1 530 $."
        },
        {
          "type": "p",
          "texte": "Pour le déposant, c'est aussi plus simple. Sur Uniswap V3, tu choisis une fourchette de prix, et si le marché en sort, ton argent ne rapporte plus rien tant que tu ne l'as pas déplacé. Sur Metric, les dépôts suivent le prix tout seuls."
        },
        {
          "type": "p",
          "texte": "Tout l'argent déposé sert près du prix actuel, il en faut donc peu : 2,2 Md$ échangés en sept jours avec 36 M$ déposés."
        },
        {
          "type": "p",
          "texte": "La limite : tout dépend de la qualité de ce prix. S'il est un peu en retard, des traders plus rapides en profitent encore, comme on l'a vu dans notre dossier sur Metric : sur une semaine fin octobre, les 22 plus grands pools avaient reperdu environ 60 % de la marge gagnée. Et le protocole reste concentré : fin octobre, deux gestionnaires de pools faisaient environ 90 % des échanges, d'après Castle Labs."
        }
      ],
      "rendement": "",
      "rendementLabel": "Qui te paie",
      "rendementCorps": [
        {
          "type": "tableau",
          "entetes": [
            "Innovation",
            "Qui te paie si tu déposes"
          ],
          "lignes": [
            [
              "Aave V4",
              "Les emprunteurs, à taux variable"
            ],
            [
              "Midnight",
              "Un emprunteur, à taux fixe"
            ],
            [
              "Hyperliquid",
              "Les traders qui empruntent tes USDC (environ 3 % par an au 24 décembre)"
            ],
            [
              "Metric",
              "Les traders, par la marge ajoutée au prix"
            ]
          ]
        }
      ],
      "risqueNiveau": "moyen",
      "risqueSens": "moyen",
      "risques": "Ces quatre innovations sont jeunes, leur code a donc été peu éprouvé. Nous classons Metric en risque élevé : c'est la plus récente, et son prix dépend entièrement d'un oracle.",
      "risquesCorps": [],
      "badges": [
        {
          "label": "Aave V4, Midnight, Hyperliquid",
          "niveau": "moyen",
          "sens": "moyen"
        },
        {
          "label": "Metric",
          "niveau": "élevé",
          "sens": "eleve"
        }
      ],
      "importance": "",
      "importanceCorps": []
    }
  }
];

// Petite fonction utilitaire : retrouver un numéro par son id.
export function getIssue(id: string): Issue | undefined {
  return issues.find((n) => n.id === id);
}

// GÉNÉRÉ par drafts/articles/convert_dossier.py depuis drafts/articles/post-quantique/dossier.md — ne pas éditer à la main,
// modifier le markdown puis relancer le script.
import type { DossierPartie } from "./dossiers";

export const POST_QUANTIQUE_PARTIES: DossierPartie[] = [
  {
    id: "introduction",
    titre: "Après la panique, le chantier : comment Bitcoin et Ethereum préparent leurs nouvelles signatures",
    sections: [
      {
        id: "introduction-chapo",
        blocs: [
          {
            type: "p",
            texte: "Le 7 décembre, [notre numéro 14](https://www.cryptoluciole.com/numeros/14) faisait le point sur une inquiétude : les courbes elliptiques, qui protègent les clés des wallets, sont peut-être moins solides qu'on le pensait. Le danger dépend surtout d'une question : **la clé publique d'un wallet est-elle déjà visible ?**",
          },
          {
            type: "p",
            texte: "Ce qui s'est passé depuis :",
          },
          {
            type: "liste",
            items: [
              "le 7 décembre au soir, dix développeurs de Bitcoin ont publié un plan concret : une nouvelle adresse et de nouvelles signatures ;",
              "après dix jours de débat, ils l'ont remplacé le 17 décembre par une version moins contraignante, **Waystone** ; une proposition concurrente, Hashcover, reste en discussion ;",
              "la signature post-quantique proposée pour Bitcoin, SHRINCS, a maintenant son propre BIP (*Bitcoin Improvement Proposal*, proposition de modification du fonctionnement de la blockchain), le BIP-363, pas encore adopté ;",
              "des plateformes n'ont pas attendu et ont déplacé leurs réserves vers des adresses qui cachent leur clé publique : environ 32 000 bitcoins pour River et environ 340 000 pour Binance ;",
              "côté Ethereum, l'Ethereum Foundation s'est déclarée le 8 décembre en « *war mode* » (mode guerre) tant que le réseau n'est pas protégé, et les développeurs ont écarté en décembre une vingtaine de propositions pour donner la priorité au post-quantique.",
            ],
          },
          {
            type: "p",
            texte: "Au sommaire :",
          },
          {
            type: "listenum",
            items: [
              "**Le problème en cinq minutes** : ce qu'est une signature, les deux menaces qui pèsent sur elle, ce qui est exposé.",
              "**La réponse de Bitcoin** : qui propose quoi, les deux nouvelles signatures, la nouvelle adresse, le débat, le prix à payer, la migration, les bitcoins qui ne bougeront pas, le calendrier.",
              "**La réponse d'Ethereum** : changer la signature de son compte, les smart contracts, le problème des validateurs, le calendrier, les comptes qui ne migreront pas.",
              "**Face à face** : Bitcoin et Ethereum comparés, et ce que ça change pour les détenteurs.",
            ],
          },
          {
            type: "box",
            ton: "essentiel",
            items: [
              "Aucune attaque publique ne casse aujourd'hui les clés de Bitcoin ou d'Ethereum. Des faiblesses ont été signalées dans une partie de la cryptographie actuelle. Les courbes des wallets sont peut-être concernées, mais rien ne le prouve.",
              "Bitcoin a un plan concret, Waystone : une nouvelle adresse, et deux nouvelles signatures au choix. P-521, une courbe elliptique plus grande, est légère mais ne résiste pas à l'ordinateur quantique. SHRINCS, qui repose sur le hachage, y résiste mais pèse de 548 à 5 777 octets, contre 64 aujourd'hui.",
              "Une nouvelle adresse Bitcoin ne sera donc pas forcément post-quantique : les auteurs prévoient P-521 pour les transactions quotidiennes et SHRINCS en secours, facultatif. Une proposition concurrente, Hashcover, garde la courbe actuelle à la place de P-521.",
              "Rien n'est adopté. Pour rappel, Taproot, la dernière grande mise à jour, a mis près de quatre ans à être adoptée.",
              "Ethereum suit une autre voie : laisser chaque compte changer de signature. L'objectif est d'activer les mises à jour nécessaires en 2027.",
              "Sur les deux chaînes, personne n'a encore décidé du sort des fonds dont les propriétaires ne feront rien.",
            ],
          },
          {
            type: "p",
            texte: "*Ce dossier n'est pas un conseil en investissement. Les informations sont arrêtées au 19 décembre 2026.*",
          },
        ],
      },
    ],
  },
  {
    id: "partie-1",
    bandeau: "PARTIE I — Le problème en cinq minutes",
    sections: [
      {
        id: "i-1-signer-c-est-prouver-qu-on-a-la-cle-sans-la-montrer",
        titre: "I.1 Signer, c'est prouver qu'on a la clé sans la montrer",
        blocs: [
          {
            type: "p",
            texte: "Quand on envoie des bitcoins, le réseau doit vérifier que l'ordre vient bien du propriétaire. Il ne peut pas lui demander sa clé privée : elle serait inscrite sur la blockchain, et n'importe qui pourrait ensuite vider le wallet.",
          },
          {
            type: "p",
            texte: "Le wallet fabrique donc une **signature** : un petit bloc de données calculé à partir de la clé privée et de la transaction. Avec la clé publique, tout le monde peut vérifier que cette signature n'a pu être produite que par le détenteur de la clé privée. Personne ne peut en déduire la clé privée elle-même.",
          },
          {
            type: "p",
            texte: "Tout repose sur un calcul à sens unique.",
          },
          {
            type: "def",
            terme: "Courbe elliptique",
            texte: "L'outil mathématique qui relie la clé privée à la clé publique. Dans un sens (de la clé privée à la clé publique), le calcul est immédiat ; dans l'autre (de la clé publique à la clé privée), il est hors de portée avec les méthodes connues publiquement. Bitcoin et Ethereum utilisent la même courbe, appelée secp256k1.",
            slug: "courbe-elliptique",
          },
          {
            type: "p",
            texte: "La clé privée d'un wallet Bitcoin est un nombre tiré au hasard, d'environ 78 chiffres. La courbe permet d'en calculer la clé publique en une fraction de seconde. Faire l'inverse demanderait, avec les meilleures méthodes publiques, de l'ordre de 2^128 opérations, un nombre à 39 chiffres. Un milliard d'ordinateurs faisant chacun un milliard d'opérations par seconde y passeraient environ 10 000 milliards d'années.",
          },
          {
            type: "p",
            texte: "La sécurité d'un wallet tient à cet écart. Si quelqu'un trouvait comment remonter de la clé publique à la clé privée, il pourrait signer à la place du propriétaire, et dépenser ses fonds.",
          },
        ],
      },
      {
        id: "i-2-deux-menaces-differentes",
        titre: "I.2 Deux menaces différentes",
        blocs: [
          {
            type: "p",
            texte: "Ce calcul à sens unique peut être cassé de deux façons.",
          },
          {
            type: "st",
            texte: "L'ordinateur quantique : une menace connue, pour plus tard",
          },
          {
            type: "p",
            texte: "En 1994, le mathématicien Peter Shor a décrit une méthode, l'**algorithme de Shor**, qui permettrait à un ordinateur quantique de retrouver la clé privée à partir de la clé publique en un temps raisonnable. La méthode est connue et admise, mais aucun ordinateur quantique existant n'est assez puissant pour l'appliquer à une vraie clé. Les progrès sont toutefois rapides, et l'inquiétude grandit. D'où les **signatures post-quantiques**, conçues pour résister à cette machine.",
          },
          {
            type: "st",
            texte: "Une meilleure attaque mathématique",
          },
          {
            type: "p",
            texte: "Le 2 décembre, des agences américaines, dont la NSA, ont annoncé que des entreprises d'IA, OpenAI et Anthropic, leur avaient signalé des faiblesses dans une partie de la cryptographie actuelle (voir [notre numéro 14](https://www.cryptoluciole.com/numeros/14)). Si ces faiblesses touchaient les courbes des wallets, l'attaque tournerait sur des ordinateurs classiques, sans attendre la machine quantique.",
          },
          {
            type: "tableau",
            entetes: [
              "Au 19 décembre",
              "Ce qu'on sait",
            ],
            lignes: [
              [
                "Confirmé",
                "• Des faiblesses existent dans une partie de la cryptographie actuelle • Selon OpenAI et Anthropic, elles ne menacent pas le public dans l'immédiat • Les standards post-quantiques ne sont pas touchés",
              ],
              [
                "Soupçonné",
                "• Que secp256k1, la courbe de Bitcoin et d'Ethereum, en fasse partie",
              ],
              [
                "Ni nommé, ni publié",
                "• L'algorithme visé et la méthode d'attaque",
              ],
            ],
          },
          {
            type: "p",
            texte: "Le 3 décembre, neuf développeurs de Bitcoin écrivaient n'avoir connaissance d'« aucune attaque concrète ». Le 7, dix développeurs ouvraient leur proposition en constatant que la confiance dans la solidité de secp256k1 « semble s'éroder ». C'est cette perte de confiance, plus qu'une attaque démontrée, qui pousse à changer de signature.",
          },
          {
            type: "st",
            texte: "Pourquoi le hachage n'est pas touché de la même façon",
          },
          {
            type: "def",
            terme: "Hachage",
            texte: "Une opération qui transforme n'importe quelle donnée en une empreinte de taille fixe. Comme avec la courbe, le même départ donne toujours le même résultat, et on ne sait pas revenir en arrière. On ne sait pas non plus fabriquer deux données qui ont la même empreinte. SHA-256, l'algorithme de hachage de Bitcoin, produit des empreintes de 32 octets.",
          },
          {
            type: "p",
            texte: "Le hachage est l'autre calcul à sens unique de Bitcoin. Il sert à fabriquer la plupart des adresses à partir de la clé publique, à relier chaque bloc au précédent et à miner. Il ne repose pas sur une courbe, et l'algorithme de Shor ne s'y applique pas.",
          },
          {
            type: "p",
            texte: "Contre le hachage, l'ordinateur quantique est beaucoup moins efficace que contre les courbes. Le NIST, l'agence américaine des normes, juge donc suffisant le niveau de sécurité des signatures par hachage comme celle proposée pour Bitcoin.",
          },
          {
            type: "p",
            texte: "Aucun des signalements de décembre ne porte sur le hachage.",
          },
          {
            type: "p",
            texte: "Des deux calculs à sens unique, c'est donc la courbe qui pose problème :",
          },
          {
            type: "liste",
            items: [
              "**la courbe elliptique** est la plus exposée, et c'est là que les conséquences seraient les plus graves : c'est elle qui sépare la clé publique de la clé privée. Si elle cède, quiconque voit une clé publique peut calculer la clé privée et dépenser les fonds ;",
              "**le hachage** résiste aux deux menaces.",
            ],
          },
          {
            type: "p",
            texte: "C'est pour cela que SHRINCS, la signature post-quantique proposée pour Bitcoin, n'utilise que du hachage (SHA-256), sans courbe elliptique. Bitcoin dépend déjà du hachage, et pas seulement pour cacher la clé publique : une signature porte toujours sur l'empreinte de la transaction, et chaque bloc contient l'empreinte du précédent. Si le hachage cédait, on pourrait détourner des signatures ou falsifier d'anciens blocs.",
          },
          {
            type: "figure",
            id: 1,
            cle: "post-quantique-1",
            titre: "De la clé privée à l'adresse",
            legende: "La clé privée donne la clé publique par la courbe elliptique ; la clé publique donne l'adresse par le hachage. Les deux calculs sont à sens unique. C'est la courbe qui est menacée (ordinateur quantique, et peut-être une nouvelle attaque classique) : si elle est cassée, on peut remonter à la clé privée. Le hachage, lui, résiste aux deux menaces : c'est sur lui que repose la signature post-quantique proposée pour Bitcoin.",
          },
        ],
      },
      {
        id: "i-3-ce-qui-est-expose",
        titre: "I.3 Ce qui est exposé",
        blocs: [
          {
            type: "p",
            texte: "Si la courbe elliptique cédait, on pourrait donc remonter de la clé publique à la clé privée. Encore faut-il voir la clé publique. Or elle n'est pas toujours visible :",
          },
          {
            type: "liste",
            items: [
              "sur la plupart des adresses Bitcoin, elle reste cachée derrière l'adresse tant qu'on n'a fait que recevoir ;",
              "elle apparaît sur la blockchain dès le premier envoi depuis cette adresse ;",
              "sur les adresses Taproot (qui commencent par bc1p), elle est visible dès la réception.",
            ],
          },
          {
            type: "p",
            texte: "Plus de détails dans [notre numéro 14](https://www.cryptoluciole.com/numeros/14).",
          },
          {
            type: "p",
            texte: "Les clés publiques visibles aujourd'hui :",
          },
          {
            type: "liste",
            items: [
              "près d'un tiers des bitcoins, environ 7 millions selon Galaxy Research ;",
              "dont 1,71 million sur les toutes premières adresses de Bitcoin (2009-2010), qui affichent leur clé publique en clair. Beaucoup n'ont jamais bougé : leurs propriétaires ont peut-être perdu leurs clés.",
            ],
          },
          {
            type: "p",
            texte: "La mise à jour de Bitcoin ne protégera pas les adresses actuelles : elles garderont la signature d'aujourd'hui. Pour être protégé, chacun devra envoyer ses bitcoins vers une nouvelle adresse, qui accepte la nouvelle signature.",
          },
          {
            type: "p",
            texte: "*Sources : CISA, NSA et ONCD (02/12) ; OpenAI et Anthropic (05/12) ; NIST ; déclaration commune et proposition sur Delving Bitcoin (03/12 et 07/12) ; Galaxy Research ; Coininsider et The Block (05/12 et 17/12), pour River et Binance ; Delving Bitcoin, fil 3199.*",
          },
        ],
      },
    ],
  },
  {
    id: "partie-2",
    bandeau: "PARTIE II — La réponse de Bitcoin",
    sections: [
      {
        id: "ii-1-qui-propose-quoi-et-quand",
        titre: "II.1 Qui propose quoi, et quand",
        blocs: [
          {
            type: "st",
            texte: "Le 3 décembre : une déclaration commune",
          },
          {
            type: "p",
            texte: "Neuf développeurs parmi les plus actifs de Bitcoin, dont Pieter Wuille et Matt Corallo, ont publié une déclaration commune.",
          },
          {
            type: "p",
            texte: "Ils font des signatures post-quantiques leur « priorité absolue » et promettent des propositions d'ici fin janvier 2027 : une signature, la façon de l'utiliser dans les règles de dépense de Bitcoin, et au moins un nouveau type d'adresse. Ils précisent que l'adoption « dépendra des utilisateurs de Bitcoin ».",
          },
          {
            type: "st",
            texte: "Le 7 décembre : un premier plan",
          },
          {
            type: "p",
            texte: "Quatre jours plus tard, l'un d'eux, Antoine Poinsot, a publié avec neuf autres contributeurs un plan concret sur [Delving Bitcoin](https://delvingbitcoin.org/t/3338), le forum public des développeurs de Bitcoin. Il prévoit une nouvelle adresse, où l'on pourrait utiliser deux nouvelles signatures :",
          },
          {
            type: "liste",
            items: [
              "**SHRINCS**, qui repose sur le hachage et résiste à l'ordinateur quantique (II.2) ;",
              "**P-521**, qui repose sur une courbe elliptique plus grande que celle d'aujourd'hui (II.2).",
            ],
          },
          {
            type: "p",
            texte: "Dans ce plan, chaque wallet est censé prévoir SHRINCS dans ses adresses.",
          },
          {
            type: "st",
            texte: "Le 11 décembre : une contre-proposition",
          },
          {
            type: "p",
            texte: "D'autres développeurs, autour de James O'Beirne, jugent ce plan trop complexe. Ils publient **Hashcover**, qui garde la nouvelle adresse et SHRINCS, mais pas P-521.",
          },
          {
            type: "st",
            texte: "Le 17 décembre : Waystone",
          },
          {
            type: "p",
            texte: "Après dix jours de critiques, les auteurs du plan du 7 décembre le remplacent par [Waystone](https://delvingbitcoin.org/t/3789). Il garde la nouvelle adresse et les deux signatures, mais SHRINCS y devient facultative.",
          },
          {
            type: "st",
            texte: "Un consortium d'entreprises pour financer les travaux",
          },
          {
            type: "p",
            texte: "Le Bitcoin Security Consortium, créé en juillet, réunit notamment BlackRock, Fidelity Digital Assets, Coinbase et Strategy. Le 7 décembre, ils se sont engagés à financer les propositions, à participer à leur vérification et à leurs tests, et à soutenir le déploiement de celle qui fera consensus.",
          },
          {
            type: "st",
            texte: "Waystone ou Hashcover : il faudra un soft fork",
          },
          {
            type: "p",
            texte: "Waystone et Hashcover ajoutent tous deux un nouveau type d'adresse à Bitcoin. Il faut pour cela modifier les règles du réseau, par une mise à jour appelée soft fork.",
          },
          {
            type: "def",
            terme: "Soft fork",
            texte: "Une mise à jour qui ajoute une règle à Bitcoin sans invalider les anciennes. Les nœuds qui ne se mettent pas à jour continuent d'accepter les blocs : ils ne vérifient simplement pas la nouvelle règle. À l'inverse, un hard fork assouplit ou change les règles : les nœuds qui ne se mettent pas à jour rejettent les nouveaux blocs et se retrouvent sur une chaîne à part.",
            slug: "soft-fork",
          },
          {
            type: "p",
            texte: "Un soft fork ne s'active que si le réseau l'adopte :",
          },
          {
            type: "listenum",
            items: [
              "les développeurs publient un BIP et son code ;",
              "les mineurs, les opérateurs de nœuds, les plateformes et les wallets choisissent de le faire tourner ou non ;",
              "la règle entre en vigueur au terme d'une procédure d'activation. Pour Taproot, il a fallu que 90 % des blocs sur une période d'environ deux semaines signalent leur accord.",
            ],
          },
          {
            type: "p",
            texte: "Taproot a mis près de quatre ans entre la première idée, en janvier 2018, et l'activation, en novembre 2021.",
          },
          {
            type: "st",
            texte: "Où on en est au 19 décembre",
          },
          {
            type: "tableau",
            entetes: [
              "",
              "État",
            ],
            lignes: [
              [
                "SHRINCS, la signature",
                "Proposition complète, le BIP-363, en cours d'examen",
              ],
              [
                "La nouvelle adresse",
                "Proposition en cours d'examen, le BIP-360",
              ],
              [
                "Waystone, le plan d'ensemble",
                "Publié sur le forum, pas encore un BIP",
              ],
              [
                "Hashcover, la contre-proposition",
                "Premières versions des BIP et code publiés",
              ],
              [
                "Activation",
                "Aucune date",
              ],
            ],
          },
          {
            type: "p",
            texte: "Un *signet* non officiel (une copie de Bitcoin où les bitcoins n'ont aucune vraie valeur) permet déjà d'essayer SHRINCS.",
          },
          {
            type: "p",
            texte: "*Sources : Delving Bitcoin, fils 3166, 3338, 3559 et 3789 ; dépôt des BIP ; Bitcoin Security Consortium ; hashcover.org ; The Block (08/12 et 18/12) ; shrincsnet.com.*",
          },
        ],
      },
      {
        id: "ii-2-les-deux-nouvelles-signatures",
        titre: "II.2 Les deux nouvelles signatures",
        blocs: [
          {
            type: "p",
            texte: "Waystone, le plan du 17 décembre (II.1), prévoit deux signatures, avec des rôles différents : P-521 pour les transactions quotidiennes, SHRINCS en secours.",
          },
          {
            type: "st",
            texte: "P-521 : la méthode actuelle, avec une courbe plus grande",
          },
          {
            type: "p",
            texte: "P-521 fonctionne comme la signature d'aujourd'hui, avec une courbe elliptique, mais bien plus grande : ses clés font 521 bits, contre 256 pour secp256k1, la courbe actuelle. Elle est légère, mais comme toutes les courbes, elle ne résiste pas à l'ordinateur quantique.",
          },
          {
            type: "st",
            texte: "SHRINCS : une signature par hachage",
          },
          {
            type: "p",
            texte: "SHRINCS ne repose que sur le hachage (I.2), sans aucune courbe. Elle résiste donc à l'ordinateur quantique, mais elle est lourde. Elle servirait surtout si les courbes elliptiques étaient menacées.",
          },
          {
            type: "st",
            texte: "Ce que chacune protège",
          },
          {
            type: "tableau",
            entetes: [
              "",
              "Face à une attaque mathématique contre secp256k1, trouvée par une IA par exemple",
              "Face à un ordinateur quantique",
            ],
            lignes: [
              [
                "P-521",
                "Protégé, sauf si l'attaque touche aussi les grandes courbes",
                "Non protégé dès que la clé publique a été vue",
              ],
              [
                "SHRINCS",
                "Protégé",
                "Protégé",
              ],
            ],
          },
          {
            type: "p",
            texte: "Hashcover, la contre-proposition, prévoit aussi SHRINCS en secours, mais garde la courbe actuelle pour les transactions quotidiennes (II.4).",
          },
          {
            type: "st",
            texte: "SHRINCS pas à pas : révéler des nombres secrets",
          },
          {
            type: "p",
            texte: "Signer avec du hachage seul est possible, mais avec une limite : chaque clé ne sert qu'une fois. SHRINCS est conçue pour contourner cette limite.",
          },
          {
            type: "p",
            texte: "À chaque dépense, le wallet joint à la transaction une signature, qui prouve qu'il détient la clé privée (I.1). Aujourd'hui, cette preuve repose sur la courbe. Avec le hachage, elle fonctionne autrement :",
          },
          {
            type: "tableau",
            entetes: [
              "",
              "Aujourd'hui (courbe)",
              "Avec le hachage",
            ],
            lignes: [
              [
                "**Clé privée**",
                "Un nombre secret",
                "Une série de nombres secrets, créés par le wallet",
              ],
              [
                "**Clé publique**",
                "Calculée avec la courbe",
                "Les empreintes de ces nombres",
              ],
              [
                "**Signature**",
                "Un calcul fait avec la clé privée",
                "Une partie des nombres secrets, révélée",
              ],
              [
                "**Si la courbe est cassée**",
                "Un voleur qui voit la clé publique retrouve la clé privée",
                "Rien ne change : on ne remonte pas d'une empreinte au nombre",
              ],
            ],
          },
          {
            type: "p",
            texte: "Pour vérifier la signature, le réseau hache les nombres révélés et compare avec la clé publique. Si les empreintes correspondent, l'ordre vient bien du propriétaire : lui seul connaissait ces nombres.",
          },
          {
            type: "st",
            texte: "Signer avec des nombres secrets : ça marche, mais une seule fois",
          },
          {
            type: "p",
            texte: "Les nombres secrets sont rangés par paires. **Signer, c'est révéler un nombre de chaque paire.** C'est la transaction qui détermine lequel : une autre transaction demanderait d'autres nombres.",
          },
          {
            type: "p",
            texte: "**Après une signature, tout va bien.** Tout le monde connaît un nombre par paire, ceux de cette transaction. Pour en signer une autre à la place du propriétaire, il manquerait des nombres.",
          },
          {
            type: "p",
            texte: "**Après deux signatures avec la même clé, il y a un risque.** La deuxième transaction a révélé d'autres nombres, et certaines paires sont maintenant connues en entier. En combinant les nombres des deux signatures, quelqu'un peut signer une transaction que le propriétaire n'a jamais voulue.",
          },
          {
            type: "figure",
            id: 2,
            cle: "post-quantique-2",
            titre: "Une signature, puis deux",
            legende: "Exemple réduit à quatre paires, avec des nombres secrets de quatre chiffres. Après une signature, un seul nombre est connu par paire. Après une deuxième, les paires 1 et 2 sont connues en entier : on peut y choisir l'un ou l'autre nombre, et donc signer d'autres transactions à la place du propriétaire.",
          },
          {
            type: "p",
            texte: "On parle donc de signatures **à usage unique** : une clé ne doit signer qu'une fois.",
          },
          {
            type: "st",
            texte: "Une signature très lourde",
          },
          {
            type: "p",
            texte: "Une vraie clé compte 256 paires. Signer oblige donc à révéler 256 nombres secrets de 32 octets, soit 8 192 octets, contre 64 pour une signature **Schnorr**, celle qu'utilisent aujourd'hui les adresses Taproot. Les versions réelles réduisent beaucoup ce poids, mais restent bien plus lourdes que Schnorr.",
          },
          {
            type: "p",
            texte: "**On sait donc signer avec du hachage seul, mais une telle clé a deux défauts : elle ne sert qu'une fois, alors qu'une adresse peut avoir à signer plusieurs fois, et sa signature est très lourde.**",
          },
          {
            type: "st",
            texte: "Et s'il faut signer plusieurs fois avec la même adresse ?",
          },
          {
            type: "p",
            texte: "Sur Bitcoin, un solde n'est pas une somme unique : chaque versement reçu reste séparé (on parle d'UTXO, une sortie de transaction non dépensée) et se dépense avec sa propre signature. Dépenser trois versements reçus sur la même adresse demande donc trois signatures, donc trois clés à usage unique.",
          },
          {
            type: "p",
            texte: "La solution : préparer ces clés d'avance et les rassembler sous une seule clé publique, grâce à un arbre.",
          },
          {
            type: "def",
            terme: "Arbre de Merkle",
            texte: "Une façon de résumer une liste de données en une seule empreinte. On hache les données deux par deux, puis les résultats deux par deux, jusqu'à n'en garder qu'une. Les données de départ sont les feuilles de l'arbre, la dernière empreinte est sa racine. Pour prouver qu'une feuille fait partie de l'arbre, il suffit de donner les quelques empreintes qui la relient à la racine : c'est son chemin.",
            slug: "arbre-de-merkle",
          },
          {
            type: "p",
            texte: "Ici, les feuilles sont des clés à usage unique, et la racine est la clé publique. Pour signer :",
          },
          {
            type: "listenum",
            items: [
              "le wallet regarde son compteur, qui indique la prochaine clé libre : n° 1, puis n° 2, puis n° 3 ;",
              "il signe avec cette clé, et joint son chemin, qui prouve qu'elle fait bien partie de l'arbre ;",
              "il avance le compteur d'un cran.",
            ],
          },
          {
            type: "p",
            texte: "On parle de signature **avec compteur** (*stateful* en anglais). Les signatures actuelles de Bitcoin n'en ont pas : la seed (la phrase de récupération) suffit à tout refaire, sur n'importe quel appareil.",
          },
          {
            type: "p",
            texte: "Dans SHRINCS, la clé n° 1 est la plus proche de la racine, et chaque clé suivante en est un peu plus loin. Le chemin à joindre s'allonge donc à chaque signature : 548 octets avec la clé n° 1, un peu plus ensuite, jusqu'à 4 615 octets au maximum.",
          },
          {
            type: "p",
            texte: "Si SHRINCS servait aux transactions quotidiennes, avec un arbre par adresse, les signatures resteraient pour la plupart proches de 548 octets : la plupart des wallets donnent une adresse neuve à chaque réception, et la première dépense utilise la clé n° 1, la plus légère. Selon un relevé publié sur le forum, 91 % des clés utilisées en 2026 n'ont signé qu'une seule transaction.",
          },
          {
            type: "figure",
            id: 3,
            cle: "post-quantique-3",
            titre: "L'arbre de clés et son compteur",
            legende: "La clé publique est la racine d'un arbre dont les feuilles sont des clés à usage unique. Le compteur désigne la prochaine clé libre ; chaque signature joint le chemin qui relie sa clé à la racine. Si une sauvegarde restaurée ramène le compteur en arrière, le wallet réutilise une clé qui a déjà servi, et deux signatures sur la même clé peuvent permettre, selon les transactions, d'en fabriquer une fausse.",
          },
          {
            type: "p",
            texte: "**L'arbre permet donc de signer plusieurs fois, mais crée un nouveau risque : le wallet doit retenir où en est son compteur, et ne jamais se tromper.**",
          },
          {
            type: "box",
            ton: "piege",
            titre: "Le compteur qui recule",
            texte: "Deux signatures avec la même clé peuvent permettre, selon les transactions, d'en fabriquer une fausse qui envoie les bitcoins ailleurs. D'où la consigne de Ledger : le compteur ne doit jamais être sauvegardé ni restauré. Trois cas le faussent :",
            items: [
              "restaurer une ancienne sauvegarde complète de l'appareil : si elle date du moment où le compteur était à 3, et qu'il est à 6 aujourd'hui, le wallet repart à 3 et réutilise la clé n° 3, qui a déjà servi ;",
              "faire signer deux appareils en même temps avec la même seed ;",
              "produire une signature sans la publier : selon Ledger, elle consomme quand même une clé, et le compteur doit avancer.",
            ],
          },
          {
            type: "p",
            texte: "Les concepteurs de SHRINCS posent donc une règle : un wallet qui n'est pas sûr de son compteur refuse de signer avec l'arbre.",
          },
          {
            type: "st",
            texte: "Et si le wallet a perdu son compteur ?",
          },
          {
            type: "p",
            texte: "Il faut alors pouvoir signer sans compteur. On prépare une très grande réserve de clés, et c'est l'empreinte de la transaction qui désigne la clé à utiliser. Par exemple, en simplifiant, si cette empreinte commence par 0042, le wallet prend la clé n° 42 de la réserve. Le wallet n'a rien à retenir : la même transaction mène toujours à la même clé. On parle de signature **sans compteur**.",
          },
          {
            type: "p",
            texte: "Deux transactions différentes peuvent tomber sur la même clé : ces clés doivent donc pouvoir servir plusieurs fois. Elles sont construites autrement : chaque signature ne révèle qu'une toute petite partie de leurs nombres secrets. La sécurité baisse un peu à chaque réutilisation, et la réserve est assez grande pour rester sûre jusqu'à 2^40 signatures, environ 1 100 milliards : de quoi signer mille fois par seconde pendant près de 35 ans.",
          },
          {
            type: "p",
            texte: "En contrepartie, la signature est très lourde : 5 777 octets, environ 90 fois une signature Schnorr. La signature doit en effet joindre la clé utilisée et le chemin qui la relie à la clé publique. Avec une réserve de cette taille, ce chemin est très long.",
          },
          {
            type: "st",
            texte: "SHRINCS peut signer avec ou sans compteur",
          },
          {
            type: "p",
            texte: "SHRINCS, conçue par Jonas Nick, de Blockstream, et Mikhail Kudinov, réunit l'arbre avec compteur et la réserve sans compteur, tirés de la même seed, sous une seule clé publique. Sa preuve de sécurité est encore en cours de rédaction et de vérification.",
          },
          {
            type: "liste",
            items: [
              "**Avec le compteur** : l'appareil qui a créé la clé tient le compteur et signe avec l'arbre, à partir de 548 octets.",
              "**Repartir de la seed** (appareil perdu, nouvel appareil) : le wallet n'a plus son compteur. Il passe automatiquement à la réserve sans compteur, à 5 777 octets. Sans compteur, il ne peut plus se tromper de clé : les fonds restent accessibles, on perd seulement les signatures les plus légères.",
            ],
          },
          {
            type: "figure",
            id: 4,
            cle: "post-quantique-4",
            titre: "SHRINCS : une clé, deux façons de signer",
            legende: "Une seule clé publique couvre deux réserves tirées de la même seed : un arbre avec compteur, qui donne des signatures de 548 octets et plus, et une réserve sans compteur, qui donne des signatures de 5 777 octets. Tant que l'appareil connaît son compteur, il signe avec l'arbre ; si le wallet est restauré depuis la seed, il passe à la réserve sans compteur. Les fonds restent accessibles dans les deux cas.",
          },
          {
            type: "p",
            texte: "**Avec SHRINCS, une clé sert donc plusieurs fois, et un compteur perdu ne bloque pas les fonds. Son défaut reste le poids.** C'est l'une des raisons pour lesquelles Waystone et Hashcover la prévoient en secours, et non pour les transactions quotidiennes.",
          },
          {
            type: "p",
            texte: "*Sources : Jonas Nick, Blockstream Research ; Blockstream ; Ledger, Charles Guillemet (16/09/2026) ; BIP-363 ; Delving Bitcoin, fil 3338 (relevé des signatures, 08/12).*",
          },
        ],
      },
      {
        id: "ii-3-la-nouvelle-adresse",
        titre: "II.3 La nouvelle adresse",
        blocs: [
          {
            type: "p",
            texte: "P-521 est légère, SHRINCS résiste à l'ordinateur quantique. Waystone crée une nouvelle adresse, qui permet de réunir les deux et d'utiliser l'une ou l'autre selon le moment.",
          },
          {
            type: "st",
            texte: "Une adresse, deux signatures possibles",
          },
          {
            type: "p",
            texte: "Une adresse Bitcoin sert à recevoir des fonds, mais elle fixe aussi la condition à remplir pour les dépenser. Aujourd'hui, c'est le plus souvent une signature faite avec la clé privée du propriétaire. La nouvelle adresse, qui commencerait par bc1z, permettrait les deux : P-521 et SHRINCS.",
          },
          {
            type: "p",
            texte: "Chaque wallet choisit : il peut prévoir P-521 seule, SHRINCS seule, ou les deux, et n'utiliser que l'une des deux à chaque dépense.",
          },
          {
            type: "figure",
            id: 5,
            cle: "post-quantique-5",
            titre: "La nouvelle adresse",
            legende: "Une même adresse peut accepter deux signatures : P-521 pour les dépenses courantes, SHRINCS en secours. Le secours est facultatif : sans lui, rien ne protège d'un ordinateur quantique une fois la clé P-521 vue.",
          },
          {
            type: "p",
            texte: "*Cette adresse reprend une autre proposition, BIP-360, où elle s'appelle P2MR.*",
          },
          {
            type: "st",
            texte: "Si P-521 est menacée",
          },
          {
            type: "p",
            texte: "Le propriétaire utilise la signature de secours, SHRINCS, pour déplacer ses bitcoins vers une adresse qui n'accepte plus P-521. S'il n'a encore rien dépensé depuis son adresse, sa clé P-521 n'a jamais été visible : personne n'a pu l'attaquer.",
          },
          {
            type: "box",
            ton: "piege",
            titre: "Réutiliser une adresse fait perdre la protection",
            texte: "Une dépense signée avec P-521 montre la clé P-521 à tout le monde. Si des bitcoins restent sur cette adresse, ou y arrivent plus tard, celui qui casserait P-521 pourrait les prendre, même si le propriétaire a prévu SHRINCS en secours.\nD'où la règle : une adresse ne sert qu'à une seule dépense, qui la vide d'un coup, et ce qui reste part vers une adresse neuve. La plupart des wallets Bitcoin changent déjà d'adresse tout seuls.",
          },
          {
            type: "p",
            texte: "**Une adresse bc1z ne sera donc pas forcément post-quantique : tout dépend de la présence de SHRINCS.** Et personne ne peut le voir de l'extérieur, puisque l'adresse ne dit pas quelles signatures elle accepte.",
          },
          {
            type: "p",
            texte: "*Sources : Delving Bitcoin, fils 3338 et 3789 ; BIP-360.*",
          },
        ],
      },
      {
        id: "ii-4-le-debat-quelle-signature-pour-les-transactions-quotidi",
        titre: "II.4 Le débat : quelle signature pour les transactions quotidiennes ?",
        blocs: [
          {
            type: "st",
            texte: "Pourquoi pas SHRINCS ?",
          },
          {
            type: "p",
            texte: "Les auteurs de Waystone ne la croient pas adaptée aux transactions quotidiennes, pour trois raisons :",
          },
          {
            type: "liste",
            items: [
              "**le poids** (jusqu'à dix fois plus) ;",
              "**les multisigs** (2 signatures sur 3, par exemple) : SHRINCS ne sait pas les fusionner en une seule, il faut donc payer pour chacune ;",
              "**l'xpub**, une clé publique « mère » qui permet à un commerçant, par exemple, de créer une adresse par client sans pouvoir dépenser : elle ne fonctionne pas avec le hachage.",
            ],
          },
          {
            type: "p",
            texte: "En secours, ces défauts comptent moins : on ne paierait ce poids que le jour de l'alerte.",
          },
          {
            type: "st",
            texte: "Pourquoi P-521 ?",
          },
          {
            type: "p",
            texte: "Elle est légère, compatible avec l'xpub après adaptation, et beaucoup de logiciels la connaissent déjà. Sa courbe, deux fois plus grande, résisterait beaucoup mieux à une attaque mathématique. Mais elle a trois défauts :",
          },
          {
            type: "liste",
            items: [
              "elle ne résiste pas à l'ordinateur quantique ;",
              "elle est environ quatre fois plus lente à vérifier que la signature actuelle, selon les estimations ;",
              "elle vient du NIST, l'agence américaine des normes, dont une partie des développeurs se méfie.",
            ],
          },
          {
            type: "st",
            texte: "Le Tripwire, une idée abandonnée",
          },
          {
            type: "p",
            texte: "Le plan du 7 décembre poussait les wallets à prévoir SHRINCS. Si la courbe P-521 était cassée un jour, un signal d'alarme, le **Tripwire**, aurait pu bloquer les dépenses signées avec elle.",
          },
          {
            type: "p",
            texte: "Plusieurs développeurs ont refusé, par crainte d'ouvrir la voie au gel de bitcoins (II.8). Waystone a supprimé le Tripwire, et SHRINCS est devenue facultative. Les wallets qui ne l'auront pas prévue devront donc déplacer leurs bitcoins une deuxième fois.",
          },
          {
            type: "st",
            texte: "Faut-il garder la courbe actuelle ?",
          },
          {
            type: "p",
            texte: "C'est le principal désaccord avec **Hashcover**, la contre-proposition du 11 décembre (II.1), qui garde la courbe actuelle au lieu de P-521. Les deux plans cachent la clé publique derrière l'adresse. Est-ce suffisant ?",
          },
          {
            type: "liste",
            items: [
              "**Oui, selon Hashcover.** Tant que personne ne voit la clé, personne ne peut l'attaquer, et rien n'est prouvé contre secp256k1. On peut donc continuer à l'utiliser pour les transactions quotidiennes, avec SHRINCS en secours.",
              "**Non, selon Waystone.** Une clé finit souvent par être vue : à chaque dépense, ou quand une adresse est réutilisée. Selon un relevé publié sur le forum, 5,36 millions de bitcoins sont sur des adresses qui ont déjà dépensé. Waystone remplace donc la courbe actuelle par P-521.",
            ],
          },
          {
            type: "figure",
            id: 6,
            cle: "post-quantique-6",
            titre: "Cacher la clé suffit-il ?",
            legende: "Hashcover et Waystone cachent tous deux la clé publique derrière l'adresse. La différence apparaît quand la clé est vue : avec Hashcover, les fonds peuvent n'être protégés que par la courbe actuelle ; avec Waystone, il faut toujours une signature P-521 ou SHRINCS.",
          },
          {
            type: "st",
            texte: "Les trois plans comparés",
          },
          {
            type: "tableau",
            entetes: [
              "",
              "Plan du 7 décembre",
              "Hashcover (11 décembre)",
              "Waystone (17 décembre)",
            ],
            lignes: [
              [
                "Statut",
                "Remplacé par Waystone",
                "En discussion",
                "En discussion",
              ],
              [
                "SHRINCS",
                "Attendue en secours",
                "Facultative",
                "Facultative",
              ],
              [
                "P-521",
                "Oui",
                "Non",
                "Oui",
              ],
              [
                "secp256k1 (courbe actuelle) pour les transactions quotidiennes",
                "Non",
                "Oui",
                "Non",
              ],
            ],
          },
          {
            type: "p",
            texte: "**Les deux propositions en discussion s'accordent sur la nouvelle adresse et sur SHRINCS en option. Elles s'opposent sur la signature des transactions quotidiennes : P-521 ou secp256k1.**",
          },
          {
            type: "p",
            texte: "*Sources : Delving Bitcoin, fils 3255, 3338, 3559, 3789 et 3802 ; hashcover.org ; Bitcoin Magazine (18/12) ; Matt Corallo et James O'Beirne (X, 18-19/12).*",
          },
        ],
      },
      {
        id: "ii-5-le-prix-a-payer",
        titre: "II.5 Le prix à payer",
        blocs: [
          {
            type: "p",
            texte: "Plus une signature est lourde, plus elle prend de place dans un bloc, et plus la dépense coûte cher.",
          },
          {
            type: "st",
            texte: "Ce que ça coûte",
          },
          {
            type: "def",
            terme: "vbyte",
            texte: "L'unité de place dans un bloc Bitcoin, qui en offre environ 1 million. Les frais se paient par vbyte, en satoshis (un cent-millionième de bitcoin).",
          },
          {
            type: "p",
            texte: "Une signature SHRINCS sans compteur est environ 90 fois plus lourde qu'une signature actuelle. Mais une transaction contient aussi d'autres données, qui ne changent pas. Au total, la dépense prend donc dix fois plus de place, et non 90.",
          },
          {
            type: "figure",
            id: 7,
            cle: "post-quantique-7",
            titre: "Le poids d'une dépense",
            legende: "Poids d'une dépense simple dans un bloc (une entrée, deux sorties), selon la signature. Toutes partagent une part fixe d'environ 138 vbytes. P-521 reste proche d'aujourd'hui ; SHRINCS sans compteur est environ dix fois plus lourde.",
          },
          {
            type: "p",
            texte: "Prenons 10 satoshis par vbyte et un bitcoin à 50 000 $ :",
          },
          {
            type: "tableau",
            entetes: [
              "Signature",
              "Frais d'une dépense",
              "Dépenses par bloc",
            ],
            lignes: [
              [
                "Schnorr (Taproot, aujourd'hui)",
                "0,77 $",
                "environ 6 500",
              ],
              [
                "P-521",
                "0,95 $",
                "environ 5 300",
              ],
              [
                "SHRINCS avec compteur, première signature",
                "1,45 $",
                "environ 3 500",
              ],
              [
                "SHRINCS sans compteur",
                "8 $",
                "environ 620",
              ],
            ],
          },
          {
            type: "p",
            texte: "*Notre calcul, à partir des tailles publiées, pour une dépense simple (une entrée, deux sorties). Prévoir SHRINCS en secours ajoute 32 octets (8 vbytes) à chaque dépense, même sans l'utiliser.*",
          },
          {
            type: "p",
            texte: "Quand les blocs se remplissent, les frais montent : à 100 satoshis par vbyte, tout est multiplié par dix, soit 80 $ pour une dépense sans compteur.",
          },
          {
            type: "p",
            texte: "**P-521 change peu la facture. SHRINCS la double presque avec compteur, et la multiplie par dix sans.**",
          },
          {
            type: "st",
            texte: "Payer maintenant ou plus tard ?",
          },
          {
            type: "p",
            texte: "Avec Waystone, on ne paie ce prix que le jour où il faut quitter les courbes. Mike Belshe, dirigeant de BitGo, une société de garde de cryptos, n'est pas d'accord : si la signature la plus sûre est aussi la plus chère, les utilisateurs prendront l'autre. Il demande une signature post-quantique utilisable pour les transactions quotidiennes, quitte à étudier des blocs plus gros (II.7).",
          },
          {
            type: "p",
            texte: "*Sources : Delving Bitcoin, fils 3338 et 3789 ; BIP-363 ; Mike Belshe (X, 13-14/12) et « Bitcoin Post-Quantum » (document de discussion, décembre 2026).*",
          },
        ],
      },
      {
        id: "ii-6-migrer-combien-de-temps",
        titre: "II.6 Migrer : combien de temps ?",
        blocs: [
          {
            type: "p",
            texte: "Une fois la nouvelle adresse activée, chaque détenteur devra y envoyer ses bitcoins. Déplacer tous les fonds (environ 170 millions de versements reçus, selon un développeur) prendrait 3 à 5 mois si les blocs ne servaient qu'à ça, et 6 à 10 mois avec le trafic normal.",
          },
          {
            type: "st",
            texte: "Et si tout le monde migre dans l'urgence ?",
          },
          {
            type: "p",
            texte: "Les blocs se remplissent et les frais montent. À 100 satoshis par vbyte, une dépense ordinaire coûte environ 7,70 $, avec un bitcoin à 50 000 $ : déplacer un petit montant n'en vaut plus la peine. Les gros détenteurs passeraient en premier. C'est l'argument de ceux qui veulent activer la nouvelle adresse tôt.",
          },
          {
            type: "p",
            texte: "*Sources : Delving Bitcoin, fil 3338 ; Bankless (09/12).*",
          },
        ],
      },
      {
        id: "ii-7-faut-il-de-plus-gros-blocs",
        titre: "II.7 Faut-il de plus gros blocs ?",
        blocs: [
          {
            type: "p",
            texte: "Si les signatures prennent plus de place, pourquoi ne pas agrandir les blocs ? Waystone ne le propose pas, et les avis sont partagés :",
          },
          {
            type: "liste",
            items: [
              "**contre** : les nœuds coûteraient plus cher à faire tourner, et les frais baisseraient, alors qu'ils doivent peu à peu remplacer la récompense des mineurs ;",
              "**pour** : les petits détenteurs ne seraient pas bloqués en cas d'urgence, et une signature post-quantique deviendrait supportable pour les transactions quotidiennes.",
            ],
          },
          {
            type: "p",
            texte: "**Tant que P-521 suffit pour les transactions quotidiennes, la question peut attendre.**",
          },
          {
            type: "p",
            texte: "*Sources : Delving Bitcoin, fil 3338 ; Bankless (09/12) ; Mike Belshe, « Bitcoin Post-Quantum ».*",
          },
        ],
      },
      {
        id: "ii-8-les-bitcoins-qui-ne-bougeront-pas",
        titre: "II.8 Les bitcoins qui ne bougeront pas",
        blocs: [
          {
            type: "p",
            texte: "Certains propriétaires ont perdu leurs clés, sont morts, ou ne suivent pas l'actualité. Si leur clé publique est visible et que la courbe cède, le premier qui la casse peut prendre leurs bitcoins. Faut-il les geler avant ?",
          },
          {
            type: "st",
            texte: "La proposition de gel : BIP-361",
          },
          {
            type: "p",
            texte: "Cette proposition de Jameson Lopp et de cinq coauteurs prévoit trois étapes :",
          },
          {
            type: "listenum",
            items: [
              "environ trois ans après son activation, plus personne ne peut envoyer de bitcoins vers les anciennes adresses ;",
              "deux ans plus tard, les anciennes signatures ne suffisent plus pour dépenser ;",
              "à l'étude : récupérer ses bitcoins en prouvant qu'on détient la seed, sans la révéler. C'est impossible pour les bitcoins d'avant 2012, car les clés ne venaient pas encore d'une seed.",
            ],
          },
          {
            type: "p",
            texte: "Les opposants, comme Rob Hamilton, dirigeant d'Anchor Watch, une société de garde et d'assurance de bitcoins, invoquent le droit de propriété : celui qui a la clé doit toujours pouvoir dépenser.",
          },
          {
            type: "st",
            texte: "Les autres idées",
          },
          {
            type: "liste",
            items: [
              "**Limiter les sorties** (« Hourglass ») : les adresses de 2009-2010, dont la clé publique est visible depuis le début (I.3), ne pourraient dépenser qu'un montant limité par bloc, toutes ensemble. Un voleur ne pourrait donc pas tout vider d'un coup. Avec 1 BTC par bloc, leurs 1,71 million de BTC mettraient plus de 32 ans à sortir ; une variante à 6,5 BTC par bloc ramène ce délai à cinq ans.",
              "**Laisser faire les plateformes** : elles refuseraient les bitcoins volés, qui deviendraient difficiles à revendre.",
            ],
          },
          {
            type: "st",
            texte: "La récupération contestée",
          },
          {
            type: "p",
            texte: "Cette idée, publiée le 8 décembre sur le forum Delving Bitcoin, ne gèle rien : elle cherche à décourager les voleurs.",
          },
          {
            type: "p",
            texte: "Après une date limite, les bitcoins restés sur une adresse vulnérable pourraient encore être dépensés, mais avec un délai : la transaction serait publique et les bitcoins resteraient bloqués deux ans. Pendant ce délai, toute autre personne qui possède la clé pourrait s'y opposer, en signant à son tour une dépense des mêmes bitcoins.",
          },
          {
            type: "liste",
            items: [
              "**Personne ne s'oppose** : au bout de deux ans, la dépense est exécutée en entier. C'est le cas normal d'un propriétaire dont la clé n'a pas été cassée : il attend, mais il récupère tout.",
              "**Quelqu'un s'oppose** : deux personnes ont la clé, et le réseau ne peut pas savoir laquelle est le propriétaire. La dépense est annulée. Celui qui s'est opposé reçoit une partie des bitcoins, le reste est détruit. Cette part augmente avec le temps : 0 % le premier jour, 50 % après un an, 100 % à la fin des deux ans.",
            ],
          },
          {
            type: "box",
            ton: "exemple",
            titre: "Un voleur s'attaque à une adresse de 50 BTC",
            texte: "Il casse la clé et lance une dépense. Un an plus tard, le propriétaire s'en aperçoit et s'oppose avec sa propre clé. Le voleur ne reçoit rien, le propriétaire récupère 25 BTC et les 25 autres sont détruits.",
          },
          {
            type: "p",
            texte: "Si le propriétaire a perdu sa clé, il ne peut pas s'opposer. Mais un deuxième voleur peut casser la même clé et toucher cette part à sa place. Le premier risque donc d'avoir payé très cher un calcul quantique pour rien, et c'est ce risque qui doit le dissuader.",
          },
          {
            type: "p",
            texte: "L'idée a deux limites : un propriétaire volé perd une partie de ses bitcoins, sauf s'il s'oppose à la toute fin du délai, et si personne ne s'oppose, le voleur prend tout.",
          },
          {
            type: "figure",
            id: 8,
            cle: "post-quantique-8",
            titre: "Geler ou non",
            legende: "Les options face aux bitcoins dont la clé est visible et qui ne bougent pas, de la plus stricte à la plus libre : gel à échéance (BIP-361), plafond de sortie par bloc (Hourglass et ses variantes, dont l'une étale les sorties sur cinq ans), récupération contestée, aucune règle. Plus l'option est stricte, plus un propriétaire légitime risque de perdre l'accès ; plus elle est libre, plus un voleur peut prendre de bitcoins.",
          },
          {
            type: "st",
            texte: "Le cas Satoshi",
          },
          {
            type: "p",
            texte: "Les bitcoins attribués à Satoshi Nakamoto, environ 1 million de BTC selon l'Ethereum Foundation, sont les plus exposés : leur clé publique est visible, ils ne viennent pas d'une seed, et leur propriétaire ne s'est pas manifesté depuis plus de quinze ans. Sans gel, ils seraient la première cible. Avec un gel, Bitcoin bloquerait pour la première fois des fonds sans l'accord de leur propriétaire.",
          },
          {
            type: "p",
            texte: "**Aucune de ces options ne fait consensus, et Waystone ne prend pas position.**",
          },
          {
            type: "p",
            texte: "*Sources : BIP-361 ; Delving Bitcoin, fils 3199, 3374 et 3338 ; Bankless (09/12) ; presse (Satoshi).*",
          },
        ],
      },
      {
        id: "ii-9-le-calendrier-realiste",
        titre: "II.9 Le calendrier réaliste",
        blocs: [
          {
            type: "p",
            texte: "Il reste quatre étapes :",
          },
          {
            type: "listenum",
            items: [
              "**les propositions complètes**, promises pour fin janvier 2027. On saura alors si Waystone et Hashcover se rejoignent ou restent concurrents ;",
              "**la vérification** des signatures et du code, puis les tests ;",
              "**l'activation** de la nouvelle adresse par soft fork ;",
              "**la migration**, une fois les wallets mis à jour. C'est la plus lente : personne ne peut forcer un détenteur à bouger.",
            ],
          },
          {
            type: "p",
            texte: "Pour l'activation, Rob Hamilton juge crédible le premier semestre 2027 ; Adam Back, de Blockstream, envisage 2028.",
          },
          {
            type: "p",
            texte: "**Une activation en 2027 supposerait d'aller bien plus vite que Taproot, qui a pris près de quatre ans, et de choisir d'abord entre Waystone et Hashcover.**",
          },
          {
            type: "p",
            texte: "*Sources : Delving Bitcoin, fils 3166 et 3338 ; Adam Back (X, 07/12, via TFTC) ; Bankless (09/12).*",
          },
        ],
      },
    ],
  },
  {
    id: "partie-3",
    bandeau: "PARTIE III — La réponse d'Ethereum",
    sections: [
      {
        id: "iii-1-plus-de-cles-visibles-moins-de-fonds-dormants",
        titre: "III.1 Plus de clés visibles, moins de fonds dormants",
        blocs: [
          {
            type: "p",
            texte: "Sur Ethereum aussi, la clé publique devient visible dès qu'on envoie une transaction. La différence vient de l'usage : un wallet Bitcoin change en général d'adresse à chaque réception, alors que sur Ethereum, on garde pendant des années le même **compte**, c'est-à-dire la même adresse en 0x…, contrôlée par une clé privée. La clé publique de presque tous les comptes actifs est donc déjà visible.",
          },
          {
            type: "p",
            texte: "En revanche, Ethereum a peu de fonds abandonnés. L'Ethereum Foundation (EF) en donne une estimation, sans publier sa méthode :",
          },
          {
            type: "tableau",
            entetes: [
              "",
              "Bitcoin",
              "Ethereum",
            ],
            lignes: [
              [
                "Clé publique visible",
                "Après un envoi (dès la réception sur Taproot et sur les toutes premières adresses)",
                "Après le premier envoi : presque tous les comptes actifs",
              ],
              [
                "Fonds qui semblent abandonnés",
                "Environ 5 % des bitcoins, en grande partie ceux de Satoshi",
                "Environ 0,1 % des ETH",
              ],
            ],
          },
          {
            type: "p",
            texte: "*Sources : Ethereum Foundation, pq.ethereum.org ; ethereum.org.*",
          },
        ],
      },
      {
        id: "iii-2-quatre-chantiers",
        titre: "III.2 Quatre chantiers",
        blocs: [
          {
            type: "p",
            texte: "Bitcoin n'utilise sa courbe que pour signer. Ethereum utilise des courbes à quatre endroits :",
          },
          {
            type: "tableau",
            entetes: [
              "Chantier",
              "À quoi sert la courbe aujourd'hui",
              "Ce qui est envisagé",
            ],
            lignes: [
              [
                "**Les comptes**",
                "À signer les transactions, avec la même courbe que Bitcoin",
                "Une signature au choix de chaque compte (III.3)",
              ],
              [
                "**Les validateurs**",
                "À signer les votes sur chaque bloc",
                "Une signature par hachage (III.4)",
              ],
              [
                "Les données des rollups",
                "À résumer les données que des réseaux comme Base ou Arbitrum publient sur Ethereum",
                "Des méthodes post-quantiques, encore à l'étude",
              ],
              [
                "Les preuves des rollups et des applications",
                "À prouver qu'un calcul est juste, par exemple un lot de transactions traité par un rollup",
                "Des preuves STARK",
              ],
            ],
          },
          {
            type: "def",
            terme: "STARK",
            texte: "Une preuve qu'un calcul a été fait correctement, que n'importe qui vérifie sans refaire le calcul. Elle ne repose que sur le hachage : elle résiste donc à l'ordinateur quantique.",
          },
          {
            type: "p",
            texte: "Seuls les deux premiers chantiers, les comptes et les validateurs, ont déjà une mise à jour prévue.",
          },
          {
            type: "p",
            texte: "*Sources : ethereum.org, page « Quantum resistance » ; Ethereum Foundation, pq.ethereum.org.*",
          },
        ],
      },
      {
        id: "iii-3-les-comptes-changer-de-signature-sans-changer-d-adress",
        titre: "III.3 Les comptes : changer de signature sans changer d'adresse",
        blocs: [
          {
            type: "p",
            texte: "Aujourd'hui, tous les comptes ordinaires d'Ethereum, ceux qu'on crée avec MetaMask ou Rabby, signent avec **ECDSA**, comme la plupart des adresses Bitcoin. Le protocole l'impose : un propriétaire qui voudrait une signature post-quantique pour son compte ne peut pas l'utiliser.",
          },
          {
            type: "p",
            texte: "Une mise à jour du réseau doit lever cette obligation. Chaque propriétaire pourra alors choisir la signature qui protège son compte. C'est ce qu'on appelle l'abstraction de compte.",
          },
          {
            type: "def",
            terme: "Abstraction de compte",
            texte: "Le propriétaire d'une adresse choisit quelle signature permet d'en dépenser les fonds, au lieu d'une règle unique pour toutes les adresses. Exemple : Alice règle son adresse pour qu'elle n'accepte qu'une signature post-quantique ; Paul garde ECDSA sur la sienne.",
            slug: "abstraction-de-compte",
          },
          {
            type: "p",
            texte: "Si Paul se fait voler, Alice ne perd rien : chaque signature ne protège que son propre compte. Mais si beaucoup de gros détenteurs gardent ECDSA, un vol massif ferait chuter le cours de l'ETH pour tout le monde.",
          },
          {
            type: "p",
            texte: "La première signature post-quantique prévue s'appelle **leanSPHINCS**. Elle repose sur le hachage et fonctionne sans compteur, comme la version la plus lourde de SHRINCS (II.2). Des signatures plus légères existent, comme ML-DSA, mais Ethereum ne prévoit pas de les prendre en charge directement : lors d'une réunion publique le 15 décembre, des participants ont jugé leur solidité à long terme trop incertaine.",
          },
          {
            type: "st",
            texte: "Ce que le propriétaire devra faire",
          },
          {
            type: "p",
            texte: "Rien ne changera tout seul. Une fois la mise à jour active, il faudra faire deux choses, depuis son wallet :",
          },
          {
            type: "listenum",
            items: [
              "**ajouter la nouvelle signature à son compte** ;",
              "**désactiver l'ancienne clé**, définitivement.",
            ],
          },
          {
            type: "p",
            texte: "La deuxième étape est indispensable. Un compte qui a déjà envoyé une transaction a révélé sa clé publique, et cette trace reste sur la blockchain. Si la courbe cède un jour, un voleur pourra donc retrouver l'ancienne clé privée, même après la migration. Si elle est désactivée, elle ne lui servira à rien sur ce compte ; sinon, il pourra le vider.",
          },
          {
            type: "p",
            texte: "La même adresse existe aussi sur les autres réseaux compatibles avec Ethereum, comme Base ou Arbitrum, avec la même clé. Il faudra donc l'y désactiver aussi, une fois que chacun de ces réseaux l'aura rendu possible.",
          },
          {
            type: "p",
            texte: "Un point reste ouvert : les textes publiés ne disent pas si la seed actuelle suffira, ou s'il faudra en sauvegarder une nouvelle.",
          },
          {
            type: "p",
            texte: "L'adresse reste la même, et les fonds ne bougent pas. Sur Bitcoin, au contraire, il faudra envoyer ses bitcoins vers une nouvelle adresse.",
          },
          {
            type: "figure",
            id: 9,
            cle: "post-quantique-9",
            titre: "Deux méthodes",
            legende: "Bitcoin ajoute un nouveau type d'adresse, le même pour tous : pour être protégé, chaque détenteur déplace ses bitcoins vers une adresse de ce type. Ethereum laisse chaque compte choisir sa façon de vérifier une signature : une fois la mise à jour activée, le compte adopte une signature post-quantique quand il le décide, sans changer d'adresse. Dans les deux cas, rien ne se fait sans un geste du détenteur.",
          },
          {
            type: "st",
            texte: "Ce que ça coûtera",
          },
          {
            type: "p",
            texte: "Sur Ethereum, chaque transaction consomme du **gas**, et les frais dépendent de deux choses : la quantité de gas, et son prix, qui monte quand le réseau est chargé. Une signature lourde consomme beaucoup de gas. Or leanSPHINCS pèse 5 646 octets, contre 65 pour ECDSA.",
          },
          {
            type: "p",
            texte: "Pour un simple envoi d'ETH, avec un ETH à 1 600 $ :",
          },
          {
            type: "tableau",
            entetes: [
              "",
              "Gas consommé",
              "Frais, réseau calme (0,1 gwei)",
              "Frais, réseau chargé (5 gwei)",
            ],
            lignes: [
              [
                "Aujourd'hui, avec ECDSA",
                "21 000",
                "moins de 0,01 $",
                "0,17 $",
              ],
              [
                "Avec leanSPHINCS",
                "environ 380 000, soit 18 fois plus",
                "0,06 $",
                "3 $",
              ],
              [
                "Avec leanSPHINCS, signatures regroupées",
                "environ 45 000",
                "moins de 0,01 $",
                "0,36 $",
              ],
            ],
          },
          {
            type: "p",
            texte: "*Notre calcul, à partir des chiffres publiés au 18 décembre, qui peuvent encore changer. Il tient compte de la hausse du prix des données prévue avec Glamsterdam (EIP-7976) ; sans elle, le total serait d'environ 130 000 gas. À l'inverse, une version plus lourde de leanSPHINCS, à 6 772 octets, le porterait à environ 450 000. Le gwei, un milliardième d'ETH, est l'unité du prix du gas. Le 19 décembre, il est proche de 0,1 gwei ; 5 gwei est une hypothèse.*",
          },
          {
            type: "p",
            texte: "La dernière ligne correspond à un projet : remplacer toutes les signatures d'un bloc par une seule preuve, dont le coût serait partagé. Il n'est prévu dans aucune mise à jour pour l'instant.",
          },
          {
            type: "st",
            texte: "Et les smart contracts ?",
          },
          {
            type: "p",
            texte: "Un smart contract a lui aussi une adresse en 0x…, mais pas de clé privée : c'est du code. Il n'y a donc pas de clé à casser. Le danger vient des signatures auxquelles il obéit :",
          },
          {
            type: "liste",
            items: [
              "**les clés d'administration** : dans beaucoup de protocoles, quelques personnes peuvent modifier le code ou déplacer les fonds, souvent avec un multisig. Si un voleur casse assez de ces clés, il contrôle le protocole ;",
              "**les bridges** : certains gardent de très gros montants avec seulement quelques clés ;",
              "**les autorisations signées** : beaucoup de tokens laissent leur propriétaire autoriser une dépense par une simple signature ECDSA. Avec Hegotá, les contrats qui utilisent la fonction de vérification d'Ethereum refuseront l'ancienne clé d'un compte qui a migré. Ceux qui ont leur propre code de vérification devront être revus un par un.",
            ],
          },
          {
            type: "p",
            texte: "C'est à chaque équipe de remplacer ses clés : aucune mise à jour d'Ethereum ne le fera pour elle. Et si le code d'un contrat ne peut pas être modifié, il faudra parfois en déployer un nouveau et y déplacer les fonds.",
          },
          {
            type: "p",
            texte: "**Un détenteur peut donc avoir bien migré son compte, et perdre quand même les fonds qu'il a déposés dans un protocole mal protégé.**",
          },
          {
            type: "p",
            texte: "*Sources : EIP-8141 (version du 18/12), EIP-7851, EIP-8151, EIP-7976 et EIP-8288, les propositions de modification d'Ethereum ; pq.ethereum.org (18/12) ; DeFiLlama, prix de l'ETH (19/12).*",
          },
        ],
      },
      {
        id: "iii-4-les-validateurs-des-votes-trop-lourds",
        titre: "III.4 Les validateurs : des votes trop lourds",
        blocs: [
          {
            type: "p",
            texte: "Les **validateurs** sont les ordinateurs qui font fonctionner Ethereum : ils votent pour confirmer chaque bloc, et signent chacun de leurs votes. Si leurs clés étaient cassées, un attaquant pourrait voter à leur place et perturber tout le réseau.",
          },
          {
            type: "p",
            texte: "Le problème est le nombre de votes : il y en a des milliers par bloc. Les signatures actuelles ont une propriété très pratique : on peut les fondre en une seule, qui prend très peu de place. Les signatures post-quantiques prévues ne le permettent pas. Il faudrait donc inscrire la signature de chaque vote dans le bloc, qui deviendrait beaucoup trop lourd.",
          },
          {
            type: "p",
            texte: "Deux solutions sont en concurrence :",
          },
          {
            type: "tableau",
            entetes: [
              "",
              "Résumer les votes (« PQ Gasper »)",
              "Réduire le nombre de votes (« PQ Orbit »)",
            ],
            lignes: [
              [
                "Comment",
                "Un programme vérifie toutes les signatures et produit une seule preuve STARK (III.2), bien plus légère",
                "Les plus gros validateurs votent à chaque bloc, les autres sont tirés au sort",
              ],
              [
                "Avantage",
                "Tous les validateurs continuent de voter",
                "Pas besoin d'attendre ce programme",
              ],
              [
                "Inconvénient",
                "Le programme doit être terminé et audité, au plus tôt fin juillet 2027",
                "Des blocs plus lourds, et des petits validateurs qui votent moins souvent",
              ],
              [
                "Date visée",
                "Août 2027",
                "Avril 2027",
              ],
            ],
          },
          {
            type: "p",
            texte: "Les développeurs en discutent le 22 décembre. Sans large accord ce jour-là, la décision attendra janvier.",
          },
          {
            type: "p",
            texte: "*Sources : EIP-8530 et EIP-8558 ; pq.ethereum.org (18/12).*",
          },
        ],
      },
      {
        id: "iii-5-le-calendrier-trois-mises-a-jour",
        titre: "III.5 Le calendrier : trois mises à jour",
        blocs: [
          {
            type: "p",
            texte: "Ethereum change ses règles par des mises à jour planifiées. Leur contenu et leur date sont décidés par les équipes qui développent les logiciels du réseau, lors de réunions publiques. Trois mises à jour doivent se suivre :",
          },
          {
            type: "tableau",
            entetes: [
              "Mise à jour",
              "Ce qu'elle apporte",
              "Date au 19 décembre",
            ],
            lignes: [
              [
                "**Glamsterdam**",
                "Rien de post-quantique, mais elle doit passer avant les deux autres",
                "26 janvier 2027, confirmée",
              ],
              [
                "**Hegotá**",
                "Les comptes pourront passer à leanSPHINCS et désactiver leur ancienne clé (III.3)",
                "Premier trimestre 2027 souhaité par l'Ethereum Foundation, pas de date fixée",
              ],
              [
                "**Izar**",
                "Les votes des validateurs deviendront post-quantiques (III.4)",
                "Avril ou août 2027 selon la solution choisie, pas de date fixée",
              ],
            ],
          },
          {
            type: "p",
            texte: "Pour que Hegotá arrive plus vite, les développeurs ont écarté en décembre une vingtaine de propositions sans rapport avec le post-quantique, selon The Block. Son contenu est donc presque arrêté.",
          },
          {
            type: "p",
            texte: "*Sources : réunions des développeurs (All Core Devs) du 10/12 et du 17/12 ; pq.ethereum.org (18/12) ; The Block (18/12).*",
          },
        ],
      },
      {
        id: "iii-6-ceux-qui-n-auront-pas-migre",
        titre: "III.6 Ceux qui n'auront pas migré",
        blocs: [
          {
            type: "st",
            texte: "Les comptes abandonnés",
          },
          {
            type: "p",
            texte: "Ethereum retrouve ici le dilemme de Bitcoin (II.8). Un propriétaire qui a perdu ses clés ne migrera jamais, et son compte restera attaquable si sa clé publique est visible.",
          },
          {
            type: "p",
            texte: "Pour empêcher un vol, il faudrait interdire un jour ECDSA à tout le monde. Mais les propriétaires en retard seraient bloqués eux aussi. L'Ethereum Foundation laisse la question ouverte : geler ces comptes, ou ne rien faire. Elle juge la seconde option plus envisageable que sur Bitcoin, car les fonds abandonnés y sont bien plus rares (III.1).",
          },
          {
            type: "st",
            texte: "Et si un vol massif commençait avant la fin de la migration ?",
          },
          {
            type: "p",
            texte: "Vitalik Buterin, cofondateur d'Ethereum, a proposé un plan de secours en mars 2024. C'est une idée de recherche, pas une décision. Le réseau :",
          },
          {
            type: "listenum",
            items: [
              "**reviendrait en arrière**, aux blocs d'avant le vol, pour l'annuler ;",
              "**bloquerait ECDSA**, pour que le voleur ne puisse pas recommencer ;",
              "**rendrait leur compte aux propriétaires**, s'ils prouvent qu'ils connaissent leur seed, sans la révéler.",
            ],
          },
          {
            type: "p",
            texte: "La troisième étape est possible parce que la clé privée se calcule à partir de la seed, mais pas l'inverse. Un voleur qui a cassé la clé privée ne connaît donc pas la seed ; le propriétaire, lui, la connaît.",
          },
          {
            type: "p",
            texte: "Ce plan a trois limites :",
          },
          {
            type: "liste",
            items: [
              "il est difficile de savoir quand le vol a commencé, car les transactions du voleur ressemblent à des transactions normales ;",
              "toutes les transactions honnêtes faites depuis seraient annulées aussi ;",
              "certains comptes n'ont pas de seed, par exemple quand la clé privée a été créée seule : leur propriétaire ne pourrait rien prouver.",
            ],
          },
          {
            type: "p",
            texte: "*Sources : Ethereum Foundation, pq.ethereum.org (18/12) ; Vitalik Buterin, ethresear.ch (09/03/2024), et les réponses au billet.*",
          },
        ],
      },
    ],
  },
  {
    id: "partie-4",
    bandeau: "PARTIE IV — Bitcoin et Ethereum face à face, et ce que ça change pour les détenteurs",
    sections: [
      {
        id: "iv-1-ou-en-sont-les-deux-chaines",
        titre: "IV.1 Où en sont les deux chaînes",
        blocs: [
          {
            type: "tableau",
            entetes: [
              "Au 19 décembre",
              "Bitcoin",
              "Ethereum",
            ],
            lignes: [
              [
                "Ce que le détenteur devra faire",
                "Envoyer ses bitcoins vers une nouvelle adresse",
                "Ajouter une nouvelle signature à son compte et désactiver l'ancienne clé, sans changer d'adresse",
              ],
              [
                "Nouvelle signature",
                "• Transactions quotidiennes : P-521 (Waystone) ou la courbe actuelle (Hashcover) • En secours : SHRINCS, post-quantique",
                "leanSPHINCS en premier, post-quantique",
              ],
              [
                "Principal défaut",
                "Sans SHRINCS en secours, la nouvelle adresse ne résiste pas à l'ordinateur quantique",
                "Un simple envoi consomme environ 18 fois plus de gas",
              ],
              [
                "Date",
                "Aucune. Propositions complètes promises pour fin janvier 2027",
                "Premier trimestre 2027 souhaité pour les comptes, avril ou août 2027 pour les validateurs",
              ],
              [
                "Fonds abandonnés",
                "Un gel proposé (BIP-361), sans consensus",
                "Geler ou ne rien faire : question ouverte",
              ],
            ],
          },
          {
            type: "figure",
            id: 10,
            cle: "post-quantique-10",
            titre: "Calendrier",
            legende: "Bitcoin a deux propositions en discussion, Hashcover (11 décembre) et Waystone (17 décembre) ; des propositions complètes sont promises pour fin janvier 2027, sans date d'activation. Ethereum a confirmé Glamsterdam pour le 26 janvier 2027 ; Hegotá (les comptes) puis Izar (les validateurs) doivent suivre. Seule la date de Glamsterdam est confirmée.",
          },
          {
            type: "p",
            texte: "Ethereum avance plus vite parce qu'il se met à jour régulièrement. Bitcoin change rarement ses règles, et seulement avec un large accord de ses utilisateurs.",
          },
          {
            type: "p",
            texte: "*Sources : celles des parties II et III.*",
          },
        ],
      },
      {
        id: "iv-2-ce-que-ca-change-pour-les-detenteurs",
        titre: "IV.2 Ce que ça change pour les détenteurs",
        blocs: [
          {
            type: "liste",
            items: [
              "**Aujourd'hui, il n'y a rien à faire dans l'urgence.** Aucune attaque publique ne casse les clés de Bitcoin ou d'Ethereum.",
              "**Sur Bitcoin**, les développeurs recommandent de garder ses fonds sur une adresse dont la clé publique n'est pas visible (voir [notre numéro 14](https://www.cryptoluciole.com/numeros/14)). Quand la nouvelle adresse existera, il faudra y envoyer ses bitcoins, et vérifier que son wallet y a bien prévu SHRINCS en secours.",
              "**Sur Ethereum**, la clé publique d'un compte actif est déjà visible. Il faudra attendre Hegotá, puis ajouter la nouvelle signature et désactiver l'ancienne clé, depuis son wallet.",
              "**Dans un protocole DeFi**, les fonds dépendent aussi des clés de l'équipe. Avant d'y laisser une somme importante, mieux vaut vérifier qu'elle a prévu de les remplacer.",
              "**Sur une plateforme**, c'est elle qui doit protéger les fonds et migrer.",
              "**Attention aux arnaques** : la vraie migration se fera dans l'application de son wallet, et ne demandera jamais de donner sa seed. Un message ou un site qui propose de « migrer » ou d'« enregistrer » son wallet est une arnaque.",
            ],
          },
          {
            type: "p",
            texte: "*Sources : Ethereum Foundation, pq.ethereum.org.*",
          },
        ],
      },
    ],
  },
  {
    id: "verdict",
    titre: "Notre avis",
    sections: [
      {
        id: "verdict-chapo",
        blocs: [
          {
            type: "p",
            texte: "**Bitcoin.** Waystone est un compromis défendable. SHRINCS pour toutes les transactions coûterait cher, et une signature trop chère risquerait de ne pas être utilisée. P-521 pour les transactions quotidiennes et SHRINCS en secours évitent ce problème. Mais ce secours est devenu facultatif, et rien n'oblige les wallets à le prévoir. Ils devraient l'ajouter d'office : tant qu'il ne sert pas, il n'alourdit chaque dépense que de 32 octets.",
          },
          {
            type: "p",
            texte: "**Ethereum.** Presque tous les comptes actifs ont déjà leur clé publique visible. Laisser chacun changer de signature sans changer d'adresse est une bonne réponse, à condition que les frais restent supportables.",
          },
          {
            type: "p",
            texte: "**Les fonds abandonnés.** Ni Bitcoin ni Ethereum n'ont décidé de leur sort. **C'est cette décision qu'il faut prendre maintenant, tant qu'aucune attaque n'est connue**. Notre préférence : annoncer longtemps à l'avance une date après laquelle les anciennes signatures ne seront plus acceptées, comme le propose le BIP-361 pour Bitcoin (II.8). Certains propriétaires perdront l'accès à leurs fonds, mais tous auront eu le temps de bouger, et un vol massif serait évité. Ce choix sera plus difficile pour Bitcoin, où environ 5 % des bitcoins semblent abandonnés, contre 0,1 % des ETH, selon l'Ethereum Foundation.",
          },
          {
            type: "p",
            texte: "*Ce dossier n'est pas un conseil en investissement.*",
          },
        ],
      },
    ],
  },
];

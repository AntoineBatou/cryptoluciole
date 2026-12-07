# 🔦 ON ÉCLAIRE — numéro 14

> ✍️ Brouillon du Rédacteur (v1, 07/12). Notation des blocs : `[p]` paragraphe · `[st]` amorce dorée « ⬡ … » · `[def | slug]` encadré de définition · `[liste]` puces · `[tableau]` tableau · `[image | chemin | légende]` · `[avis]` encadré vert « 💡 Notre avis » · `[source]` · `[À VÉRIFIER]` affirmation à confirmer.
>
> **Objectif** (brief validé par Marc le 07/12) : savoir ce qui est confirmé ou non, comprendre le lien clé privée / clé publique / adresse, situer ses cryptos.
> **Thèse** : rien n'est cassé publiquement ; le risque dépend surtout d'une chose, ta clé publique est-elle déjà visible.
> **Ce qui reste dehors** : mathématiques des courbes, détail des plans de chaque blockchain, pronostic de prix, BN254 et Tornado Cash (faisceau), scores de Halborn, comptes à passkey, 7,12 M BTC de Glassnode (autre périmètre).

**Titre proposé :** Panique sur la cryptographie : tes cryptos sont-elles en danger ?

---

[p]
**À ce jour, aucun résultat public ne montre qu'on peut voler des cryptos en cassant la clé d'un wallet**, que ce soit sur Bitcoin, Ethereum ou Solana. Si tes fonds sont dans un wallet ordinaire, rien n'impose d'agir dans l'urgence (Tornado Cash est un cas à part, expliqué plus bas). Mais l'inquiétude a une base réelle : des faiblesses ont été trouvées dans une partie de la cryptographie actuelle, et on ne sait pas encore jusqu'où elles vont.

[st] **⬡ Que s'est-il passé ?**

[p]
Le 2 décembre, trois organismes américains chargés de la cybersécurité, dont la NSA, ont annoncé que des entreprises d'IA leur avaient signalé des découvertes touchant « une partie de la cryptographie utilisée aujourd'hui ». Huit géants de la tech, dont Google, Apple, OpenAI et Anthropic, ont soutenu leur appel à changer de cryptographie au plus vite. Le 5, OpenAI et Anthropic ont confirmé être à l'origine des découvertes. Voici ce qui est établi au 7 décembre :

[liste]
- **des faiblesses existent dans les mathématiques elles-mêmes**, pas dans un logiciel qu'il suffirait de corriger ;
- **elles ne sont pas une menace immédiate pour le public**, selon OpenAI, Anthropic et les agences américaines ;
- **les nouveaux standards conçus pour résister à l'ordinateur quantique ne sont pas touchés** ;
- **aucun communiqué ne dit quels algorithmes sont touchés.** Seul indice : la NSA demande aux administrations américaines de remplacer certains algorithmes, dont des courbes elliptiques et EdDSA, la signature de Solana, sans dire s'ils font partie de ceux qui sont touchés.

[p]
Ce dernier point explique l'inquiétude. Jusqu'ici, la menace connue venait de l'**ordinateur quantique**, une machine assez puissante qui n'existe pas encore. Elle pourrait faire tomber la cryptographie actuelle grâce à une méthode connue depuis 1994, l'algorithme de Shor ; d'où les nouveaux standards dits **post-quantiques**, conçus pour lui résister. Les blockchains pensaient avoir des années pour s'y préparer, et l'Ethereum Foundation s'y employait déjà, comme on l'expliquait dans [notre numéro 13](https://www.cryptoluciole.com/numeros/13). Or certains chercheurs, en lisant entre les lignes de ces communiqués, soupçonnent cette fois une attaque **classique**, qui tournerait sur des ordinateurs ou des puces qu'on sait déjà fabriquer. Si c'est le cas, ce délai disparaît.

[st] **⬡ Clé privée, clé publique, adresse : qui protège quoi ?**

[p]
Un wallet repose sur trois éléments, calculés l'un à partir de l'autre :

[liste]
- **la clé privée** : un très grand nombre, secret, que ta *seed phrase* permet de retrouver. Elle signe tes transactions : celui qui la connaît peut tout envoyer à ta place ;
- **la clé publique** : elle est calculée à partir de la clé privée. Elle permet au réseau de vérifier que ta signature est valable, sans jamais voir ta clé privée ;
- **l'adresse** : celle que tu donnes pour recevoir des fonds. Pour Ethereum et la plupart des adresses Bitcoin, elle est obtenue par hachage de la clé publique : une empreinte à partir de laquelle on ne sait pas retrouver l'original.

[image | drafts/issue-14/captures/cles.png | La courbe elliptique permet de passer de la clé privée à la clé publique. Faire l'inverse, retrouver la clé privée à partir de la clé publique, est pour l'instant impossible : c'est le cœur de la sécurité, et de l'inquiétude actuelle.]

[def | `courbe-elliptique`] **Courbe elliptique**
L'outil mathématique qui relie la clé privée à la clé publique. Dans un sens, le calcul est immédiat ; dans l'autre, il est hors de portée avec les méthodes connues publiquement. Bitcoin et Ethereum utilisent la même courbe, secp256k1 ; Solana en utilise une autre, Ed25519.

[p]
Une image aide à le retenir : mélanger deux pots de peinture prend une seconde, retrouver les deux couleurs de départ à partir du mélange est impossible en pratique. La courbe joue le rôle du mélange : ta clé publique est la couleur obtenue, ta clé privée le secret de départ. Le hachage, lui, est une autre opération à sens unique, qui fabrique l'adresse.

[p]
**Ce qui inquiète cette semaine, c'est la courbe, pas le hachage** : la question est de savoir si quelqu'un a trouvé comment « démélanger » la peinture, c'est-à-dire remonter de la clé publique à la clé privée.

[p]
Quand tu envoies des cryptos, ton wallet signe la transaction avec ta clé privée, sans la montrer. Pour vérifier la signature, le réseau a besoin de ta clé publique. **C'est pour cela qu'une clé publique cachée derrière une adresse devient visible quand tu dépenses.**

[p]
Pour vider ton wallet sans te voler ta *seed phrase*, un attaquant devrait donc réussir trois étapes :

[liste]
- **1. Obtenir ta clé publique.** Si elle est inscrite sur la blockchain, il lui suffit de la copier. S'il ne voit qu'une adresse issue du hachage, il est bloqué : les soupçons portent sur les courbes, pas sur le hachage.
- **2. Remonter de la clé publique à la clé privée.** C'est l'étape que personne n'a montrée publiquement.
- **3. Signer une transaction à ta place.** Le réseau l'accepterait, car la signature serait valable. Un *hardware wallet* n'y changerait rien : il empêche de voler ta clé privée, pas de la recalculer.

[p]
Tu n'as aucune prise sur l'étape 2. La première, elle, dépend de ta blockchain et de l'usage que tu fais de ton adresse. **La question à te poser est donc : ma clé publique est-elle déjà visible ?**

[st] **⬡ Étape 1 : ta clé publique est-elle visible ?**

[image | drafts/issue-14/captures/cles-chaines.png | Toutes ces blockchains passent par une courbe. Seules certaines ajoutent un hachage, qui cache la clé publique jusqu'à ce que tu signes.]

[p]
La règle est simple : quand ton adresse est une empreinte de ta clé, **recevoir des fonds ne montre rien**. Les autres ne voient que l'adresse. C'est la première fois que tu envoies des fonds depuis cette adresse, ou que tu signes quelque chose avec elle, que ta clé publique apparaît. Mais sur certaines blockchains, l'adresse est la clé elle-même : elle est alors visible dès le départ.

[tableau]
| Blockchain | Quand ta clé publique devient visible | Ce qui est prévu |
|---|---|---|
| Bitcoin | • Adresse courante : tant que tu n'as fait que recevoir, elle reste cachée ; elle devient visible au premier envoi depuis cette adresse • Adresse Taproot (elle commence par bc1p) : visible dès la réception, car l'adresse contient la clé | Des propositions de nouvelles signatures d'ici fin janvier 2027 ; rien n'est encore adopté |
| Ethereum et blockchains EVM | • Tant que tu n'as fait que recevoir, elle reste cachée • Dès que tu signes quelque chose (voir ci-dessous), elle peut être retrouvée à partir de ta signature | Pour Ethereum, sécurité post-quantique visée avant fin 2027 : l'Ethereum Foundation a avancé cet objectif le 2 décembre, sans date de mise à jour fixée |
| Solana | Toujours, même si tu n'as fait que recevoir : l'adresse d'un wallet est sa clé publique | Des clés de secours post-quantiques, que chacun pourra ajouter à son compte, visées pour le 31 mars 2027 |

[p]
**Comment savoir si tu as déjà signé ?** Le repère est simple : chaque fois que ton wallet t'a ouvert une fenêtre pour confirmer quelque chose, tu as signé avec ta clé privée.

[liste]
- **Ce qui révèle ta clé publique : tout ce que tu as confirmé dans ton wallet.** Envoyer des cryptos, faire un swap, déposer dans un protocole comme Aave, donner une autorisation à une application, voter : chacune de ces actions est une transaction, qui part vers la blockchain avec ta signature, et n'importe qui peut en retrouver ta clé. Interagir avec un smart contract, c'est toujours envoyer une transaction.
- **Le cas de la connexion à un site.** Tu signes un message, qui ne part pas sur la blockchain : en principe, seul ce site peut retrouver ta clé. Sauf quand ce message sert d'autorisation « sans frais » que le site inscrit ensuite lui-même sur la blockchain : elle devient alors publique.
- **Ce qui ne révèle rien : tout ce qui arrive sans que tu aies à confirmer.** Recevoir des cryptos ou des jetons, un airdrop, un jeton dont le solde augmente tout seul (comme le stETH de Lido, dont le nombre grossit chaque jour avec les récompenses), des intérêts qui s'accumulent. C'est l'expéditeur, ou le contrat, qui signe, pas toi.

[p]
Un jeton de dépôt, comme le reçu que te rend Aave, ne révèle donc rien en lui-même. Mais pour l'obtenir, tu as dû signer le dépôt : ta clé est déjà visible.

[p]
Sur Bitcoin, ce qui expose, c'est de **laisser des fonds sur une adresse depuis laquelle tu as déjà envoyé**.

[p]
D'après Galaxy Research, **près de 7 millions de BTC**, environ un tiers des bitcoins en circulation, sont ainsi exposés aujourd'hui : bitcoins restés sur des adresses déjà utilisées pour envoyer, adresses Taproot, et toutes premières adresses des débuts de Bitcoin, qui affichaient directement la clé.

[p]
Sur Solana, dès que tu as reçu des fonds, ta clé publique est exposée, même si tu n'as jamais rien signé.

[p]
Si tes cryptos sont sur une plateforme d'échange, c'est elle qui détient les clés : leur protection dépend d'elle, pas de ton wallet.

[st] **⬡ Étape 2 : quels algorithmes sont soupçonnés ?**

[p]
Pour signer, chaque blockchain utilise un algorithme de signature, qui s'appuie sur une courbe elliptique :

[liste]
- **Bitcoin** : les algorithmes ECDSA et Schnorr, sur la courbe secp256k1 ;
- **Ethereum** : ECDSA, sur la même courbe secp256k1 ;
- **Solana** : EdDSA, sur la courbe Ed25519.

[p]
C'est la courbe qui fait la solidité de l'algorithme : si elle cède, toutes les signatures qui l'utilisent cèdent avec elle.

[p]
Les soupçons ne visent pas toutes les courbes au même degré. **Aucune n'a cédé publiquement** :

[tableau]
| Ce qui est en jeu | Où on l'utilise | Où on en est au 7 décembre |
|---|---|---|
| La courbe Ed25519 | Les wallets Solana | Dans la liste des algorithmes que la NSA demande de remplacer, à travers EdDSA ; le cryptographe Filippo Valsorda la juge sans doute affaiblie |
| La courbe secp256k1 | Les wallets Bitcoin et Ethereum | Pas nommée par la NSA. Justin Drake, chercheur à l'Ethereum Foundation, la pense affaiblie aussi ; des développeurs de Bitcoin le contestent |
| La courbe BN254 | Les preuves de Tornado Cash, pas les wallets | Jugée non sûre par l'Ethereum Foundation, sans attaque publiée (voir ci-dessous) |
| Le hachage (SHA-256, Keccak-256) | Le passage de la clé publique à l'adresse | Pas visé |

[p]
**Solana est donc la plus directement concernée** : ses clés sont toujours visibles, donc l'étape 1 est franchie d'office, et sa courbe est la plus soupçonnée pour l'étape 2. Cela ne prouve pas qu'une attaque existe.

[st] **⬡ Le cas à part : BN254 et Tornado Cash**

[p]
Une courbe, elle, a été officiellement mise en doute. Le 6 décembre, l'Ethereum Foundation a demandé de considérer **BN254** comme non sûre, y compris face à un attaquant sans ordinateur quantique. Aucune attaque n'a été publiée. Cette courbe ne protège pas les clés des wallets : elle sert à vérifier des **preuves**, des calculs qui démontrent qu'une affirmation est vraie sans révéler le secret qui la rend vraie.

[p]
**Tornado Cash**, un service qui rend des ETH intraçables, en dépend. Tu y déposes un montant fixe dans un pot commun, puis tu le retires vers une autre adresse en prouvant que tu as déposé, sans dire quel dépôt est le tien. Si BN254 cédait, un attaquant pourrait fabriquer de fausses preuves et vider le pot, qui contient encore environ 410 M$. Et ses contrats sont immuables : personne ne peut changer la courbe. L'Ethereum Foundation conseille donc à ses utilisateurs de retirer leurs fonds, sans se précipiter.

[p]
D'autres applications utilisent BN254, dont des rollups comme Base et Lighter, la plateforme de contrats perpétuels, d'après le site de suivi PriFi.info. Eux peuvent changer de système de preuve par une mise à jour, et l'Ethereum Foundation leur demande de revoir leurs protections.

[st] **⬡ Que peux-tu faire ?**

[p]
Pour savoir s'il faut agir, il faut d'abord savoir qui serait visé. Si l'attaque existe, combien coûterait-elle ? Charles Guillemet, de Ledger, a fait le calcul à partir d'une rumeur, non confirmée, sur la méthode : casser **une seule clé de wallet** coûterait environ 860 milliards de dollars en puissance de calcul louée, ou de 1,5 à 15 milliards avec des puces dédiées. De quoi viser d'abord les plus gros portefeuilles.

[p]
Justin Drake, plus prudent, place la barre bien plus bas : le 3 décembre, il estimait qu'**en dessous de 10 millions de dollars, aucune action n'est nécessaire pour l'instant**. Ce sont des avis, pas des garanties. Si tu veux quand même réduire ton exposition, tout dépend de la blockchain :

[liste]
- **Bitcoin, adresse qui a déjà servi à dépenser ou qui commence par bc1p (Taproot)** : tu peux envoyer tes bitcoins vers une adresse neuve, hors Taproot, créée dans ton propre wallet. Sa clé publique reste cachée jusqu'à ta prochaine dépense. C'est ce qu'a fait Binance cette semaine : d'après Galaxy Research, la plateforme a déplacé environ 340 000 BTC vers huit adresses neuves de ce type.
- **Bitcoin, adresse courante qui n'a jamais servi à dépenser** : tu n'as rien à changer. Pour le vérifier, colle ton adresse dans un explorateur comme mempool.space : si elle n'a que des transactions entrantes, sa clé est encore cachée. Beaucoup de wallets changent d'ailleurs d'adresse à chaque dépense.
- **Ethereum et blockchains EVM** : pour un wallet dont tu te sers, **il n'y a rien d'utile à faire aujourd'hui.** Une adresse neuve ne garde sa clé cachée que tant qu'elle se contente de recevoir : dès que tu signes avec elle, pour un swap, un envoi ou une connexion à un site, sa clé peut être retrouvée. La vraie protection viendra des nouvelles signatures.
- **Solana** : changer d'adresse ne sert à rien, puisque l'adresse est la clé publique. Il faut attendre les clés de secours annoncées.

[p]
Méfie-toi enfin des escrocs, qui profitent de l'inquiétude pour proposer de fausses solutions : un service de « migration post-quantique », un site qui te demande ta *seed phrase* pour « protéger » ton wallet. Ce sont des arnaques.

[avis]
💡 **Notre avis** : **il n'y a pas de raison de déplacer ses cryptos dans la précipitation, mais toutes les blockchains ne sont pas prêtes au même rythme.** Ethereum s'est fixé un objectif, Solana prépare des clés de secours, Bitcoin n'a encore rien adopté : si le soupçon d'une attaque classique se confirme, c'est lui qui aura le plus de chemin à faire. Et une attaque d'abord réservée aux plus gros portefeuilles peut devenir moins chère avec le temps : quand ta blockchain proposera de nouvelles signatures, mieux vaudra ne pas tarder à les adopter.

[source]
CISA, NSA et ONCD (02/12) · Ethereum Foundation (06/12) · PriFi.info · OpenAI et Anthropic (05/12) · Filippo Valsorda · Justin Drake (Ethereum Foundation) · Bitcoin Security Consortium · Halborn · ethereum.org · Galaxy Research · Gizmodo

---

## Notes du Rédacteur

### À trancher ou à vérifier
- **Ethereum « avant fin 2027 » [À VÉRIFIER]** : hors brief. Lu le 07/12 sur pq.ethereum.org (« In its December 2, 2026 statement, the Ethereum Foundation said it aims to help Ethereum reach post-quantum security before the end of 2027 […] a goal, not a confirmed fork date ») et dans Decrypt (384554). Halborn écrit « mid-2028 » et notre numéro 13 disait 2029. La déclaration du 02/12 elle-même : PAS LUE.
- **bc1p = Taproot** : lu dans le tableau des types d'adresses du BIP-360 (source du brief).
- **« L'analyse de Valsorda cite la courbe de Solana »** : Halborn (source du brief) et billet lu le 07/12, words.filippo.io/nsa-advisory (« P-256 and Curve25519/X25519/Ed25519 »). secp256k1 n'y est pas nommée, mais il parle des courbes de 256 bits en général.
- **« Aucun résultat public » pour les trois blockchains** : Consortium pour secp256k1 ; Halborn pour les autres (« No public result breaks any curve in this advisory », 03/12). Ne couvre pas l'avertissement de l'EF du 06/12 sur BN254, qui ne protège pas les clés des wallets (faisceau).
- **« Aucun des deux communiqués ne dit quel algorithme »** : vrai des textes du 02/12 (CISA) et du 05/12. L'avis technique de la NSA liste, lui, des familles à inventorier (dont EdDSA et des courbes elliptiques) : c'est la base du soupçon. Laissé dehors, car hors brief.
- **Un tiers (07/12)** : remplace l'ancien « un quart » (5,36 M, autre décompte). Galaxy Research, moins de 7 M BTC à clé visible au 06/12 (−3,7 % en une semaine), via crypto.news et cryptonomist ; cohérent avec Glassnode 7,12 M (35,4 %, 10/11) et BIP-361 (> 34 %). Fact-check complémentaire : GO.
- **« Peut devenir moins chère »** : notre raisonnement, proche de Valsorda (« attacks only get better »).
- **Hardware wallet** : déduction du mécanisme, sans source citée. À faire confirmer par defi-expert.
- **Solana** : doc officielle PAS LUE (429) ; adresse = clé publique et 31/03/2027 via Halborn et Decrypt.
- **1,5 à 15 Md$** : via Gizmodo, d'après le brief ; article non relu par moi.

### Passages que Marc couperait le plus probablement
1. Le paragraphe « Les courbes ne sont pas non plus soupçonnées au même degré » : second rang. Gardé parce que « quelles blockchains sont exposées ? » est sa question et que Solana est citée plus directement.
2. La phrase sur le *hardware wallet* : gardée parce que c'est le réflexe du lecteur inquiet (« j'ai un Ledger, je suis tranquille »).
3. La ligne « Rumeur » du tableau : gardée parce qu'elle est au plan validé.

### Termes glossaire
| Terme | Slug | Forme | Statut |
|---|---|---|---|
| Courbe elliptique | `courbe-elliptique` | encadré | À CRÉER |
| Clé privée | `cle-privee` | glose en ligne | EXISTANT (numéro 6) |
| Hachage | — | glose en ligne | à décider |

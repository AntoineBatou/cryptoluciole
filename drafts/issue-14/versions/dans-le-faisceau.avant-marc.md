# ✨ DANS LE FAISCEAU — numéro 14

> ✍️ Brouillon du Rédacteur (v1, 07/12). Deux actus, marqueur ✦ doré, pas de numéro devant les titres. Notation : `[p]` paragraphe · `[st]` sous-titre · `[def | slug]` encadré de définition · `[liste]` puces · `[tableau]` · `[avis]` encadré vert « 💡 Notre avis » · `[source]`. `[À VÉRIFIER]` = point à confirmer par le fact-checker. Italique = terme anglais à sa 1re occurrence.

---

## ✦ Actu 1

> **Objectif** : savoir qui prépare les nouvelles signatures de Bitcoin, pour quand, et ce qui reste à décider.
> **Thèse** : écrire la signature est la partie facile ; convaincre tout le réseau, puis faire bouger les bitcoins, est la partie longue.
> **Dehors** : le comparatif des signatures post-quantiques, Musk, les polémiques de personnes, le détail des sorties Bitcoin (P2PK, Taproot), les noms des neuf développeurs.

**Titre (proposition)** : ✦ Bitcoin prépare ses nouvelles signatures, et le plus long viendra après

[p]
Aujourd'hui, la sécurité de tes bitcoins repose sur le lien à sens unique entre clé privée et clé publique expliqué plus haut. Pour ne plus dépendre de lui seul, il faut une nouvelle signature : le 3 décembre, neuf développeurs de Bitcoin en ont fait leur priorité. Ils précisent n'avoir connaissance d'aucune attaque concrète.

[st] **1. Qui fait quoi ?**

[liste]
- **Les développeurs écrivent.** Les neuf signataires, qui s'expriment en leur nom propre, veulent rédiger leurs propositions **d'ici fin janvier 2027**, puis les faire relire en public.
- **Des entreprises financent.** Le Bitcoin Security Consortium, créé en juillet, réunit notamment BlackRock, Fidelity Digital Assets, Coinbase et Strategy. Il a promis **15 M$ sur trois ans** et veut aussi faire relire et tester les propositions.
- **Les utilisateurs décident.** Une nouvelle règle ne s'applique que si le réseau l'adopte : ni les développeurs ni le consortium ne peuvent l'imposer. Pour Taproot, la dernière grande mise à jour, il a fallu près de quatre ans entre la première idée (janvier 2018) et l'activation (novembre 2021) [À VÉRIFIER].

[st] **2. Que faut-il changer ?**

[p]
Trois choses différentes, et **aucune n'est adoptée à ce jour** :

[tableau]
| Chantier | À quoi il sert | Où il en est |
|---|---|---|
| Une signature post-quantique | Autoriser une dépense sans reposer uniquement sur les courbes elliptiques | Propositions attendues d'ici fin janvier |
| Un nouveau type d'adresse (BIP-360) | Garder les fonctions de Taproot, le format le plus récent, sans laisser la clé publique visible en permanence | Brouillon |
| Une date limite pour les anciennes adresses (BIP-361) | Pousser chacun à déplacer ses bitcoins, puis restreindre les anciennes signatures | Brouillon |

[p]
Les deux brouillons, BIP-360 et BIP-361, viennent d'autres auteurs : les neuf développeurs pourront s'en inspirer ou s'en écarter.

[def | `bip`] **BIP (Bitcoin Improvement Proposal)**
Un document public qui décrit une modification proposée pour Bitcoin. Avoir un numéro de BIP ne veut pas dire être accepté : le texte peut rester à l'état de brouillon ou ne jamais être activé.

[p]
Le nouveau type d'adresse ne suffit pas seul : BIP-360 ne contient pas de signature post-quantique. Au moment où tu dépenses, ta clé publique peut encore apparaître, et un attaquant assez rapide pourrait calculer ta clé privée avant que la transaction soit confirmée. Il faut donc aussi la nouvelle signature.

[st] **3. Que faire des bitcoins qui ne bougeront pas ?**

[p]
Une fois la signature adoptée, tes bitcoins ne seront pas protégés automatiquement : tu devras les envoyer toi-même vers une nouvelle adresse. Or certains ne bougeront jamais, par exemple parce que leur propriétaire a perdu sa clé. Parmi eux, ceux dont la clé publique est visible seraient les plus exposés si les courbes elliptiques cédaient. D'après BIP-361, **plus de 34 % de tous les bitcoins**, perdus ou non, avaient une clé publique visible au 1er mars 2026. C'est plus que le quart cité plus haut, car ce calcul ne se limite pas aux adresses qui ont déjà servi à dépenser.

[p]
BIP-361 propose de fixer une échéance, en deux temps :

[liste]
- **Phase A, environ trois ans après l'activation** : plus personne ne peut envoyer de bitcoins vers une ancienne adresse. On peut encore en sortir les siens.
- **Phase B, deux ans plus tard** : l'ancienne signature ne suffit plus pour dépenser. Le propriétaire retardataire doit passer par une procédure de secours, qui reste à concevoir et ne couvrira peut-être pas tous les cas.

[p]
**Il faut donc choisir entre deux risques.** Sans échéance, si les courbes elliptiques cèdent, les bitcoins restés en arrière dont la clé publique est visible pourront être pris par le premier qui calculera leur clé privée. Avec une échéance, un propriétaire légitime peut perdre l'accès aux siens. Le désaccord est déjà public : Michael Saylor, de Strategy, refuse tout gel, c'est-à-dire toute règle qui empêcherait de dépenser d'anciens bitcoins.

[avis]
💡 **Notre avis** :
**Le sort des anciens bitcoins divisera sans doute plus que la nouvelle signature.** Bloquer des bitcoins, même pour les protéger, revient sur une promesse de départ : celui qui a la clé peut toujours dépenser. Une échéance annoncée longtemps à l'avance nous paraît pourtant préférable à un vol massif, et c'est une raison d'ouvrir ce débat tout de suite : même activé dès 2027, BIP-361 ne restreindrait les anciennes signatures qu'en 2032.

[source] Delving Bitcoin (03/12) · BIP-360 et BIP-361 · Bitcoin Security Consortium · The Block

---

## ✦ Actu 2

> **Objectif** : comprendre ce qu'est une preuve ZK, pourquoi la courbe BN254 compte, et pourquoi Tornado Cash ne peut pas se réparer.
> **Thèse** : un contrat que personne ne peut modifier protège de la censure, mais le condamne si sa cryptographie vieillit.
> **Dehors** : procès et sanctions, détail de Groth16 et de la cérémonie de départ, débat sur le nombre de bits, liste des rollups, Privacy Pools, mode d'emploi du retrait.

**Titre (proposition)** : ✦ Tornado Cash : si ses preuves deviennent falsifiables, personne ne pourra le réparer

[p]
Le 6 décembre, l'Ethereum Foundation (EF) a demandé de considérer comme non sûre BN254, une courbe elliptique utilisée par Tornado Cash et d'autres applications, **y compris face à un attaquant sans ordinateur quantique**. Elle conseille aux utilisateurs de Tornado Cash de retirer leurs fonds, calmement, dans les semaines qui viennent.

[p]
**Aucune attaque n'a été publiée**, et l'alerte ne vise pas Ethereum lui-même : les clés des wallets ordinaires reposent sur une autre courbe, secp256k1. Si tes ETH et tes jetons sont dans un wallet de ce type, cette alerte ne te demande rien.

[st] **1. À quoi sert Tornado Cash ?**

[p]
Sur Ethereum, tout est public : quelqu'un que tu paies peut consulter le solde et l'historique de ton adresse. Tornado Cash sert à couper le lien entre deux adresses, en mélangeant ton dépôt à ceux des autres :

[liste]
- **Tu déposes un montant fixe**, par exemple 10 ETH, dans un pool où chaque dépôt est de 10 ETH. Rien ne distingue donc ton montant de celui des autres.
- **Tu gardes une note secrète**, créée au moment du dépôt. Le contrat n'en enregistre que l'empreinte (son hachage), dans la liste des dépôts.
- **Plus tard, tu retires 10 ETH vers une autre adresse**, en prouvant que tu détiens une note encore valable. Chaque note ne sert qu'une fois.

[p]
Reste une difficulté : tout ce que tu envoies à un contrat est public. Si tu lui montrais ta note, n'importe qui pourrait la relier à son empreinte, donc à ton dépôt. Il faut prouver que tu la détiens sans la montrer.

[st] **2. Que dit une preuve ZK ?**

[def | `preuve-zk`] **Preuve ZK (zero-knowledge proof, preuve à divulgation nulle de connaissance)**
Un calcul qui permet de prouver qu'une affirmation est vraie sans révéler l'information qui la rend vraie. Celui qui vérifie apprend une seule chose : l'affirmation est exacte. Cette garantie tient tant que les mathématiques utilisées résistent.

[p]
C'est comme prouver que tu es majeur sans donner ta date de naissance ni ton nom : celui qui contrôle sait que tu as plus de 18 ans, et rien d'autre.

[p]
Dans Tornado Cash, l'affirmation est : **« je connais le secret d'un des dépôts de la liste »**, sans dire lequel. Ton ordinateur calcule la preuve, le contrat la vérifie, puis il envoie les 10 ETH. Il ne sait pas qui tu es : la preuve est tout ce qu'il contrôle pour savoir si tu as vraiment déposé.

[st] **3. Comment fabriquer une fausse preuve, et pour quoi faire ?**

[p]
Le contrat contrôle chaque preuve à l'aide de nombres publics, fixés une fois pour toutes à la mise en place de Tornado Cash. Ils ont été calculés à partir d'un **nombre de départ** que personne ne doit connaître : celui qui l'aurait pourrait fabriquer une preuve acceptée par le contrat, sans avoir rien déposé.

[p]
La courbe BN254 doit empêcher de retrouver ce nombre de départ à partir des nombres publics. C'est le même genre de problème que retrouver une clé privée à partir d'une clé publique.

[p]
Il y a pourtant une différence importante. Contre des wallets, un attaquant doit recommencer le calcul pour chaque clé. Ici, **un seul calcul réussi permettrait de fabriquer autant de fausses preuves qu'il veut**. Reprenons le pool de 10 ETH, avec dix déposants :

[image | drafts/issue-14/captures/pool.png | Une seule fausse preuve suffit pour qu'il manque l'argent d'un déposant. Avec dix, le pool est vide.]

[p]
**L'attaquant prendrait donc l'argent des autres déposants.** En revanche, une fausse preuve ne lui apprendrait pas qui a déposé quoi : elle ne lève pas l'anonymat.

[p]
Le 7 décembre au soir, les quatre pools d'ETH de Tornado Cash contenaient encore **environ 282 000 ETH**, soit près de 410 M$ [À VÉRIFIER le jour de l'envoi]. C'est 8 % de moins que la veille [À VÉRIFIER le jour de l'envoi] : des déposants retirent, mais l'essentiel est encore là.

[p]
D'après Justin Drake, chercheur à l'EF et coauteur de l'alerte, il y a un risque réel que vider Tornado Cash coûte bien moins cher en calcul que ce qu'il contient. Charles Guillemet, de Ledger, juge ces estimations fragiles : elles oublieraient la mémoire informatique qu'une telle attaque demanderait.

[st] **4. Pourquoi ne pas simplement changer de courbe ?**

[p]
Parce que la vérification des preuves est inscrite définitivement dans les contrats de Tornado Cash. Cette rigidité a un avantage : si personne ne peut les modifier, personne ne peut non plus y bloquer un retrait, pas même leurs créateurs. Mais personne ne peut donc changer la courbe. Et un nouveau contrat ne protégerait pas les fonds déjà déposés : il faut la note de chaque déposant pour les sortir.

[p]
D'autres applications utilisent aussi BN254, mais elles ont une marge de manœuvre :

[tableau]
| Application | Si BN254 cède | Position actuelle |
|---|---|---|
| Tornado Cash | Aucune réparation possible | L'EF conseille de retirer ses fonds |
| RAILGUN, autre protocole de confidentialité (≈ 100 M$) | Mise à jour possible par un vote, en 7 jours | Attend la preuve qu'une attaque est faisable |
| Rollups, des blockchains qui s'appuient sur Ethereum pour leur sécurité (Base, par exemple) | D'après Justin Drake, aucun de ceux qu'il a examinés ne repose sur cette seule courbe | • L'EF leur demande de revoir leurs protections • Base dit utiliser plusieurs systèmes de preuve et ne demande aucune action |

[p]
Cette marge a une limite : le vote de RAILGUN prend 7 jours, il ne protège donc que s'il aboutit avant une attaque.

[p]
**Si tu as un dépôt dans Tornado Cash**, l'EF conseille de le retirer sans te précipiter, vers un wallet que tu contrôles, et de préférence vers une adresse neuve à chaque retrait. Ne communique ta note à personne : celui qui la détient peut retirer ton dépôt.

[avis]
💡 **Notre avis** :
**Pour un protocole qui garde de l'argent pendant des années, nous préférons des règles modifiables par un vote public à un contrat que personne ne peut réparer.** Il faut alors faire confiance aux votants, d'où l'importance d'un délai assez long pour retirer ses fonds si leur décision ne nous convient pas. En échange, une faille repérée à temps peut être corrigée.

[source] Ethereum Foundation (06/12) · Justin Drake · documentation de Tornado Cash · Halborn · The Block · TokenPost · Base · relevé on-chain (07/12)

---

## Notes du Rédacteur

### Choix faits
- **Actu 1** : trois chantiers séparés dans un tableau, car c'est là que la confusion est facile (signature, adresse, anciens bitcoins). « 2032 » est notre calcul : BIP-361, cinq ans après activation, activation au plus tôt en 2027.
- **Actu 1, avis** : prend position pour une échéance annoncée longtemps à l'avance. À valider par Marc.
- **Actu 2** : image de la majorité limitée à ce que dit la preuve ; la suite est décrite à plat, avec un pool de dix dépôts (exemple fictif, chiffres ronds).
- **Actu 2, avis** : prend position pour des règles modifiables par vote avec délai. À valider par Marc.

### Lu aujourd'hui, en plus du brief
- BIP-361, tableau des phases : phase A environ 3 ans (160 000 blocs) après activation, phase B 2 ans après la phase A. Le brief ne donnait que les cinq ans. La couverture de la procédure de secours « remains to be seen ».
- Contrats Tornado Cash (cast call, 07/12, 18 h 40) : montants fixes de 0,1, 1, 10 et 100 ETH ; `operator()` = adresse nulle sur les quatre pools, donc plus personne ne peut changer le vérificateur ; même vérificateur pour les quatre.
- Halborn (PDF) : « One discrete log on public setup parameters enables unlimited proof forgery » ; « privacy-pool withdrawals » cités parmi les scénarios.

### Points pour le fact-checker
- Solde : 282 678 ETH (brief). Ma lecture de 18 h 40 donne 282 478 ETH (pool de 100 ETH : 256 400) : le solde bouge, à reprendre le jour de l'envoi.
- ≈ 410 M$ : 282 678 × 1 450 $ (DeFiLlama, 07/12, 18 h 40).
- « 8 % de moins que la veille » : 306 483 ETH le 06/12 à midi HE (The Block, 18 h à Paris) → −7,8 %. Vérifier que The Block compte bien les quatre mêmes pools.
- Non relus par moi, repris du brief : membres du consortium et refus de Saylor (The Block) ; posts X du consortium, de Drake et de Base ; délai de RAILGUN ; position de RAILGUN (TokenPost) ; contestation de Guillemet.

### Glossaire
| Terme | Slug | Forme | Statut |
|---|---|---|---|
| BIP | `bip` | encadré | **À CRÉER** |
| Preuve ZK | `preuve-zk` | encadré | **À CRÉER** |

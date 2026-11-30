# ✨ DANS LE FAISCEAU — numéro 13

> ✍️ Brouillon du Rédacteur (v2, 01/12, boucle 2 du vérificateur ; v1 notée 7/10). Trois actus, marqueur ✦ doré, pas de numéro devant les titres. Notation : `[p]` paragraphe · `[st]` sous-titre · `[def | slug]` encadré de définition · `[liste]` puces · `[tableau]` · `[avis]` encadré vert « 💡 Notre avis » · `[source]`. `[À VÉRIFIER]` = point à confirmer par le fact-checker. Italique = terme anglais à sa 1re occurrence.

---

## ✦ Actu 1

> **Objectif** : savoir ce que le Sénat a fait des mesures crypto du budget 2027, ce que ça change pour un détenteur français et ce qui peut encore bouger.
> **Thèse** : les trois hausses d'impôt sont écartées ; le budget renforce le contrôle des plateformes si la hausse de l'amende passe la commission mixte paritaire ; les taxes reviendront sans doute.
> **Dehors** : le détail des scrutins (212-98, 194-119), le rappel complet du numéro 7 (report des moins-values, flat tax), la mécanique du 49.3 et de la commission mixte, les numéros d'amendement dans le corps (ils vont en source).

**Titre (proposition)** : ✦ Budget 2027 : le Sénat écarte les trois taxes crypto

[p]
Notre [numéro 7](https://www.cryptoluciole.com/numeros/7) suivait l'examen du budget 2027 à l'Assemblée : les députés avaient adopté en octobre, en séance ou en commission, trois mesures visant les cryptos. Elles sont toutes tombées le 4 novembre, quand l'Assemblée a rejeté l'ensemble de la partie recettes (458 voix contre). Le texte est parti au Sénat dans sa version initiale, et des sénateurs les ont redéposées.

[st] **1. Qu'a décidé le Sénat ?**

[p]
Le 24 novembre, le Sénat a rejeté les trois, avec l'avis défavorable du gouvernement et de la commission des finances du Sénat. Il a en revanche adopté un alourdissement de l'amende des plateformes.

[tableau]
| Mesure | Au Sénat (24/11) | Pour toi |
|---|---|---|
| Taxer la conversion d'une crypto en stablecoin (USDC, EURC…) | Rejetée | Passer ton ETH en USDC reste sans impôt immédiat : le [sursis d'imposition](https://www.cryptoluciole.com/glossaire/sursis-imposition) continue |
| Déclarer ses wallets auto-hébergés au-delà de 100 000 € | Rejetée | Aucune déclaration de plus |
| Étendre aux cryptos l'*exit tax* (l'impôt sur les plus-values latentes dû quand on quitte la France), au-delà de 800 000 € | Rejetée | Rien ne change en cas de départ à l'étranger |
| Amende des plateformes qui ne répondent pas au fisc : de 10 000 à 50 000 € | Adoptée | Ta plateforme a cinq fois plus intérêt à transmettre ce que le fisc lui demande sur ton compte |

[st] **2. Qu'est-ce qui peut encore bouger ?**

[p]
Les trois taxes ne seront plus dans le texte que le Sénat vote le 9 décembre. Une commission mixte paritaire, sept députés et sept sénateurs, cherchera ensuite une version commune aux deux chambres. **La hausse de l'amende doit encore passer cette étape.**

[avis]
💡 **Notre avis** :
**Le budget 2027 ne taxe pas davantage la crypto : son seul ajout est un contrôle renforcé, qui doit encore passer la commission mixte paritaire.** Les trois taxes, passées à l'Assemblée, sont tombées au Sénat, où le gouvernement s'y oppose : déposées deux fois cette année, elles reviendront sans doute au prochain budget.

[source] Sénat, amendements I-2421, I-2428, I-829 rect. et I-2545 (senat.fr) · Cryptonaute · CryptoNews · notre numéro 7

---

## ✦ Actu 2

> **Objectif** : comprendre pourquoi un prêt garanti par le jeton de l'emprunteur lui-même est fragile, à partir du cas World Liberty / Dolomite.
> **Thèse** : un jeton émis par l'emprunteur n'est une garantie qu'en apparence : il perd sa valeur au moment où le prêt en a besoin ; ce qui a sauvé le prêt, c'est de l'ETH vendu à perte.
> **Dehors** : les accusations de Justin Sun et son procès, toute dimension politique, la cause de la vente massive (inconnue), l'historique du prêt depuis avril, le décrochage de l'USD1, la fermeture d'une des trois positions.

**Titre (proposition)** : ✦ World Liberty vend de l'ETH à perte pour sauver un prêt garanti par son propre jeton

[p]
World Liberty Financial, émetteur du jeton WLFI, emprunte des stablecoins sur Dolomite, un protocole de prêt DeFi, avec ses propres WLFI en garantie. Le protocole est proche du projet : il fait fonctionner World Liberty Markets, sa plateforme de prêt, et son cofondateur est cité comme directeur technique dans le document de présentation de World Liberty.

[st] **1. Pourquoi un prêt garanti par son propre jeton est-il fragile ?**

[p]
Parce que la garantie est ici le jeton de l'emprunteur : quand le projet inquiète, elle baisse au moment où le prêt en a besoin (une garantie circulaire).

[p]
Le 27 novembre, avant le renflouement, le projet avait **3 milliards de WLFI** en garantie pour **environ 42,2 M$** de dette : un prêt pris en avril, déjà réduit. D'après les calculs de The Block, le prêt devait rester garanti environ 1,5 fois. Sous environ 0,021 $ le WLFI (le seuil), le protocole pouvait donc vendre la garantie pour se rembourser : c'est la [liquidation](https://www.cryptoluciole.com/glossaire/liquidation).

[p]
Pourquoi 1,5 fois et pas 1 ? Parce que vendre des milliards d'un jeton peu liquide fait chuter son prix pendant la vente. Si la vente ne couvre pas la dette, la perte reste aux prêteurs du marché.

[st] **2. Qu'a fait World Liberty ?**

[p]
Sa réserve stratégique a vendu environ **20 M$ d'ETH** via CoW Swap, avec une perte estimée à **19,3 M$** sur le prix d'achat selon l'analyste EmberCN. De quoi financer l'essentiel de deux remboursements :

[tableau]
| Moment | Ce que fait le projet | Garantie · dette | Seuil |
|---|---|---|---|
| Avant (27/11) | — | 3 Md WLFI · 42,2 M$ | ≈ 0,021 $ |
| 27/11 | • rembourse 10,7 M$ d'USDC • ajoute 990 M WLFI | ≈ 4 Md WLFI · ≈ 31,5 M$ | ≈ 0,0118 $ |
| 28/11 | • rembourse 10 M$ d'USD1 • ajoute 1 Md WLFI | 4,99 Md WLFI · 21,5 M$ | ≈ 0,0063 $ |

[p]
Dans la nuit du 27, une vente massive sur Binance a fait chuter le WLFI de **40 % en 15 minutes**, jusqu'à 0,0158 $. Ce plus bas est resté au-dessus du seuil de 0,0118 $ : pas de liquidation. C'est l'emprunteur qui a agi ; Dolomite n'a changé aucun paramètre.

[avis]
💡 **Notre avis** :
**Un jeton émis par l'emprunteur n'est une garantie qu'en apparence : il perd sa valeur au moment précis où le prêt en a besoin.** La vraie garantie de ce prêt, c'était l'ETH de la réserve. Devant un projet qui emprunte contre son propre jeton, la question utile est : que possède-t-il d'autre ?

[source] The Block (28/11) · EmberCN · annonce de World Liberty (28/11) · Gold Paper de World Liberty

---

## ✦ Actu 3

> **Objectif** : comprendre pourquoi l'Ethereum Foundation accélère le remplacement des signatures d'Ethereum, ce qu'elle prépare et ce que ça changera pour le wallet du lecteur.
> **Thèse** : la menace qui pousse au changement n'est plus seulement une machine future, c'est un outil déjà là qui accélère la recherche de failles ; le maillon lent sera la migration des comptes, pas le protocole.
> **Dehors** : le CIRG et HAWK (absents de PQAI), le détail des preuves ZK qui a départagé les fonctions de hachage, les noms des chercheurs et des équipes qui portent chaque date, l'outillage BLS, la vérification formelle.

**Titre (proposition)** : ✦ Ethereum : l'IA jugée plus urgente que l'ordinateur quantique

[p]
Les 23 et 24 novembre, l'Ethereum Foundation (EF) a publié deux billets sur un même chantier : remplacer les signatures d'Ethereum avant que l'IA ne les fragilise.

[st] **1. Pourquoi l'IA plutôt que l'ordinateur quantique ?**

[p]
Parce qu'une IA pourrait trouver un raccourci mathématique bien avant qu'un ordinateur quantique assez puissant existe.

[p]
Les signatures d'Ethereum, celles de ton wallet comme celles des [validateurs](https://www.cryptoluciole.com/glossaire/validateur), reposent sur les courbes elliptiques : leur sécurité tient à un problème qu'on ne sait pas résoudre, retrouver une clé privée à partir de la clé publique, visible sur la chaîne. Un ordinateur quantique assez puissant saurait le faire ; l'EF s'y prépare depuis plusieurs années.

[p]
Ce qui a changé, selon l'EF : les modèles d'IA trouvent des failles plus vite que les humains ne relisent le code (des milliers dans le noyau Linux) et commencent à améliorer des algorithmes vieux de plusieurs décennies. Une IA qui trouverait un raccourci contre les courbes elliptiques n'aurait pas besoin d'ordinateur quantique. L'EF précise que **cela ne signifie pas que l'IA cassera ces protections** : elle gère un risque.

[st] **2. Que prépare l'EF ?**

[p]
Passer aux signatures à base de hachage, qui ne dépendent plus des courbes elliptiques.

[def | `hash-based-signature`] ***Hash-based signature* (signature à base de hachage)**
Une signature dont la sécurité repose uniquement sur une fonction de hachage, qui transforme n'importe quelle donnée en une empreinte de taille fixe qu'on ne sait pas inverser. On ne leur connaît pas d'attaque efficace, quantique ou classique. Contrepartie : ces signatures sont bien plus grosses que celles d'aujourd'hui.

[liste]
- **Les validateurs** : la finalité des blocs ne dépendra plus des courbes elliptiques.
- **Les comptes des utilisateurs** : les wallets devront proposer un passage simple à ces signatures.
- **Les *blobs***, les données que les rollups (Base, Arbitrum…) publient sur Ethereum : leur preuve passera aussi au hachage.

[st] **3. Combien ça coûte, et pour quand ?**

[liste]
- des fonctionnalités prévues repoussées ;
- des contrats, wallets, multisigs et *staking pools* à adapter ;
- des signatures plus grosses, qui alourdissent les blocs et le matériel des nœuds.

[p]
Le calendrier est débattu : les propositions vont de 2027 à fin 2028 ; l'échéance interne de l'EF, 2029, sera revue en janvier.

[avis]
💡 **Notre avis** :
**Le maillon lent ne sera pas le protocole, mais la migration des comptes.** Les validateurs changeront de signature en un [*hard fork*](https://www.cryptoluciole.com/glossaire/hard-fork), à date commune ; chaque wallet, multisig ou contrat devra migrer lui-même. Un compte resté sur l'ancienne signature resterait exposé si les courbes elliptiques étaient cassées.

[source] Blog de l'Ethereum Foundation, « PQAI #0 » (23/11, blog.ethereum.org/en/2026/11/23/pqai-0) et « PQAI #1 » (24/11, blog.ethereum.org/en/2026/11/24/pqai-1)

---

## Notes du Rédacteur

### Numéro 7, pas numéro 10
- L'actu budget 2027 a paru au **numéro 7** (21/10, `site/app/numeros/issues.ts` ; brouillon `drafts/issue-07/actu-fiscalite.md`) ; le numéro 10 n'en parle pas. Lien `/numeros/7`. À confirmer par Marc.

### v2 (boucle 2 du vérificateur)
- Actu 1 : avis réécrit (passées à l'Assemblée, tombées au Sénat) avec la condition de la commission mixte ; procédure ramenée au fait (« plus dans le texte voté le 9 décembre »), lecture de l'entonnoir supprimée ; « commission des finances du Sénat » ; glose de l'*exit tax*.
- Actu 2 : situation d'avant le 27/11 (3 Md WLFI, 42,2 M$) ; règle des 1,5 fois et son pourquoi (vente d'un jeton peu liquide, perte aux prêteurs) ; tableau en 3 étapes, un seuil par étape ; vente d'ETH reliée aux remboursements (≈ 20 M$ pour 20,7 M$) ; phrase du CTO reformulée (« prêteur et emprunteur sont liés ») ; coupés : USD1 à 0,94 $, conclusion en gras doublon, « au plus mauvais moment », « 95 % sous son record », paragraphe du seuil qui repartait de zéro.
- Actu 3 : Keccak-256 coupé (longueur) ; HAWK et CIRG coupés (absents de PQAI) ; NIST disparu avec eux ; équipe de sécurité fondue en une demi-phrase ; Keccak réduit à une ligne ; phrase « Pour toi, le jour venu… » supprimée, conséquence au conditionnel dans l'avis ; The Block retiré des sources de l'actu 3.

### Points pour le fact-checker
- Actu 1 : date du 24/11, rejet des trois amendements, I-2428, I-829 rect., I-2545 ; amende 10 000 → 50 000 € et son objet exact ; avis défavorables ; vote du 9/12 ; 458 voix le 4/11.
- Actu 2 : calculs de contrôle : 42,2 × 1,5 ÷ 3 Md ≈ 0,0211 $ ; (42,2 − 10,7) = 31,5 M$ et 31,5 × 1,5 ÷ 3,99 Md ≈ 0,0118 $ ; 21,5 × 1,5 ÷ 4,99 Md ≈ 0,0065 $ (World Liberty annonce 0,00631 $ : léger écart, sans doute un ratio un peu inférieur à 1,5 ou des intérêts ; d'où « ≈ » et « environ 1,5 fois »). Sens « remboursement » des 10,7 M$ d'USDC confirmé par le complément du brief.
- Actu 3 : « des milliers dans le noyau Linux » ; Keccak-256 pour les adresses.

### Glossaire
| Terme | Slug | Forme | Statut |
|---|---|---|---|
| *Hash-based signature* | `hash-based-signature` | encadré | **À CRÉER** |
| Sursis d'imposition | `sursis-imposition` | lien | existant |
| Liquidation | `liquidation` | lien | existant |
| Validateur | `validateur` | lien | existant |
| Hard fork | `hard-fork` | lien | existant |

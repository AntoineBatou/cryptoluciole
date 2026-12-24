# 🔦 ON ÉCLAIRE — numéro 15

> ✍️ Brouillon du Rédacteur (24/12, repris avec la fiche de style longue). Mêmes balises que le numéro 14.
>
> **Objectif** (validé par Marc le 24/12) : comprendre ce que la SEC a dit le 16 décembre, et ce que « peser de façon importante sur le rendement » veut dire concrètement.
> **Thèse** : ce critère juridique est aussi une bonne question pour le déposant : qui peut changer mon rendement ?
> **Ce qui reste dehors** : le droit américain, le cas pratique sur les frais de Morpho, la vérification sur Etherscan, le détail des comités d'Aave.

**Titre proposé :** Un avis de la SEC sur les pools de lending

---

[p]
Le 16 décembre, la SEC, le régulateur américain des marchés financiers, a publié un avis sur les pools de lending. La question : y déposer des actifs, est-ce une vente de titres financiers ? Si oui, l'opération devrait être enregistrée auprès de la SEC.

[p]
L'avis répond que non pour les pools ouverts à tous, à une condition : personne ne doit pouvoir **peser de façon importante sur le rendement**. Il n'y a alors rien à enregistrer, ni pour ceux qui proposent ou administrent le pool, ni pour les déposants, ni pour les emprunteurs.

[p]
L'avis n'a pas de force juridique et ne porte que sur le droit américain. Il ne cite aucun protocole, mais si on applique son critère à la lettre, **ni Aave ni Morpho, deux des principaux protocoles de lending, ne remplissent la condition**.

[st] **⬡ Avant tout, rappelons comment est déterminé le rendement sur ce type de pool (Aave, Morpho, etc.)**

[p]
Dans un pool de lending, ton rendement vient des intérêts que paient les emprunteurs. Il dépend donc directement de la quantité empruntée. Plus les fonds déposés sont empruntés, plus le taux augmente : cela décourage les nouveaux emprunts et encourage les remboursements. Sur Aave et Morpho, l'objectif est d'environ **90 % de fonds empruntés** pour l'USDC : les 10 % restants sont disponibles pour les retraits et pour de nouveaux emprunts.

[p]
Prenons l'USDC sur Aave (V3, Ethereum). Voici ce que paient les emprunteurs, au 24/12 :

[liste]
- **Jusqu'à 90 % empruntés** : taux = 1 % + 3,7 % × (part empruntée ÷ 90 %). À 45 % empruntés, cela donne 2,85 %, et 4,7 % à 90 %.
- **Au-delà de 90 %** : le taux prend 1 point de plus à chaque point emprunté. À 95 % empruntés, il atteint 9,7 %.

[image | drafts/issue-15/captures/taux-aave-usdc.png | Taux payé par les emprunteurs d'USDC sur Aave V3 (Ethereum), selon la part des fonds empruntée. Réglages lus dans le contrat le 24/12.]

[p]
Cette formule fait partie des règles écrites dans le code du protocole, avec des réglages propres à chaque pool. D'autres fixent les garanties acceptées, le montant qu'on peut emprunter avec chacune, et les frais, c'est-à-dire la part des intérêts que le pool garde. Selon le pool, ces règles peuvent être figées, ou quelqu'un peut les modifier après ton dépôt. **C'est ce pouvoir que la SEC examine.**

[st] **⬡ Que veut dire « peser de façon importante sur le rendement » ?**

[p]
L'avis ne donne pas de définition, mais il cite cinq exemples de pouvoirs. **Si quelqu'un peut en exercer un, directement ou indirectement, le pool ne remplit pas la condition**, même si ce pouvoir ne sert jamais :

[liste]
- **Régler le taux.** Quelqu'un peut modifier la formule : les emprunteurs paient alors plus ou moins, et ton rendement change avec.
- **Choisir les actifs acceptés.** Quelqu'un peut modifier la liste des garanties acceptées. 
- **Changer le LTV.** Quelqu'un peut le modifier. 
- **Modifier les frais.** Quelqu'un peut les augmenter ou les réduire (*reserve factor* sur Aave). Plus les frais montent, moins tu gagnes.
- **Déplacer les fonds vers un autre pool.** Quelqu'un peut prêter ton argent ailleurs, à un autre taux et avec un autre risque.

[def | `ltv`] **LTV (*loan-to-value*)**
La dette rapportée à la valeur de la garantie : emprunter 60 $ contre 100 $ de garantie donne un LTV de 60 %. Au-delà d'un seuil fixé pour chaque garantie, celle-ci peut être vendue pour rembourser la dette.

[p]
Prenons les frais. Tu déposes 10 000 USDC dans un pool où 90 % des dépôts sont empruntés, à 5 % par an, et sans frais. Sur un an, tu touches **450 $** (10 000 × 90 % × 5 %). Si les responsables du pool fixent les frais à 20 % des intérêts, il te reste **360 $** (450 − 90). Les emprunteurs paient toujours autant.

[p]
Ton rendement peut aussi baisser sans que personne ne décide rien. Des emprunteurs remboursent, ou de nouveaux déposants ajoutent des fonds : la part empruntée passe de 90 à 80 %, et le taux suit la formule, de 5 à 4,5 % par exemple. Tu touches là aussi **360 $** (10 000 × 80 % × 4,5 %).

[p]
Tu perds 90 $ dans les deux cas, mais le critère de l'avis ne concerne que le premier : **quelqu'un a le pouvoir de changer ton rendement**.

[p]
L'avis semble poser plus de questions qu'il ne donne de réponses :

[liste]
- **À partir de quel effet est-ce « important » ?** L'avis ne fixe aucun seuil : un petit changement de frais compte-t-il autant qu'un gros ?
- **Et si c'est une DAO qui a le pouvoir de décider d'une modification ?** L'avis vise ceux qui proposent ou administrent le pool, et « toute autre personne ». Il ne dit pas si un vote de gouvernance, réparti entre de nombreux votants, compte aussi, et les avocats qui l'ont commenté ne sont pas d'accord entre eux.
- **Que devient un pool où quelqu'un a un de ces pouvoirs ?** L'avis ne donne aucune conséquence.
- **Et les titres financiers tokenisés, sont-ils soumis à d'autres règles ?** Les pools qui en prêtent, ou qui les acceptent en garantie, sont exclus de l'avis.

[st] **⬡ Qui détient ces pouvoirs sur Aave et Morpho ?**

[p]
Voici ce que donnent ces cinq exemples sur Aave et Morpho. Ce rapprochement est le nôtre, pas celui de la SEC.

[p]
**Sur Aave**, les réglages d'un pool peuvent changer après ton dépôt. La DAO, c'est-à-dire la gouvernance du protocole, les modifie par un vote. Des comités restreints peuvent aussi en changer certains sans vote.

[p]
**Sur Morpho**, tu peux prêter de deux façons :

[liste]
- **Dans un marché** : tu prêtes un seul actif, contre une seule garantie. Les règles sont figées à la création, sauf les frais, que la gouvernance de Morpho peut activer.
- **Dans un *vault*** : ton dépôt est réparti entre plusieurs de ces marchés, sélectionnés par un curateur.

[def | `curateur`] **Curateur**
Celui qui décide dans quels marchés un vault peut prêter, et jusqu'à quel montant pour chacun. Dans ces limites, un allocateur (*allocator*) déplace l'argent d'un marché à l'autre.

[tableau]
| Pouvoir | Aave | Marché Morpho | Vault Morpho |
|---|---|---|---|
| Régler le taux | La DAO ou un comité | Personne : la formule est figée | Personne directement, mais l'allocateur peut changer de marché |
| Choisir les actifs acceptés | La DAO, ou un comité (V4) | Personne | Le curateur, en choisissant les marchés |
| Changer le LTV | La DAO ou un comité | Personne | Le curateur, en choisissant les marchés |
| Modifier les frais | La DAO, ou un comité (V4) | La gouvernance de Morpho : 0 % aujourd'hui, 25 % au maximum | Le curateur ou le propriétaire du vault |
| Déplacer les fonds | Personne aujourd'hui, mais la DAO, ou un comité (V4), peut l'autoriser | Personne | L'allocateur |

[note]
Aave : USDC sur Ethereum, au 22/12. V4 est la version la plus récente d'Aave.

[p]
**À la lettre, aucun des trois ne remplit la condition**, car un seul de ces pouvoirs suffit pour en sortir. Sur Aave, la DAO ou un comité peut modifier presque tous les réglages. Dans un vault Morpho, le curateur choisit les marchés. Un marché Morpho s'en rapproche le plus, puisque tout y est figé sauf les frais, mais la gouvernance peut les activer.

[p]
Même constat sur Fluid, où la gouvernance garde la main sur les réglages, et sur Euler, sauf pour les vaults dont le créateur a renoncé à ses pouvoirs.


[p]
**Les réactions les plus enthousiastes viennent de ceux qui y ont intérêt.** Le fonds a16z parle d'une « immense victoire » pour la crypto, et Morpho d'un « pas de géant » pour le lending aux États-Unis. Or Morpho a tout à gagner à être vu comme conforme, et a16z est l'un de ses investisseurs. À l'inverse, l'avocat Yuriy Brisov estime que peu de pools existants remplissent la condition.

[avis]
💡 **Notre avis** : **cet avis ressemble à une exemption, mais à la lettre, ni Aave ni Morpho n'en profitent tels quels.** Il faudrait un pool que personne ne peut modifier, donc que personne ne peut non plus adapter si une garantie s'effondre. Pour tous les autres, la SEC ne dit pas ce qu'ils risquent. L'avis a tout de même une utilité : il montre aux développeurs comment construire un pool qui échappe aux règles des titres financiers. Mais sans force juridique, c'est un signal, pas une protection.

[source]
SEC, Division of Corporation Finance (16/12) · Aave (forum, contrats V3 et V4) · Morpho (documentation, contrats) · Euler et Fluid (code) · Unchained, Bitcoin.com et The Block (réactions, investisseurs de Morpho) · Lectures sur Ethereum et Base le 22/12

---

## Notes du Rédacteur

### Schéma proposé
- **Ce qu'il montre** : le trajet des intérêts, de gauche à droite : Emprunteurs → Pool → Toi. Les cinq pouvoirs sont placés là où ils agissent : taux, actifs acceptés et LTV entre les emprunteurs et le pool ; part retenue entre le pool et toi ; déplacement des fonds en flèche du pool vers un autre pool.
- **Où** : juste après la liste des cinq pouvoirs.
- **Légende** : « Trois pouvoirs agissent sur ce que paient les emprunteurs et sur le risque des prêts, un sur la part qui te revient, un sur l'endroit où ton argent est prêté. »
- Recette maison (`docs/recette-graphique.md`), pas Gemini. Aucune balise `[image]` posée : le fichier n'existe pas.

### Exemple chiffré (illustratif)
- Départ : 10 000 × 0,90 × 0,05 = 450. Marché : 10 000 × 0,80 × 0,045 = 360. Décision : 450 × 0,20 = 90, reste 360. Baisse de 90 / 450 = 20 %.
- La baisse de 5 à 4,5 % est une hypothèse, pas la courbe réelle d'un protocole. USDC compté à 1 $, intérêts simples.

### Choix et limites
- Réactions : Miles Jennings, a16z (« a huge win for crypto ») et Christopher Robins, Morpho Association (« a huge step for DeFi lending in America »), via Unchained ; Yuriy Brisov, via Bitcoin.com (paraphrase du média). Posts d'origine PAS LUS. a16z investisseur de Morpho : tours de 2022, 2024 et juin 2026 (The Block).
- « Un seul pouvoir suffit » : notre déduction, l'avis ne l'écrit pas littéralement (« do not authorize […] to take any action […] that materially affects the returns »).
- Avocats partagés sur les DAO : Miles Jennings (a16z, via Unchained) pense qu'une DAO qui agit en public, avec préavis, n'est pas visée ; Yuriy Brisov (via Bitcoin.com) pense qu'un vote compte. Brisov juge aussi que peu de pools existants remplissent la condition.
- Euler (code et livre blanc EVK, GitHub, LU le 24/12) : le gouverneur du vault change taux, LTV, frais ; vault « finalised » (gouverneur = adresse zéro) : plus aucun changement. Reste possible une mise à jour du code si le vault a été créé modifiable.
- Fluid (code GitHub, LU le 24/12) : taux et frais modifiables par des adresses autorisées (`onlyAuths`) que la gouvernance nomme ; LTV par vault (`updateCollateralFactor`). Rôles on-chain PAS LUS.
- DAO et pouvoir indirect (avis relu le 24/12) : condition = « do not authorize the Pool Provider, Administrators, or any other person to take any action (directly or indirectly) that materially affects the returns » ; aucune mention de DAO, vote, curateur ou vault. Exemple 1 = « changing interest rate parameters » : changer la formule est donc visé. Admis : appliquer des règles fixées à l'avance, mises à jour techniques et de sécurité.
- Formule Aave V3 USDC (LU on-chain le 24/12, bloc 26701216, un seul RPC) : objectif 90 %, base 1 %, pente 1 3,7 %, pente 2 10 %. Contrôle : 86 % empruntés, taux calculé 4,53 % = taux lu. Ces réglages peuvent changer : à relire avant l'envoi.
- « Le critère de l'avis ne concerne que le second » : appuyé sur PLAN.md (règles prédéfinies sans discrétion = pas d'effet matériel).
- Périmètre : « ouvert à tous » est dans l'ouverture ; force juridique, droit américain et exclusion des titres (empruntés ou en garantie) sont dans l'ouverture (les deux premiers) et dans la liste des questions ouvertes (le dernier). La liste de la SEC est ouverte (« such as »).
- Comités d'Aave : les limites valent pour les Risk Stewards de V3 ; sur V4, le Security Council n'en a pas (mecanique-on-eclaire.md).
- « Materially » : ni seuil ni définition dans l'avis (LU le 24/12 par le defi-expert). « Rien à enregistrer » vise tous les « participants » : fournisseurs du pool, administrateurs, déposants, emprunteurs, liquidateurs, oracles (LU). Le texte n'en cite que quatre.
- Tableau, Aave V3 : actifs acceptés = DAO seule (rôle de listing vide, aave-permissions-book, LU le 24/12). Part retenue : des contrats ont un rôle qui la permettrait, aucun appel trouvé ; un de ces contrats PAS LU.
- « Déplacer les fonds » sur Aave : V3, aucune fonction trouvée, mais contrat modifiable par la DAO ; V4, aucun contrôleur nommé pour l'USDC, nomination possible.
- 90 % visés pour l'USDC : Aave V3 Ethereum (LU on-chain le 24/12, un seul RPC) ; Morpho, `TARGET_UTILIZATION` du modèle de taux (LU dans le code le 24/12).
- Ordre revu le 24/12 à la demande de Marc : avis, fonctionnement et règles, cinq pouvoirs, puis exemple. Sa version : `versions/on-eclaire.corrige-marc-2026-12-24.md`.
- « Un pool » au masculin, comme dans les numéros précédents (Marc avait écrit « une pool »).

### Passages que Marc couperait le plus probablement
1. La phrase sur l'absence de préavis : gardée, sinon la liste laisse croire qu'on est toujours averti.
2. « 0 % aujourd'hui, 25 % au maximum » : gardé, « la gouvernance » seule ferait croire que des frais existent déjà.
3. Les limites de l'avis : gardées, en deux phrases, sinon « rien à enregistrer » paraît valoir partout et pour tous les pools.

### Termes glossaire
`ltv` : existant (numéro 5) · `curateur` : déjà ajouté dans `terms.ts`. `timelock` n'est plus utilisé dans cette section.

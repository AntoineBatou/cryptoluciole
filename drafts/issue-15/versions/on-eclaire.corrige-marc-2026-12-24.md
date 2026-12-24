# 🔦 ON ÉCLAIRE — numéro 15

> ✍️ Brouillon du Rédacteur (24/12, repris avec la fiche de style longue). Mêmes balises que le numéro 14.
>
> **Objectif** (validé par Marc le 24/12) : comprendre ce que la SEC a dit le 16 décembre, et ce que « peser de façon importante sur le rendement » veut dire concrètement.
> **Thèse** : ce critère juridique est aussi une bonne question pour le déposant : qui peut changer mon rendement ?
> **Ce qui reste dehors** : le droit américain, le cas pratique sur les frais de Morpho, la vérification sur Etherscan, le détail des comités d'Aave.

**Titre proposé :** Ce que dit l'avis de la SEC sur les pools de lending

---

[p]
Le 16 décembre, la SEC, le régulateur américain des marchés financiers, a publié un avis sur les pools de lending. La question : y déposer des actifs, est-ce une vente de titres financiers ? Si oui, l'opération devrait être enregistrée auprès de la SEC.

[p]
L'avis répond que non pour un pool ouvert à tous, lorsque personne ne peut **peser de façon importante sur le rendement**. Il n'y a alors rien à enregistrer, ni pour ceux qui fournissent ou administrent le pool, ni pour les déposants, ni pour les emprunteurs.

[p]
À partir de là, il faut donc comprendre ce qu'on peut entendre par « peser de façon importante sur le rendement ».

[st] **⬡ Comment est determiné le rendement ?**

[p]
Dans un pool de lending, ton rendement vient des intérêts que paient les emprunteurs et ce rendement dépends directement de la quantité empruntée, plus les fonds qui ont été déposés sont emprunté plus le taux augmente pour décourager les nouveaux emprunts et encourager les remboursement. Une pool maintient généralement un objéctif de XX% emprunté pour XX% de la pool disponible pour les retraits et pour de nouveaux emprunts.

Tu déposes par exemple 10 000 USDC dans un pool où 90 % des dépôts sont empruntés, à 5 % par an, et qui ne prélève pas de frais. Sur un an, tu touches **450 $** (10 000 × 90 % × 5 %).

[p]
Ce montant peut baisser parce que le marché change, ou parce que quelqu'un le décide :

[tableau | compare]
| | Le marché change | Quelqu'un décide |
|---|---|---|
| Ce qui se passe | La part empruntée passe de 90 à 80 %, et le taux de 5 à 4,5 % | Le pool prélève désormais 20 % des intérêts |
| Ce que tu touches | **360 $** (10 000 × 80 % × 4,5 %) | **360 $** (450 − 90) |

[p]
Dans le premier cas, les liquidités non prêtées de la pool ont augmenté, soit parceque des emprunteurs ont remboursé, soit parceque des nouveaux déposants ont ajouté des fonds : le taux a suivi une formule écrite à l'avance. Personne n'a rien décidé. 

Dans le second, les emprunteurs paient toujours autant, mais les responsables de la pool ont décidé de garder une partie des intérêts.

[p]
Tu touches 90 $ de moins dans les deux cas, mais la raison est différente, le critère de l'avis ne concerne que le second : **quelqu'un a le pouvoir de changer ton rendement de façon importante**. À partir de quelle baisse est-ce « important » ? L'avis ne fixe aucun seuil.

[p]
Si ce pouvoir existe, le pool ne remplit plus la condition de l'avis, même si personne ne s'en sert. Le dépôt ne devient pas automatiquement un titre financier pour autant : l'avis ne se prononce pas, et la question reste ouverte.

[p]
L'avis n'a pas non plus de force juridique, et il ne porte que sur le droit américain. Il laisse aussi de côté les pools qui prêtent des titres financiers tokenisés, ou qui les acceptent en garantie.

[st] **⬡ Quels pouvoirs la SEC donne-t-elle en exemple ?**

[p]
Garder une part des intérêts n'est qu'un moyen parmi d'autres. L'avis donne cinq exemples de pouvoirs qui peuvent changer le rendement :

[liste]
- **Régler le taux.** Si la formule est revue à la baisse, les emprunteurs paient moins et tu gagnes moins.
- **Choisir les actifs acceptés.** Une nouvelle garantie peut attirer des emprunteurs et faire monter ton taux. Mais si son prix s'effondre, elle ne couvre plus les prêts, et la perte peut retomber sur les déposants.
- **Changer le LTV.** Plus il est haut, plus on peut emprunter avec la même garantie, et moins il reste de marge pour te rembourser si le prix de cette garantie baisse.
- **Fixer la part des intérêts retenue** (*reserve factor* sur Aave). Plus elle est grande, moins il te reste d'intérêts, comme dans notre exemple.
- **Déplacer les fonds vers un autre pool.** Ton argent est alors prêté ailleurs, à un autre taux et avec un autre risque.

[def | `ltv`] **LTV (*loan-to-value*)**
La dette rapportée à la valeur de la garantie : emprunter 60 $ contre 100 $ de garantie donne un LTV de 60 %. Au-delà d'un seuil fixé pour chaque garantie, celle-ci peut être vendue pour rembourser la dette.

[st] **⬡ Qui détient ces pouvoirs sur Aave et Morpho ?**

[p]
Appliquons ces cinq exemples à Aave et à Morpho. Ce rapprochement est le nôtre, pas celui de la SEC.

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
| Régler le taux | • La DAO • Un comité | Personne : la formule est figée | L'allocateur, en changeant de marché |
| Choisir les actifs acceptés | • La DAO • Un comité (V4) | Personne | Le curateur, en choisissant les marchés |
| Changer le LTV | • La DAO • Un comité | Personne | Le curateur, en choisissant les marchés |
| Fixer la part retenue | • La DAO • Un comité (V4) | La gouvernance de Morpho : 0 % aujourd'hui, 25 % au maximum | Le curateur ou le propriétaire du vault |
| Déplacer les fonds | Personne aujourd'hui, mais la DAO peut l'autoriser (sur V4, un comité aussi) | Personne | L'allocateur |

[note]
Aave : USDC sur Ethereum, au 22/12. V4 est la version la plus récente d'Aave.

[p]
**Sur un marché Morpho, il ne reste donc qu'un seul de ces pouvoirs : fixer la part retenue.** Dans un vault, le curateur choisit les marchés et l'allocateur répartit l'argent entre eux. Ils ne peuvent pas changer le LTV d'un marché. Mais le curateur peut autoriser un autre marché où le LTV est plus élevé, et l'allocateur peut y envoyer une partie de ton dépôt. **Les règles de chaque marché sont figées, mais pas le choix des marchés.**

[p]
Alors, ces pools sont-ils couverts par l'avis ? **On ne peut pas conclure.** Dans les trois cas, quelqu'un détient au moins un de ces pouvoirs. Mais sans seuil, rien ne dit si son effet est assez important, et l'avis ne parle pas des vaults.

[st] **⬡ Que surveiller quand tu déposes ?**

[p]
L'avis porte sur l'enregistrement auprès de la SEC, pas sur le risque que tu prends. Mais son critère t'aide aussi à te poser la bonne question avant de déposer : **qui peut changer mon rendement ?**

[liste]
- **Sur Aave** : la DAO et des comités. Leurs décisions sont discutées sur le forum de gouvernance.
- **Sur un marché Morpho** : la gouvernance de Morpho, si elle active les frais. Regarde aussi la solidité de la garantie, que personne ne peut remplacer par une autre.
- **Dans un vault Morpho** : le curateur et l'allocateur. Surveille les marchés choisis et les frais : ceux du vault, et ceux des marchés si Morpho les active.

[p]
Tu n'es pas toujours prévenu avant un changement : sur Aave comme dans certains vaults, des changements peuvent s'appliquer immédiatement.

[avis]
💡 **Notre avis** : **un pool où personne ne peut intervenir n'est pas forcément plus sûr**, même si c'est lui qui répond le mieux au critère de la SEC. Le pouvoir de déplacer ton argent peut aussi te protéger : si la garantie d'un marché s'effondre, l'allocateur d'un vault peut en retirer l'argent qui n'est pas emprunté. Si tu prêtes directement sur ce marché, personne ne le fera pour toi : c'est à toi de retirer à temps.

[source]
SEC, Division of Corporation Finance (16/12) · Aave (forum, contrats V3 et V4) · Morpho (documentation, contrats) · Lectures sur Ethereum et Base le 22/12

---

## Notes du Rédacteur

### Schéma proposé
- **Ce qu'il montre** : le trajet des intérêts, de gauche à droite : Emprunteurs → Pool → Toi. Les cinq pouvoirs sont placés là où ils agissent : taux, actifs acceptés et LTV entre les emprunteurs et le pool ; part retenue entre le pool et toi ; déplacement des fonds en flèche du pool vers un autre pool.
- **Où** : juste après la liste des cinq pouvoirs, avant l'encadré LTV.
- **Légende** : « Trois pouvoirs agissent sur ce que paient les emprunteurs et sur le risque des prêts, un sur la part qui te revient, un sur l'endroit où ton argent est prêté. »
- Recette maison (`docs/recette-graphique.md`), pas Gemini. Aucune balise `[image]` posée : le fichier n'existe pas.

### Exemple chiffré (illustratif)
- Départ : 10 000 × 0,90 × 0,05 = 450. Marché : 10 000 × 0,80 × 0,045 = 360. Décision : 450 × 0,20 = 90, reste 360. Baisse de 90 / 450 = 20 %.
- La baisse de 5 à 4,5 % est une hypothèse, pas la courbe réelle d'un protocole. USDC compté à 1 $, intérêts simples.

### Choix et limites
- « Le critère de l'avis ne concerne que le second » : appuyé sur PLAN.md (règles prédéfinies sans discrétion = pas d'effet matériel).
- Périmètre : « ouvert à tous » est dans l'ouverture ; force juridique, droit américain et exclusion des titres (empruntés ou en garantie) suivent les cinq exemples. La liste de la SEC est ouverte (« such as »).
- Comités d'Aave : les limites valent pour les Risk Stewards de V3 ; sur V4, le Security Council n'en a pas (mecanique-on-eclaire.md).
- « Materially » : ni seuil ni définition dans l'avis (LU le 24/12 par le defi-expert). « Rien à enregistrer » vise tous les « participants » : fournisseurs du pool, administrateurs, déposants, emprunteurs, liquidateurs, oracles (LU). Le texte n'en cite que quatre.
- Tableau, Aave V3 : actifs acceptés = DAO seule (rôle de listing vide, aave-permissions-book, LU le 24/12). Part retenue : des contrats ont un rôle qui la permettrait, aucun appel trouvé ; un de ces contrats PAS LU.
- « Déplacer les fonds » sur Aave : V3, aucune fonction trouvée, mais contrat modifiable par la DAO ; V4, aucun contrôleur nommé pour l'USDC, nomination possible.
- « Un pool » au masculin, comme dans les numéros précédents (Marc avait écrit « une pool »).

### Passages que Marc couperait le plus probablement
1. La phrase sur l'absence de préavis : gardée, sinon la liste laisse croire qu'on est toujours averti.
2. « 0 % aujourd'hui, 25 % au maximum » : gardé, « la gouvernance » seule ferait croire que des frais existent déjà.
3. Les limites de l'avis : gardées, en deux phrases, sinon « rien à enregistrer » paraît valoir partout et pour tous les pools.

### Termes glossaire
`ltv` : existant (numéro 5) · `curateur` : déjà ajouté dans `terms.ts`. `timelock` n'est plus utilisé dans cette section.

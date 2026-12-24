# 🔦 ON ÉCLAIRE — numéro 15

> ✍️ Brouillon du Rédacteur (v4, 22/12). Mêmes balises que le numéro 14, plus `[note]` (petite ligne sous un tableau).
>
> **Objectif** (brief validé par Marc le 22/12) : savoir qui peut modifier ton rendement quand tu prêtes sur Aave ou Morpho.
> **Thèse** : le critère de la SEC est aussi une bonne grille pour le déposant.
> **Ce qui reste dehors** : détail du droit américain, débat « titre financier ou non », mise à niveau du code d'Aave V4, frais prévus sur Midnight.

**Titre proposé :** Qui peut modifier ton rendement quand tu prêtes ?

---

[p]
Tu déposes de l'USDC sur Aave ou sur Morpho pour toucher des intérêts. Leur montant dépend des emprunteurs, mais aussi de ceux qui peuvent changer les règles après ton dépôt.

[p]
**Sur un marché Morpho, personne ne peut modifier les règles, sauf les frais. Dans un vault Morpho, un curateur choisit où va ton argent. Sur Aave, presque tout peut être modifié. Et une hausse de frais peut souvent s'appliquer sans préavis.**

[p]
Le 16 décembre, la SEC, le régulateur américain des marchés financiers a affirmé dans un avis que lorsque personne ne peut **peser de façon importante sur le rendement d'une pool**, y déposer des actifs n'est pas considéré comme une vente de titres financiers : il n'y a rien à enregistrer auprès de la SEC.

A partir de là il faut donc comprendre ce qu'on peut entendre par **peser de façon importante sur le rendement** 

 Ils donnent **cinq exemples de pouvoirs** qui pourraient peser sur le rendement et donc conduire à la qualification de ventes de titres.

[p]
L'avis n'a pas de force juridique et ne se prononce pas sur les autres pools (donne des exemples ?). Il ne nomme ni Aave, ni Morpho, ni les curateurs : c'est nous qui leur appliquons sa liste. (Comment ça ? On applique quoi ?)

[st] **⬡ Les cinq pouvoirs qui touchent à ton rendement.**

[liste]
- **Régler le taux.** Une formule fixe le taux selon la part des dépôts qui est empruntée. Si elle est revue à la baisse, les emprunteurs paient moins et ton rendement baisse.
- **Choisir les actifs acceptés.** Une nouvelle garantie peut attirer des emprunteurs et faire monter ton taux. Si elle s'effondre, la perte peut retomber sur les déposants.
- **Changer le LTV.** Plus il est haut, plus on peut emprunter avec la même garantie, et moins il reste de marge pour te rembourser si son prix baisse.
- **Fixer la part des intérêts retenue.** Elle est prélevée sur ce que paient les emprunteurs, et tu touches le reste.
- **Déplacer les fonds vers un autre pool.** Ton USDC est alors prêté ailleurs, à un autre taux et avec un autre risque.

[def | `ltv`] **LTV (*loan-to-value*)**
La dette rapportée à la valeur de la garantie : emprunter 60 $ contre 100 $ de garantie donne un LTV de 60 %. Au-delà d'un seuil fixé pour chaque garantie, celle-ci peut être vendue pour rembourser la dette.

[st] **⬡ Qui détient ces pouvoirs ?**

[liste]
- **Sur Aave V3**, la DAO vote les règles. Les *Risk Stewards*, un petit comité, peuvent aussi ajuster le taux et le LTV sans vote, dans des limites : le taux peut bouger d'un point au plus à chaque fois, et de 20 points pour la partie de la formule qui s'applique quand presque tout est emprunté.
- **Sur Aave V4**, la version la plus récente, un *Security Council* a les mêmes pouvoirs que la DAO dès que 5 de ses 8 membres ont signé.
- **Sur un marché Morpho**, tu prêtes un seul actif contre une seule garantie. La garantie, le LTV et la formule du taux sont figés à la création. Seule la part retenue peut changer, par un vote de la gouvernance de Morpho.
- **Dans un vault Morpho**, ton USDC est réparti entre plusieurs de ces marchés, que d'autres choisissent pour toi.

[def | `curateur`] **Curateur**
Celui qui décide dans quels marchés un vault peut prêter, et jusqu'à quel montant pour chacun. Dans ces limites, un allocateur déplace l'argent d'un marché à l'autre.

[tableau]
| Pouvoir | Aave | Vault Morpho |
|---|---|---|
| Taux | • DAO • Risk Stewards • Security Council (V4) | Allocateur, en choisissant les marchés |
| Actifs acceptés | • DAO • Security Council (V4) | Curateur |
| LTV | • DAO • Risk Stewards • Security Council (V4) | Curateur, en choisissant les marchés |
| Part retenue | • DAO • Security Council (V4) | Curateur ou propriétaire du vault |
| Déplacer les fonds | Personne aujourd'hui | Allocateur |

[note]
USDC sur Ethereum pour Aave, au 22/12.

[p]
**Un vault redonne donc à un curateur et à un allocateur les quatre pouvoirs que chaque marché Morpho a supprimés** : ils ne changent pas les règles d'un marché, mais ils peuvent en choisir un autre.

[st] **⬡ Serais-tu prévenu à temps ?**

[p]
**Pas toujours : certains changements s'appliquent sans aucun préavis, y compris des hausses de frais.** Quand il existe, il prend la forme d'un *timelock*.

[def | `timelock`] **Timelock**
Un délai imposé par le smart contract entre le moment où un changement est inscrit sur la blockchain et celui où il s'applique. Il te laisse le temps de retirer, à condition qu'il reste assez d'argent non emprunté dans le pool.

[liste]
- **Aave V3** : environ **5 jours** pour une décision de la DAO, vote compris. Aucun préavis pour les Risk Stewards.
- **Aave V4** : **aucun délai imposé** au Security Council. Aave prévoit de réduire les pouvoirs du Security Council après la phase de lancement.
- **Marché Morpho** : le vote sur les frais est le seul avertissement, le contrat n'impose pas de délai ensuite.
- **Vault Morpho, choix des marchés** : autoriser un nouveau marché suit un timelock propre à chaque vault, qui peut être nul en V2. Mais l'allocateur peut déplacer l'argent tout de suite entre les marchés déjà autorisés.
- **Vault Morpho, frais** : en V1, l'ancienne version, le propriétaire les change **sans délai**. En V2, le curateur choisit le délai, qui peut être nul. Au 22 décembre, c'était le cas, pour la part retenue sur les intérêts, de **9 des 20 plus gros vaults V2 en USDC** sur Ethereum et Base (classés par dépôts) ; les 11 autres imposent de 1 à 14 jours.

[st] **⬡ Cas pratique : les frais de Morpho.**

[p]
Morpho ne prélève rien aujourd'hui sur les intérêts. Début décembre, le protocole a annoncé vouloir faire voter l'activation de frais, mais rien n'est encore soumis au vote. Le contrat fixe un maximum : **25 % des intérêts**.

[p]
Prenons 10 000 USDC déposés sur un marché où les emprunteurs paient 5 % par an et où 90 % des dépôts sont empruntés. Ta part des intérêts est de 450 $ par an (10 000 × 90 % × 5 %). Si rien d'autre ne bouge :

[tableau]
| Frais de Morpho | Pour toi, sur un an | Ton rendement |
|---|---|---|
| 0 % (aujourd'hui) | 450 $ | 4,5 % |
| 10 % (hypothèse) | 405 $ | 4,05 % |
| 25 % (maximum) | 337,50 $ | ≈ 3,4 % |

[p]
**Au maximum, tu perdrais donc un quart de tes intérêts, sans que ton dépôt soit touché.** Un vault peut retenir en plus jusqu'à 50 % des intérêts et, en V2, jusqu'à 5 % par an du capital, soit plus que les 4,5 % de cet exemple.

[st] **⬡ Ce que tu peux vérifier toi-même.**

[liste]
- **Aave** : ouvre la page de l'USDC dans l'application. La part retenue y figure sous le nom « Reserve factor » (10 % sur Aave V3 au 22 décembre). Les changements à venir sont discutés sur le forum governance.aave.com.
- **Marché Morpho** : la page du marché donne la garantie et le LTV, qui ne bougeront plus. Pour les frais, surveille les votes de Morpho sur Snapshot (espace morpho.eth).
- **Vault Morpho** : sa page indique la version (V1 ou V2), les frais (« Performance fee » et, en V2, « Management fee ») et le curateur.
- **Délai sur les frais d'un vault V2** : sur Etherscan ou Basescan, ouvre la page du contrat, puis « Read Contract » et la fonction `timelock`. Colle `0x70897b23`, le code qui désigne le changement du « Performance fee » : la réponse est en secondes, et 0 veut dire aucun préavis. Le « Management fee » a son propre délai.

[avis]
💡 **Notre avis** : **c'est sur les frais qu'un délai devrait être imposé, par le contrat et pour tous.** Agir vite peut te protéger : quand une garantie s'effondre, mieux vaut que l'allocateur puisse retirer le jour même l'argent encore disponible dans le marché concerné. Une hausse de frais n'a pas cette urgence : elle peut attendre que tu aies eu le temps de partir.

[source]
SEC, Division of Corporation Finance (16/12) · Aave (application, forum, contrats V3 et V4) · Morpho (application, documentation, blog, API, contrats) · Lectures sur Ethereum et Base le 22/12

---

## Notes du Rédacteur

### Lu le 22/12 pour cette version
- **9 vaults V2 sur 20** : les 20 plus gros vaults V2 en USDC (Ethereum et Base, classés par dépôts en dollars, API Morpho), puis `timelock(setPerformanceFee)` = 0 et `abdicated` = faux relus sur la chaîne pour chacun. Les 11 autres : de 1 à 14 jours.
- **Frais V1 et V2** : docs.morpho.org/curate/concepts/fee. V1 : propriétaire, effet immédiat. V2 : curateur, après le timelock applicable.
- **LTV** : Morpho Blue n'a qu'un seuil, le LLTV (docs.morpho.org/learn/concepts/blue). Aave a un maximum d'emprunt et un seuil de liquidation (app.aave.com). La définition ne parle que du seuil de vente, vrai pour les deux.
- **Plafond d'un vault** : le baisser est immédiat mais limite seulement les nouveaux apports. C'est l'allocateur qui retire l'argent déjà prêté (`reallocate`), dans la limite du disponible. L'avis est formulé ainsi.
- **Pages consultées** : USDC sur Aave V3 ; marché cbBTC / USDC ; vaults Gauntlet USDC Prime (V1, Ethereum) et Steakhouse Prime USDC (V2, Base).

### Points douteux
- **Aave V3** : titulaires des rôles de listing et d'urgence, et liste complète des Risk Admins PAS LUS **[À VÉRIFIER]**. Le tableau résume par « DAO ».
- **Aave V4, page de l'USDC dans l'application** : PAS LUE **[À VÉRIFIER]**. Bornes des Risk Stewards données pour V3 seulement.
- **« Read Contract »** : libellé des explorateurs PAS LU **[À VÉRIFIER]**. L'appel, lui, a été testé sur la chaîne.
- **Déplacer les fonds, « Personne aujourd'hui »** : V3, aucune fonction trouvée dans les fichiers lus ; V4, possible pour l'argent non prêté si la DAO ou le Security Council nomme un contrat, aucun pour l'USDC.
- **Aave V4** : Executor détenu par le Security Council fondu dans ce dernier ; mise à niveau du code non évoquée.

### Passages que Marc couperait le plus probablement
1. La lecture du délai sur Etherscan : gardée, seul moyen trouvé de connaître le préavis sur les frais.
2. Les 20 points des Risk Stewards : gardés, sinon la limite d'un point rassure à tort.
3. Les 5 % du capital en V2 : gardés, ces frais peuvent dépasser le rendement.

### Termes glossaire
| Terme | Slug | Forme | Statut |
|---|---|---|---|
| LTV | `ltv` | encadré | EXISTANT (numéro 5) |
| Curateur | `curateur` | encadré | À CRÉER |
| Timelock | `timelock` | encadré | À CRÉER |

# ON ÉCLAIRE (n° 15) : contrôle de mécanique
Lu le 2026-12-22. LU = lu dans le code, la doc ou sur la chaîne. PAS LU = non vérifié. INEXISTANT = fonction cherchée et absente.

## 1. Tableau 5 pouvoirs x 4 cas
"Préavis" = délai imposé entre la décision visible on-chain et son effet. Les références [n] sont en section 2.

| Pouvoir | Aave V3 (USDC, Ethereum Core) | Aave V4 (USDC, Core Hub, Ethereum) | Marché Morpho Blue en direct | Vault Morpho (curateur) |
|---|---|---|---|---|
| 1. Taux | LU. DAO (vote) et Risk Steward (Safe 2/2). DAO : environ 5 j. Steward : aucun préavis, mais 36 h minimum entre deux changements, pas bornés (taux de base et pente 1 : 1 point ; pente 2 : 20 points) [1][2] | LU. DAO, Security Council (Safe 5/8), un Executor détenu par ce Council, Risk Steward. Délai AccessManager : 0. Steward borné, 36 h entre deux changements [3][4] | LU. Personne ne choisit le taux : IRM fixé à la création, taux qui s'ajuste seul selon l'utilisation. INEXISTANT : fonction pour changer l'IRM d'un marché [5][6] | LU. Pas de pouvoir sur le taux des marchés ; l'allocateur choisit où va l'argent, sans préavis. V2 : il fixe aussi `maxRate`, plafond de hausse de la part, sans préavis [7][8] |
| 2. Actifs acceptés | LU. DAO ou rôle d'admin de listing (`initReserves`), environ 5 j pour la DAO. Détenteurs actuels du rôle de listing : PAS LU. Gel par les rôles d'urgence : LU dans le code, titulaires PAS LU [9][1] | LU. Mêmes titulaires que la case 1 (`addReserve`, `addSpoke`), délai AccessManager 0. Que le code du Steward permette ou non d'ajouter un actif : aucune fonction `addReserve` vue dans son contrat [3][4] | LU. Collatéral, actif prêté, oracle, IRM, LLTV figés par marché. La gouvernance autorise de nouveaux IRM et LLTV, pour de futurs marchés seulement. N'importe qui crée un marché [5][6] | LU. Curateur. Ajout ou hausse de plafond : timelock. Baisse : immédiate. V1.1 : 1 j à 2 semaines après la mise en place. V2 : délai fonction par fonction, peut être 0 [7][8][10] |
| 3. LTV | LU. DAO (environ 5 j) ou Steward : 0,5 point par changement, 72 h entre deux [1][2] | LU. DAO, Security Council, Executor, Steward : délai 0. Steward borné à 0,5 point, 72 h entre deux. Par défaut une nouvelle valeur vise les nouvelles positions ; les anciennes clés restent modifiables par le gouverneur [3][4][11] | LU. INEXISTANT : changement du LLTV d'un marché [5] | LU. Le curateur ne change aucun LLTV ; il choisit des marchés au LLTV différent (timelock du plafond) [7][8] |
| 4. Part des intérêts retenue | LU. Reserve factor USDC 10 %. DAO (environ 5 j) ; le code permet aussi à tout Risk Admin (`setReserveFactor`). Le contrat RiskSteward n'a pas de fonction pour cela. Liste complète des Risk Admins : PAS LU [9][1][12] | LU. Liquidity fee USDC 10 %. DAO, Security Council, Executor : délai 0. Le Steward ne peut pas la changer (son code l'interdit) [3][4] | LU. Aucun frais actif constaté côté destinataire (`feeRecipient` = 0x0) ; la valeur `fee` marché par marché est PAS LU. Gouvernance Morpho (Safe, seuil 6) : 0 à 25 % des intérêts, aucun timelock dans le contrat. Le vote Snapshot précède l'exécution ; sa durée : PAS LU [5][13][14] | LU. S'ajoute au frais Blue. V1.1 : owner, jusqu'à 50 % des intérêts, effet immédiat. V2 : curateur, performance jusqu'à 50 % et gestion jusqu'à 5 %/an du capital, timelock réglable, peut être 0 [7][8][10] |
| 5. Déplacer les fonds vers un autre pool | INEXISTANT : fonction dédiée non trouvée dans les fichiers lus. Mais le pool est un contrat modifiable par la DAO (environ 5 j). Lecture du slot proxy standard vide : mécanisme de proxy V3 différent, non relu [1] | LU. `reinvestmentController` = 0x0 pour l'USDC : aucun aujourd'hui. DAO, Security Council, Executor peuvent en nommer un sans délai ; ce contrôleur peut alors sortir la liquidité inactive (`sweep`). Le Steward ne peut pas [3][4][11] | LU. INEXISTANT : aucune fonction d'administration qui déplace les fonds d'un marché [5] | LU. Allocateur, dans les plafonds, immédiat (`reallocate`, `allocate`) [7][8] |

### Hors des cinq pouvoirs, mais à connaître
- **Aave V4, mise à niveau du code.** LU on-chain : le Core Hub et le Main Spoke sont des proxys dont le ProxyAdmin appartient directement au Safe 5/8 du Security Council. Aucun timelock. L'ARFC d'activation qualifie le Hub de coordinateur "immutable" [15] : contradiction apparente, à ne pas trancher sans Aave, et ne pas écrire "V4 est immuable".
- **Aave V4, Executor `0x14339e…F517`** : détient les rôles de configuration sans délai, son owner est le Security Council. Son usage : PAS LU.
- L'ARFC annonce que les pouvoirs larges du Council doivent se réduire après la phase de rodage [15]. État au 22/12 : ils sont toujours là.
- **Morpho** : les contrats cœur sont immuables [13]. Les vaults ajoutent les rôles owner, curateur, allocateur, et guardian (V1) ou sentinel (V2).

## 2. Sources (toutes lues le 2026-12-22)
1. Chaîne Ethereum, RPC public. V3 USDC : `getConfiguration` (RF 1000, LT 7800, LTV 0), ACL `isRiskAdmin(0x13a9…c3d4)` = vrai, `RISK_COUNCIL` 0x47c7…0fA8 = Safe 2/2. Gouvernance `0x9AEE…2BC7` niveau 1 : 1 j avant le vote + 3 j de vote ; PayloadsController `0xdAba…AEc5` : timelock 1 j. Total minimum environ 5 j.
2. `getRiskConfig()` du RiskSteward V3 `0x13a9CC64344b02bACC5AD9Cf38B5711F1B9ec3d4` (mêmes valeurs que https://governance.aave.com/t/arfc-risk-stewards-cooldown-reduction-umbrella-pauser-role-reassignment/25068).
3. Chaîne : AccessManager `0x08aE3BE30958cDd1847ec58fFfd4C451a87fDF01`, `getTargetFunctionRole` (rôles 200 et 400), membres, délai 0 ; `getAssetConfig(5)` du Hub `0xCca852Bc40e560adC3b1Cc58CA5b55638ce826c9` = (liquidityFee 1000, reinvestmentController 0x0). Adresses : https://github.com/aave-dao/aave-address-book/blob/main/src/AaveV4Ethereum.sol
4. Code vérifié du RiskSteward V4 `0x6f48d9Cdb8EE6E17c96B2d8Aec128af426A295c1` (Sourcify) ; bornes : https://governance.aave.com/t/arfc-activate-aave-risk-stewards-on-aave-v4/25510
5. https://github.com/morpho-org/morpho-blue/blob/main/src/Morpho.sol et `src/libraries/ConstantsLib.sol` (`setFee`, `MAX_FEE = 0.25e18`, `createMarket`).
6. https://docs.morpho.org/learn/concepts/blue
7. https://github.com/morpho-org/metamorpho-v1.1/blob/main/src/MetaMorphoV1_1.sol (`setFee` immédiat, `MAX_FEE` 50 %, `submitCap`, `reallocate`).
8. https://github.com/morpho-org/vault-v2 (`README.md`, `src/VaultV2.sol`, `ConstantsLib.sol`).
9. https://github.com/aave-dao/aave-v3-origin/blob/main/src/contracts/protocol/pool/PoolConfigurator.sol
10. https://docs.morpho.org/curate/concepts/timelock et /fee
11. https://github.com/aave/aave-v4/blob/main/docs/overview.md et `src/hub/Hub.sol`
12. Code vérifié du RiskSteward V3 (Sourcify). Un message du forum [4, 2e lien] évoque six contrats Risk Admin sur V3 : analyse de tiers non vérifiée.
13. https://docs.morpho.org/learn/governance/organization
14. Chaîne : `owner()` de Morpho Blue `0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb` = Safe `0xcBa28b38103307Ec8dA98377ffF9816C164f9AFa`, seuil 6 ; `feeRecipient()` = 0x0.
15. https://governance.aave.com/t/arfc-aave-v4-activation-on-ethereum-mainnet/24293
16. https://morpho.org/blog/morpho-is-a-network-business : trois frais non actifs, activation par la gouvernance, discussion forum à venir. Ce billet ne donne NI les 25 %, NI les 10 %, NI les plafonds Midnight.

Sur les frais Morpho : 25 % = LU dans le code [5]. Midnight 0,5 %/an (règlement, à 360 jours) et 1 %/an (continu) = LU dans https://github.com/morpho-org/midnight/blob/main/src/libraries/ConstantsLib.sol. Le "10 %" cité par Frambot : presse secondaire seulement, post primaire PAS LU. Vote ou MIP d'activation : non trouvé par une recherche web (le forum n'a pas été parcouru).

## 3. Exemple chiffré : frais Morpho Blue
Hypothèses (illustratives, pas un taux de marché) : 10 000 USDC prêtés, emprunteurs à 5 %/an, 90 % du pool emprunté, taux constant, intérêts simples, aucune perte.

| Frais du protocole | Intérêts reçus par le pool pour tes 10 000 | Retenu | Pour toi en 1 an | Ton rendement |
|---|---|---|---|---|
| 0 % (aujourd'hui) | 450 $ | 0 $ | 450 $ | 4,50 % |
| 10 % | 450 $ | 45 $ | 405 $ | 4,05 % |
| 25 % (plafond) | 450 $ | 112,50 $ | 337,50 $ | 3,375 % |

Via un vault qui prend en plus 10 % de performance (hypothèse) : 405 → 364,50 $ ; 337,50 → 303,75 $. Les deux frais se cumulent. "25 %" veut dire un quart des intérêts, pas 25 points de rendement ni 25 % du dépôt.

## 4. Ce que le déposant peut vérifier lui-même
| Quoi | Où |
|---|---|
| V3 : reserve factor, LTV, courbe de taux | app.aave.com, fiche de l'actif (page PAS LU ici) ; Etherscan, `getConfiguration` |
| V3 / V4 : changements des Stewards et votes | forum governance.aave.com (fils "Risk Stewards") ; vote.onaave.com (PAS LU ici) |
| V4 : qui a un rôle, avec quel délai | Etherscan, AccessManager : `getRoleMember`, `hasRole` |
| V4 : frais et contrôleur de réinvestissement | Etherscan, Core Hub : `getAssetConfig(5)` pour l'USDC |
| Morpho Blue : paramètres, frais | page du marché (app.morpho.org, PAS LU ici) ; Etherscan : `market(id)` (champ `fee`), `feeRecipient()`, `owner()` |
| Vault V1.1 | `fee()`, `timelock()`, `owner()`, `curator()`, `guardian()` |
| Vault V2 | `performanceFee()`, `managementFee()`, `timelock(selector)` fonction par fonction, `executableAt(data)` et événements `Submit` pour les changements en attente |

Deux lectures réelles du 2026-12-22, pour montrer l'écart (ne pas en faire une règle générale) :
- Gauntlet USDC Prime, V1.1, Ethereum (`0xdd0f…490d`) : timelock 7 j, frais 5 %, guardian présent. Le frais reste modifiable sans délai.
- Steakhouse Prime USDC V2, Base (`0xbeef0e08…73C9`) : 7 j pour ajouter un adaptateur ou monter un plafond, mais **0 s** pour fixer les frais et leur destinataire et pour nommer un allocateur. Frais actuels : 0. Le curateur pourrait donc en poser un (jusqu'à 50 %) sans préavis.

## 5. Erreurs de mécanique à éviter
1. "Cooldown 36 h / 72 h" n'est **pas un préavis** : c'est l'écart minimum entre deux changements du Steward.
2. "Sur Aave, tout passe par un vote" : faux (Stewards en V3 et V4 ; Security Council sans délai en V4).
3. "Morpho = rien ne peut changer" : les paramètres du marché sont figés, le frais de 0 à 25 % ne l'est pas, et le taux varie seul.
4. "Le curateur fixe le taux ou le LTV" : faux. Il choisit les marchés et les plafonds ; l'allocateur déplace l'argent.
5. "Un vault a un timelock, donc je suis prévenu" : pas pour les frais en V1.1, ni forcément en V2, ni pour les réallocations.
6. Confondre owner / curateur / allocateur / guardian ou sentinel. En V1.1 le frais est à l'owner, en V2 au curateur.
7. "La part retenue = frais du curateur" : via un vault il y a deux prélèvements possibles (Blue puis vault).
8. "Plus de préavis = retrait garanti" : un préavis ne sert que s'il y a de la liquidité pour sortir.
9. Appliquer "tout changement de LTV touche ma position" à V4 : configurations dynamiques.
10. USDC en V3 Core : LTV lu à 0 (seuil de liquidation 78 %). Ne pas donner un LTV USDC tiré d'une vieille source.
11. SEC : la liste des cinq pouvoirs vise des contrats où personne ne peut affecter matériellement les rendements. Ne pas en déduire qu'Aave ou Morpho "passent" ou "échouent" : le rapprochement est le nôtre, et la SEC ne les nomme pas. Time lock : aucune conclusion dans le texte.

## 6. Non sourcé ou à confirmer avant publication
- Détenteurs des rôles d'urgence et de listing V3, liste complète des Risk Admins V3 : PAS LU.
- Durée d'un vote Morpho, champ `fee` de chaque marché : PAS LU.
- "10 %" de Frambot : presse seulement.
- Lectures on-chain faites sur un seul RPC public, à une seule date ; réseaux lus : Ethereum (Aave, Morpho Blue, vault V1.1), Base (vault V2). Rien sur les autres chaînes.
- Le texte SEC n'a pas été relu par ce contrôle (repris du PLAN.md).
- L'ARFC V4 sur les Stewards cite les rôles 204/205/404/405 ; on-chain ces rôles sont vides et le Steward est dans les rôles 200 et 400. Sans effet sur le tableau (les bornes sont dans son contrat), mais à ne pas citer.

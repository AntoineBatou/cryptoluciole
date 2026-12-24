# 🔍 SOUS LA LOUPE — numéro 15

> Réécrite de zéro (24/12, soir) après le refus de Marc. **Objectif** : comprendre en quoi chacune des quatre innovations change ce qui existait. Ordre : l'innovation en une phrase → avant / maintenant → schéma → exemple → limite.

---

[st] En bref

[p]
Quatre protocoles ont changé cette année une chose précise dans la DeFi : la façon de séparer les risques, de fixer un taux, d'utiliser ses cryptos en garantie et de calculer un prix.

[st] Comment ça marche

[st] **⬡ Aave V4 : séparer les risques sans séparer l'argent**

[p]
Sur Aave V3, toutes les garanties d'un marché partagent le même grand pool. Ajouter un actif risqué augmente donc le risque de tous les déposants, et tous les emprunteurs paient le même taux, que leur garantie soit solide ou non. Aave pouvait ouvrir un marché à part, mais il fallait alors y attirer de nouveaux dépôts.

[p]
**Aave V4, lancé en mars, garde une réserve d'argent commune, le Hub, mais crée des marchés séparés, les Spokes**, chacun avec ses garanties, ses règles et un plafond d'emprunt. Tu déposes et tu empruntes dans un Spoke, mais l'argent est conservé dans le Hub.

[p]
Imagine un Hub de 100 M$ d'USDC : un Spoke prudent pourrait en emprunter jusqu'à **80 M$**, un nouveau Spoke plus risqué seulement **10 M$**.

[image | drafts/issue-15/captures/loupe-aave-v4.png | Exemple avec trois Spokes : plus un marché est risqué, plus son plafond est bas.]

[p]
Deux choses changent :

[liste]
- **Un nouveau marché ne part plus de zéro.** Il peut prêter l'argent de la réserve dès son ouverture, dans la limite de son plafond. Aave peut donc accepter une nouvelle garantie sans y exposer toute la réserve.
- **Chacun paie selon sa garantie.** Par exemple, si le taux de base est de 5 %, tu paies 5 % avec de l'ETH en garantie, mais **6,5 %** avec un actif plus risqué. Avant, celui qui apportait une bonne garantie payait aussi pour le risque des autres.

[p]
**La limite** : le plafond limite la perte possible, il ne l'annule pas. Si un marché risqué laisse une dette impayée, elle peut encore retomber sur les déposants de la réserve commune. Et comme tout l'argent passe par cette réserve, une faille à cet endroit toucherait tout le monde, rappelle Sherlock, qui a audité le code.

[st] **⬡ Morpho Midnight : prêter et emprunter à taux fixe**

[p]
Sur Aave ou Morpho Blue, une formule fait varier le taux en permanence. **Midnight, lancé en juillet, permet de prêter ou d'emprunter à un taux fixe, jusqu'à une date connue d'avance.** Ici, pas de formule : prêteurs et emprunteurs publient des offres, et le taux est fixé quand ils se mettent d'accord.

[image | drafts/issue-15/captures/loupe-midnight.png | Tu prêtes 98 USDC, tu en reçois 100 six mois plus tard : environ 4,1 % par an]

[p]
L'autre nouveauté se voit moins : **une offre ne bloque pas l'argent**. Sur d'anciens protocoles à taux fixe, comme Notional, l'argent attendait un emprunteur sans rien rapporter, et les prêteurs sont partis, selon l'analyste aixbt. Ici, un vault Morpho peut proposer les mêmes fonds sur des centaines de marchés à la fois. En attendant, ils continuent de rapporter le taux variable. Cette possibilité est toute récente : elle date de la mi-décembre.

[p]
**La limite** : pour récupérer ton argent avant la date prévue, tu dois trouver quelqu'un qui rachète ton prêt, parfois moins cher. Au bout de trois mois, si les taux sont montés à 6 %, tes 98 USDC prêtés se revendent environ **98,50 USDC**, contre 99 si les taux n'avaient pas bougé. Et si la garantie d'un emprunteur s'effondre, les prêteurs peuvent perdre une partie de leur argent. On détaille tout dans notre [numéro 10](https://www.cryptoluciole.com/numeros/10).

[st] **⬡ Hyperliquid : tout ton compte sert de garantie**

[p]
Avant, pour trader en dollars sans vendre tes bitcoins, tu devais les déposer dans un protocole de lending, emprunter des USDC, puis les envoyer sur Hyperliquid. **Avec le *portfolio margin*, tes cryptos garantissent directement tes trades, dans un seul compte** : si tu manques d'USDC pour trader, le compte les emprunte automatiquement.

[image | drafts/issue-15/captures/loupe-hyperliquid.png | Le lending est intégré à la plateforme : les USDC viennent d'autres utilisateurs, qui touchent des intérêts.]

[p]
Avec 20 000 $ de BTC, tu peux emprunter jusqu'à **10 000 USDC** (50 %) sans rien vendre. Pour un emprunt simple, sans trade ouvert, une partie de ta garantie est vendue si ta dette dépasse 75 % de sa valeur : ici, si tes BTC ne valent plus que 13 300 $ environ, soit **une baisse d'un tiers**. Et les USDC que tu n'utilises pas rapportent des intérêts.

[p]
Surtout, **les gains d'un côté compensent les pertes de l'autre**. Imagine que tu détiens 1 BTC et que tu ouvres un pari à la baisse sur 1 BTC. Si le bitcoin prend 5 000 $, ton pari perd 5 000 $, mais ton bitcoin les gagne : ton compte n'a presque pas bougé. Avant, le pari était garanti à part, en USDC, et pouvait être liquidé alors que tu n'avais rien perdu au total. Des traders utilisent cette combinaison pour toucher le *funding*, les intérêts que les parieurs à la hausse versent souvent aux parieurs à la baisse.

[p]
**La limite** : le BTC déposé est en fait de l'UBTC, un jeton émis par le pont Unit, dont tu dépends aussi. Et si tes bitcoins baissent pendant que tes trades perdent, c'est tout le compte qui risque la liquidation. Il faut aussi avoir plus de 10 000 $ sur son compte ou un gros volume d'échanges.

[st] **⬡ Metric : un pool qui suit le prix du marché**

[p]
Un pool classique, comme ceux d'Uniswap, calcule son prix à partir de ses réserves. Quand l'ETH monte ailleurs, il le vend encore à l'ancien prix : des arbitragistes en profitent, et ce sont les déposants qui perdent. **Un pool Metric ne calcule pas son prix : il reçoit celui du marché par un [oracle](https://www.cryptoluciole.com/glossaire/oracle)**, puis ajoute une petite marge qui rémunère les déposants.

[image | drafts/issue-15/captures/loupe-metric.png | Exemple avec 1 ETH, qui vient de passer de 1 500 à 1 530 $.]

[p]
Pour le déposant, c'est aussi plus simple. Sur Uniswap V3, tu choisis une fourchette de prix, et si le marché en sort, ton argent ne rapporte plus rien tant que tu ne l'as pas déplacé. Sur Metric, les dépôts suivent le prix tout seuls.

[p]
Tout l'argent déposé sert près du prix actuel, il en faut donc peu : **2,2 Md$ échangés en sept jours avec 36 M$ déposés**.

[p]
**La limite** : tout dépend de la qualité de ce prix. S'il est un peu en retard, des traders plus rapides en profitent encore, comme on l'a vu dans notre [dossier sur Metric](https://www.cryptoluciole.com/dossiers/metric) : sur une semaine fin octobre, les 22 plus grands pools avaient reperdu environ **60 %** de la marge gagnée. Et le protocole reste concentré : fin octobre, deux gestionnaires de pools faisaient environ 90 % des échanges, d'après Castle Labs.

[st] Qui te paie

[tableau]
| Innovation | Qui te paie si tu déposes |
|---|---|
| Aave V4 | Les emprunteurs, à taux variable |
| Midnight | Un emprunteur, à taux fixe |
| Hyperliquid | Les traders qui empruntent tes USDC (environ 3 % par an au 24 décembre) |
| Metric | Les traders, par la marge ajoutée au prix |

[st] Les risques

[p]
Ces quatre innovations sont jeunes, leur code a donc été peu éprouvé. Nous classons Metric en risque élevé : c'est la plus récente, et son prix dépend entièrement d'un oracle.


---

## Notes du Rédacteur

- Aave, LU le 24/12 : aave.com/blog/aave-v4-risk-premiums (« all borrowers in the same market pay the same rate regardless of their collateral » ; « adding riskier assets to a market affects the risk profile for all users in that market » ; exemple 5 % ETH, LINK prime 30 %), aave-v4-risk-isolation, understanding-aave-v4s-architecture, aave-v4-live-ethereum (30/03/2026). V3 avait aussi l'Isolation Mode et des marchés à part (Prime, Horizon). Perte supportée par la réserve : pas de page primaire lue.
- Midnight : docs.morpho.org/learn/concepts/midnight. 2/98 × 2 = 4,08 %.
- Hyperliquid : docs portfolio-margin et manual-borrows, LUES le 24/12. Accès : plus de 5 M$ de volume pondéré ou compte > 10 000 $. LTV BTC 0,5. Emprunt manuel possible hors portfolio margin ; seuil de 75 % = emprunt manuel (10 000 / 0,75 = 13 333 $), le portfolio margin a son propre calcul.
- Articles lus le 24/12 au soir : DeFi Monitor (05/03), Sherlock (étude Aave V4), Aave « unified liquidity thesis », Bankless (20/07), BigGo (16/12 : offres des vaults, adaptateur enregistré le 14/12, utilisable après le délai des curateurs ; citation d'aixbt sur Notional), hyperliquidguide.com (18/09), Castle Labs (26/10), Kappa Lab (09/11). Écarté : coût d'échange Metric contre Uniswap (Castle et Kappa se contredisent) ; ordre d'absorption des pertes sur Aave V4 (sources contradictoires).
- Hyperliquid : exemple 1 BTC détenu / 1 BTC à la baisse tiré de la doc officielle (« carry trade »), montants simplifiés.
- Metric : docs.metric.xyz (how-metric-works) ; DeFiLlama 24/12 : 35,7 M$ et 2,181 Md$ en 7 jours.

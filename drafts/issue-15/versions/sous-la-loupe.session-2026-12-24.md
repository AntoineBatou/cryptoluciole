# 🔍 SOUS LA LOUPE — numéro 15

> Rédigé par la session principale (v1, 24/12). **Objectif** : connaître quatre innovations DeFi de 2026, le problème que chacune résout et sa limite. **Dehors** : palmarès, historique de nos numéros, détails de paramétrage.

---

[st] En bref

[p]
Partager une même réserve entre plusieurs marchés, prêter à taux fixe, emprunter sans quitter sa plateforme d'échange, échanger au prix du marché : voici les quatre innovations DeFi qui nous ont marqués en 2026.

[st] Comment ça marche

[st] **⬡ Aave V4 : des réserves partagées entre plusieurs marchés.**

[p]
**Le problème.** Sur Aave V3, chaque marché a ses propres dépôts. L'argent déposé dans l'un ne peut pas servir aux emprunteurs de l'autre, et tout nouveau marché part de zéro.

[p]
**L'idée.** Sur Aave V4, lancé en mars, les dépôts vont dans de grandes réserves communes, les *Hubs* (trois au lancement). Les marchés rattachés à un Hub, appelés *Spokes*, y puisent chacun dans la limite d'un plafond, avec leurs propres règles de risque. Autre nouveauté : plus ta garantie est risquée, plus tu paies. Si le taux de base est de 5 % et que ta garantie porte une prime de 30 %, tu empruntes à 6,5 % (5 % × 1,3).

[p]
**La limite.** Une réserve partagée relie les marchés : si un *Spoke* laisse une dette impayée, la perte peut retomber sur ceux qui ont déposé cet actif dans le *Hub*. Le plafond de chaque *Spoke* sert à limiter ce risque.

[st] **⬡ Morpho Midnight : un taux fixe jusqu'à une date.**

[p]
**Le problème.** Sur la plupart des protocoles de prêt, le taux change en permanence : tu ne sais pas ce que ton dépôt rapportera dans six mois.

[p]
**L'idée.** Sur Midnight, lancé en juillet et présenté dans notre [numéro 10](https://www.cryptoluciole.com/numeros/10), tu achètes aujourd'hui un remboursement futur. Tu paies par exemple 98 USDC pour en recevoir 100 dans six mois : tu gagnes 2 USDC, soit environ **4,1 % par an**, fixés dès le départ (hors frais, et sauf perte). Ce taux n'est pas calculé par une formule : il vient du prix sur lequel prêteurs et emprunteurs se mettent d'accord.

[p]
**La limite.** Pour sortir avant la date prévue, il faut trouver un acheteur. Si les taux ont monté entre-temps, tu revends moins cher. Et si la vente de la garantie d'un emprunteur ne suffit pas à rembourser sa dette, les prêteurs de ce marché partagent la perte.

[st] **⬡ Hyperliquid : emprunter là où l'on échange.**

[p]
**Le problème.** Pour obtenir des dollars sans vendre ses bitcoins, un trader devait les déposer dans un protocole de prêt, puis envoyer les dollars empruntés sur sa plateforme d'échange.

[p]
**L'idée.** Depuis septembre, le prêt est intégré à Hyperliquid. Avec 1 BTC à 48 400 $ en garantie, tu peux emprunter jusqu'à 24 200 $ (50 %) sans quitter ton compte. Une partie de ta garantie est vendue si ta dette dépasse 75 % de sa valeur. De l'autre côté, ceux qui prêtent leurs USDC touchent les intérêts, moins 10 % gardés par le protocole pour couvrir les liquidations.

[p]
**La limite.** Seuls le BTC et le HYPE servent de garantie. Le BTC y est en fait de l'UBTC, un jeton émis par le pont Unit : tu dépends donc aussi de ce pont. Quant au HYPE, c'est le jeton de la plateforme elle-même : si Hyperliquid a un problème, son prix chute, et la garantie peut ne plus couvrir les sommes prêtées.

[st] **⬡ Metric : des pools qui suivent le prix du marché.**

[p]
**Le problème.** Une pool classique calcule son prix à partir de ses propres réserves. Quand le marché bouge, elle est en retard, et des arbitragistes en profitent aux dépens de ceux qui ont déposé.

[p]
**L'idée.** Une pool Metric reçoit le prix du marché par un [oracle](https://www.cryptoluciole.com/glossaire/oracle) et ajoute une petite marge. Elle a donc besoin de peu d'argent pour beaucoup d'échanges : **2,2 Md$ échangés en sept jours avec 36 M$ déposés**, soit chaque dollar déposé utilisé environ 60 fois en une semaine.

[p]
**La limite.** Tout repose sur la qualité de ce prix, et des traders mieux informés peuvent en profiter : d'après notre [dossier sur Metric](https://www.cryptoluciole.com/dossiers/metric), sur une semaine fin octobre, les 22 plus grosses pools avaient reperdu environ 60 % de la marge gagnée.

[st] Qui te paie

[tableau]
| Innovation | Qui te paie | Taille (24/12) |
|---|---|---|
| Aave V4 | Les emprunteurs, à taux variable | 1,03 Md$, sans compter les sommes prêtées |
| Midnight | Un emprunteur, à taux fixe | 110 M$ prêtés |
| Hyperliquid | Les emprunteurs, à 5 % par an ; le prêteur d'USDC reçoit 3,0 % | 591 M$ d'USDC prêtés ou disponibles |
| Metric | Les traders, par la marge ajoutée au prix | 36 M$ déposés |

[note]
DeFiLlama ; Hyperliquid : lecture de son API. Le taux de l'USDC change en permanence. Midnight : en novembre, la plupart des prêts arrivaient à échéance le 25 décembre, ce montant peut donc changer vite.

[st] Les risques

[p]
Aucune des quatre n'est ouverte au public depuis un an. Nous classons Metric en risque élevé, les trois autres en risque moyen :

[liste]
- **Aave V4** : l'équipe est éprouvée, mais le code est récent et des règles peuvent changer sans délai.
- **Midnight** : le code est très récent, une dette mal couverte se partage entre prêteurs, et sortir avant l'échéance peut coûter.
- **Hyperliquid** : la garantie dépend en partie du jeton de la plateforme.
- **Metric** : la plus récente (ouverte au public depuis octobre), avec des dépôts concentrés chez quelques acteurs et un prix qui dépend d'un oracle.

[avis]
💡 **Notre avis** : **Midnight est celle qui apporte le plus à un épargnant.** Savoir à l'avance ce que rapporte un prêt, sauf si une garantie s'effondre, manque encore à la plupart des protocoles. L'idée n'est pas nouvelle : Notional, qui proposait déjà des taux fixes, a fermé. Midnight devra donc attirer assez d'acheteurs pour qu'on puisse revendre avant la date prévue.

---

## Notes du Rédacteur

- Aave V4 : lancement 30/03/2026 (aave.com/blog/aave-v4-live-ethereum) ; liquidité isolée de V3 (understanding-aave-v4s-architecture) ; prime 30 % sur LINK (aave-v4-risk-premiums). Trois Hubs (Core, Prime, Plus) : même billet. Perte d'un Spoke supportée par les déposants du Hub : résumés de recherche seulement (audit ChainSecurity, forum Aave), textes PAS LUS, à confirmer au fact-check.
- Midnight : 21/07/2026 ; docs.morpho.org/learn/concepts/midnight et /liquidation (LU par le defi-expert). 2/98 × 2 = 4,08 % (APR simple). Perte partagée : « loss factor ».
- Hyperliquid : doc portfolio-margin (LTV BTC 0,5, HYPE 0,65, 10 % des intérêts retenus) ; emprunt manuel annoncé le 07/09 (hyperliquidguide.com, site indépendant) ; API `allBorrowLendReserveStates` 24/12 : USDC fournis 590,7 M, empruntés 398,3 M, taux emprunteur 5 %, taux prêteur 3,03 %. Garantie BTC = jeton 197, « UBTC / Unit Bitcoin » (API `spotMeta`, 24/12). Seuil de liquidation 75 % : FAQ manual-borrows, LU par le defi-expert.
- Metric : DeFiLlama 24/12, 35,6 M$, 2,181 Md$ en 7 j (×61). 60 % et concentration : notre dossier, chiffres au 30/10.

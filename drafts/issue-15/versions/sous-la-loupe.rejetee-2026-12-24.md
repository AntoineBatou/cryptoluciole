# 🔍 SOUS LA LOUPE — numéro 15

> Version développée (24/12) : Marc a trouvé la version courte insuffisante. **Objectif** : connaître quatre innovations DeFi de 2026, le problème que chacune résout et sa limite. **Dehors** : palmarès, détails de paramétrage.

---

[st] En bref

[p]
Des réserves partagées, un prêt à taux fixe, un emprunt sans quitter sa plateforme d'échange, des pools qui suivent le prix du marché : voici quatre innovations DeFi qui nous ont marqués en 2026.

[st] Comment ça marche

[st] **⬡ Aave V4 : des réserves partagées entre plusieurs marchés**

[p]
**Le problème.** Sur Aave V3, chaque marché a ses propres dépôts. L'argent déposé dans l'un ne peut pas servir aux emprunteurs d'un autre. Un nouveau marché part donc de zéro : sans dépôts, pas d'emprunteurs, et sans emprunteurs, pas de rendement pour attirer des dépôts.

[p]
**L'idée.** Sur Aave V4, lancé en mars, les dépôts vont dans de grandes réserves communes, les *Hubs*. Les marchés, appelés *Spokes*, viennent y puiser, chacun avec ses propres garanties et un plafond. Imagine une réserve de 100 M$ d'USDC : un marché prudent pourrait en emprunter jusqu'à 80 M$, un nouveau marché plus risqué seulement 10 M$. Tant qu'il reste de l'argent dans la réserve, ce dernier peut prêter dès son ouverture.

[p]
Le taux dépend aussi de la garantie : plus elle est risquée, plus l'emprunteur paie. Si le taux de base est de 5 % et que la garantie porte une prime de 30 %, il emprunte à **6,5 %** (5 % × 1,3).

[p]
**La limite.** Une réserve partagée relie les marchés entre eux. Si l'un d'eux laisse une dette impayée, la perte peut retomber sur ceux qui ont déposé cet actif dans la réserve, même s'ils n'ont jamais utilisé ce marché. Le plafond sert à limiter ce risque.

[st] **⬡ Morpho Midnight : un taux fixe jusqu'à une date**

[p]
**Le problème.** Sur la plupart des protocoles de lending, le taux change en permanence. Le prêteur ne sait pas ce qu'il gagnera dans six mois, et l'emprunteur ne sait pas ce qu'il paiera.

[p]
**L'idée.** Sur Midnight, lancé en juillet et présenté dans notre [numéro 10](https://www.cryptoluciole.com/numeros/10), tu achètes aujourd'hui un remboursement futur. Par exemple, tu paies 98 USDC pour en recevoir 100 dans six mois : tu gagnes 2 USDC, soit environ **4,1 % par an**, hors frais éventuels. En face, l'emprunteur reçoit 98 USDC et sait qu'il devra en rendre 100. Aucune formule ne calcule ce taux : il vient du prix sur lequel les deux se mettent d'accord.

[p]
**La limite.** Si tu veux sortir avant la date prévue, il faut trouver un acheteur, et le prix dépend des taux du moment. Au bout de trois mois, si les taux sont montés à 6 %, ta créance se revend environ 98,50 USDC, contre 99 si les taux n'avaient pas bougé. Et si la garantie d'un emprunteur s'effondre, les prêteurs de ce marché se partagent la perte.

[st] **⬡ Hyperliquid : emprunter là où l'on échange**

[p]
**Le problème.** Un trader qui voulait des dollars sans vendre ses bitcoins devait les déposer dans un protocole de lending, emprunter, puis envoyer les dollars sur sa plateforme d'échange.

[p]
**L'idée.** Le lending est maintenant intégré à Hyperliquid : tout se passe dans le même compte. Avec 10 000 $ de BTC en garantie, tu peux emprunter jusqu'à **5 000 $** (50 %). Si ta dette dépasse 75 % de la valeur de ta garantie, une partie est vendue. Dans cet exemple, cela arrive si tes bitcoins ne valent plus que 6 670 $ environ, soit une baisse d'un tiers. De l'autre côté, ceux qui prêtent leurs USDC touchent les intérêts, moins 10 % gardés par le protocole.

[p]
**La limite.** Seuls le BTC et le HYPE servent de garantie. Le BTC est en fait de l'UBTC, un jeton émis par le pont Unit : tu dépends donc aussi de ce pont. Le HYPE, lui, est le jeton de la plateforme. Si Hyperliquid a un problème, son prix chute, et la garantie peut ne plus couvrir les prêts.

[st] **⬡ Metric : des pools qui suivent le prix du marché**

[p]
**Le problème.** Un pool classique, comme ceux d'Uniswap, calcule son prix à partir de ses propres réserves. Quand l'ETH passe de 1 500 à 1 530 $ sur le marché, le pool le vend encore à 1 500 $. Des arbitragistes l'achètent alors moins cher et le revendent aussitôt : leur gain est une perte pour ceux qui ont déposé dans le pool.

[p]
**L'idée.** Un pool Metric reçoit le prix du marché par un [oracle](https://www.cryptoluciole.com/glossaire/oracle), un service qui transmet ce prix à la blockchain. Il passe directement à 1 530 $ et ajoute une petite marge, qui rémunère les déposants. Comme les dépôts sont concentrés autour du bon prix, il en faut peu pour beaucoup d'échanges : **2,2 Md$ échangés en sept jours avec 36 M$ déposés**, soit environ 60 fois les dépôts.

[p]
**La limite.** Tout repose sur la qualité de ce prix. S'il a un léger retard, des traders mieux informés en profitent. D'après notre [dossier sur Metric](https://www.cryptoluciole.com/dossiers/metric), sur une semaine fin octobre, les 22 plus grands pools avaient ainsi reperdu environ 60 % de la marge gagnée.

[st] Qui te paie

[tableau]
| Innovation | Qui te paie |
|---|---|
| Aave V4 | Les emprunteurs, à taux variable |
| Midnight | Un emprunteur, à taux fixe |
| Hyperliquid | Les emprunteurs d'USDC (environ 3 % par an pour le prêteur, au 24 décembre) |
| Metric | Les traders, par la marge ajoutée au prix |

[st] Les risques

[p]
Ces quatre innovations sont jeunes, leur code a donc été peu éprouvé. Nous classons Metric en risque élevé : c'est la plus récente, et son prix dépend entièrement d'un oracle.

[avis]
💡 **Notre avis** : **Midnight est celle qui apporte le plus à un épargnant**, car savoir à l'avance ce que rapporte un prêt manque encore à la plupart des protocoles. Il lui faudra attirer assez d'acheteurs pour qu'on puisse sortir avant la date prévue.

---

## Notes du Rédacteur

- Sources et calculs : `versions/sous-la-loupe.session-2026-12-24.md`. 2/98 × 2 = 4,08 %.
- Hyperliquid, API relue le 24/12 à 17 h 36 : emprunteur 5 %, prêteur 3,06 %, LTV BTC 0,5.
- Perte partagée d'Aave V4 : documentation primaire PAS LUE, à confirmer au fact-check.
- Exemples (calculs) : 5 000 / 0,75 = 6 667 $ (−33 %) ; revente à 3 mois : 100 / (1 + 6 % × 0,25) = 98,52, et 100 / (1 + 4,08 % × 0,25) = 98,99. Plafonds 80 / 10 M$ : illustratifs.

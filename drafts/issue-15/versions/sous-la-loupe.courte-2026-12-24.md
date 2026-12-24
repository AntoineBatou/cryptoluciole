# 🔍 SOUS LA LOUPE — numéro 15

> Version courte (24/12), à la demande de Marc. **Objectif** : connaître quatre innovations DeFi de 2026, le problème que chacune résout et sa limite. **Dehors** : palmarès, détails de paramétrage.

---

[st] En bref

[p]
Des réserves partagées, un prêt à taux fixe, un emprunt sans quitter sa plateforme d'échange, des pools qui suivent le prix du marché : voici quatre innovations DeFi qui nous ont marqués en 2026.

[st] Comment ça marche

[st] **⬡ Aave V4 : des réserves partagées entre plusieurs marchés**

[liste]
- **Le problème** : sur Aave V3, chaque marché a ses propres dépôts. Tout nouveau marché part donc de zéro.
- **L'idée** : les dépôts vont dans de grandes réserves communes, les *Hubs*. Plusieurs marchés y puisent, chacun avec un plafond et ses propres règles de risque.
- **La limite** : si un marché laisse une dette impayée, la perte peut retomber sur ceux qui ont déposé dans la réserve commune.

[st] **⬡ Morpho Midnight : un taux fixe jusqu'à une date**

[liste]
- **Le problème** : sur la plupart des protocoles de lending, le taux change en permanence. Tu ne sais pas ce que ton dépôt rapportera dans six mois.
- **L'idée** : tu achètes aujourd'hui un remboursement futur. Par exemple, tu paies 98 USDC pour en recevoir 100 dans six mois, soit environ **4,1 % par an**, fixés dès le départ, sauf si une garantie s'effondre. Le principe est détaillé dans notre [numéro 10](https://www.cryptoluciole.com/numeros/10).
- **La limite** : pour sortir avant la date prévue, il faut trouver un acheteur, parfois à un prix moins bon.

[st] **⬡ Hyperliquid : emprunter là où l'on échange**

[liste]
- **Le problème** : pour obtenir des dollars sans vendre ses bitcoins, un trader devait passer par un protocole de lending, puis envoyer les dollars sur sa plateforme d'échange.
- **L'idée** : le lending est maintenant intégré à Hyperliquid. Avec 10 000 $ de BTC en garantie, tu peux emprunter jusqu'à 5 000 $ sans quitter ton compte.
- **La limite** : l'autre garantie acceptée est le HYPE, le jeton de la plateforme. Si Hyperliquid a un problème, son prix chute, et la garantie peut ne plus couvrir les prêts.

[st] **⬡ Metric : des pools qui suivent le prix du marché**

[liste]
- **Le problème** : un pool classique calcule son prix à partir de ses réserves. Quand le marché bouge, il est en retard, et des arbitragistes en profitent aux dépens des déposants.
- **L'idée** : le pool reçoit le prix du marché par un [oracle](https://www.cryptoluciole.com/glossaire/oracle) et y ajoute une petite marge. Il lui faut donc peu de dépôts pour beaucoup d'échanges.
- **La limite** : tout repose sur la qualité de ce prix, et des traders mieux informés peuvent en profiter. On l'explique dans notre [dossier sur Metric](https://www.cryptoluciole.com/dossiers/metric).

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

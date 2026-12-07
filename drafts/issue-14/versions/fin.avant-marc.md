# 💡 ÇA BRILLE · 📖 DÉFINITIONS · ✉️ À toi de jouer — numéro 14

> Brouillon du Rédacteur (v1, 07/12). Notation des blocs : `[titre]` titre de la carte · `[texte]` texte de la carte nuit/violet · `[liste]` · `[image]` · `[avis]` · `[source]` · `[cta]` · `[question]` · `[a]` · `[b]`. `[À VÉRIFIER]` = point à confirmer par le fact-checker.

---

## 💡 ÇA BRILLE

> **Objectif** : comprendre pourquoi Hyperliquid signe sa meilleure semaine pendant que le bitcoin chute, et où va cet argent.
> **Idée-force** : une plateforme d'échange gagne sur l'agitation, pas sur la hausse.
> **Ce qui reste dehors** : paliers de frais, HLP, marchés HIP-3, détail de la méthode DeFiLlama, pronostic sur le HYPE.

[titre]
Le bitcoin chute, les revenus d'Hyperliquid bondissent de 84 %

[texte]
Du 30 novembre au 6 décembre, Hyperliquid, la plateforme de [contrats perpétuels](https://www.cryptoluciole.com/glossaire/contrat-perpetuel), a encaissé **32,8 M$ de revenus**, contre 17,8 M$ la semaine précédente : **+84 %**, d'après DeFiLlama. Pendant cette même semaine, le bitcoin est tombé de 59 000 $ à un peu plus de 41 000 $ en trois jours.

[image | drafts/issue-14/captures/hyperliquid.png | Revenus hebdomadaires d'Hyperliquid sur les six dernières semaines, d'après DeFiLlama.]

[liste]
- **Les frais sont les mêmes à la hausse et à la baisse.** Hyperliquid prélève un pourcentage du montant échangé. Au tarif de base, un ordre au marché de 10 000 $ coûte 4,50 $ (10 000 × 0,045 %) [À VÉRIFIER], que tu paries sur la hausse ou sur la baisse du bitcoin.
- **Une chute brutale multiplie les échanges.** Certains ferment leur position, d'autres parient sur la baisse, d'autres encore sur un rebond. Les liquidations s'y ajoutent : quand la garantie d'un trader ne suffit plus, sa position est fermée de force, ce qui crée en général un échange de plus.
- **Les trois jours de chute ont fait les deux tiers de la semaine** : 22,2 M$ du 3 au 5 décembre. Dès le dimanche 6, les revenus étaient redescendus à 2,7 M$, proches des 2,4 M$ du dimanche précédent.
- **Presque tout cet argent sert à acheter du HYPE, le jeton d'Hyperliquid.** Un fonds automatique, l'*Assistance Fund*, convertit les frais en HYPE, qui sont ensuite brûlés, c'est-à-dire détruits. Cela ne suffit pas à faire monter le cours : le HYPE a perdu environ 10 % en sept jours [À VÉRIFIER le jour de l'envoi, même chiffre que le tableau].

[avis]
💡 **Notre avis** : une plateforme d'échange gagne sur l'agitation, pas sur la hausse. En novembre, le bitcoin avait déjà perdu 23 %, mais sur un mois entier, et les revenus d'Hyperliquid étaient restés entre 16 et 20 M$ par semaine. C'est ce niveau qui permet de juger la plateforme : le bond à 32,8 M$ tient surtout à trois jours de chute brutale.

[source] DeFiLlama · documentation d'Hyperliquid

---

## 📖 DÉFINITIONS

[liste à puces dorées]

- **Contrat immuable** — `slug: contrat-immuable`
  Un smart contract dont personne ne peut modifier le code une fois en ligne, pas même ses créateurs. Personne ne peut donc en changer les règles pour bloquer tes fonds, mais personne ne peut non plus corriger une faille. C'est le cas des pools de Tornado Cash. Voir DANS LE FAISCEAU.

- **Signature post-quantique** — `slug: signature-post-quantique`
  Une signature conçue pour résister aussi aux futurs ordinateurs quantiques. Elle se calcule sur un ordinateur ordinaire : « post-quantique » décrit l'attaque à laquelle elle doit résister, pas la machine qui la produit. Elle remplace les courbes elliptiques par d'autres problèmes mathématiques. Sur Bitcoin, aucune n'est encore adoptée. Voir DANS LE FAISCEAU.

---

## ✉️ À toi de jouer

[cta]
Si Bitcoin adopte de nouvelles adresses, des bitcoins resteront sur les anciennes : clé perdue, ou propriétaire qui n'a pas suivi. Et si une attaque devenait possible, une partie pourrait être volée. Réponds directement à ce mail avec A ou B, et dis-moi pourquoi : je lis tout, et je réponds.

[question]
Que devrait faire Bitcoin des bitcoins restés sur les anciennes adresses ?

[a]
fixer une date limite, puis les bloquer : après cette date, un voleur ne pourrait plus les prendre, mais un propriétaire en retard risquerait de perdre l'accès aux siens

[b]
ne jamais les bloquer : celui qui a la clé pourrait toujours dépenser, mais un voleur capable de la recalculer aussi

---

## Notes du Rédacteur

### Chiffres (relus le 07/12)
- Revenus : `api.llama.fi/summary/fees/hyperliquid?dataType=dailyRevenue`, semaines du lundi au dimanche (UTC). 32,77 M$ (30/11) ; 17,83 (23/11) ; 20,31 (16/11) ; 19,53 (09/11) ; 15,92 (02/11) ; 16,87 (26/10). +83,8 %. Records suivants : 30,20 (18/08/2025), 29,88 (06/10/2025), 29,44 (11/08/2025).
- Par jour (hors brief, même série) : 03/12 9,21 ; 04/12 7,39 ; 05/12 5,59, soit 22,19 M$ = 68 % ; 06/12 2,67 ; dimanche 29/11 2,38.
- « Revenus » DeFiLlama = ce qui reste après les parts versées à HLP, aux interfaces, aux créateurs de marchés et les remises. Total payé par les utilisateurs : 42,89 M$ (`dailyFees`). La série inclut aussi d'autres recettes (part du rendement des réserves de stablecoins depuis le 27/08/2026, frais de priorité) : ne pas écrire que les 32,8 M$ viennent uniquement des échanges.
- BTC : 59 552 $ (01/12) → 46 403 $ (07/12), 0 h UTC, −22,1 %. HYPE (hors brief) : 67,96 → 62,45 $, −8,1 %, mêmes heures, `coins.llama.fi`.

### Mécanisme
- Frais, LU https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees : perps, palier 0, taker 0,045 %. « It converts trading fees to HYPE in a fully automated manner » ; « HYPE in the assistance fund is burned ».
- Liquidations (page hors brief), LU https://hyperliquid.gitbook.io/hyperliquid-docs/trading/liquidations : « first attempted to be entirely closed by sending market orders to the book » ; « there is no clearance fee on liquidations ». Donc aucun frais propre à la liquidation. La page ne dit pas si l'ordre de liquidation paie les frais d'échange ordinaires : le texte dit « un échange de plus », pas « des frais de plus ».
- Volume échangé de la semaine : PAS LU (API DeFiLlama payante). « Une chute brutale multiplie les échanges » est l'explication du mécanisme, pas une mesure.

### Termes glossaire à créer
- `contrat-immuable`, `mev`.

### Décision du 07/12 (session principale)
« Record » retiré : depuis le 27/08/2026, DeFiLlama inclut 90 % du rendement des réserves de stablecoins (AQAv2), absent en août 2025 (30,2 M$). Le +84 % compare deux semaines au même périmètre. Presque tout va au HYPE : « 99% of fees go to Assistance Fund » hors frais des builders (méthodologie DeFiLlama, HoldersRevenue = Revenue).

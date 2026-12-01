# 💡 ÇA BRILLE · 📖 DÉFINITIONS · ✉️ À toi de jouer — numéro 13

> Brouillon de la session principale (v2, validé par Marc le 01/12). Notation des blocs : `[titre]` titre de la carte · `[texte]` texte de la carte nuit/violet · `[p]` · `[st]` · `[liste]` · `[avis]` · `[source]`. `[À VÉRIFIER]` = point à confirmer par le fact-checker.
>
> Correspondance avec `issues.ts` : ÇA BRILLE → `data` (`titre`, `texte`, `corps`) · DÉFINITIONS → `definitions[]` (`terme`, `def`, `slug`) · À toi de jouer → `jeu` (`cta`).

---

## 💡 ÇA BRILLE

> Objectif (une phrase) : l'USDS a perdu plus de la moitié de son offre en sept semaines, surtout en une journée, sans quitter 1 $ ; dire pourquoi, et ce que ça montre. Choix de Marc (01/12) : angle « fonte », rebond du 1er décembre en une phrase, raisons expliquées.

[titre]
L'offre d'USDS a fondu de moitié en sept semaines, et l'USDS est resté à 1 $

[texte]
L'USDS, le stablecoin de Sky, comptait **6,9 Md$** en circulation à la mi-octobre. Le 30 novembre, il n'en restait que **3,1 Md$**, d'après DeFiLlama : **−55 %**. Sur la même période, l'USDT et l'USDC n'ont perdu qu'environ 5 %.

[liste]
- **D'abord une lente érosion, puis une chute** : de 6,9 à 5,2 Md$ entre la mi-octobre et le 18 novembre, dont 0,9 Md$ en une seule journée le 7 novembre. Aucune cause identifiée.
- **Le 19 novembre, un rapport inquiète.** La société d'analyse Inca Digital affirme que 518 M$ d'échanges sont passés par le PSM de Sky depuis des wallets liés à des piratages, dont 102 M$ attribués à la Corée du Nord. Le PSM, c'est la réserve d'USDC qui permet d'échanger 1 USDS contre 1 USDC à tout moment. Sky en relativise la portée : selon sa fondation, ces flux pèsent moins de 0,06 % du volume du PSM.
- **La crainte : un gel de cette réserve.** Parce que des fonds piratés y sont passés, Circle, l'émetteur de l'USDC, pourrait geler les USDC du PSM, logés à une seule adresse : un seul gel bloquerait toute la réserve, et avec elle l'échange à 1 $.
- **Un gros détenteur sort, d'autres suivent.** Quelques heures plus tard, un wallet qu'Etherscan étiquette « Poloniex 9 » retire **1,49 Md$** de l'épargne sUSDS et d'un programme de récompenses de Sky, et les échange contre de l'USDC. Au total, **2 Md$** sortent ce jour-là.
- **L'USDS est resté à 1 $.** Le PSM a servi toutes les demandes à 1 USDC pour 1 USDS. Pour remplir à nouveau sa réserve, Sky a ensuite récupéré des USDC qu'il avait placés ailleurs dans la DeFi, d'après des analystes de la chaîne.
- **Un premier retour le 1er décembre.** Un seul wallet a échangé 600 M$ d'USDC contre des USDS via le PSM ; avec d'autres échanges d'USDC contre des USDS, l'offre est remontée à 3,8 Md$ dans la journée.

[image | drafts/issue-13/captures/usds-offre.png | USDS en circulation du 1er octobre au 1er décembre, d'après DeFiLlama.]

[avis]
💡 **Notre avis** : l'ancrage a tenu face à 2 Md$ de sorties en une journée, mais il repose sur des USDC que Circle peut geler. C'est le paradoxe de Sky : l'héritier de MakerDAO se veut décentralisé, mais son échange à 1 $ dépend d'une entreprise. Si Circle gelait ces USDC, les détenteurs perdraient cet échange immédiat, et le prix de l'USDS ne tiendrait plus que par ses autres garanties, qui ne se revendent pas en quelques minutes.

[source] DeFiLlama (offre et cours de l'USDS) · Inca Digital, via Crypto Briefing (19/11) · The Defiant (20/11) · Arkham · lecture de la chaîne Ethereum (01/12)

---

## 📖 DÉFINITIONS

[liste à puces dorées]

- **PSM (Peg Stability Module)** — `slug: psm`
  La réserve d'un stablecoin qui échange à tout moment 1 de ses jetons contre 1 dollar numérique, le plus souvent de l'USDC. Chez Sky, c'est elle qui a permis de sortir 2 Md$ d'USDS en une journée sans que son prix quitte 1 $. Sa limite : elle ne rend que les USDC qu'elle détient. Voir ÇA BRILLE.

- **First loss** — `slug: first-loss`
  La position de celui qui encaisse une perte avant tous les autres, en échange d'un rendement plus élevé. Chez stUSDS, ce sont les déposants : si la garantie d'un emprunteur ne couvre plus sa dette, la différence est prélevée sur leurs dépôts. Voir SOUS LA LOUPE.

---

## ✉️ À toi de jouer

[cta]
Avec un taux monté à 50 % par an, tu aurais déposé tes USDS dans stUSDS, en sachant que tu pouvais rester bloqué plusieurs semaines ? Réponds directement à ce mail : je lis tout, et je réponds.

---

## Notes du rédacteur (hors texte, à ne pas assembler)

### Chiffres
- Offre USDS (DeFiLlama, stablecoin id 209, série quotidienne) : 6,915 Md$ (12/10, plus haut) ; 5,24 Md$ (18/11) ; 5,239 (19/11) → 3,207 (20/11) ; 3,108 (30/11) ; 3,111 (01/12 00:00 UTC). −55 % = 3,108 / 6,915. The Defiant : « fell about 39% in the day to midnight UTC, to 3.21 billion ».
- 30 jours (DeFiLlama, 01/12) : USDT −3,6 %, USDC −4,2 %.
- Rebond du 01/12 (lecture de la chaîne, publicnode + drpc) : `totalSupply` USDS 3,10 Md (≈ 01/12 03 h UTC) → 3,84 Md (≈ 20 h UTC). Mints : 400 M + 200 M d'USDS vers 0x176f…a132 (USDC → LitePSM → DAI → USDS, tx 0x39498f65… et 0xc47c3e15…) ; 106 M vers sUSDS par une autre adresse (tx 0x16d57ff8…). Propriétaire de 0x176f non identifié : **ne rien écrire sur son identité**.
- 19/11 : Inca Digital, 518 M$ dont 101,9 M$ Corée du Nord (dont 91,5 M$ après le piratage de Bybit, février 2025) : Crypto Briefing (19/11), CoinDesk cité sur X. « 1 USDC dans une seule adresse » : Crypto Briefing (≈ 2,7 Md$ à une adresse). Sky conteste le rapport : post X du 01/12 renvoyant à un article [À VÉRIFIER : lire l'article et la réponse de Sky].
- Wallet « Poloniex 9 » : 1,49 Md$ en 11 min (The Defiant, 20/11), dont 1,19 Md$ de sUSDS et 300 M$ du farm SPK, échangés en USDC via le PSM, puis déposés sur Aave ; attribution à Justin Sun par Arkham (post X de Brainrot Labs) [À VÉRIFIER sur Arkham].
- Ancrage : cours USDS DeFiLlama, pas de 4 h du 15/11 au 01/12 : min 0,9990, max 1,0004.
- Période commune : 12/10 → 30/11 : USDT 184,21 → 173,67 Md$ (−5,7 %) ; USDC 72,95 → 69,38 (−4,9 %) ; USDS 6,91 → 3,11 (−55,1 %).
- 1,49 Md$ sur ≈ 2 Md$ sortis le 19/11 (The Defiant : 88 % des 1,69 Md$ perdus par la réserve ; ne pas mélanger les deux bases).
- Marche du 07/11 : 6,483 (06/11) → 5,590 (07/11), −0,89 Md$ ; cause cherchée sur X, rien trouvé.
- Graphique : captures/usds-offre.{html,png}, script scratchpad usdschart.py ; plus haut 7,07 Md$ le 16/10 (« 6,9 mi-octobre » = 12-14/10).
- Avis : USDe retiré (il détient aussi de l'USDC/USDtb, comparaison fragile).
- Remplissage du PSM : Spark a rendu 408 M$ (Brainrot Labs) ; « about 60% of the refill came from Spark, Grove and Obex » (post X du 24/11) [À VÉRIFIER : une seule source chacun ; n'écrire que Spark].
- Baisse lente oct.-nov. : pas de cause unique trouvée (X, presse) → écrit comme tel.

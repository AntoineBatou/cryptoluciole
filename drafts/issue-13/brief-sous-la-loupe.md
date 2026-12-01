# Brief — SOUS LA LOUPE n° 13 : stUSDS (Sky) — recherche du 2026-12-01 (brief à valider par Marc)

## Faits sourcés
Lancement (forum Sky, « Critical information about stUSDS before launch », https://forum.skyeco.com/t/27315, 13/10/2025) :
- stUSDS = jeton de risque adossé à du SKY en staking. Les dépôts d'USDS sont prêtés à des emprunteurs qui donnent du SKY stakké en garantie (marché LSEV2-SKY-A, « Staking Engine »).
- « stUSDS holders are at risk of haircuts » si la liquidation ne couvre pas la dette (perte proportionnelle).
- Retraits indisponibles quand l'utilisation dépasse 100 % ; démarrage à 40 % APY puis 20 %, ensuite taux dynamiques.
- Liquidations automatiques coupées au lancement ; promesse de liquidations manuelles par la gouvernance.
- Oracle « sticky » plafonné (0,04 $ au lancement) : le SKY est valorisé au plus à ce prix, ce qui limite l'emprunt.
Contrats (https://forum.skyeco.com/t/27129) : StUsds proxy 0x99CD4Ec3f88A45940936F469E4bB72A2A701EEB9.

Crise (forum Sky) :
- t/28443 (21/11) : au bloc du 19/11, ratio de liquidation 120 % (baissé de 145 % en nov. 2025 « temporairement »), oracle plafonné à 0,025 $, liquidations arrêtées (LOCKSTAKE_CLIP.stopped = 3).
- t/28444 (21/11) : nouveaux dépôts désactivés.
- t/28450 (23/11) : ~161,7 M USDS d'actifs, presque tout prêté ; retraits seulement quand un emprunteur rembourse, fenêtres prises par des bots ; taux d'emprunt monté par paliers de 29,74 % à 49,74 % depuis le 21/11 ; sorties secondaires (Curve, Morpho) illiquides, décote ~15 % citée. Réponses : ~97 % de la dette (~157 M$ sur 161,6 M$) dans dix positions de sept adresses / trois entités (mn89) ; la Sky Frontier Foundation devrait ~40,1 M (ares, à vérifier) ; Upbit signale SKY (« investment warning »).
- t/28535 (29-30/11) : utilisation 100 % depuis le 10/11 ; conditions d'utilisation changées unilatéralement le 19/11 ; liquidations au prix plancher de 0,025 $ et non au prix de marché.
- Rune Christensen (X, @RuneKek, 23/11) : 3 M remboursés, ~77 M encore dus. (X, 30/11) : « I have now paid down 69m debt from the stUSDS vaults. This has freed up 69m of stUSDS withdrawals » ; reste 5,55 M ; il a vendu la majorité de ses jetons à Galaxy ; reste au conseil de la Sky Frontier Foundation ; « trying to fund investments of this kind via leverage was a huge mistake ».
- t/28541 (30/11) : un groupe d'investisseurs mené par Galaxy achète ~3,2 Md de SKY pour ~103 M$ (≈ 0,032 $ le SKY), en partie pour rembourser la majorité de la position de Rune, règlement à partir du 30/11.

On-chain (2026-12-01, RPC publicnode) : stUSDS totalAssets 128,18 M USDS ; totalSupply 116,56 M stUSDS ; USDS détenus par le contrat 128,17 M. → à interpréter par le defi-expert (dette LSEV2-SKY-A restante, utilisation actuelle).
Prix SKY (DeFiLlama) : 0,056 $ (1/11) → 0,042 $ (22/11, plus bas) → 0,055 $ (1/12). Prix Galaxy ≈ 0,032 $, ~35-40 % sous le marché.
Offre USDS (DeFiLlama) : 3,1 Md$, −52 % sur 30 j (lien avec ÇA BRILLE).

## Lien avec nos numéros
- Numéro 5 (CDP) et numéro 12 (Strata : un placement, deux niveaux de risque) : stUSDS est un « rendement de prêteur » dont le risque dépend des emprunteurs et de leur garantie.

## Validé par Marc (2026-12-01)
Angle validé. Demande : « bien faire la différence dès le début entre le USDS, le sUSDS et le stUSDS ».
→ Ouvrir par un tableau `[tableau | compare]` des trois jetons : ce que c'est, d'où vient le rendement, qui porte le risque,
peut-on retirer à tout moment, taux au 1/12. Puis seulement la crise.

## Fourchette du taux (DeFiLlama, pool 9f71f0fd-cfac-54b1-865e-37338f481708, relevé le 01/12)
- Historique disponible depuis le 13/07/2026 seulement (pas les 40 % / 20 % du lancement d'octobre 2025).
- 13/07 → début novembre : entre 5,1 % (27/09, plus bas) et ~8 % ; médiane ≈ 5,9 %.
- Montée : 8 % (10/11) → 11,6 % (11/11) → 14,4 % (17/11) → 24,7 % (19/11) → 39,7 % (21/11) → 50 % (plafond) depuis le 23/11.
- Graphique fait : `captures/stusds-taux.png` (taux du 1er sept. au 30 nov., zone rouge à partir du 10/11 « plus aucun retrait possible », plafond 50 %).

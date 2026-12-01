# SOUS LA LOUPE n° 13 : stUSDS (Sky). Passe mécanique du defi-expert, 2026-12-01

Légende : ✅ LU (valeur, source, date) · ⚠️ lu mais partiel / relayé / inféré · PAS LU (raison) · INEXISTANT (ce qui a été cherché).
Lecture on-chain en lecture seule (`cast call`, RPC publicnode). Deux relevés : **bloc 26 531 334 (2026-11-30 23:18 UTC)** et **bloc 26 531 551 (2026-12-01 00:01 UTC)**. Pas d'archive publicnode : aucun historique on-chain n'a pu être lu (voir points 4 et 6).
Contrats publics cités : stUSDS (proxy) `0x99CD4Ec3f88A45940936F469E4bB72A2A701EEB9` ; USDS `0xdC035D45d973E3EC169d2276DDab16f1e407384F` ; sUSDS `0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD` ; Vat `0x35D1b3F3D7966A1DFe207aa4514C12a259A0492B` ; Jug `0x19c0976f590D67707E62397C87829d896Dc0f1F1` ; LockstakeClipper `0x836F56750517b1528B5078Cba4Ac4B94fBE4A399` ; LockstakeEngine `0xCe01C90dE7FD1bcFa39e237FE6D8D9F569e8A6a3` ; Dog `0x135954d155898D42C90D2a57824C690e0c7BEf1B`.

## Trois découvertes qui changent le récit (à lire avant le reste)

1. **Les USDS des déposants ne sont pas « prêtés » au sens cash.** Le contrat stUSDS détient encore ~100 % des USDS déposés (relevé : 128 165 496 USDS détenus pour 128 165 576 de totalAssets, bloc 26 531 334). Les emprunteurs ne reçoivent pas ces USDS : ils en **frappent de nouveaux** via le Vat contre leur SKY, dans la limite d'un plafond de dette (`line`) calé sur les dépôts. Les USDS déposés servent de **réserve de première perte** : on ne peut en retirer que la part non « consommée » par la dette. C'est du code (StUsds.sol, `_burn` et `_setLine`), pas une interprétation de forum. Conséquence éditoriale : « fonds prêtés et bloqués » est la formule des posts du forum (t/28450 #1 : « Almost everything is lent »), pas la mécanique exacte. Le blocage est **comptable**, pas un manque de cash dans le contrat.
2. **Le taux payé aux déposants est administré, pas « de marché »** : `str` (taux déposant) et `duty` (taux emprunteur) sont **identiques au chiffre près** on-chain (1,000000012857214317… par seconde = **50,00 % APY**), c'est-à-dire le plafond du rate setter. Voir point 3.
3. **L'état du pool a changé : utilisation ≈ 69 %, pas 100 %.** Dette 89,9 M pour 129,5 M d'actifs, soit ~39,6 M retirables et les dépôts sont ouverts. Voir point 2.

---

## 1. USDS / sUSDS / stUSDS : base du tableau comparatif d'ouverture

| | **USDS** | **sUSDS** | **stUSDS** |
|---|---|---|---|
| Ce que c'est | Stablecoin de Sky (successeur de DAI), ~3,10 Md en circulation (on-chain 2026-11-30, `totalSupply` USDS = 3 101 428 367). | Coffre d'épargne ERC-4626 qui détient des USDS ; la part s'apprécie avec le temps (nom on-chain : « Savings USDS »). TVL ≈ 1,86 Md USDS (`totalAssets`, 2026-11-30). | Coffre ERC-4626 (« Staked USDS », nom on-chain) : les déposants fournissent la **réserve de première perte** d'un marché où des emprunteurs mettent du **SKY stakké** en garantie (marché `LSEV2-SKY-A`). |
| D'où vient le rendement | Aucun en soi. | **Taux d'épargne Sky (SSR)**, fixé par la gouvernance : lu on-chain `ssr` = 1,000000001182641… /s = **3,80 % APY** (2026-11-30). Le SSR est « set through Sky Protocol governance » (User Risks 5.1). Financé par les revenus du protocole (la doc User Risks ne détaille pas la source : ⚠️ ne pas affirmer plus). | **Intérêts payés par les emprunteurs de SKY**, redistribués aux déposants via `str`. Mécanique : à chaque `drip`, le contrat appelle `vat.suck(vow, …)` pour créditer l'intérêt aux déposants ; les emprunteurs paient leur `duty` au Vow via le Jug. Depuis le 21/11, `str` = `duty` = 50 % APY (plafond). Ce n'est donc pas du « frais de trading » : c'est un taux administré, que les emprunteurs ne peuvent plus payer sans vendre du SKY. |
| Qui porte le risque | Détenteurs : risque de dépeg/collatéral du système (User Risks §4 « Stablecoin de-peg (including USDS) »). | Faible côté Sky : risque de contrat, de gouvernance, de dépeg USDS (User Risks 5.1 : « generally the lower-risk end », « not risk-free »). Classé « Core » dans l'interface. | **Les déposants stUSDS en première perte** : si la liquidation du SKY ne couvre pas la dette, une **décote proportionnelle (haircut)** s'applique à tous les porteurs (t/27315 : « stUSDS holders are at risk of haircuts »). Mécanique : `cut(rad)` réservé à la gouvernance baisse `chi` (le prix de la part) et envoie les USDS au Vow. |
| Retrait à tout moment ? | Oui (jeton transférable ; pas de dépôt à retirer). | Oui en pratique (aucun mécanisme de blocage lu ; ⚠️ retrait non testé on-chain, `maxWithdraw` d'une adresse sans parts renvoie 0 par construction). | **Non.** Uniquement la part non consommée par la dette : `maxWithdraw = min(parts, totalAssets − dette − Due)`. Au 2026-12-01 00:01 UTC : ~39,6 M USDS retirables sur 129,5 M (point 2). Au pic (10/11 → 29/11) : 0. |
| Taux au 1/12 | 0 % | **3,80 % APY** (on-chain 2026-11-30) | **50,00 % APY** (on-chain, `str` = 1,000000012857214/s), plafond du rate setter ; 49,74 % relevé sur le forum le 23/11 (t/28450 #1). Prix de la part : 1 stUSDS = 1,0997 USDS (`chi`). |
| Dépôt possible ? | Sans objet | Oui | **Oui** (`cap` = 214 M ; `maxDeposit` ≈ 84,5 M le 2026-12-01 00:01) : les parts ont **augmenté** de +1,19 M entre mes deux relevés (43 min). |

**Citations officielles « stUSDS ne garantit pas / ne couvre pas USDS » (deux sens, à ne pas confondre) :**
- **Pas de garantie du capital** : Sky Skybase International, *User Risks* 5.4 (v2.0, modifié le 19/11/2026), https://docs.sky.money/legal/skybase-international/user-risks : « **First-loss / bad-debt exposure (stUSDS).** stUSDS lends USDS against SKY collateral, and you bear the first loss. Bad debt can arise if liquidations don't fully cover a loan, or if liquidation is switched off while a loan's collateral is worth less than the debt. » ; §4 : « You can lose part or all of the assets you supply » ; §4 : « Rates and returns are not guaranteed ». Et au lancement, forum Sky t/27315 (13/10/2025) : « stUSDS holders are at risk of haircuts: in the event that the liquidation of a borrower's staked SKY collateral does not cover the outstanding debt, stUSDS balances will be subject to a haircut proportional to the shortfall. » https://forum.skyeco.com/t/27315
- **stUSDS ne soutient pas USDS** : Sky Frontier Foundation, communiqué du 30/11/2026 : « **USDS and sUSDS are separate from stUSDS and were not affected by the reduced liquidity in the stUSDS pool.** » https://insights.skyeco.com/insights/sky-frontier-foundation-announces-sky-token-sale-to-galaxy-digital (⚠️ la page précise elle-même qu'elle est publiée par SFF, « does not constitute official protocol documentation »). La formule « stUSDS is a separate, opt-in product—it does not back USDS » circule sur le forum (t/28450 #6) mais je n'en ai pas trouvé la source d'origine : ⚠️ ne pas la citer comme officielle.
- Aucune formulation « le protocole garantit les USDS des déposants stUSDS » : INEXISTANT (cherché dans User Risks, forum t/27315, communiqué SFF).

---

## 2. État du pool aujourd'hui

### Comptabilité du prêt ✅ (code StUsds.sol, github.com/sky-ecosystem/stusds, lu ; valeurs on-chain)
- Le « prêt » est une **ligne de crédit dans le Vat** : la dette est celle du marché `LSEV2-SKY-A` (ilk `0x4c534556322d534b592d41`, soit « LSEV2-SKY-A »). `Art` et `rate` y sont lus via `vat.ilks`.
- Plafond de dette appliqué par le contrat : `vat.file(ilk, "line", min(line, totalAssets − clip.Due()))` (`_setLine`). Les dépôts ouvrent donc de la capacité d'emprunt, ils ne sont pas transférés aux emprunteurs.
- Retrait (`_burn`) : exige `Art × rate + clip.Due() + retrait ≤ totalSupply × chi`, sinon revert `StUsds/insufficient-unused-funds`. C'est **le** mécanisme du blocage.
- `totalAssets = totalSupply × chi` (pas un solde ERC-20) : c'est une valeur comptable qui croît au taux `str`.
- Haircut : `cut(rad)` (auth) réduit `chi` et fait `usdsJoin.join(vow, assets)` : les USDS du contrat vont au Vow. Droit d'appel : `wards(PauseProxy)` = 1 (on-chain), donc la gouvernance Sky seule.
- Le contrat est un proxy upgradable (UUPS, `_authorizeUpgrade` réservé aux `wards`) : la gouvernance peut changer le code.

### Chiffres (relevé bloc 26 531 551, 2026-12-01 00:01 UTC) ✅
| Mesure | Valeur | Calcul |
|---|---|---|
| `totalSupply` parts | 117,74 M | `totalSupply()` |
| `chi` | 1,099695 | `chi()` |
| `totalAssets` | **129,48 M USDS** | parts × chi |
| Dette LSEV2-SKY-A (Vat) | **89,88 M USDS** | `Art` 74 897 191,6 × `rate` 1,199979 |
| Utilisation réelle | **69,4 %** | dette / totalAssets |
| Retirable aujourd'hui | **≈ 39,6 M USDS** (≈ 30,6 % du pool) | totalAssets − dette − `Due`(=0) |
| Plafond de dette de l'ilk (`vat.ilks.line`, `stUSDS.line`) | **0** | `line()` = 0 : plus aucun nouvel emprunt possible |
| `cap` (dépôts) | 214 M ; `maxDeposit` ≈ 84,5 M | `cap()`, `maxDeposit()` |
| `clip.Due` / `clip.kicks` | 0 / 0 | aucune liquidation n'a jamais été lancée sur ce marché |

Relevé précédent (bloc 26 531 334, 23:18 UTC) : totalAssets 128,17 M, parts 116,55 M, dette 89,87 M, retirable ≈ 38,3 M, utilisation 70,1 %, USDS détenus par le contrat 128,17 M (⚠️ le brief donnait 128,18 M / 116,56 M : cohérent à l'accrual près).

### Les retraits sont-ils rouverts ? ✅ (état du 2026-12-01 00:01 UTC)
Oui, **en partie** : ≈ 39,6 M USDS sont retirables immédiatement, soit environ un tiers du pool, et non « tout ». Le reste (≈ 89,9 M) reste couvert par la dette. Le chiffre bouge à chaque dépôt/retrait/remboursement. Je n'ai **pas** pu mesurer la vitesse à laquelle la fenêtre est consommée (pas d'archive) ; le forum décrit des bots qui prennent chaque fenêtre dans le même bloc (t/28450 #1, #11 : les 3 M remboursés le 23/11 « withdrawn within about four blocks »). ⚠️ À re-lire le jour de la publication : c'est le chiffre qui périme le plus vite.

### Sens de la baisse depuis le 23/11 ✅/⚠️
- 23/11 (forum t/28450 #1, ares) : actifs ≈ 161,7 M, dette ≈ 161,6 M (mn89 #3).
- 01/12 : dette 89,9 M, actifs 129,5 M. La **dette a baissé de ≈ 71,7 M** ; les actifs de ≈ 32 M seulement (sorties nettes après les premiers retraits ; dépôts aussi en entrée).

---

## 3. Mécanique du blocage

### Pourquoi 100 % d'utilisation bloque les retraits ✅
Parce que la condition de `_burn` est `dette + retrait ≤ totalAssets`. À 100 %, `totalAssets − dette = 0` : retirable = 0, quel que soit le cash détenu (le contrat avait ~100 % de cash, point « découverte 1 »). La doc officielle l'énonce côté utilisateur : « You can only withdraw USDS that is not lent out. When utilisation is high, withdrawals may be partly or fully unavailable, possibly for an extended period, until borrowers repay or new USDS is supplied. » (User Risks 5.4). Le lancement l'avait annoncé : « Deposits may become temporarily unavailable [...] when utilization is above 100% » (t/27315). Utilisation à 100 % **depuis le 10/11** : ⚠️ source = forum t/28535 #3 (tistoni09), non vérifiable on-chain sans archive. BA Labs note 87,8 % → 99,4 % en moyenne 24 h du 29/10 au 02/11 (t/27161 #100, 12/11/2026) : ✅ trajectoire cohérente.

### Comment le taux est fixé (rate setter « BEAM ») ✅/⚠️
- BEAM = *Bounded External Access Module* : il peut changer `str`, `duty`, `line`, `cap` **sans délai GSM**, dans des bornes fixées par la gouvernance (t/27161 #1, 08/09/2025). Bornes de lancement : `maxDutyBps` = 5 000 (50 %), `maxStrBps` = 5 000, pas maxi 4 000 bps par `tau` = 16 h. La gouvernance peut le couper (`STUSDS_MOM`).
- Les paramètres viennent d'un **modèle de taux adaptatif** (cible d'utilisation 90 %, dérive du taux de cible `r_T` selon l'écart ; type AdaptiveCurve de Morpho) calculé par BA Labs (Core Council Risk Advisor) et appliqué par Atlas Axis (t/27161 #98, #99, #100). Un « keeper » automatique existait en mode log-only au 12/11 ; la soumission on-chain n'avait pas encore été exercée (t/27161 #100). Depuis la mise en place, `line` et `cap` suivent la dette (cap = dette +35 % depuis le 24/02/2026 selon t/27161 #97 ; on-chain `cap` 214 M ≈ 158 M × 1,35 : ✅ cohérent).
- Pourquoi ~50 % : à ~100 % d'utilisation le modèle fait **monter** le taux de cible pour faire rembourser les emprunteurs, par paliers plafonnés ; il a atteint le maximum de la bande. On-chain `duty` = `str` = **50,00 % APY** le 30/11 ✅. Forum : paliers de 29,74 % à 49,74 % depuis le 21/11 (t/28450 #1). ⚠️ Le détail des paliers du 21/11 au 30/11 n'est pas dans le fil BEAM (t/27161 s'arrête au post 100, 12/11) : PAS LU.
- Lecture économique : à 50 %, 89,9 M de dette coûtent ≈ 45 M USDS/an aux emprunteurs (calcul), soit ≈ 3,7 M par mois. **Le taux est devenu un loyer de blocage, pas un rendement** : les déposants affichent 50 % mais la dette est portée en grande partie par des acteurs liés au DAO (opinion forum, t/28450 #6, ⚠️). Un contributeur le dit ainsi : « higher APR makes stUSDS less likely to be repaid » (t/28535 #2, ⚠️ opinion).
- Effet de bord à signaler : `str` = `duty` → la dette et les actifs croissent au même rythme, donc l'utilisation ne se corrige pas d'elle-même ; seul un remboursement ou un retrait fait bouger le ratio.

### Liquidations arrêtées, ratio 120 %, oracle plafonné à 0,025 $ ✅
- `LSEV2-SKY-A` : `clip.stopped` = **3** (on-chain 30/11) : ni `kick`, ni `take`, ni `redo`. `clip.kicks` = 0 : **jamais** de liquidation lancée.
- Ratio de liquidation : `Spotter.ilks(ilk).mat` = **1,2** (120 %) ✅. Prix pris par le Vat : `spot` = 0,020833… = 0,025 / 1,2 ✅. L'oracle est un `LockstakeCappedOsmWrapper` (nom lu dans l'erreur du contrat `0x0C13…43Fd`) : prix = min(marché, plafond) ; plafond relevé à **0,025 $** par t/28443 (21/11) ; plafond de lancement 0,04 $ (t/27315).
- Historique « temporaire » : t/28443 #1 (bonhardt) rapporte que le post du 26/11/2025 avait abaissé le ratio de 145 % à 120 % et le plafond à 0,025 $, avec retour à 145 % avant tout relèvement du plafond au-delà de 0,025 $ ; ⚠️ je n'ai pas lu le post d'origine (non retrouvé dans mes recherches), seulement ce résumé.
- Réglages de liquidation lus on-chain ✅ : pénalité `chop` = 13 % (`Dog.ilks`), `hole` 250 M, `buf` 1,2 (prix de départ = prix oracle × 1,2 = 0,03 $ si la liquidation était réactivée), `tail` 6 000 s, `cusp` 0,4, `chip` 0,1 % + `tip` 300 USDS (incitation du keeper).

### Que signifie « liquidation au prix plancher » pour un déposant ? (analyse)
Le contrat de liquidation et le Vat jugent une position sur **min(marché, 0,025 $)**, pas sur le prix de marché (0,055 $ au 1/12, brief DeFiLlama).
- **Capacité d'emprunt théorique** : 1 SKY ne peut porter que 0,025 / 1,2 = **0,0208 USDS** de dette. Au marché de 0,055 $, le SKY vaut **2,64×** ce qu'il porte ; à 0,042 $ (point bas du 22/11) **2,0×**. Pour que la garantie moyenne cesse de couvrir la dette, il faudrait que le SKY **perde ~62 %** depuis 0,055 (calcul, hypothèse : positions au plafond de levier).
- **Pour le déposant, le plancher est un coussin** : une position « sous l'eau » selon le plancher (dette > SKY × 0,0208) reste largement couverte au prix réel. Si la liquidation était réactivée, l'enchère partirait à 0,03 $ (donc ~45 % sous le marché), serait reprise aussitôt par un arbitragiste et rembourserait la dette en consommant **moins de SKY** ; le surplus revient à l'emprunteur, après 13 % de pénalité. L'emprunteur y perd (vente à décote), le déposant est remboursé.
- **Le haircut n'arrive que si le prix de marché réalisable passe sous la dette par SKY** (ou si le SKY se vend mal en masse sur un carnet fin : ~3,2 Md SKY vendus à Galaxy représentent ~14 % de l'offre). Dans ce cas la gouvernance déclenche `cut`, et **tous** les porteurs perdent le même pourcentage (analyse du code).
- **Le vrai risque aujourd'hui n'est pas le prix mais l'inaction** : tant que `stopped = 3`, rien ne force un emprunteur sous le plancher à se désendetter. Les forums l'ont relevé : « positions below the required ratio are simply left open » (t/28450 #8, Animatronix) ; propositions de désendettement progressif de CDP sous 1× au plancher (t/28535 #3, tistoni09, ⚠️ propositions, pas décisions).
- Limite du chiffre ci-dessus : la collatéralisation exacte par position (ink/art) n'est **pas lue** (voir point 4). Seule vérification indirecte : la position de Calteram (communiqué SFF) = 3,227 Md SKY vendus + 351 M SKY retenus = ~3,58 Md SKY pour ~75 M de dette, soit 0,021 $ de dette par SKY ≈ 119 % de couverture au plancher : exactement le plafond de levier (⚠️ calcul sur chiffres du communiqué).

---

## 4. Concentration

- « ~97 % de la dette dans dix positions de sept adresses / trois entités » : **PAS LU (non vérifié on-chain)**. Origine : un contributeur du forum, t/28450 #3 (mn89, 23/11), qui dit que les requêtes sont vérifiables ; ✅ je l'ai cité fidèlement, ⚠️ non recoupé. Raison technique : énumérer les urnes du `LockstakeEngine` demande l'historique d'événements (`Open`/`Draw`) ; publicnode refuse les requêtes d'archive (HTTP 403 « Archive requests require a personal token ») et l'API Blockscout gratuite a été limitée en débit après quelques appels. Le regroupement « trois entités » demande en plus des étiquettes d'adresses, que je n'ai pas.
- **Recoupements indirects utilisables** :
  - ✅ Communiqué SFF (30/11) : la position de Calteram (société de Rune Christensen) était « le plus grand emprunt du pool, ~75 M USDS, ~47 % de l'utilisation ». Une seule entité = près de la moitié du pool.
  - ⚠️ Dette de la Sky Frontier Foundation : « 37,1 M tirés entre oct. 2025 et mars 2026, aucun remboursement, ≈ 40,1 M dus, soit ≈ un quart du livre » (t/28450 #4, ares). Le rapport de transparence SFF cité n'a pas été lu (t/27935 post 1 : annonce seulement). Le chiffre de dette n'a pas été recoupé on-chain ; l'adresse de l'urne est donnée en partie sur le forum, je ne la reproduis pas.
  - Calcul : Calteram (47 %) + SFF (~25 %) ≈ **~72 % du livre en deux entités**, avant le remboursement de Rune. Compatible avec le « 97 % en dix positions », sans le démontrer.
  - ⚠️ Un contributeur affirme que « over 90 % of the borrowers [...] turn out to be core members of the DAO » (t/28450 #6, Minamino) : opinion, non vérifiée.
- **Reste après remboursement (calcul)** : dette 89,9 M − Calteram ≈ 5,5 M (annonce de Rune : « 5,55 M » restant, X du 30/11 repris dans le brief, X non lu) − SFF ≈ 41 M (si inchangé) ≈ **~43 M** pour les autres emprunteurs. ⚠️ calcul de reste, non mesuré.
- Aide de la gouvernance à SFF : 25 M USDS (Genesis Capital) à transférer à SFF « pour rembourser sa dette » via un vote exécutif hors calendrier (t/28499, 25/11 ; spell publié le 26/11). Au 29/11 le vote n'avait pas le quorum nécessaire (~4,54 Md SKY de soutien sur ~7,02 Md requis ; + 48 h de délai GSM) : t/28538 #1 (Conquercube, ⚠️ chiffres de forum). Exécution on-chain : PAS LU. Les 25 M n'ont donc pas, en l'état, réduit la dette du pool (la dette lue à 89,9 M est cohérente avec le seul paiement de Rune).

---

## 5. Dénouement

### Remboursement de Rune (69 M) ✅/⚠️
- ✅ **Confirmé indirectement on-chain** : la dette de `LSEV2-SKY-A` est passée de ≈ 161,6 M (23/11, mn89) à **89,9 M** (2026-12-01 00:01 UTC), soit **−71,7 M**. 3 M (annoncés le 23/11) + 69 M (annoncés le 30/11) = 72 M : cohérent. Ce n'est pas une preuve de l'identité du payeur (je ne lis pas l'urne de Calteram, voir point 4).
- ✅ Communiqué SFF, 30/11 : « At settlement, approximately **$69 million** of the purchase price will repay Calteram's borrowing in Sky's stUSDS pool, the largest borrowing position in the pool, which accounts for ~47% of pool utilization » ; règlement « in multiple onchain tranches, [...] each executed atomically within a single transaction via flash loans » ; « The settlement process starts on 30 November and is expected to conclude within the week ». SFF publiera une mise à jour « when all tranches have taken place » : **PAS LU** (à vérifier avant publication). https://insights.skyeco.com/insights/sky-frontier-foundation-announces-sky-token-sale-to-galaxy-digital
- ⚠️ Citation de Rune (X, 30/11) : « I have now paid down 69m debt from the stUSDS vaults. This has freed up 69m of stUSDS withdrawals » ; reste 5,55 M. **X non lu par moi** (texte repris du brief). Le chiffre « 3 M remboursés / ~77 M dus » est relayé sur le forum t/28450 #5 (ares, lien vers le post X).

### Accord Galaxy (t/28541) ✅ (source primaire : communiqué SFF ci-dessus)
- Acheteurs : « Galaxy Digital-led investor group », avec hermeneutic Research et d'autres investisseurs ; **~3,227 Md SKY (~14 % de l'offre) pour ~103 M$**, soit **≈ 0,0319 $ par SKY** (calcul 103 M / 3,227 Md) ; décote ≈ **42 %** sous 0,055 $ (marché du 1/12, brief).
- Affectation : ≈ **69 M** remboursent la dette de Calteram dans le pool stUSDS ; ≈ **34 M** reviennent à SFF pour le prêt de SFF à Calteram (remboursé en totalité). **~351 M SKY restent** dans la position de Calteram. SFF ne vend pas de SKY de sa dotation, ne touche aucune commission ; Rune est administrateur de SFF et a été écarté de la décision.
- ✅ **Blocage des jetons** : « The investors have agreed that the SKY they receive will be **locked and cannot be sold until August 31, 2027**, and then released in **six equal monthly installments from September 1, 2027 to February 1, 2028**. Galaxy has agreed to keep the acquired SKY **staked and delegated** until it is unlocked. » Comparaison utile : la dette repayée par vente de SKY à un prix très inférieur au marché, mais **verrouillée** (pas de pression vendeuse immédiate). ⚠️ Engagement contractuel déclaré dans un communiqué ; le verrou n'est pas vérifiable on-chain (je n'ai pas lu les contrats).
- ⚠️ Réaction forum sur le prix : « Galaxy is buying at $0.0321875 per Sky » (t/28541 #2, misher) : même ordre de grandeur que mon calcul 0,0319 $ (écart d'arrondi/prix annoncé non relu).
- Confirmation on-chain de la vente elle-même (flux USDC, SKY transférés) : PAS LU (pas d'archive, pas d'adresse de contrat de règlement publiée). Seul effet mesurable : la baisse de dette (ci-dessus).
- Ce qui reste ouvert (points utiles pour l'article) : (i) SFF doit encore ~40 M (point 4) et ses 25 M de Genesis Capital attendent un vote ; (ii) aucune décision de gouvernance sur la réactivation des liquidations, le retour à 145 % ou la fin du plafond d'oracle (INEXISTANT dans les fils lus) ; (iii) taux toujours à 50 % : les emprunteurs restants paient ~3,7 M/mois au total.

---

## 6. 19/11 : changement de conditions et « désactivation des dépôts »

### Ce qui s'est réellement passé le 19/11 ✅/⚠️
- ✅ **Le document « User Risks » de Skybase International** (l'entité qui exploite sky.money et l'interface, distincte du protocole) est passé de « Version 2.0 | Last Modified: **1 September 2026** » à « Version 2.0 | Last Modified: **19 November 2026** » : comparaison de deux archives Wayback (2026-11-07 et 2026-11-27) avec le texte actuel. Modifications **relatives à stUSDS** :
  - Risque de perte : ajout de « or are **not automated or not executed** » (« bad debt/first loss exposure (absorbing losses if collateral liquidations fall short or are not automated or not executed, e.g. stUSDS...) »).
  - **Nouveau** paragraphe « Liquidation » : « Sky Protocol decides [...] whether automatic liquidation is switched on, and can switch it on or off [...] While it is off, your position can stay open below the liquidation threshold. » (cela décrit l'état actuel, `stopped` = 3).
  - Reformulation « First-loss / bad-debt » : « stUSDS lends USDS against SKY collateral, and you **bear the first loss**. Bad debt can arise if liquidations don't fully cover a loan, **or if liquidation is switched off while a loan's collateral is worth less than the debt**. Loans have no fixed repayment date, and **unpaid interest is added to the borrower's debt**. »
  - **Nouveau** paragraphe « stUSDS withdrawals » (citation en point 3) et nouveau paragraphe « Concentration » (« a small set of large borrowers »).
  - Le texte du 07/11 se contentait de : « if collateral liquidations fall short, your capital can absorb the shortfall (bad debt) ».
  C'est très probablement ce que le forum appelle « unilateral change of the stUSDS Terms of Service on November 19 » (t/28535 #3, tistoni09 : ⚠️ c'est la formulation du contributeur, il ne cite pas le document). Les *Terms of Use* eux-mêmes sont inchangés (Last Modified 1 Sep 2026 : page lue).
- ✅ **Le même jour, le bloc 26 447 036 (19/11/2026)** : observation de bonhardt (t/28443 #1) : ratio 120 %, oracle plafonné 0,025 $, `LOCKSTAKE_CLIP.stopped` = 3. C'est un **relevé de l'état**, pas un changement daté ; l'historique de ces paramètres n'est pas lisible sans archive : PAS LU.
- ⚠️ **Vote exécutif du 19/11** : t/28499 (ldr, 25/11) dit que le transfert de 25 M à SFF « could not be accommodated due to the **SBE-BEAM changes** included in that Executive Vote ». Contenu exact de ces changements : PAS LU (le vote du 19/11 n'a pas été ouvert ; le brief n'en parle pas).
- ⚠️ **Prix** : un fil du 19/11 (t/28435, misher) propose des mesures « pour stabiliser le prix du SKY » et suggère de « disable borrows from stusds until utilization goes back down ». Sur la chaîne : `line` = 0 aujourd'hui, c'est-à-dire que les **emprunts** sont fermés (date et auteur de la mise à zéro : PAS LU).

### « Désactivation des dépôts » : INEXACT / non démontré ❌
- Le fil t/28444 (21/11, ares) demande « Why did sky governance disable new deposits for stusds vault? » ; la seule réponse, de Animatronix le 25/11, dit : « Deposits into stUSDS are not disabled. On-chain, cap() is 214M against ~158.3M in totalAssets, so maxDeposit has ~55.7M of headroom. In the sky.money UI, supply works too. It only shows a warning that withdrawals are unavailable at 100% utilization. »
- ✅ **Je le confirme on-chain le 01/12** : `cap` = 214 M ; `maxDeposit` ≈ 84,5 M ; les parts ont **augmenté de ~1,19 M** entre 23:18 et 00:01 UTC. Ce qui est « désactivé » est l'emprunt (`line` = 0), pas le dépôt. Ne pas écrire dans l'article que les dépôts ont été désactivés par la gouvernance ; à la rigueur : « un fil du forum l'a cru, la chaîne montre que non, mais l'interface affiche un avertissement ».
- Conséquence de mécanique à vérifier avant d'écrire : **déposer maintenant ne vous met pas en file d'attente** : vous financez la réserve de première perte (et touchez 50 %), mais vous ne pouvez retirer que dans la limite de la liquidité libre. Le forum rapporte des entrées « par Curve » (jeton acheté avec décote de ~15 %, t/28450 #1 et t/28444 #2) : ⚠️ décote non mesurée par moi.

---

## The Edge (the-edge.xyz) : sujet traité ?
INEXISTANT dans ce que j'ai pu chercher : sitemap `https://www.the-edge.xyz/sitemap.xml` (467 URL, dernière mise à jour 2026-11-27), recherche des mots Sky, stUSDS, USDS, maker, spark, grove, lockstake, haircut, bad debt, first loss dans les URL ; un article sur Sky a été ouvert : « How Sky's largest sub-DAO is earning $27.8M revenue in a bear market » (sans mention de stUSDS, 5 959 caractères lus) ; « When onchain leverage meets reality » (aucune mention de stUSDS ni de Sky). **PAS LU** : les billets réservés aux abonnés et les newsletters non listées dans le sitemap ; la crise (nov. 2026) est probablement postérieure à la dernière mise à jour du sitemap. X (recherche de posts) non interrogé (payant à l'appel, non annoncé).

---

## Pièges et points à vérifier avant d'écrire (par criticité)

1. **Critique** : la phrase « les USDS sont prêtés » est vraie dans le langage produit (User Risks : « stUSDS lends USDS against SKY collateral ») mais fausse comme mécanique : le contrat garde le cash. Si l'article explique « pourquoi je ne peux pas retirer », la bonne explication est : *vos USDS servent de réserve qui autorise les emprunteurs à frapper des USDS ; tant que la dette n'est pas remboursée, la réserve est « consommée » et non retirable.*
2. **Critique** : le chiffre de retrait libre (≈ 39,6 M) et le taux (50 %) sont des états de bloc. À re-lire (`maxWithdraw`/`totalAssets`) le jour de l'envoi : un seul appel `cast call` suffit.
3. **Critique** : ne pas écrire que la gouvernance a désactivé les dépôts. Ne pas écrire non plus que « Sky a changé les conditions » sans préciser qu'il s'agit du document User Risks de **Skybase International** (l'interface), pas d'un paramètre du protocole.
4. **Modéré** : le « 97 % dans dix positions » reste une affirmation de forum non recoupée ; le « 47 % » de Calteram est la seule mesure officielle.
5. **Modéré** : la source du 21/11 (taux de 29,74 % → 49,74 %) et le contenu du vote du 19/11 (SBE-BEAM) n'ont pas été lus.
6. **Mineur** : « Rune a remboursé 69 M » : on-chain cohérent (−71,7 M de dette), mais le post X n'a pas été lu directement.
7. **Mineur** : prix du SKY de référence (0,055 $) non revérifié par moi (donnée DeFiLlama du brief).

## Sources

- Forum Sky (API JSON, lu le 2026-12-01) : t/27315, t/27161 (posts #1, #89 à #100), t/27129 (cité dans le brief, non relu), t/28443, t/28444, t/28450, t/28435, t/28499, t/28528, t/28535, t/28538, t/28541, t/27935. Base : https://forum.skyeco.com/t/<id>
- Communiqué SFF : https://insights.skyeco.com/insights/sky-frontier-foundation-announces-sky-token-sale-to-galaxy-digital (lu le 2026-12-01)
- Skybase International, User Risks : https://docs.sky.money/legal/skybase-international/user-risks (v2.0, 19/11/2026) ; archives Wayback du 2026-11-07 et du 2026-11-27 pour la comparaison ; Terms of Use : https://docs.sky.money/legal/skybase-international/terms-of-use (1 sep. 2026)
- Code : https://github.com/sky-ecosystem/stusds (StUsds.sol, branche `master`, lu en brut) ; https://github.com/sky-ecosystem/lockstake (LockstakeEngine.sol, événements et mappings lus)
- On-chain (RPC publicnode, lecture seule) : relevés aux blocs 26 531 334 et 26 531 551 (2026-11-30 23:18 → 2026-12-01 00:01 UTC) ; lectures statiques : `Vat.ilks`, `Jug.ilks`, `Spotter.ilks`, `Dog.ilks`, `Clipper.stopped/kicks/Due/chip/tip/buf/tail/cusp`, `StUsds.totalSupply/chi/str/cap/line/maxDeposit/maxWithdraw`, `sUSDS.ssr/totalAssets`, `USDS.totalSupply`.
- Non lus / à ne pas présenter comme vérifiés : posts X de Rune (@RuneKek), annonce d'Upbit, post d'origine du 26/11/2025 sur le ratio 120 % et l'oracle, vote exécutif du 19/11/2026, rapport de transparence SFF, détail des paliers de taux du 21 au 30/11.

---

## Addendum 2026-12-01 : deux questions du coordinateur

1. **Écart de taux (~20 M/an)** : oui, c'est le surplus de Sky via le Vow. Code StUsds.sol `_drip` : `str` s'applique à `chi`, donc à **tous** les dépôts (129,5 M × 50 % ≈ 65 M/an), et l'intérêt est créé par `vat.suck(vow, this, diff*RAY)` (USDS non adossés, portés par le Vow). Les emprunteurs paient `duty` sur la **seule dette** (89,9 M × 50 % ≈ 45 M/an) au Vow via le Jug (lu, `Jug.ilks` : duty = str on-chain). Net pour le Vow ≈ −20 M/an (calcul) ; l'écart disparaît à 100 % d'utilisation. Décote du taux : BEAM fixe `str` et `duty` ensemble, modèle adaptatif k_p = 0,03 (+~3 %/jour de `r_T` à 100 %, BA Labs, forum t/27161 #98) ; par analogie Morpho AdaptiveCurve (⚠️ formule non lue), à 69 % l'écart normalisé est ≈ −0,23, soit une baisse de `r_T` de l'ordre de −0,7 %/jour, donc lente. Mises à jour seulement si l'écart ≥ 30 bps, par paliers de 5-15 % (t/27161 #95, #99). Le taux est encore à 50,00 % à 00:01 UTC ; ⚠️ `r_T` interne non lu (peut être au-dessus du plafond de 50 %, qui le masque).
2. **L'image** : juste pour l'essentiel (CDP sur SKY stakké dans le LockstakeEngine ; USDS du contrat conservés, 128,17 M ; première perte pour les déposants, code `cut`, User Risks 5.4). À corriger : (a) « un dollar déposé pour chaque dollar emprunté » : c'est un **plafond** (`line` = min(line, totalAssets − Due), `_setLine`), pas une exigence par dollar ; aujourd'hui 0,69 $ de dette par dollar déposé ; (b) les USDS empruntés sont **frappés** par le Vat, pas pris dans le contrat ; (c) la caution n'est pas attachée à un emprunteur : la perte éventuelle est **mutualisée** sur tous les déposants (baisse de `chi`) et décidée par la gouvernance ; (d) « ne se libèrent que quand la dette est remboursée » : seule la part non consommée (≈ 39,6 M, 31 %) est libre ; le reste attend un remboursement.
   « Nouveaux emprunts fermés » : **sûr au 01/12 00:01 UTC** (blocs 26 531 334 et 26 531 551 : `stUSDS.line()` = 0 et `Vat.ilks.line` = 0, avec dette > 0 donc plus de tirage possible). ⚠️ Pas de date de la fermeture (pas d'archive) et le rate setter règle `line` ; à relire le jour de l'envoi.

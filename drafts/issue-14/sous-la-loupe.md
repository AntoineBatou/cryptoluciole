# 🔍 SOUS LA LOUPE — numéro 14 : Chainlink SVR

> ✍️ Brouillon du Rédacteur (v1, 07/12). Balisage identique au numéro 13.
>
> Correspondance avec `issues.ts` : En bref → `bref` (un seul paragraphe) · tout jusqu'à « Qui gagne quoi » → `etapesCorps` · Qui gagne quoi → `rendementCorps` · Les risques → `risques` + `risquesCorps`. ⚠️ « Qui gagne quoi » remplace « Le rendement » : `build_issue.py` doit être adapté (voir les notes).
>
> **Objectif** : comprendre qui gagne de l'argent quand un emprunteur est liquidé, et comment SVR en rend une partie au protocole.
> **Thèse** : SVR ne protège pas l'emprunteur ; il récupère une part du bonus de liquidation, celle que les liquidateurs payaient pour passer les premiers, et la partage entre Aave et Chainlink.
> **Ce qui reste dehors** : Flashbots, Atlas et Titan, la liste des blockchains, le DualAggregator, les trois vagues de liquidations, le détail du teneur de marché, le cas du rETH, tout avis sur LINK.

**Titre (proposition)** : Chainlink SVR : qui gagne de l'argent quand un emprunteur est liquidé

---

[st] En bref

[p]
**Chainlink SVR** (*Smart Value Recapture*) est un service destiné aux protocoles de prêt comme Aave. Quand un emprunteur est liquidé, il paie un bonus à celui qui le liquide. SVR met aux enchères le droit de liquider juste après une mise à jour du prix, puis partage l'argent de l'enchère entre le protocole et Chainlink. Tu n'as rien à y déposer et il ne te verse aucun rendement, mais il intervient dans les liquidations d'Aave : dans la nuit du 4 au 5 décembre, il y a récupéré **3,99 M$**.

[st] Comment ça marche

[st] **⬡ Qui est payé quand un emprunteur est liquidé ?**

[p]
Sur Aave, tu déposes une garantie et tu empruntes moins que sa valeur. Si cette garantie baisse trop, ton [*health factor*](https://www.cryptoluciole.com/glossaire/health-factor), qui compare ta garantie à ta dette, passe sous 1 : c'est la [liquidation](https://www.cryptoluciole.com/glossaire/liquidation). Un liquidateur, en pratique un robot, rembourse une partie de ta dette à ta place. En échange, il prend dans ta garantie la somme remboursée, plus l'essentiel d'un bonus.

[def | `bonus-de-liquidation`] **Bonus de liquidation**
Le supplément payé par l'emprunteur, sur sa garantie, quand il est liquidé. Avec un bonus de 5 %, 1 000 $ de dette remboursés lui coûtent 1 050 $ de garantie. La plus grande part de ces 50 $ revient au liquidateur, pour le motiver à agir avant que la garantie ne vaille moins que la dette ; Aave en prélève une partie en frais.

[st] **⬡ Pourquoi faut-il passer le premier ?**

[p]
Aave ne connaît pas le prix de l'ETH par lui-même : il le lit dans un oracle, fourni par Chainlink.

[def | `oracle`] **Oracle**
Le mécanisme qui fournit à une blockchain une information extérieure, comme le prix d'un actif. Pour l'ETH et le bitcoin, Chainlink publie un nouveau prix dès que le cours a bougé de 0,5 %.

[p]
Pour Aave, une position ne devient donc liquidable qu'au moment où le nouveau prix est publié. Tous les liquidateurs visent alors les mêmes bonus, et pour chaque position, le premier à passer après la mise à jour l'emporte. Pour être ce premier, chacun propose une part de son bonus aux *block builders*, les acteurs qui choisissent l'ordre des transactions dans un bloc.

[p]
**Sans SVR, cette part du bonus quitte le protocole : elle va à ceux qui construisent les blocs, alors que la liquidation a lieu sur Aave, grâce à un prix fourni par Chainlink.** Cet argent, gagné grâce à l'ordre des transactions dans un bloc, s'appelle la [MEV](https://www.cryptoluciole.com/glossaire/mev) (*Maximal Extractable Value*).

[st] **⬡ Que change SVR ?**

[p]
SVR garde la course entre liquidateurs, mais il en fait une enchère dont le produit revient à Aave et à Chainlink :

[liste]
- **1. Le même prix part par deux routes.** La route publique alimente l'oracle classique de Chainlink. La route privée alimente l'oracle SVR, celui que lit Aave.
- **2. Les liquidateurs enchérissent.** Sur la route privée, ils voient arriver le nouveau prix et proposent un paiement pour liquider juste après sa publication. La meilleure offre l'emporte.
- **3. Le prix et la liquidation entrent dans le même bloc.** Aave lit le nouveau prix, la position devient liquidable, et le gagnant la liquide aussitôt.
- **4. Le paiement est partagé.** Selon la répartition actuelle, Aave en reçoit **65 %** et Chainlink 35 %.

[image | drafts/issue-14/captures/svr.png | Avec SVR, ce que les liquidateurs paient pour passer les premiers revient à Aave et à Chainlink. La route publique ne sert qu'en secours.]

[p]
Et si l'enchère ne fonctionne pas ? Si personne n'enchérit, le prix peut quand même être publié, sans liquidation associée. Si la route privée tombe en panne, la route publique prend le relais : Aave lit le prix de l'oracle classique après un délai réglable, cinq blocs dans la proposition de lancement de mars 2025, soit environ une minute sur Ethereum.

[p]
Reprenons nos 1 000 $ de dette, garantis par de l'ETH, avec un bonus de 5 %, soit 50 $. Aave prélève 20 % de ce bonus en frais, soit 10 $. Il reste 40 $ au liquidateur. Supposons qu'il soit prêt à en céder 10 pour passer le premier :

[tableau | compare]
| | Sans SVR | Avec SVR |
|---|---|---|
| L'emprunteur paie | 50 $ | 50 $ |
| Le liquidateur garde | 30 $ | 30 $ |
| Les *block builders* reçoivent | 10 $ | 0 $ |
| Aave reçoit | 10 $ | **16,50 $** (10 $ de frais + 6,50 $ d'enchère) |
| Chainlink reçoit | 0 $ | **3,50 $** |

[note]
Bonus et frais de l'ETH lus sur Aave V3 le 7 décembre. Exemple simplifié : en réalité, SVR ne récupère qu'une partie de cette valeur, et les *block builders* en gardent un peu.

[p]
**À bonus égal, l'emprunteur perd 50 $ dans les deux cas. SVR change seulement le destinataire des 10 $ payés pour passer le premier.** Il ne réduit pas le bonus, fixé par Aave, et n'évite pas la liquidation, qui dépend toujours du *health factor*.

[st] Qui gagne quoi

[p]
Dans la nuit du 4 au 5 décembre, le bitcoin et l'ETH ont perdu environ 16 % en cinq heures. En douze heures, **399,1 M$ de dette** ont été remboursés par des liquidateurs sur Aave, un record pour le protocole, d'après LlamaRisk, le cabinet qui le conseille sur ses risques. Les emprunteurs ont payé **21,9 M$ de bonus**, soit environ 5,5 % de la dette remboursée. Voici où est allé cet argent :

[tableau]
| Qui | Montant reçu | Part du bonus |
|---|---|---|
| Les liquidateurs | environ 14,2 M$ | près des deux tiers |
| Aave, par ses frais de liquidation | 3,7 M$ | 17 % |
| Aave, par SVR | environ 2,6 M$ | 12 % |
| Chainlink, par SVR | environ 1,4 M$ | 6 % |

[note]
D'après LlamaRisk, du 4 décembre 18 h au 5 décembre 6 h (UTC). Montants de Chainlink et des liquidateurs : calcul CryptoLuciole.

[p]
**Aave a donc touché 6,3 M$ sur ces liquidations, dont 2,6 M$ grâce à SVR.** Deux précisions pour bien lire ces chiffres :

[liste]
- **Les 14,2 M$ des liquidateurs ne sont pas un bénéfice net.** Ils représentent environ 3,6 % de la dette remboursée, avant ce qu'ils ont pu verser aux *block builders* hors de SVR. Il faut encore revendre la garantie saisie : cette nuit-là, elle partait environ 2 % sous le prix de l'oracle auprès d'un teneur de marché, et environ 5 % en dessous sur les DEX. De quoi effacer une bonne partie du gain, voire la totalité.
- **SVR n'a pas tout capté.** Environ **119 M$ de dette** ont été liquidés hors enchère, alors que la garantie était bien suivie par un oracle SVR. C'est possible quand un liquidateur agit dans un bloc suivant : le prix est déjà publié, il n'y a plus d'enchère à payer, et SVR ne récupère rien.

[st] Les risques — 🟢 Faible (ce que SVR ajoute pour un prêteur sur Aave)

[p]
**Ce niveau mesure le risque que SVR ajoute à Aave, pas celui d'Aave lui-même.** Il concerne surtout ceux qui y prêtent leurs cryptos. Si un prix arrive en retard pendant une chute, la liquidation commence en retard ; si la garantie finit par valoir moins que la dette, la différence devient de la *bad debt*, une dette que plus aucune garantie ne couvre.

[p]
Nous le jugeons faible surtout parce que les seuils d'Aave laissent de la marge pour absorber un retard ; la route de secours, elle, couvre une panne de l'enchère. La nuit du 4 au 5 décembre a été un vrai test : **moins de 1 $ de bad debt**, alors qu'à un moment, sur le principal marché d'Aave, jusqu'à 272 M$ de dette étaient liquidables sans avoir encore été liquidés. Faible ne veut pas dire nul :

[liste]
- **Un prix peut arriver en retard.** Il passe désormais par un circuit privé, tenu par des acteurs spécialisés. Cette nuit-là, 78 % des prix passés par SVR ont atteint Aave en un bloc au plus. Mais en pleine chute, une mise à jour du prix de l'ETH a échoué, et Aave a gardé l'ancien prix, avec une mise à jour de retard, pendant environ deux minutes. C'est plus que le délai de secours proposé au lancement ; nous n'avons pas pu vérifier le réglage actuel.
- **Les deux routes dépendent de Chainlink.** Le secours protège d'une panne de l'enchère, pas d'un prix faux. Cette dépendance existait déjà avant SVR.

[avis]
💡 **Notre avis :**
SVR est une bonne affaire pour Aave : cette nuit-là, il a ajouté 2,6 M$ aux 3,7 M$ de frais de liquidation, soit 70 % de plus. Mais c'est un partage de revenus, pas une protection. Pour l'emprunteur, seul un bonus plus bas réduirait la facture, au risque d'attirer moins de liquidateurs au moment où Aave en a le plus besoin.

[p]
[→ Voir la fiche complète](https://www.cryptoluciole.com/protocoles/chainlink-svr)

---

## Notes du Rédacteur (hors texte, à ne pas assembler)

### Pour `meta.json` et l'assembleur
- `loupeNom` « Chainlink SVR » · `loupeSlug` « chainlink-svr » · `loupeSousTitre` « qui gagne quand un emprunteur est liquidé ».
- `risqueNiveau` « faible » · `risqueSens` « faible » · `risqueBadges` (pour afficher le périmètre) : `[{"label":"ajouté par SVR, pour un prêteur","niveau":"faible","sens":"faible"}]`.
- ⚠️ `build_issue.py` coupe la section sur le sous-titre « Le rendement » et écrit ce titre en dur dans l'email. Avec « Qui gagne quoi », il faut adapter la coupe et le titre de l'email, et renseigner `rendementLabel` (déjà prévu par `site/app/numeros/[id]/page.tsx`). Sans cela, l'assemblage sera faux.
- Fiche `/protocoles/chainlink-svr` : existence non contrôlée en ligne ; page « en construction » ou lien à retirer.

### Répartition du bonus (calcul)
- Liquidateurs : 21,9 − 3,7 − 3,99 = 14,21 M$ (64,9 %). Frais : 3,7 (16,9 %). SVR Aave : 3,99 × 65 % = 2,59 (11,8 %). SVR Chainlink : 3,99 × 35 % = 1,40 (6,4 %). Somme des arrondis : 14,2 + 3,7 + 2,6 + 1,4 = 21,9.
- Cohérent avec LlamaRisk : « On V3, liquidators kept about two thirds of the bonus after their SVR bids, and the protocol fee and SVR took the rest in roughly equal parts. »
- **Écart de périmètre** : cette phrase ne porte que sur V3. Le titre « Borrowers paid $21.9M » ne précise pas V3 ou V3 + V4 ; les 3,7 M$, les 3,99 M$ et les 6,3 M$ sont présentés pour Aave dans son ensemble. V4 ne pèse que 10,6 M$ sur 399,1 M$ de dette (2,7 %) : les parts ne bougeraient que de peu. Les 5,5 % (21,9 ÷ 399,1) supposent le même périmètre ; sur V3 seul (388,5 M$), 5,6 %.
- Le tableau dit « près des deux tiers » et non « 65 % », pour ne pas confondre avec les 65 % d'Aave dans l'enchère.

### Sources (pour le fact-checker)
- LlamaRisk, 05/12, https://governance.aave.com/t/26674 (relu) : tous les chiffres de la nuit, 0,5 %, 65 %, 119 M$, 272 M$ et 30 minutes (Ethereum Core), 78 %, quatre blocs, 2 % / 5 %, bonus inchangés.
- Documentation Chainlink, https://docs.chain.link/data-feeds/svr-feeds (relue) : deux routes, enchère, absence d'offre, repli réglable, MEV et OEV, récupération partielle.
- ARFC du 04/03/2025, https://governance.aave.com/t/21247 (relu) : cinq blocs recommandés, pour BTC, AAVE et LINK seulement (l'ETH a été ajouté plus tard). Valeur actuelle PAS LUE : le texte parle de la proposition, pas du réglage en vigueur. Part payée aux *block builders* sans SVR : avis de Chaos Labs, même fil, 14/03/2025.
- Quatre blocs × 12 s = 48 s (Ethereum).
- Exemple des 1 000 $ : chiffres d'illustration. Bonus de 5 % = ETH sur Aave V3 (lu on-chain pour le numéro 12) ; les 5 $ de frais et les 10 $ d'enchère sont des hypothèses.
- « Trésorerie d'Aave » : LlamaRisk écrit que les enchères reviennent « to the Aave DAO and Chainlink » ; l'ARFC désigne l'Aave Collector.

### Points qui demandent l'avis de Marc
1. **Le badge** : « Faible » ne note que ce que SVR ajoute. Pour noter aussi la dépendance à Chainlink, « Moyen » se défend.
2. **Les 119 M$** sont rangés dans « Qui gagne quoi » : c'est un manque à gagner, pas un danger. Les risques reposent sur le retard de prix et les 272 M$ en attente.
3. **L'avis** regrette que rien ne revienne aux emprunteurs : angle à valider.

### Passages que Marc couperait le plus probablement
- **« Une enchère n'apporte pas d'acheteurs »** : ce n'est pas un risque créé par SVR. Gardé pour ne pas laisser croire que la nuit s'est passée sans tension grâce à lui.
- **Les −2 % et −5 % à la revente** : second ordre. Gardés, sinon 14,2 M$ se lisent comme un bénéfice.
- **Le délai de cinq blocs** : donnée de 2025. Gardé pour donner un ordre de grandeur au repli.

### Glossaire
| Terme | Slug | Statut |
|---|---|---|
| Bonus de liquidation | `bonus-de-liquidation` | NOUVEAU |
| MEV et OEV | `mev` | NOUVEAU |
| Oracle, liquidation, health factor | `oracle`, `liquidation`, `health-factor` | existants |

### Corrections après defi-expert (07/12, session principale)
- Bonus actuels lus on-chain (Aave V3 Core, PoolDataProvider 0x0a16f2FCC0D44FaE41cc54e079281D84A363bECD) : WETH 5 %, WBTC 5 %, LINK 7 %, AAVE 7,5 %, tBTC 7,5 %, LBTC 8,5 % = valeurs « Current » du post LlamaRisk du 21/03/2025, donc hausse absente aujourd'hui. Appliquée puis retirée entre-temps : PAS LU.
- Frais de liquidation WETH et WBTC : 2000 (20 % du bonus).
- 14,2 / 399,1 = 3,56 %. Part du builder (environ 10 %) : Chaos Labs, source secondaire.

# Brief — DANS LE FAISCEAU n° 13 — sources réunies le 2026-12-01

## 1. Budget 2027 : les amendements crypto rejetés au Sénat
- Sénat, 24/11/2026 : rejet des trois amendements crypto du PLF 2027 (avis défavorables du gouvernement et de la commission des finances).
  - Déclaration des wallets auto-hébergés au-delà de 100 000 € : rejetée (212 contre 98, selon Cryptonaute).
  - Suppression du sursis d'imposition sur les conversions en stablecoins (jetons de monnaie électronique MiCA) : amendement I-2421, rejeté. https://www.senat.fr/enseance/2026-2027/155/Amdt_I-2421.html
  - Exit tax étendue aux plus-values latentes crypto (seuil 800 000 €) : I-2428, rejeté.
  - Adoptés : I-829 rect. et I-2545, amende des plateformes qui refusent de répondre au fisc portée de 10 000 à 50 000 €.
  - Première partie adoptée 194 pour, 119 contre (CryptoNews). Vote sur l'ensemble le 9/12, puis CMP.
- Assemblée : volet recettes rejeté le 4/11 (458 contre), ce qui avait fait tomber les amendements adoptés en octobre.
- Suite de notre numéro 7 (budget 2027 à l'Assemblée).
- À recouper sur senat.fr : scrutins, I-2428, I-829, I-2545, date du 24/11.

## 2. WLFI / Dolomite (The Block, 28/11/2026)
- Avril 2026 : World Liberty dépose ~5 Md WLFI sur Dolomite et emprunte 75 M$ (USD1, USDC).
- 27/11 : la réserve stratégique de World Liberty vend ~20 M$ d'ETH via CoW Swap (perte estimée 19,3 M$, EmberCN) pour renflouer le prêt ; vend 10,7 M$ d'USDC de dette, ajoute 990 M WLFI.
- 27/11 vers 23h30 ET : vente massive sur Binance, WLFI −40 % en 15 min (0,0345 → 0,0211 $), plus bas 0,0158 $ ; −52 % sur 24 h, ~95 % sous le record (0,33 $). Cause de la vente : inconnue.
- 28/11 : +1 Md WLFI, dette USD1 −10 M$ → 4,99 Md WLFI pour 21,5 M$ de dette ; WLFI annonce un seuil de liquidation passé « from above $0.02 to approximately $0.00631 ». ⚠️ C'est le projet qui a ajouté de la garantie et remboursé, PAS Dolomite qui a changé un paramètre.
- Dolomite cofondé par Corey Caplan, cité comme CTO dans le Gold Paper de World Liberty ; Dolomite alimente World Liberty Markets.
- USD1 tombé à 0,94 $ contre USDT sur Binance vers 2h ET, remonté à ~0,997 $.
- Justin Sun demande le délistage (allégation sans preuve ; en procès contre World Liberty) : NE PAS reprendre.
- Angle : emprunter contre son propre jeton (collatéral circulaire) ; pour éviter la liquidation, le projet a vendu de l'ETH à perte.

## 3. L'Ethereum Foundation se prépare à une IA qui casse la cryptographie (remplace le CIRG, validé par Marc le 01/12)
Source primaire : blog de l'EF, Kev Wedderburn, « PQAI #0 » (23/11/2026) https://blog.ethereum.org/en/2026/11/23/pqai-0 et « PQAI #1 » (24/11/2026) https://blog.ethereum.org/en/2026/11/24/pqai-1
- « The EF has been planning mitigations to the threat posed by quantum computers … for several years, but recently AI emerged as a more urgent risk. »
- Les modèles trouvent des bugs plus vite que les humains ne les relisent (« thousands in the Linux kernel ») et commencent à améliorer des algorithmes vieux de décennies.
- Trois chantiers : validateurs qui signent avec des clés à base de hachage (la finalité ne dépend plus des courbes elliptiques) ; comptes utilisateurs : les wallets offrent un passage simple aux signatures à base de hachage ; blobs : engagements à base de hachage.
- « the EF has doubled the size of its protocol security team ». Vérification formelle des composants.
- Prudence de l'EF : « This does not immediately imply that AI can or will break the hardness assumptions » ; logique de gestion du risque.
- Coût : fonctionnalités repoussées, outillage BLS à refaire, contrats à mettre à jour, wallets/multisigs/staking pools à adapter, signatures bien plus grosses (matériel des nœuds à surveiller).
- Calendrier : Justin Drake propose décembre 2028 ; 2029 reste l'échéance interne de l'EF, revue en janvier ; Ethlabs pousse 2027 (pqai27).
- PQAI #1 : Keccak-256 retenu comme fonction de hachage (déjà utilisé pour les adresses et l'état ; deux décennies de cryptanalyse) ; les preuves ZK traitent désormais les hachages standards assez vite, donc la sécurité départage.
- Contexte (The Block, 29/11) : 21 cryptographes lancent le CIRG pour encadrer la divulgation de failles ; en juillet, une attaque contre HAWK (candidat post-quantique du NIST) a été trouvée avec un modèle d'IA d'Anthropic. Le CIRG n'a encore rien publié : au plus une phrase de contexte.
- Lien utile pour le lecteur : ce qui changera pour lui (passage de son wallet à de nouvelles signatures, à terme). Ne pas inventer de calendrier côté utilisateur.

## Compléments WLFI (The Block 28/11, relus le 01/12)
- Situation juste avant le renflouement (vendredi 27/11, milieu d'après-midi) : 3 Md WLFI de garantie pour ~42,2 M$ de dette en stablecoins (le prêt d'avril, 5 Md WLFI pour 75 M$, avait donc déjà été réduit entre-temps).
- Dolomite exige une garantie d'environ 1,5 fois la dette (calcul de The Block) → seuil ~0,021 $ avant le renflouement.
- Étape 1 (27/11) : vente d'ETH, remboursement de 10,7 M$ d'USDC, +990 M WLFI → seuil ~0,0118 $ (The Block). Dette ≈ 31,5 M$.
- Étape 2 (28/11 tôt) : +1 Md WLFI, −10 M$ d'USD1 → 4,99 Md WLFI pour 21,5 M$ de dette ; World Liberty annonce un seuil ~0,00631 $ et la fermeture d'une de ses trois positions.
- Le plus bas de la nuit (0,0158 $) est resté au-dessus du seuil de 0,0118 $ déjà atteint.
- Raison générale d'une marge de 1,5 : vendre des milliards d'un jeton peu liquide fait chuter son prix pendant la vente ; si la vente ne couvre pas la dette, la perte reste aux prêteurs du marché (mécanisme général des marchés de prêt, ne pas attribuer de chiffre à Dolomite).
- PQAI #0/#1 ne parlent ni de HAWK ni du CIRG : les couper.

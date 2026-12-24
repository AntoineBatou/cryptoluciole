# Numéro 15 : plan validé par Marc le 2026-12-22

| Rubrique | Sujet | État |
|---|---|---|
| ON ÉCLAIRE | Qui peut modifier ton rendement quand tu prêtes ? (déclaration SEC du 16/12) | brief validé |
| FAISCEAU 1 | Faille Ledger (aléa des signatures) | retenu |
| FAISCEAU 2 | Marchés de prédiction : paris sur la guerre et la mort interdits (DEATH BETS Act) | retenu |
| SOUS LA LOUPE | Quatre innovations DeFi qui nous ont marqués en 2026 : Aave V4, Morpho Midnight, prêt intégré à Hyperliquid, Metric (réserve : Derive V3) | retenu |
| REPÈRES | Anticipations des prochaines hausses de la Fed (la hausse du 9/12 en rappel seulement) | retenu |
| ÇA BRILLE | USDS : 3,1 puis 4,5 Md$, encore 35 % sous octobre | sous réserve de trouver la cause |
| Fin de numéro | Chronologie des actions tokenisées, en tableau : nouveau contre existant | retenu |

## Brief ON ÉCLAIRE
- Objectif : savoir qui peut modifier ton rendement quand tu prêtes sur Aave ou Morpho.
- Thèse : le critère de la SEC est aussi une bonne grille pour le déposant.
- Dehors : détail du droit américain, débat « titre financier ou non ».

### Faits LUS (texte de la SEC du 16/12/2026, lu le 22/12)
https://www.sec.gov/newsroom/speeches-statements/corpfin-statement-onchain-lending-pools-121626
- Avis des services (Division of Corporation Finance), sans force juridique, ni règle ni position de la Commission.
- Couvre les pools sans permission prêtant des cryptos qui ne sont pas des titres : contrats sans contrôle d'accès, ou avec contrôles ne permettant à personne d'affecter matériellement les rendements.
- Cinq pouvoirs qui peuvent les affecter : 1) paramètres de taux ; 2) ajouter ou retirer des actifs empruntables ou en garantie ; 3) LTV d'origination ou de liquidation ; 4) part des intérêts retenue par le pool ; 5) transférer les actifs vers un autre pool.
- Sans effet matériel selon elle : correctifs, sécurité, changement d'oracle, interface, règles prédéfinies sans discrétion.
- Time lock décrit, mais aucune conclusion. Un pool hors cadre n'est PAS automatiquement un titre.
- Ne nomme ni Aave, ni Morpho, ni les curateurs, ni les DAO : ce rapprochement est le nôtre, le dire.
### Morpho (presse secondaire du 08/12 ; billet primaire à lire : morpho.org/blog/morpho-is-a-network-business)
- 07/12 : Paul Frambot veut soumettre au vote l'activation des frais. Morpho Blue : plafond de 25 % des intérêts payés par les emprunteurs, 10 % cité en illustration. Midnight : plafonds 0,5 %/an (règlement) et 1 %/an (continu). Aucun frais actif ; aucun vote trouvé.
- Tension : marchés aux paramètres figés, mais frais activables.
### Déjà traité ailleurs, ne pas reprendre l'angle : Unchained (17/12), Skadden (18/12), SpendNode (19/12).

## Chronologie : faits réunis (à recouper en source primaire avant rédaction)
2025-09 Galaxy tokenise ses actions via Superstate · 2025-12-11 lettre SEC à DTC · 2026-01-19 NYSE annonce sa plateforme · 2026-01-28 déclaration SEC sur les titres tokenisés · 2026-03-18 SEC approuve la règle Nasdaq · 2026-05 vote on-chain Galaxy / Broadridge · 2026-07-01 Stock Tokens Robinhood (titres de dette, aucun droit sur l'action) · 2026-09-17 Innovation Exemption (5 ans) · 2026-10-28 DTCC en production · 2026-11-23 OKXICE, 113 actions, 67 sociétés opposées · 2026-12-07 DTCC et Broadridge, votes on-chain visés S1 2027 · 2026-12-10 Nasdaq Latitude, accord de la société obligatoire, T2 2027 · 2026-12-15 lettre SEC à WisdomTree (ETF) · 2026-12-18 lettre SEC à Equiniti (service attendu début 2027)

## ÇA BRILLE, USDS : LU sur la chaîne le 22/12 (Ethereum, archive blastapi)
- 06/12, 14:10 UTC : 300 M$ d'USDC échangés contre 300 M USDS par 0x176f3dab24a159341c0509bb36b833e7fdd0a132 (tx 0xebbfa029f764237dccd1107a51800d201dbdff84146e546401d728e0e41f6e83)
- 07/12, 14:07 UTC : 150 M USDS créés puis déposés en sUSDS par le contrat 0x1601843c5e9bc251a3272907010afa41fa18347e, sans USDC en face (tx 0x03c7d038eab62a560241bd6ff4d24371b03af362ad82030b42deaeb5228fdc71)
- 15/12, 12:06 UTC : 300 M$ d'USDC échangés par 0xd00e0079b8cab524f3fa20ea879a7736e512a5fc (tx 0x140b9d91a54aeae4d738471b21304f7d18f273b88d4897bb8beb112ca012beea)
- Soldes au 22/12 : 760,0 M et 312,6 M sUSDS, soit environ 850 et 350 M$ au taux de 1,1186 USDS par sUSDS (tx du 07/12)
- Relu le 22/12 au soir : offre USDS sur Ethereum 4,494 Md ; portefeuilles 851,7 M et 350,3 M USDS (convertToAssets), soit 26,7 %. Contrat 0x1601…347e = ALM_PROXY de Spark (registre officiel spark-address-registry).
- PAS LU : identité des deux portefeuilles (adresses sans code). N'attribuer à personne sans source.

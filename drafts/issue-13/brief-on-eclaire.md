# Brief — ON ÉCLAIRE n° 13 : l'Aave App (validé par Marc le 2026-11-30)

**Objectif** : le lecteur comprend ce qu'il achète en déposant dans l'Aave App : d'où vient vraiment le
rendement, pourquoi le taux affiché est fixe alors que les taux d'Aave sont variables, ce que couvre la
protection, et comment alimenter l'appli depuis la France.

**Thèse** : l'appli vend un livret, mais c'est un vault DeFi dont le taux fixe tient grâce à des subventions
temporaires ; le rendement vient presque entièrement de sGHO, pas « des emprunteurs d'Aave » en direct.

**Dehors** : carte bancaire et change (pas lancés), détail technique (ponts, IOU, Arbitrum), avis sur le token AAVE.

**Encadré pratique demandé par Marc** : « deux façons d'alimenter l'appli » (crypto / virement bancaire avec KYC).

## Faits sourcés (relevés le 2026-11-30)

Annonce (https://aave.com/blog/aave-app-launch, 25/11/2026) :
- Lancement public iOS + Android le 25/11, après un accès anticipé dans plus de 170 pays.
- « earn up to 7.25% APY on your savings, paid every second, with no lockups. T&Cs apply. »
- « Aave App supplies your deposits to lending markets on Aave, where borrowers pay interest that becomes your earnings. »
- Boosts : « Eligible users can raise their rate through limited-time promotions, such as referring friends ».
- Virement bancaire : utilisateurs éligibles aux États-Unis (hors New York), au Royaume-Uni et dans l'EEE ; aucuns frais côté appli.
- Dépôt en stablecoins : USDC, USDT, GHO depuis 8 réseaux (Ethereum, Arbitrum, Base, BNB Chain, HyperEVM, Monad, Optimism, Tron).
- Retrait à tout moment, sans blocage ni préavis ni pénalité. Inscription par e-mail ou téléphone + mot de passe, pas de phrase de récupération.
- Liste blanche d'adresses de retrait ; récupération biométrique en option. Code revu par neuf sociétés de sécurité.
- « Aave is not a bank. Funds are not insured by any government agency… Variable rates apply and are not guaranteed. Eligibility and rates vary by region. »

Proposition votée (ARFC « Aave App Launch », https://governance.aave.com/t/25307, 13/07/2026) :
- Répartition cible : 90 % sGHO sur Ethereum, 5 % aUSDC Arbitrum, 4 % aUSDT Arbitrum, 1 % GHO Arbitrum.
- « Per-user stable rate » : chaque déposant est placé dans un « yield bucket » (ex. 5 %), « rather than guaranteed by any actor ». Boosts via parrainage, dépôts automatiques.
- Tout le revenu net (écart entre le rendement des stratégies et le taux versé) va au trésor de la DAO.
- Budget de lancement : 500 000 $ (boosts de rendement + frais de rééquilibrage), environ 180 jours, ~90 jours d'incitations par vague d'utilisateurs. « Once the incentive budget is exhausted, the base rate is lowered to make the system more sustainable, or additional incentives are requested. »
- Protection : 5 M$ (Milestone 1 de « Aave Will Win ») financent la tranche de première perte d'une structure captive ; couverture par des assureurs tiers. Couvre : faille de sécurité des systèmes de l'appli (dont smart contracts), défaillance technique, impossibilité de retirer pendant plus de 30 jours consécutifs à cause de clés perdues ou inaccessibles. Conditions : solde minimum, double authentification, protections du compte activées.
- Pays de l'UE au lancement : 8, dont la France (Portugal, Espagne, Irlande, France, Italie, Allemagne…).

Mentions légales (https://aave.com/legal/app/disclosures) :
- Frais = écart de rendement (« yield spread ») versé au trésor de la DAO ; pas de frais de gestion.
- « Aave Labs does not set, pay, or guarantee any rates. Any displayed rate is indicative only… may be lower than shown, may be zero ».
- La DAO fixe la répartition, les stablecoins acceptés, les seuils, les frais et « the user-facing rate set point ».
- Alimentation : stablecoins depuis un autre wallet, OU virement bancaire « after identity verification through Push ».
- Push Virtual Assets Ireland Limited : PSAN/CASP agréé MiCA par la Banque centrale d'Irlande. L'agrément ne couvre que les services de Push, « do not extend to the Aave App, the Stable Vault ».
- Wallet intégré auto-hébergé (« self-custodial »).

Conditions générales (https://aave.com/legal/app/terms-of-service) : contrat avec Aave Interfaces Ltd ; droit des îles Caïmans, arbitrage aux îles Caïmans.

Conditions de la protection (https://aave.com/legal/app/balance-protection-program-terms) :
- « discretionary customer reimbursement program » ; « does not guarantee reimbursement in any circumstances » ; ce n'est pas une garantie des dépôts.
- Plafond par client selon un palier ; plafond annuel global du programme ; responsabilité limitée à 10 M$ par période annuelle (§ 7.7).
- Exclus : vol par compromission de ton appareil, de tes identifiants ou de tes clés ; retrait vers une adresse hors liste blanche.
- Pour réclamer : KYC complet avant le dépôt de la demande, demande dans les 90 jours, double authentification activée avant l'incident (pas plus d'une méthode par SMS).

Code du vault (https://github.com/aave-dao/stable-vault ; explication communautaire https://governance.aave.com/t/25691) :
- Le capital est toujours retirable ; les intérêts ne sont versés qu'à partir du surplus réellement encaissé.
- Retrait en deux temps sur Arbitrum (chaîne de comptabilité).
- Limite de dépôts configurée : 1 M$ par jour pour l'ensemble des déposants (config de production).

Lecture on-chain (2026-11-30, RPC publics, Allocator 0x12cecfc7ca3be747553590b12b0315ea3b4e8b92 sur Ethereum et Arbitrum) :
- ~70,8 M$ au total. 63,07 M GHO en sGHO sur Ethereum (89,1 %). Sur Arbitrum, non placés : 3,81 M USDC (5,4 %), 3,13 M USDT (4,4 %), 0,78 M GHO (1,1 %). 0 aUSDC / aUSDT.
- Donc : presque rien n'est prêté directement aux emprunteurs USDC/USDT d'Aave ; 89 % passent par sGHO, ~11 % dorment en réserve de retrait.

Taux (DeFiLlama yields, 2026-11-30) :
- sGHO (Ethereum) : 4,5 % (moyenne 30 j : 4,5 %).
- USDC Aave V3 Ethereum : 3,01 % (30 j : 3,8 %) ; USDT : 3,0 %.
- Rendement brut du vault ≈ 0,891 × 4,5 % ≈ 4,0 % (le reste ne rapporte rien). Calcul maison, ordre de grandeur.

## À clarifier par le rédacteur / defi-expert
- D'où vient le taux de sGHO (fixé par la DAO, payé par les intérêts des emprunteurs de GHO / le trésor) : à sourcer (doc Aave GHO / sGHO), ne pas affirmer sans source.
- Ne pas écrire « sans KYC » : écrire « les documents ne demandent une vérification d'identité que pour le virement bancaire ».

## Origine du taux de sGHO (pistes à confirmer en primaire par le defi-expert)
- Page officielle https://www.aave.com/gho : le rendement vient des intérêts des emprunteurs de GHO et du rendement des réserves en stablecoins qui adossent GHO ; la gouvernance fixe le taux.
- GHO Stewards, août 2026 (https://governance.aave.com/t/25534) : taux d'épargne sGHO de 4,25 % à 4,50 %.
- Proposition du 2 octobre 2026 (rapportée par CryptoSlate et Crypto Briefing, à retrouver sur le forum) : taux d'emprunt GHO « Core » indexé à 4,5 %, égal au taux d'épargne. Si c'est exact, l'écart emprunt/épargne est nul → la part du taux qui ne vient pas des emprunteurs viendrait des réserves ou du trésor. À vérifier avant d'écrire.

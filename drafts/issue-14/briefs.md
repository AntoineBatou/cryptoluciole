# Briefs du numéro 14 (2026-12-07, VALIDÉS par Marc le 2026-12-07 au soir)

Envoi : mardi 8 décembre au plus tard (décision de Marc). FOMC le 9, CPI le 10 : à annoncer, pas de résultat.
Règle du numéro : séparer partout CONFIRMÉ / SOUPÇONNÉ / RUMEUR. Ne jamais écrire que Bitcoin ou Ethereum est « cassé ».
Anthropic est partie prenante de l'actualité et Claude rédige : aucun mot valorisant, s'en tenir à la déclaration.

## 1. ON ÉCLAIRE : la panique crypto expliquée, et ta clé publique
Demande de Marc : d'abord un résumé « spécial panique » (ce qui se passe exactement, ce qui est en risque, pourquoi,
comment fonctionnent clé privée et clé publique, quelles blockchains sont exposées), puis « ta clé publique est-elle visible ? ».
- **Objectif** : savoir ce qui est confirmé ou non, comprendre le lien clé privée / clé publique / adresse, situer ses cryptos.
- **Thèse** : rien n'est cassé publiquement ; le risque dépend surtout d'une chose, ta clé publique est-elle déjà visible.
- **Dehors** : mathématiques des courbes, détail des plans de chaque blockchain, pronostic de prix, BN254 (faisceau).

Faits :
- 02/12 ONCD, NSA, CISA : des découvertes touchent « some cryptography currently in use », pas de menace « immediate and widespread ». LU https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities
- 05/12 OpenAI et Anthropic : faiblesses « in the underlying mathematics », « aren't an immediate threat to the public », standards post-quantiques du NIST non touchés. Aucun algorithme nommé. LU https://openai.com/index/joint-statement-recent-advances-cryptography/
- Soupçon (Filippo Valsorda) : courbes de 256 bits affaiblies, attaque sans doute classique. Contesté par Jonas Nick, Adam Back, Matt Corallo. Via Gizmodo, Help Net Security, Halborn.
- Rumeur : coût par clé de 1,5 à 15 Md$ avec puces dédiées (Charles Guillemet, Ledger, sur une attaque non confirmée). Via Gizmodo. À n'utiliser que présenté comme hypothèse.
- Ethereum : adresse = 20 derniers octets du hachage Keccak-256 de la clé publique ; la signature permet de retrouver la clé publique. LU https://ethereum.org/developers/docs/accounts/ Donc clé visible dès la première transaction envoyée.
- Bitcoin : clé cachée derrière un hachage jusqu'à la première dépense ; visible pour Taproot, P2PK et adresses réutilisées après dépense. 5,36 M BTC sur des adresses déjà dépensées (décompte d'un développeur, bloc 978 760). LU https://delvingbitcoin.org/t/3197 et /t/3255. Glassnode, périmètre plus large : 7,12 M BTC (via Halborn).
- Solana : Ed25519, l'adresse d'un wallet EST la clé publique, donc toujours visible. Halborn ; doc Solana PAS LUE (429).
- Classement d'exposition Halborn du 03/12 (conditionnel, pas une probabilité) : BN254 9/12, BLS12-381 8, Solana Ed25519 7, comptes Ethereum 6, Bitcoin 6. LU https://cdn.mainframe.halborn.com/Elliptic_Curve_Exposure_Technical_Advisory_Halborn_4661cc0faf.pdf
- Geste : pas d'adresse « post-quantique » sur Bitcoin aujourd'hui ; une adresse neuve aide jusqu'à la prochaine dépense ; arnaques à la « migration » attendues. Dire aussi que l'urgence n'est pas établie.
- Visuels : schéma clé privée → clé publique → adresse (sens unique) ; tableau par blockchain.
- Lien : numéro 13, actu Ethereum et IA (01/12).

## 2. FAISCEAU, actu 1 : Bitcoin prépare ses nouvelles signatures
- **Objectif** : savoir qui fait quoi, pour quand, et ce qui reste à décider.
- **Thèse** : écrire la signature est la partie facile ; convaincre tout le réseau, puis faire bouger les coins, est la partie longue.
- **Dehors** : comparatif technique des signatures, Musk, polémiques de personnes.
- 03/12 : neuf développeurs, propositions d'ici fin janvier 2027 (signature, intégration à Script, au moins un nouveau type de sortie), « not aware of any concrete attacks ». LU https://delvingbitcoin.org/t/3166
- 07/12 : Bitcoin Security Consortium (BlackRock, Fidelity Digital Assets, Coinbase, Strategy, ARK, Anchorage, Block, Blockstream, Galaxy) : financer, relire, tester. Via The Block ; post X PAS LU.
- Question ouverte : les coins qui ne bougeront jamais. Saylor refuse tout gel (The Block). BIP-361 à lire avant rédaction.

## 3. FAISCEAU, actu 2 : Tornado Cash et la preuve falsifiable (mix B + D)
- **Objectif** : comprendre ce qu'est une preuve ZK, pourquoi BN254 compte, et pourquoi Tornado Cash ne peut pas se réparer.
- **Thèse** : un contrat que personne ne peut modifier protège de la censure, mais le condamne si sa cryptographie vieillit.
- **Dehors** : procès et sanctions, détail de Groth16, liste complète des rollups.
- 06/12 Ethereum Foundation : BN254 à traiter comme non sûre, « including against classical, non-quantum attackers » ; retrait calme « in the coming weeks » ; L1 et wallets ordinaires non touchés. LU https://blog.ethereum.org/2026/12/06/bn254-security-warning
- Mécanisme : note secrète, dépôt, preuve de connaître un secret sans dire lequel. Une fausse preuve = retirer sans avoir déposé (vol), pas lever l'anonymat. tornado-core README + Halborn (secret du setup → preuves illimitées).
- Immuable : « immutably hardcoded » (Justin Drake, via The Block).
- On-chain 07/12 au soir, 4 pools ETH : 646,4 + 4 102 + 21 330 + 256 600 = 282 678 ETH (cast balance, LU), contre 306 483 le 06/12 à midi HE (The Block).
- Comparaison : RAILGUN peut se mettre à jour par vote (7 jours, The Block) ; Aztec ajoute un second contrôle ; Base dit avoir plusieurs systèmes de preuve (X, à recouper).
- Nuance : aucune attaque publiée ; Guillemet conteste l'estimation de 78 bits.

## 4. SOUS LA LOUPE : Chainlink SVR
- **Objectif** : comprendre qui gagne de l'argent quand un emprunteur est liquidé, et comment SVR en rend une partie au protocole.
- **Thèse** : SVR ne protège pas l'emprunteur ; il reprend aux bots une part du bonus pour la donner à Aave et Chainlink.
- **Dehors** : Flashbots et Atlas en détail, avis sur LINK.
- Mécanisme (deux routes, enchère, repli sur le flux standard). LU https://docs.chain.link/data-feeds/svr-feeds
- Délai de repli proposé au lancement : 5 blocs (ARFC du 04/03/2025). LU https://governance.aave.com/t/21247 ; valeur actuelle à vérifier.
- Nuit du 4 au 5/12 (12 h) : 399,1 M$ de dette remboursée ; bonus payés par les emprunteurs 21,9 M$ ; SVR récupère 3,99 M$, dont 65 % pour Aave (≈ 2,6 M$) ; 119 M$ liquidés hors enchère. LU https://governance.aave.com/t/26674
- Pas de rendement pour le lecteur : adapter la rubrique. Risques : retard de prix, dépendance à Chainlink.

## 5. ÇA BRILLE : Hyperliquid
- 32,77 M$ de revenus du 30/11 au 06/12, meilleure semaine de la série DeFiLlama, devant 30,2 M$ (semaine du 18/08/2025) ; 17,83 M$ la semaine d'avant (+84 %). Recalculé via api.llama.fi.
- L'Assistance Fund convertit des frais en HYPE, puis les brûle. LU https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees
- Idée : une plateforme d'échange gagne sur l'agitation, pas sur la hausse.

## 6. LES REPÈRES
Krach (BTC 59 552 $ le 01/12 → 46 403 $ le 07/12, 0 h UTC, DeFiLlama), ETF −1,8 Md$ (The Block), emploi −6 000 et chômage 4,0 % (BLS), FOMC 8-9/12, CPI 10/12. FedWatch à lire.

## Complément du 07/12 au soir (sources ouvertes après validation)
### ON ÉCLAIRE
- Justin Drake (chercheur, Ethereum Foundation), 03/12, post X LU https://x.com/drakefjustin/status/2128545577956782355 : « If you hold less than $10M in assets, no action is currently required. Sit tight, and do not fall for scams. » Il AFFIRME qu'une IA a trouvé une meilleure attaque classique sur le logarithme discret des courbes elliptiques, sans publication ; il qualifie lui-même de « speculative best guesses » ses estimations de vitesse (~85 bits pour secp256k1). Formule utile : casser une clé passerait de « physically impossible » à « extremely economically costly » : les plus grosses cibles d'abord. À classer en SOUPÇONNÉ, pas en confirmé.
- Bitcoin Security Consortium, 03/12, LU https://x.com/BTCconsortium/status/2128559616460194182 : « No public result demonstrates a practical attack on secp256k1 » ; aucune courbe, aucun algorithme ni taille de clé identifiés publiquement.
- Halborn : chez Bitcoin, une adresse courante jamais dépensée est classée LOW ; comptes passkey (courbe P-256) 7/12, au-dessus des comptes Ethereum classiques (6/12). Lien possible avec notre numéro 10 (wallets à connexion Google / Apple) : une phrase au plus, sans confondre passkey et connexion sociale.
- Halborn : sur Solana, « Every address is its raw Ed25519 public key, exposed from creation ». Solana vise la protection des actifs au 31/03/2027 (Halborn, Decrypt). Doc Solana toujours PAS LUE (429).
- Limite du geste « adresse neuve » : sur Ethereum, la clé est visible dès la première transaction envoyée, donc une adresse neuve n'aide que si elle ne fait que recevoir.
- Image prévue : `[image | drafts/issue-14/captures/cles.png | …]` (schéma clé privée → clé publique → adresse, flèche retour barrée).
### FAISCEAU 1 (Bitcoin)
- Consortium, 07/12, post LU https://x.com/BTCconsortium/status/2129956288943505855 ; créé en juillet 2026, 15 M$ promis sur trois ans (post du 23/07, LU).
- BIP-360 (brouillon) : nouveau type de sortie qui cache la clé, SANS signature post-quantique. LU https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki
- BIP-361 (brouillon, Jameson Lopp et autres) : phase A, interdire les envois vers les anciennes adresses ; phase B, cinq ans après l'activation, restreindre les dépenses avec les anciennes signatures, avec une procédure de secours. « over 34% of all bitcoin have revealed a public key on-chain » au 01/03/2026. LU https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki
### FAISCEAU 2 (Tornado Cash)
- Drake, 06/12, post LU https://x.com/drakefjustin/status/2129579814008893844 : « material chance that draining Tornado Cash, with a single forged proof, costs far less in compute than the hundreds of millions of dollars it currently secures » ; « immutably hardcoded » ; RAILGUN ≈ 100 M$, gouvernance de 7 jours ; « Many rollups use BN254 proofs, but I found none that relies solely on the curve for security ».
- RAILGUN attend une preuve qu'une attaque est faisable (TokenPost, 06/12, LU). Base : « runs more than one proof system », aucune action requise (post LU https://x.com/base/status/2129651698176016753).
### LOUPE (SVR)
- On-chain 07/12 : la source de prix ETH/USD d'Aave V3 Core (oracle 0x54586bE62E3c3580375aE3723C145253060Ca0C2) pointe vers un agrégateur `DualAggregator 1.0.0` (0x7c7FdFCa295a787ded12Bb5c1A49A8D2cC20E3F8) : l'architecture à deux routes est bien en service. Délai de repli actuel : PAS LU.
- Liquidateurs : environ deux tiers du bonus conservés après enchères ; le reste se partage entre frais du protocole (3,7 M$) et SVR. LlamaRisk.
- Attention : 65 % est la part d'Aave dans la valeur récupérée selon LlamaRisk au 05/12.
### ÇA BRILLE
- Image prévue : `[image | drafts/issue-14/captures/hyperliquid.png | …]` (revenus hebdomadaires, six dernières semaines : 16,9 ; 15,9 ; 19,5 ; 20,3 ; 17,8 ; 32,8 M$).

# 🔦 ON ÉCLAIRE — numéro 13

> ✍️ Brouillon du Rédacteur (v1.3, 30/11, après defi-expert et les boucles 1 et 2 du vérificateur). Notation des blocs : `[p]` paragraphe · `[st]` amorce dorée « ⬡ … » · `[def | slug]` encadré de définition · `[liste]` puces · `[tableau | compare]` tableau comparatif · `[note]` méthode en petit · `[avis]` encadré vert « 💡 Notre avis » · `[source]` · `[À VÉRIFIER]` chiffre ou affirmation à confirmer.
>
> **Objectif** (brief validé par Marc le 30/11) : le lecteur comprend ce qu'il achète en déposant dans l'Aave App : d'où vient vraiment le rendement, pourquoi le taux affiché est fixe alors que les taux d'Aave sont variables, ce que couvre la protection, et comment alimenter l'appli depuis la France.
> **Thèse** : l'appli vend un livret, mais c'est un vault DeFi dont le taux fixe tient grâce à des subventions temporaires ; le rendement vient presque entièrement de sGHO (89 % du vault au 30/11), pas « des emprunteurs d'Aave » en direct.
> **Ce qui reste dehors** : carte bancaire et change (pas lancés), ponts et retrait en deux temps sur Arbitrum, limite de dépôts de 1 M$ par jour, les neuf audits, la récupération biométrique, le partage du revenu avec la DAO au-delà d'une ligne, tout avis sur le jeton AAVE.

**Titre proposé :** L'Aave App : d'où vient le taux affiché

---

[p]
Le 25 novembre, Aave a lancé son application mobile, sur iOS et Android. Tu t'inscris avec un e-mail ou un numéro de téléphone et un mot de passe, sans *seed phrase*, tu déposes des stablecoins et l'appli affiche **« jusqu'à 7,25 % » par an**, versés à la seconde. L'annonce promet des retraits à tout moment et sans frais. Le vocabulaire est celui d'un livret d'épargne.

[p]
Derrière l'écran, l'appli assemble deux briques :

[liste]
- **un wallet auto-hébergé**, créé pour toi à l'inscription : toi seul peux autoriser les transactions qui en sortent ;
- **un *vault***, dans lequel tes stablecoins sont déposés automatiquement, et qui les place pour toi.

[def | `vault`] **Vault**
Un ensemble de smart contracts qui reçoit les dépôts de nombreux utilisateurs et les place selon des règles écrites à l'avance. Chaque déposant détient une part du vault ; le rendement des placements fait monter la valeur de ces parts. Celui de l'Aave App, le *Stable Vault*, est construit par Aave Labs, la société qui développe l'appli, et suit les paramètres fixés par la DAO d'Aave : taux versés aux déposants, répartition des placements. Tout le revenu net, c'est-à-dire l'écart entre ce que rapportent les placements et ce que l'appli verse, va au trésor de la DAO.

[st] **⬡ D'où vient le rendement.**

[p]
L'annonce de lancement le dit ainsi : l'appli place tes dépôts « sur les marchés de prêt d'Aave, où des emprunteurs paient des intérêts qui deviennent tes gains ». La chaîne montre autre chose :

[tableau | compare]
| | Ce que dit l'annonce | Ce que montre la chaîne (au 30/11) |
|---|---|---|
| Où va ton argent | Prêté aux emprunteurs d'Aave | • **89 %** en sGHO • **11 %** non placés, en réserve pour les retraits • **0 %** prêté directement en USDC ou USDT |
| Ce que rapportent les placements | — | **≈ 4 % par an** (89 % × 4,5 %) |

[note]
Comptes du vault lus sur Ethereum et Arbitrum le 30/11 (70,4 M$ dus aux déposants). Taux de sGHO : contrat sGHO et DeFiLlama, au 30/11.

[p]
Cette répartition est celle de la proposition de lancement publiée au forum d'Aave en juillet : **90 % en sGHO**, le reste en prêts d'USDC et d'USDT sur Aave. Au 30/11, ces prêts rapportaient environ 3 %, contre 4,5 % pour sGHO. Les 11 % non placés, eux, ne rapportent rien : ils servent à payer les retraits tout de suite.

[def | `sgho`] **GHO et sGHO**
GHO est le stablecoin d'Aave : il est créé quand un utilisateur l'emprunte sur Aave contre une garantie. sGHO, c'est du GHO déposé dans le module d'épargne d'Aave. Son taux, **4,5 % au 30/11**, est fixé par la gouvernance d'Aave et payé par la DAO, qui le finance avec les intérêts des emprunteurs de GHO et le rendement de ses réserves.

[p]
Les emprunteurs de GHO ne paient qu'une partie de ce taux. Au 30/11, sur le principal marché d'emprunt de GHO :

[liste]
- **les emprunteurs** (environ 95 M$ de dette à 4,5 %) versaient **≈ 4,3 M$ par an** ;
- **sGHO** (environ 198 M$ déposés à 4,5 %) coûtait **≈ 8,9 M$ par an**.

[p]
Le reste vient des autres marchés de GHO, des réserves et du trésor de la DAO. **Ton rendement vient donc presque entièrement du taux de sGHO, que la DAO fixe et paie elle-même : environ 4 % brut une fois la réserve de retrait comptée.**

[st] **⬡ Pourquoi le taux affiché ne bouge pas.**

[p]
Sur Aave, les taux sont variables : ils montent et descendent avec la demande d'emprunt. L'appli, elle, affiche un taux stable. D'après la proposition de lancement, chaque déposant reçoit un taux attribué à l'avance (un *yield bucket*, un groupe de déposants rémunérés au même taux), fixé du côté de la DAO ; personne ne le garantit. L'appli ne fait que l'afficher.

[p]
Deux choses font varier le taux attribué à chaque déposant :

[liste]
- **l'ancienneté** : d'après la proposition, les premiers inscrits gardent un taux de base plus élevé pendant la période d'incitation ;
- **les bonus**, limités dans le temps : parrainer un ami, programmer des dépôts automatiques.

[p]
Sur la chaîne, on peut lire combien de dépôts sont rémunérés à chaque taux :

[image | drafts/issue-13/captures/cases-de-taux.png | Dépôts du vault de l'Aave App selon le taux attribué, au 30/11. La ligne marque les ≈ 4 % que rapportent les placements : tous les dépôts sont rémunérés au-dessus.]

[p]
Au 30 novembre, le taux le plus courant est **6,25 %** (28 % des dépôts), et aucun dépôt n'est sous **4,50 %**.

[p]
Même le taux le plus bas dépasse ce que rapportent les placements (≈ 4 %) : ce n'est pas seulement le bonus, **c'est le taux de base lui-même qui est subventionné**.

[p]
L'écart est payé par un **budget de lancement de 500 000 $** prévu par la proposition, pour environ 180 jours ; le même budget paie les frais de rééquilibrage du vault. La DAO dépense ce budget pour tenter d'attirer des dépôts et de faire grossir GHO, en pariant sur l'écart qu'elle encaissera une fois les taux redescendus.

[p]
Avec **10 000 $** déposés au taux le plus courant, sur un an :

[liste]
- **ce que rapportent les placements** : environ **400 $** (10 000 × 4 %) ;
- **ce que tu touches** : **625 $** (10 000 × 6,25 %) ;
- **l'écart** : **225 $**, payés par le budget de lancement, pas par les emprunteurs.

[p]
Sur tout le vault, le 30/11, les intérêts promis (≈ 3,97 M$ par an) dépassaient ceux encaissés (≈ 2,84 M$) d'environ **1,1 M$ par an, soit environ 3 100 $ par jour**. **Le budget entier couvrirait au mieux 160 jours de ce déficit** ; il paie aussi le rééquilibrage, donc ce sera moins.

[p]
La proposition prévoit la suite : « une fois le budget d'incitation épuisé, le taux de base est abaissé pour rendre le système plus durable, ou de nouvelles incitations sont demandées ». Ce qui baisse alors, c'est le taux attribué aux déposants, pas leur capital. Les mentions légales le disent aussi : le taux affiché est « indicatif », il « peut être inférieur à ce qui est affiché » et « peut être nul ».

[st] **⬡ Ce qui protège ton argent, et ce qui ne le protège pas.**

[p]
Le code du vault sépare ton capital et tes intérêts. Ton capital est toujours réclamable. Tes intérêts, eux, ne sont versés qu'à partir du surplus que le vault a réellement encaissé, un surplus commun à tous les déposants. Par exemple :

[liste]
- **le vault détient 300 000 $ de plus que le capital qu'il doit** : c'est le surplus disponible pour payer les intérêts ;
- **les soldes affichés des déposants**, qui montent chaque seconde, totalisent 400 000 $ d'intérêts ;
- **les premiers à retirer leurs intérêts sont payés** jusqu'à épuisement des 300 000 $ ; au-delà, une demande de retrait d'intérêts est refusée tant que le surplus ne s'est pas reconstitué ;
- **ton capital, lui, sort toujours** : 10 000 $ déposés, 10 000 $ réclamables.

[p]
**Ton solde affiché n'est donc retirable en entier que si le vault a encaissé assez : seul ton capital l'est toujours.** Et ce capital réclamable reste une créance sur ce que détient le vault, pas une garantie de valeur : si GHO perdait de sa valeur, les 89 % placés en sGHO vaudraient moins. GHO a été sous 0,999 $ en août et en septembre, d'après les rapports publiés au forum d'Aave.

[p]
Reste la « protection du solde » que l'appli met en avant. Elle repose sur 5 M$ engagés au lancement, qui absorbent les premières pertes, et sur des assureurs au-dessus. Ses conditions la décrivent comme un programme de remboursement **« discrétionnaire »**, qui « ne garantit un remboursement en aucune circonstance ».

[liste]
- **Ce qu'elle couvre** : une faille de sécurité dans les systèmes exploités par la société de l'appli et dans Aave V3 et V4 ; une défaillance technique ; un retrait impossible pendant plus de 30 jours d'affilée parce que des clés nécessaires pour le signer sont perdues ou inaccessibles. D'après notre lecture des conditions, un piratage du vault ou de sGHO, des contrats gérés par la DAO, n'est pas clairement couvert.
- **Ce qu'elle exclut** : le vol après compromission de ton téléphone, de tes identifiants ou de tes clés ; un retrait vers une adresse hors de ta liste blanche (les adresses de retrait que tu as autorisées) ; toute baisse de valeur d'un stablecoin, **GHO compris**.
- **Pour être remboursé**, une vérification d'identité (KYC) est obligatoire.

[tableau | compare]
| | Livret bancaire | Aave App |
|---|---|---|
| Garantie des dépôts | FGDR : jusqu'à 100 000 € par déposant et par banque | Aucune ; une protection discrétionnaire, sans remboursement garanti |
| Qui fixe le taux | La banque, ou l'État pour le livret A | La DAO d'Aave |
| Qui supervise | L'ACPR, le superviseur bancaire français | • Personne pour l'appli et le vault • La Banque centrale d'Irlande pour le seul virement bancaire (Push) |
| Contrat et droit applicable | Droit français | Aave Interfaces Ltd, droit des îles Caïmans, arbitrage aux îles Caïmans |

[note]
FGDR : fgdr.fr. Aave App : conditions générales, mentions légales et conditions de la protection, au 30/11. Les mentions légales précisent que l'agrément de Push ne s'étend ni à l'appli ni au vault.

[st] **⬡ En pratique : deux façons d'alimenter l'appli.**

[liste]
- **Des stablecoins depuis un autre wallet** : de l'USDC, de l'USDT ou du GHO, envoyés depuis l'un des 8 réseaux acceptés (Ethereum, Arbitrum, Base, BNB Chain, HyperEVM, Monad, Optimism, Tron) vers l'adresse que donne l'appli. Il faut choisir le bon réseau : un envoi sur un réseau non pris en charge peut être perdu.
- **Un virement bancaire**, via Push by Aave Labs, le service de paiement d'Aave Labs. En Europe, la société qui le fournit, Push Virtual Assets Ireland Limited, est agréée par la Banque centrale d'Irlande comme prestataire de services sur crypto-actifs sous MiCA. Il passe par une vérification d'identité, et l'appli ne prend pas de frais. La France figurait parmi les premiers pays ouverts.

[p]
Pour déposer, seul le virement bancaire demande une vérification d'identité. Les retraits suivent le chemin inverse, vers une adresse de ta liste blanche ou vers ton compte bancaire.

[avis]
💡 **Notre avis** : déposer dans l'Aave App, c'est acheter un taux de lancement sur GHO, dont près d'un tiers vient du budget de lancement de la DAO. La vraie question est le taux après la subvention : la DAO garde l'écart entre ce que rapportent les placements et ce qu'elle verse, donc ce taux devrait passer sous les 4 % de sGHO.

[source]
Annonce de lancement (aave.com/blog/aave-app-launch, 25/11) · Proposition « Aave App Launch » (governance.aave.com/t/25307, 13/07) · GHO Stewards (governance.aave.com/t/25534, 27/08, et t/25754, 02/10) · Mentions légales, conditions générales et conditions de la protection (aave.com/legal/app) · Code du vault (github.com/aave-dao/stable-vault) · FGDR (fgdr.fr) · Comptes du vault et de sGHO lus on-chain, taux DeFiLlama, au 30/11.

## Notes du Rédacteur

### v1.3 (30/11) : boucle 2 du vérificateur appliquée
Six correctifs locaux : avis (« près d'un tiers vient du budget de lancement », fin coupée) ; durée du budget au mieux 160 jours (la mention des dépenses depuis l'accès anticipé de juillet vient de l'arbitrage de la session principale : non sourcée par moi, à confirmer) ; solde retirable en entier seulement si le vault a encaissé assez ; ligne « En cas de piratage » retirée, puces des taux réduites à une phrase, phrase « nouvel inscrit » et « 90 jours par vague » coupées ; taux attribué « personne ne le garantit » ; Aave V3 et V4, « 400 000 $ », gras limité, Push Virtual Assets Ireland Limited nommée.

### v1.2 (30/11) : boucle 1 du vérificateur appliquée
1. Partie rendement réordonnée : annonce → tableau à 2 lignes → pourquoi sGHO (90 %, 3 % contre 4,5 %, 11 % de réserve) → encadré sGHO → qui paie (2 puces) → conclusion en gras d'une seule phrase. La ligne « taux versé » est sortie du tableau.
2. Acteurs et flux posés dans l'encadré vault (Aave Labs, DAO, revenu net au trésor) ; motif de la subvention : « pour tenter d'attirer des dépôts et de faire grossir GHO » (t/25307).
3. Avant les chiffres : ancienneté + bonus ; « au moins 4,50 % pour tous les dépôts en place au 30 novembre » ; « on ne peut pas lire sur la chaîne le taux qu'obtient un nouvel inscrit sans bonus ». Case à 0 % non citée.
4. 160 jours au conditionnel, « ce qui correspond à la durée prévue » retiré. **Écart avec l'arbitrage** : j'ai écrit « il paie aussi les frais de rééquilibrage », pas « les bonus et le rééquilibrage ». Le déficit de 1,1 M$ est calculé sur tous les taux promis, bonus compris : dire que le budget paie *aussi* les bonus compterait deux fois. À confirmer par la session principale.
5. Bonus présentés (puces « ancienneté / bonus ») avant toute mention.
6. Mini-exemple des intérêts (surplus 300 000 $, soldes 400 000 $, refus, capital qui sort) + conséquence en gras.
7. Code, protection et régulation fusionnés ; tableau « Livret bancaire / Aave App » (5 lignes) ; conditions réduites à « KYC obligatoire pour être remboursé » ; l'ancienne partie « Qui encadre quoi » est absorbée (tableau + note).
8. `[image | drafts/issue-13/captures/cases-de-taux.png | …]` placé avant les 3 puces de chiffres (réduites à 3).
9. Emprunteurs GHO en 2 puces.
10. GHO sous 0,999 $ déplacé dans le corps (« a été sous ») ; avis réécrit : taux de lancement sur GHO, la vraie question = le taux après subvention.
11. « stablecoins » ; « Nous avons lu… » coupé (remplacé par « La chaîne montre autre chose : ») ; un seul gras d'une phrase en conclusion de rendement ; *yield bucket* glosé une fois, « case » supprimé du texte ; « un tiers de sGHO » coupé ; Push by Aave Labs ; « parmi les premiers pays ouverts ».

### Chiffres et affirmations à faire contrôler
- Colonne « Livret bancaire » : FGDR 100 000 € (fgdr.fr, donné par la session principale) ; « la banque, ou l'État pour le livret A », « l'ACPR » et « ton solde reste une dette de la banque envers toi » sont des faits de culture financière que je n'ai pas relus en source : à passer au fact-checker.
- Avis : « un bon tiers offert par la DAO » = (5,6 − 4) / 5,6 ≈ 29 % en moyenne, 36 % au taux courant (2,25 / 6,25). « Un bon tiers » est juste au taux courant, un peu fort en moyenne : alternative « près d'un tiers ».
- Avis : « il devrait passer sous les 4 % » est notre déduction (la DAO garde l'écart, mentions légales et t/25307) ; formulée au conditionnel.
- Exemple des intérêts : chiffres fictifs ronds (le surplus réel lu le 30/11 était de 350 259 $).
- Volatils à relire le jour de l'envoi : 4,5 % sGHO, 3,01 % USDC, taux attribués et moyenne, déficit, 70,4 M$.

### Passages que Marc couperait le plus probablement
1. **La 3e puce « en cas de piratage » du tableau livret / Aave App** : elle redit en partie la liste de la protection juste au-dessus. Gardée parce que le tableau doit se lire seul ; à défaut, couper la liste « ce qu'elle couvre / exclut » et ne garder que le tableau.
2. **Le paragraphe 3 % contre 4,5 %** : gardé, il répond à « pourquoi pas les prêts d'USDC ? ».
3. **La phrase « GHO a été sous 0,999 $ »** : un écart minime ; gardée parce qu'elle montre que le risque GHO s'est déjà matérialisé, même modestement.

### Termes glossaire
| Terme | Slug | Forme | Statut |
|---|---|---|---|
| Vault | `vault` | encadré | NOUVEAU |
| GHO et sGHO | `sgho` | encadré | NOUVEAU |
| KYC | `kyc` | glose en ligne | EXISTANT (numéro 9) |
| MiCA | `mica` | mention | EXISTANT (numéro 4) |
| Yield bucket | — | glose en ligne | à décider |

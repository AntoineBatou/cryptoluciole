# 🔦 ON ÉCLAIRE — numéro 14

> ✍️ Brouillon du Rédacteur (v1, 07/12). Notation des blocs : `[p]` paragraphe · `[st]` amorce dorée « ⬡ … » · `[def | slug]` encadré de définition · `[liste]` puces · `[tableau]` tableau · `[image | chemin | légende]` · `[avis]` encadré vert « 💡 Notre avis » · `[source]` · `[À VÉRIFIER]` affirmation à confirmer.
>
> **Objectif** (brief validé par Marc le 07/12) : savoir ce qui est confirmé ou non, comprendre le lien clé privée / clé publique / adresse, situer ses cryptos.
> **Thèse** : rien n'est cassé publiquement ; le risque dépend surtout d'une chose, ta clé publique est-elle déjà visible.
> **Ce qui reste dehors** : mathématiques des courbes, détail des plans de chaque blockchain, pronostic de prix, BN254 et Tornado Cash (faisceau), scores de Halborn, comptes à passkey, 7,12 M BTC de Glassnode (autre périmètre).

**Titre proposé :** Panique sur la cryptographie : tes cryptos sont-elles en danger ?

---

[p]
**À ce jour, aucun résultat public ne montre qu'on peut voler des cryptos en cassant la clé d'un wallet**, que ce soit sur Bitcoin, Ethereum ou Solana. Si tes fonds sont dans un wallet ordinaire, rien n'impose d'agir dans l'urgence (les dépôts dans Tornado Cash sont un cas à part, traité plus bas). Mais l'inquiétude a une base réelle : des faiblesses ont été trouvées dans une partie de la cryptographie actuelle, et on ne sait pas encore jusqu'où elles vont.

[st] **⬡ Que s'est-il passé ?**

[p]
Le 2 décembre, trois organismes américains chargés de la cybersécurité, dont la NSA, ont annoncé que des entreprises d'IA leur avaient signalé des découvertes touchant « une partie de la cryptographie utilisée aujourd'hui ». Le 5, OpenAI et Anthropic ont confirmé en être à l'origine. Aucun des deux communiqués ne dit quel algorithme est touché. Les spécialistes cherchent donc des indices. L'un d'eux vient de la NSA : parmi les algorithmes qu'elle demande de recenser figurent des courbes elliptiques, la famille de calculs qui protège aussi les clés des wallets. C'est un indice, pas une preuve. Voici le tri au 7 décembre :

[tableau]
| | Ce qui se dit | Qui le dit |
|---|---|---|
| Confirmé | • Des faiblesses existent, dans les mathématiques elles-mêmes • Elles ne sont pas une menace immédiate pour le public • Les nouveaux standards américains dits « post-quantiques », conçus pour résister aussi à un ordinateur quantique, ne sont pas touchés | OpenAI et Anthropic. Les agences américaines écartent, elles, une menace « immédiate et généralisée » |
| Soupçonné | • Des courbes elliptiques de 256 bits, la taille utilisée par les wallets, seraient plus faibles que prévu • L'attaque serait classique, pas quantique | Le cryptographe Filippo Valsorda et Justin Drake, chercheur à l'Ethereum Foundation. Des développeurs de Bitcoin contestent cette lecture |
| Hypothèse | Casser une seule clé coûterait de 1,5 à 15 milliards de dollars, avec des puces dédiées | Charles Guillemet, de Ledger, à partir d'une rumeur que personne n'a confirmée |

[p]
Une attaque **classique** tourne sur des ordinateurs ou des puces comme on sait déjà en fabriquer ; une attaque **quantique** demande une machine assez puissante qui n'existe pas encore. C'est pour cela que le soupçon inquiète. L'Ethereum Foundation se préparait déjà à ce scénario : on l'expliquait dans [notre numéro 13](https://www.cryptoluciole.com/numeros/13).

[st] **⬡ Clé privée, clé publique, adresse : qui protège quoi ?**

[p]
Un wallet repose sur trois éléments, calculés l'un à partir de l'autre :

[liste]
- **la clé privée** : un très grand nombre, secret, que ta *seed phrase* permet de retrouver. Elle signe tes transactions : celui qui la connaît peut tout envoyer à ta place ;
- **la clé publique** : elle est calculée à partir de la clé privée. Elle permet au réseau de vérifier que ta signature est valable, sans jamais voir ta clé privée ;
- **l'adresse** : celle que tu donnes pour recevoir des fonds. Pour Ethereum et la plupart des adresses Bitcoin, elle est obtenue par hachage de la clé publique : une empreinte à partir de laquelle on ne sait pas retrouver l'original.

[image | drafts/issue-14/captures/cles.png | De la clé privée à l'adresse, le calcul ne se fait que dans un sens. Les soupçons portent sur le retour de la clé publique vers la clé privée.]

[def | `courbe-elliptique`] **Courbe elliptique**
L'outil mathématique qui relie la clé privée à la clé publique. Dans un sens, le calcul est immédiat ; dans l'autre, il est hors de portée avec les méthodes connues publiquement. Bitcoin et Ethereum utilisent la même courbe, secp256k1 ; Solana en utilise une autre, avec les signatures Ed25519.

[p]
Prenons un envoi de 1 ETH. Ton wallet signe la transaction avec ta clé privée, sans la montrer. Pour vérifier la signature, le réseau a besoin de ta clé publique : sur Bitcoin, elle est révélée au moment de la dépense ; sur Ethereum, elle se retrouve à partir de la signature. **C'est pour cela qu'une clé publique cachée derrière une adresse devient visible quand tu dépenses.**

[p]
Pour vider ton wallet sans te voler ta *seed phrase*, un attaquant devrait donc réussir trois étapes :

[liste]
- **1. Obtenir ta clé publique.** Si elle est inscrite sur la blockchain, il lui suffit de la copier. S'il ne voit qu'une adresse issue du hachage, il est bloqué : les soupçons portent sur les courbes, pas sur le hachage.
- **2. Remonter de la clé publique à la clé privée.** C'est l'étape que personne n'a montrée publiquement.
- **3. Signer une transaction à ta place.** Le réseau l'accepterait, car la signature serait valable. Un *hardware wallet* n'y changerait rien : il empêche de voler ta clé privée, pas de la recalculer.

[p]
Tu n'as aucune prise sur l'étape 2. La première, elle, dépend de ta blockchain et de l'usage que tu fais de ton adresse. **La question à te poser est donc : ma clé publique est-elle déjà visible ?**

[st] **⬡ Quelles blockchains sont exposées ?**

[tableau]
| Blockchain | Quand ta clé publique devient visible | Ce qui est prévu |
|---|---|---|
| Bitcoin | • Adresse courante : à ta première dépense • Adresse Taproot (elle commence par bc1p) : toujours, l'adresse contient la clé | Des propositions de nouvelles signatures d'ici fin janvier 2027 ; rien n'est encore adopté |
| Ethereum et blockchains EVM | • Transaction : visible par tous dès la première • Message signé sur un site : ce site peut la retrouver | Pour Ethereum, sécurité post-quantique visée avant fin 2027, contre 2029 dans notre numéro 13 ; c'est un objectif, pas une date fixée |
| Solana | Toujours : l'adresse d'un wallet est sa clé publique | Des clés de secours post-quantiques, que chacun pourra ajouter à son compte, visées pour le 31 mars 2027 |

[p]
Si tu utilises Solana, ou si tu as déjà envoyé une transaction sur Ethereum, ta clé publique est donc déjà visible. C'est le fonctionnement normal : elle a été conçue pour pouvoir être montrée. **Une clé publique visible n'est pas une clé volée ; elle ne devient un danger que si l'étape 2 est possible.**

[p]
Le raisonnement vaut pour tous les jetons de ton adresse, USDC compris : c'est la même clé qui les protège. Si tes cryptos sont sur une plateforme d'échange, c'est elle qui détient les clés : leur protection dépend d'elle, pas de ton wallet.

[p]
Bitcoin cache mieux les clés, mais seulement tant qu'une adresse courante n'a pas servi à dépenser. Or, d'après le décompte d'un développeur, **environ 5 millions de BTC** se trouvent sur des adresses qui ont déjà servi, soit près d'un quart des 21 millions qui existeront. Leur clé publique est donc visible.

[p]
Les soupçons ne sont pas aussi précis pour toutes les blockchains. Filippo Valsorda vise les courbes de 256 bits en général : il nomme Ed25519, utilisée par Solana, mais pas secp256k1, celle de Bitcoin et d'Ethereum. Justin Drake pense que secp256k1 est affaiblie aussi, tout en qualifiant ses estimations de spéculatives. **Solana est donc la plus directement concernée par ces soupçons : sa courbe est nommée et ses clés sont toujours visibles.** Cela ne prouve pas qu'une attaque existe.

[st] **⬡ Que peux-tu faire ?**

[p]
Le 3 décembre, Justin Drake estimait qu'**en dessous de 10 millions de dollars, aucune action n'est nécessaire pour l'instant**. Son raisonnement : si l'attaque existe, elle coûterait très cher, et viserait d'abord les plus gros portefeuilles. C'est un avis, pas une garantie. Si tu veux quand même réduire ton exposition, tout dépend de la blockchain :

[liste]
- **Bitcoin** : si ton adresse a déjà servi à dépenser, ou si elle commence par bc1p (Taproot), tu peux envoyer tes bitcoins vers une adresse neuve, hors Taproot, créée dans ton propre wallet. Elle a sa propre clé publique, qui reste cachée jusqu'à ta prochaine dépense. Beaucoup de wallets changent déjà d'adresse à chaque dépense. Si tu as une adresse courante qui n'a jamais servi à dépenser, tu n'as rien à changer.
- **Ethereum et blockchains EVM** : une adresse neuve n'aide que si elle se contente de recevoir. Dès que tu signes avec elle, pour un swap, un envoi ou une connexion à un site, sa clé peut être retrouvée.
- **Solana** : changer d'adresse ne sert à rien, puisque l'adresse est la clé publique. Il faut attendre les clés de secours annoncées.

[p]
Cette inquiétude est aussi une occasion pour les escrocs. Deux pièges à reconnaître :

[liste]
- **le wallet, le jeton ou le service de migration « post-quantique » pour Bitcoin** : il n'existe aujourd'hui aucune adresse de ce type sur Bitcoin, donc rien vers quoi migrer ;
- **le site ou le message qui demande ta *seed phrase*** pour « vérifier » ou « protéger » ton wallet : la donner, c'est donner ta clé privée, sans que personne ait à casser quoi que ce soit.

[avis]
💡 **Notre avis** : **il n'y a pas de raison de déplacer ses cryptos dans la précipitation, mais les blockchains ont peut-être moins de temps que prévu.** Elles préparaient surtout l'arrivée de l'ordinateur quantique ; si le soupçon d'une attaque classique se confirme, elles ne pourront plus compter sur ce délai. Et une attaque d'abord réservée aux plus gros portefeuilles peut devenir moins chère avec le temps : quand ta blockchain proposera de nouvelles signatures, mieux vaudra ne pas tarder à les adopter.

[source]
CISA, NSA et ONCD (02/12) · OpenAI et Anthropic (05/12) · Filippo Valsorda · Justin Drake (Ethereum Foundation) · Bitcoin Security Consortium · Halborn · Delving Bitcoin · ethereum.org · Gizmodo

---

## Notes du Rédacteur

### À trancher ou à vérifier
- **Ethereum « avant fin 2027 » [À VÉRIFIER]** : hors brief. Lu le 07/12 sur pq.ethereum.org (« In its December 2, 2026 statement, the Ethereum Foundation said it aims to help Ethereum reach post-quantum security before the end of 2027 […] a goal, not a confirmed fork date ») et dans Decrypt (384554). Halborn écrit « mid-2028 » et notre numéro 13 disait 2029. La déclaration du 02/12 elle-même : PAS LUE.
- **bc1p = Taproot** : lu dans le tableau des types d'adresses du BIP-360 (source du brief).
- **« L'analyse de Valsorda cite la courbe de Solana »** : Halborn (source du brief) et billet lu le 07/12, words.filippo.io/nsa-advisory (« P-256 and Curve25519/X25519/Ed25519 »). secp256k1 n'y est pas nommée, mais il parle des courbes de 256 bits en général.
- **« Aucun résultat public » pour les trois blockchains** : Consortium pour secp256k1 ; Halborn pour les autres (« No public result breaks any curve in this advisory », 03/12). Ne couvre pas l'avertissement de l'EF du 06/12 sur BN254, qui ne protège pas les clés des wallets (faisceau).
- **« Aucun des deux communiqués ne dit quel algorithme »** : vrai des textes du 02/12 (CISA) et du 05/12. L'avis technique de la NSA liste, lui, des familles à inventorier (dont EdDSA et des courbes elliptiques) : c'est la base du soupçon. Laissé dehors, car hors brief.
- **Un quart** : 5,36 ÷ 21 = 25,5 % (sur le maximum, pas sur les BTC déjà émis).
- **« Peut devenir moins chère »** : notre raisonnement, proche de Valsorda (« attacks only get better »).
- **Hardware wallet** : déduction du mécanisme, sans source citée. À faire confirmer par defi-expert.
- **Solana** : doc officielle PAS LUE (429) ; adresse = clé publique et 31/03/2027 via Halborn et Decrypt.
- **1,5 à 15 Md$** : via Gizmodo, d'après le brief ; article non relu par moi.

### Passages que Marc couperait le plus probablement
1. Le paragraphe « Les courbes ne sont pas non plus soupçonnées au même degré » : second rang. Gardé parce que « quelles blockchains sont exposées ? » est sa question et que Solana est citée plus directement.
2. La phrase sur le *hardware wallet* : gardée parce que c'est le réflexe du lecteur inquiet (« j'ai un Ledger, je suis tranquille »).
3. La ligne « Rumeur » du tableau : gardée parce qu'elle est au plan validé.

### Termes glossaire
| Terme | Slug | Forme | Statut |
|---|---|---|---|
| Courbe elliptique | `courbe-elliptique` | encadré | À CRÉER |
| Clé privée | `cle-privee` | glose en ligne | EXISTANT (numéro 6) |
| Hachage | — | glose en ligne | à décider |

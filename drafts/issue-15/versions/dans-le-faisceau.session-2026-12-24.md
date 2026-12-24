# ✨ DANS LE FAISCEAU — numéro 15

> Rédigé par la session principale (v1, 24/12), sur délégation de Marc. Même notation que le numéro 14.

---

## ✦ Actu 1

> **Objectif** : savoir si tu es concerné par la faille Ledger et quoi faire. **Thèse** : la mise à jour ne suffit pas, il faut aussi déplacer les bitcoins. **Dehors** : le détail du code, la polémique sur la divulgation.

**Titre (proposition)** : ✦ Faille Ledger : la mise à jour ne suffit pas, il faut déplacer tes bitcoins Taproot

[p]
Si tu n'as jamais utilisé d'adresse Bitcoin commençant par **bc1p** (le format Taproot) sur ton Ledger, tes bitcoins ne sont pas concernés. Si une de ces adresses a signé des envois avec une ancienne version de l'application, sa clé privée peut être en danger : avec assez de signatures, qui sont publiques, un attaquant peut la retrouver. Sept autres applications Ledger sont touchées, on les liste plus bas.

[st] **1. Comment une signature peut-elle trahir une clé ?**

[p]
Pour chaque signature, le Ledger tire un nombre secret au hasard, le *nonce*. Ce nombre cache ta clé privée dans le calcul.

[def | `nonce`] **Nonce (signature)**
Un nombre secret, tiré au hasard et utilisé une seule fois, qui protège la clé privée à chaque signature. S'il est en partie prévisible, chaque signature laisse échapper un peu d'information sur la clé.

[p]
Pour les signatures Taproot, les six derniers bits de ce nombre (sur 256) étaient toujours les mêmes sur les Ledger. Une seule signature n'apprend presque rien. **Mais en réunissant assez de signatures faites depuis la même adresse, un attaquant peut calculer la clé** : environ 55, d'après Galaxy Research.

[st] **2. Qui est touché ?**

[liste]
- **Bitcoin Taproot (bc1p)**, si tu as signé avec une application Bitcoin antérieure à la version 2.6.0 (2.2.10 sur Nano S).
- **Sept autres applications** : Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi et Solar.
- **Ta phrase de récupération n'est pas touchée**, selon Ledger : ce sont les clés du compte Taproot qui sont exposées. Ethereum et Solana ne figurent pas dans sa liste.

[p]
Galaxy Research relie à la faille le vol de **5,67 BTC** (environ 275 000 $ au cours du 24 décembre) sur 25 adresses, entre le 24 novembre et le 10 décembre. Ledger a été prévenu le 10 décembre et a publié le correctif le lendemain.

[st] **3. Que faire si tu as une adresse bc1p ?**

[liste]
- **Mets à jour** l'application Bitcoin dans Ledger Wallet (et Ledger OS s'il te le demande).
- **Déplace ensuite tes bitcoins.** La mise à jour protège les prochaines signatures, pas celles qui sont déjà publiques. Ledger recommande de les envoyer vers une nouvelle phrase de 24 mots ou, au minimum, vers un autre compte ou une adresse **bc1q**.
- **Ne te contente pas de l'adresse suivante** du même compte Taproot : Ledger précise que cela ne suffit pas.
- **Si tu as des Ordinals ou des Runes**, transfère-les d'abord vers la nouvelle phrase de 24 mots, avec un wallet compatible.
- **Si tu utilises l'une des sept autres applications**, mets-la à jour, puis déplace tes fonds : Ledger publie un guide pour chacune.

[avis]
💡 **Notre avis** : **un hardware wallet garde ta clé hors ligne, mais chaque signature qu'il produit est publique pour toujours.** Une faille corrigée aujourd'hui reste donc exploitable sur les signatures d'hier : si tu es concerné, ne t'arrête pas à la mise à jour.

[source] Ledger (rapport du 15/12) · Galaxy Research, via Coin-Turk (20/12)

---

## ✦ Actu 2

> **Objectif** : comprendre ce que le Congrès interdit et ce qui reste possible. **Thèse** : la loi retire au régulateur le choix d'autoriser ces paris, mais ne vise que les plateformes enregistrées aux États-Unis. **Dehors** : le conflit sur les paris sportifs et les États.

**Titre (proposition)** : ✦ Le Congrès américain vote l'interdiction des paris sur la guerre et la mort

[p]
Le 21 décembre, la Chambre des représentants a voté le *DEATH BETS Act*, un mois après le Sénat. **Il manque encore la signature de Donald Trump**, à notre connaissance au 24 décembre.

[st] **1. Qu'est-ce qui serait interdit ?**

[p]
Une plateforme enregistrée auprès de la CFTC, le régulateur américain des produits dérivés, ne pourrait plus proposer :

[liste]
- **un pari qui mentionne expressément** la guerre, le terrorisme, un assassinat ou une opération de l'armée américaine ;
- **un pari dont l'issue dépend surtout de la mort d'une personne**, si ce lien était prévisible au moment de sa mise en ligne.

[st] **2. N'était-ce pas déjà interdit ?**

[p]
En partie. Un règlement de la CFTC écartait déjà les paris sur la guerre, le terrorisme et l'assassinat. Mais début décembre, elle a adopté une nouvelle version, qui lui permet de les examiner au cas par cas. **La loi lui retire ce choix**, et ajoute à la liste les paris sur la mort d'une personne.

[p]
Le cas qui a marqué les élus : sur Kalshi, une plateforme américaine, **54 M$** ont été échangés sur le départ d'Ali Khamenei, le Guide suprême de l'Iran. Il a été tué dans une frappe d'Israël et des États-Unis, et Kalshi a suspendu le marché. Avec la nouvelle loi, un pari de ce type resterait discutable : tout dépend de ce qu'on pouvait prévoir au moment de sa mise en ligne.

[avis]
💡 **Notre avis** : **ces paris risquent surtout de changer de plateforme.** D'après notre lecture du texte, la loi ne vise que celles qui sont enregistrées auprès de la CFTC. Un marché proposé depuis l'étranger, ou directement sur une blockchain, n'entre pas dans sa définition.

[source] Texte de la loi (S. 4035) · Mike Levin, élu à l'origine du texte · Cointelegraph · Casino.org

---

## Notes du Rédacteur

- Ledger : rapport LU le 24/12 (ledger.com/blog-os-randomness-signatures-technical-report). Nano S : application 2.2.10. 5,67 BTC × 48 400 $ = 274 000 $. Publication Galaxy d'origine PAS LUE (relais Coin-Turk du 20/12). « 55 signatures » : Galaxy, non confirmé par Ledger.
- Loi : texte S. 4035 voté par le Sénat le 19/11, LU en entier (PDF levin.house.gov). Aucune date d'entrée en vigueur dans le texte. Nouvelle règle CFTC : 4/12 (OAK / The Block), « shall not » → « may determine » (Casino.org). 54 M$ : communiqué de Mike Levin du 21/12.
- Glossaire à créer : `nonce`.

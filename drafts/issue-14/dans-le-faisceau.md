# ✨ DANS LE FAISCEAU — numéro 14

> ✍️ Brouillon du Rédacteur (v1, 07/12). Deux actus, marqueur ✦ doré, pas de numéro devant les titres. Notation : `[p]` paragraphe · `[st]` sous-titre · `[def | slug]` encadré de définition · `[liste]` puces · `[tableau]` · `[avis]` encadré vert « 💡 Notre avis » · `[source]`. `[À VÉRIFIER]` = point à confirmer par le fact-checker. Italique = terme anglais à sa 1re occurrence.

---

## ✦ Actu 1

> **Objectif** : savoir qui prépare les nouvelles signatures de Bitcoin, pour quand, et ce qui reste à décider.
> **Thèse** : écrire la signature est la partie facile ; convaincre tout le réseau, puis faire bouger les bitcoins, est la partie longue.
> **Dehors** : le comparatif des signatures post-quantiques, Musk, les polémiques de personnes, le détail des sorties Bitcoin (P2PK, Taproot), les noms des neuf développeurs.

**Titre (proposition)** : ✦ Bitcoin prépare ses nouvelles signatures, et le plus long viendra après

[p]
Aujourd'hui, la sécurité de tes bitcoins repose sur le lien à sens unique entre clé privée et clé publique expliqué plus haut. Pour ne plus dépendre de lui seul, il faut une nouvelle signature : le 3 décembre, neuf développeurs de Bitcoin en ont fait leur priorité. Ils précisent n'avoir connaissance d'aucune attaque concrète.

[st] **1. Qui fait quoi ?**

[liste]
- **Les développeurs écrivent.** Les neuf signataires, qui s'expriment en leur nom propre, veulent rédiger leurs propositions **d'ici fin janvier 2027**, puis les faire relire en public.
- **Des entreprises financent.** Le Bitcoin Security Consortium, créé en juillet, réunit notamment BlackRock, Fidelity Digital Assets, Coinbase et Strategy. Il a promis **15 M$ sur trois ans** et veut aussi faire relire et tester les propositions.
- **Les utilisateurs décident.** Une nouvelle règle ne s'applique que si le réseau l'adopte : ni les développeurs ni le consortium ne peuvent l'imposer. Pour Taproot, la dernière grande mise à jour, il a fallu près de quatre ans entre la première idée (janvier 2018) et l'activation (novembre 2021).

[st] **2. Que faut-il changer ?**

[p]
Trois choses différentes, et **aucune n'est adoptée à ce jour** :

[tableau]
| Chantier | À quoi il sert | Où il en est |
|---|---|---|
| Une signature post-quantique | Autoriser une dépense sans reposer uniquement sur les courbes elliptiques | Propositions attendues d'ici fin janvier |
| Un nouveau type d'adresse (BIP-360) | Garder les fonctions de Taproot, le format le plus récent, sans laisser la clé publique visible en permanence | Brouillon |
| Une date limite pour les anciennes adresses (BIP-361) | Pousser chacun à déplacer ses bitcoins, puis restreindre les anciennes signatures | Brouillon |

[p]
Les deux brouillons, BIP-360 et BIP-361, viennent d'autres auteurs : les neuf développeurs pourront s'en inspirer ou s'en écarter.

[def | `bip`] **BIP (Bitcoin Improvement Proposal)**
Un document public qui décrit une modification proposée pour Bitcoin. Avoir un numéro de BIP ne veut pas dire être accepté : le texte peut rester à l'état de brouillon ou ne jamais être activé.

[p]
Le nouveau type d'adresse ne suffit pas seul : BIP-360 ne contient pas de signature post-quantique. Au moment où tu dépenses, ta clé publique apparaît encore, pendant les quelques minutes où la transaction attend d'être inscrite dans un bloc : un attaquant assez rapide pourrait calculer ta clé privée et envoyer sa propre transaction avant la tienne. Il faut donc aussi la nouvelle signature.

[st] **3. Que faire des bitcoins qui ne bougeront pas ?**

[p]
Une fois la signature adoptée, tes bitcoins ne seront pas protégés automatiquement : tu devras les envoyer toi-même vers une nouvelle adresse. Certains se réveillent déjà : le 3 décembre, des bitcoins minés en 2009 et 2010, immobiles depuis près de dix-sept ans, ont été déplacés vers des adresses neuves qui cachent leur clé publique. Mais d'autres ne bougeront jamais, par exemple parce que leur propriétaire a perdu sa clé. Parmi eux, ceux dont la clé publique est visible seraient les plus exposés si les courbes elliptiques cédaient. Or on l'a vu plus haut : **près d'un tiers des bitcoins** ont aujourd'hui une clé visible, perdus ou non.

[p]
BIP-361 propose de fixer une échéance, en deux temps :

[liste]
- **Phase A, environ trois ans après l'activation** : plus personne ne peut envoyer de bitcoins vers une ancienne adresse. On peut encore en sortir les siens.
- **Phase B, deux ans plus tard** : l'ancienne signature ne suffit plus pour dépenser. Le propriétaire retardataire doit passer par une procédure de secours, qui reste à concevoir et ne couvrira peut-être pas tous les cas.

[p]
**Il faut donc choisir entre deux risques.** Sans échéance, si les courbes elliptiques cèdent, les bitcoins restés en arrière dont la clé publique est visible pourront être pris par le premier qui calculera leur clé privée. Avec une échéance, un propriétaire légitime peut perdre l'accès aux siens. Le désaccord est déjà public : Michael Saylor, de Strategy, refuse tout gel, c'est-à-dire toute règle qui empêcherait de dépenser d'anciens bitcoins.

[avis]
💡 **Notre avis** :
**Le sort des anciens bitcoins divisera sans doute plus que la nouvelle signature.** Bloquer des bitcoins, même pour les protéger, revient sur une promesse de départ : celui qui a la clé peut toujours dépenser. Une échéance annoncée longtemps à l'avance nous paraît pourtant préférable à un vol massif, et c'est une raison d'ouvrir ce débat tout de suite : même activé dès 2027, BIP-361 ne restreindrait les anciennes signatures qu'en 2032.

[source] Delving Bitcoin (03/12) · BIP-360 et BIP-361 · Bitcoin Security Consortium · The Block

---

## Notes du Rédacteur

### Choix faits
- **Actu 1** : trois chantiers séparés dans un tableau, car c'est là que la confusion est facile (signature, adresse, anciens bitcoins). « 2032 » est notre calcul : BIP-361, cinq ans après activation, activation au plus tôt en 2027.
- **Actu 1, avis** : prend position pour une échéance annoncée longtemps à l'avance. À valider par Marc.
- **Actu 2** : image de la majorité limitée à ce que dit la preuve ; la suite est décrite à plat, avec un pool de dix dépôts (exemple fictif, chiffres ronds).
- **Actu 2, avis** : prend position pour des règles modifiables par vote avec délai. À valider par Marc.

### Lu aujourd'hui, en plus du brief
- BIP-361, tableau des phases : phase A environ 3 ans (160 000 blocs) après activation, phase B 2 ans après la phase A. Le brief ne donnait que les cinq ans. La couverture de la procédure de secours « remains to be seen ».
- Contrats Tornado Cash (cast call, 07/12, 18 h 40) : montants fixes de 0,1, 1, 10 et 100 ETH ; `operator()` = adresse nulle sur les quatre pools, donc plus personne ne peut changer le vérificateur ; même vérificateur pour les quatre.
- Halborn (PDF) : « One discrete log on public setup parameters enables unlimited proof forgery » ; « privacy-pool withdrawals » cités parmi les scénarios.

### Points pour le fact-checker
- Solde : 282 678 ETH (brief). Ma lecture de 18 h 40 donne 282 478 ETH (pool de 100 ETH : 256 400) : le solde bouge, à reprendre le jour de l'envoi.
- ≈ 410 M$ : 282 678 × 1 450 $ (DeFiLlama, 07/12, 18 h 40).
- « 8 % de moins que la veille » : 306 483 ETH le 06/12 à midi HE (The Block, 18 h à Paris) → −7,8 %. Vérifier que The Block compte bien les quatre mêmes pools.
- Non relus par moi, repris du brief : membres du consortium et refus de Saylor (The Block) ; posts X du consortium, de Drake et de Base ; délai de RAILGUN ; position de RAILGUN (TokenPost) ; contestation de Guillemet.

### Glossaire
| Terme | Slug | Forme | Statut |
|---|---|---|---|
| BIP | `bip` | encadré | **À CRÉER** |
| Preuve ZK | `preuve-zk` | encadré | **À CRÉER** |

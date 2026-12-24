# ✨ DANS LE FAISCEAU — numéro 15

> Version courte (24/12), à la demande de Marc.

---

## ✦ Actu 1

> **Objectif** : savoir si tu es concerné par la faille Ledger et quoi faire. **Thèse** : une signature publiée ne s'efface pas, donc la mise à jour ne suffit pas. **Dehors** : le détail du code, la polémique sur la divulgation.

**Titre (proposition)** : ✦ Faille Ledger : si tu es concerné, la mise à jour ne suffit pas

[p]
Le 11 décembre, Ledger a alerté ses utilisateurs sur une faille qui touche surtout les adresses Bitcoin **Taproot**, celles qui commencent par **bc1p**. Pour chaque signature, le Ledger tire un nombre secret au hasard, qui protège ta clé privée. Or ce tirage était en partie prévisible. **Avec une cinquantaine de signatures faites depuis la même adresse, un attaquant peut retrouver la clé privée**, sans jamais toucher à ton Ledger.

[p]
Galaxy Research a repéré 25 retraits suspects, pour un total de **5,67 BTC** (environ 280 000 $).

[st] **Es-tu concerné ?**

[liste]
- **Oui, si tu as envoyé des bitcoins depuis une adresse bc1p** avec une application Bitcoin antérieure à la version 2.6.0 (2.2.10 sur Nano S).
- **Oui aussi, si tu utilises l'application Ledger de** Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi ou Solar.
- **Non pour tes bitcoins, si tu n'utilises que des adresses bc1q** ou, d'après Bitcoin News, si ton adresse bc1p a seulement reçu des bitcoins.

[st] **Que faire ?**

[liste]
- **Mets à jour** ton Ledger et l'application concernée.
- **Puis déplace tes fonds dès aujourd'hui.** Ledger recommande de créer une nouvelle phrase de 24 mots ou, pour le bitcoin, d'utiliser au minimum un autre compte ou une adresse bc1q. L'adresse suivante du même compte Taproot ne suffit pas.
- **Si tu as des Ordinals ou des Runes**, transfère-les en premier, avec un wallet qui les prend en charge.

[avis]
💡 **Notre avis** : **un hardware wallet garde ta clé hors ligne, mais les signatures qu'il produit restent publiques pour toujours.** La mise à jour protège les prochaines, pas celles qui sont déjà sur la blockchain.

[source] Ledger · Galaxy Research, via Bitcoin News et BigGo

---

## ✦ Actu 2

> **Objectif** : comprendre ce que le Congrès interdit et ce qui reste possible. **Thèse** : la loi ne vise que les plateformes enregistrées aux États-Unis, donc elle déplace ces paris plus qu'elle ne les arrête. **Dehors** : le conflit sur les paris sportifs et les États.

**Titre (proposition)** : ✦ Le Congrès américain vote l'interdiction des paris sur la guerre et la mort

[p]
Le 21 décembre, la Chambre des représentants a adopté le *DEATH BETS Act*, un mois après le Sénat. Il ne manque plus que la signature de Donald Trump. Les marchés de prédiction enregistrés auprès de la CFTC, le régulateur américain des produits dérivés, ne pourraient plus proposer :

[liste]
- **un pari qui mentionne** la guerre, le terrorisme, un assassinat ou une opération de l'armée américaine ;
- **un pari dont l'issue dépend surtout de la mort d'une personne.**

[p]
Une règle de la CFTC écartait déjà les paris sur la guerre, le terrorisme et l'assassinat. Mais début décembre, le régulateur a adopté une version plus souple, pas encore en vigueur, pour pouvoir décider au cas par cas. **La loi lui retire ce choix.**

[avis]
💡 **Notre avis** : **cette loi risque surtout de déplacer ces paris.** Kalshi, enregistré aux États-Unis, la soutient, mais ça ne lui coûte pas grand-chose : la plateforme affirme déjà les interdire. La version internationale de Polymarket, elle, n'est pas enregistrée auprès de la CFTC : elle n'est donc pas visée, et propose encore des paris sur des conflits.

[source] Texte de la loi (S. 4035) · StockAnalysis · Cointelegraph · Engadget

---

## Notes du Rédacteur

- Ledger, rapport du 15/12 LU. Alerte X et correctif Ledger OS : 11/12 ; application Bitcoin 2.6.0 : 12/11, publiée avant que Ledger connaisse la faille. Nombre de signatures : 48 (Karpelès) à 55+ (Galaxy), via Bitcoin News. 25 = retraits, pas adresses (erreur de la version précédente). « Reçu seulement » : Bitcoin News et BigGo, pas écrit tel quel par Ledger. 5,67 × 49 800 $ = 282 000 $. Publication Galaxy d'origine PAS LUE.
- Loi : texte S. 4035 LU ; signature non trouvée au 24/12 (à revérifier juste avant l'envoi). Kalshi et Polymarket : StockAnalysis (23/12). Règle CFTC du 4/12 : The Block, Casino.org.

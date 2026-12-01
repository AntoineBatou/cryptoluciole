# 🔍 SOUS LA LOUPE — numéro 13 : stUSDS (Sky)

> ✍️ Brouillon du Rédacteur (v2, 01/12, après la boucle 1 du vérificateur et l'addendum du defi-expert ; v1 dans `versions/sous-la-loupe.v1-redacteur.md`). Notation des blocs : `[p]` paragraphe · `[st]` sous-titre / amorce dorée « ⬡ … » · `[def | slug]` encadré de définition · `[liste]` puces · `[tableau | compare]` tableau comparatif · `[note]` méthode en petit · `[image | chemin | légende]` · `[avis]` encadré vert « 💡 Notre avis » · `[À VÉRIFIER]` chiffre ou fait à confirmer.
>
> Correspondance avec `issues.ts` : En bref → `bref` (un seul paragraphe) · tout jusqu'à « Le rendement » → `etapesCorps` · Le rendement → `rendementCorps` · Les risques → `risques` + `risquesCorps` · Pourquoi ça compte → `importanceCorps`.
>
> **Objectif** : le lecteur sait distinguer USDS, sUSDS et stUSDS, et comprend pourquoi les déposants de stUSDS n'ont pas pu retirer en novembre.
> **Thèse** : stUSDS n'est pas un livret en USDS, c'est un prêt en *first loss* à des emprunteurs qui bloquent du SKY ; avec des emprunteurs concentrés et des liquidations arrêtées, le blocage n'a pu se dénouer que quand le plus gros emprunteur a remboursé de lui-même.
> **Ce qui reste dehors** : le détail du contrat (Vat, `line`, `chi`, proxy), le module BEAM et BA Labs par leur nom, le vote des 25 M de Genesis Capital, la dette de la Sky Frontier Foundation (chiffre de forum), le « 97 % en dix positions », la citation de Rune, le verrou des SKY de Galaxy, la pénalité et les réglages d'enchère, Upbit, l'historique du ratio 145 % → 120 %.

**Titre (proposition)** : stUSDS : à qui tu prêtes vraiment quand tu déposes tes USDS chez Sky

---

[st] En bref

Sky propose trois jetons au nom presque identique, qui n'ont pas du tout le même risque :

[tableau | compare]
| | USDS | sUSDS | stUSDS |
|---|---|---|---|
| Ce que c'est | Le stablecoin de Sky, successeur du DAI | De l'USDS déposé dans le module d'épargne de Sky | De l'USDS prêté à des emprunteurs qui bloquent du SKY en garantie |
| D'où vient le rendement | Aucun | Le taux d'épargne de Sky, fixé par sa gouvernance | • Les intérêts des emprunteurs de SKY • complétés par Sky |
| Retrait | Sans objet : c'est le jeton lui-même | À tout moment | Seulement la part qui n'est pas empruntée |
| Taux (au 01/12) | 0 % | **3,8 %** | **50 %** |

[note]
Taux lus sur la chaîne le 30/11 (sUSDS) et le 01/12 (stUSDS) [À VÉRIFIER le jour de l'envoi].


[p]
**stUSDS** est un jeton de **Sky** (ex-MakerDAO), sur Ethereum. Tu y déposes des USDS, le stablecoin de Sky, et ce dépôt finance des emprunteurs qui bloquent du **SKY** (le jeton de gouvernance de Sky) en garantie. Sky te verse un taux élevé ; en échange, tu ne peux retirer que la part qui n'est pas empruntée, et si un emprunteur ne rembourse pas, c'est toi qui encaisses la perte. En novembre, les déposants n'ont presque pas pu retirer pendant plusieurs semaines ; la sortie a rouvert en partie le 30 novembre, quand le plus gros emprunteur a remboursé.

[st] Comment ça marche

[st] **⬡ À quoi sert ton dépôt en stUSDS ?**

[p]
**Ton dépôt finance des emprunts, comme dans un pool de prêt classique.** De l'autre côté, des détenteurs de SKY bloquent leurs jetons en garantie et empruntent des USDS en échange : c'est le principe d'un [CDP](https://www.cryptoluciole.com/glossaire/cdp).

[p]
Une subtilité technique, sans effet pour toi : les USDS que reçoivent les emprunteurs ne sont pas les tiens. Sky les crée au moment de l'emprunt, mais jamais au-delà du total déposé en stUSDS, et il garde tes USDS de côté tant que la dette court. Le résultat est le même que si tu les avais prêtés.

[p]
Comme sur tout pool de prêt, tu ne peux retirer que ce qui n'est pas emprunté : la part de ton dépôt qui correspond à une dette ne se libère que quand un emprunteur rembourse. Une différence avec un pool classique : tu es en première ligne. Si un jour la vente du SKY d'un emprunteur ne suffit pas à rembourser sa dette, la perte est retirée à tous les déposants, au prorata.

[def | `first-loss`] **First loss**
La position de celui qui encaisse une perte avant tous les autres. C'est le rôle de la tranche junior dans un [tranching](https://www.cryptoluciole.com/glossaire/tranching).

[p]
Avec **100 M USDS** déposés :

[liste]
- **les emprunteurs doivent 70 M** : 30 M peuvent sortir ;
- **la dette monte à 100 M** : plus rien ne sort, même si les 100 M USDS sont toujours dans le contrat ;
- **un emprunteur rembourse 10 M** : 10 M peuvent de nouveau sortir, pour le premier qui retire.

[p]
**Quand la dette atteint le total des dépôts, personne ne peut retirer.** La sortie ne se rouvre que si un emprunteur rembourse ou si un nouveau déposant arrive.

[def | `taux-utilisation`] **Taux d'utilisation**
La dette des emprunteurs divisée par les dépôts. À 70 %, 30 % des dépôts peuvent sortir ; à 100 %, aucun.

[p]
**En résumé : sUSDS est un placement d'épargne, qui se retire à tout moment ; stUSDS est un prêt, mieux payé, mais exposé aux défauts des emprunteurs, et dont la part prêtée reste bloquée tant qu'ils n'ont pas remboursé.**

[st] **⬡ Que s'est-il passé en novembre ?**

[p]
Le taux d'utilisation est passé d'environ 88 % à 99 % entre le 29 octobre et le 2 novembre, d'après les relevés publiés au forum de Sky par son conseiller en risques, puis il est resté autour de 100 %. Les retraits sont devenus impossibles. La part libérée par chaque remboursement était aussitôt retirée par des robots : les 3 M remboursés le 23 novembre sont ressortis en moins d'une minute, d'après le forum.

[p]
Le marché reposait sur peu d'emprunteurs. Le plus gros, la société de Rune Christensen, le fondateur de MakerDAO, devait à lui seul environ **75 M USDS, soit 47 % de l'utilisation**, d'après la Sky Frontier Foundation, une fondation qui soutient l'écosystème Sky.

[st] **⬡ Pourquoi personne n'a forcé les emprunteurs à rembourser ?**

[p]
Parce que les [liquidations](https://www.cryptoluciole.com/glossaire/liquidation) sont arrêtées. Elles le sont depuis le lancement, en octobre 2025 ; la gouvernance avait promis de les déclencher à la main, mais aucune n'a jamais été lancée, d'après la chaîne. Le taux, monté à 50 %, n'obligeait pas non plus les emprunteurs à rembourser : les intérêts impayés s'ajoutent simplement à leur dette.

[p]
Le prix du SKY n'était pas en cause. Pour calculer ce qu'on peut emprunter, Sky compte le SKY au plus à **0,025 $**, même quand il cote plus cher, et exige une garantie d'au moins 120 % de la dette : ce plafond protège les déposants. Un emprunteur qui bloque 1 000 SKY peut donc devoir au plus environ **21 USDS** (1 000 × 0,025 $ ÷ 1,2). Au cours du 1er décembre, 0,055 $ d'après DeFiLlama, ces 1 000 SKY valent **55 $**.

[p]
**Même au plus bas du mois, 0,042 $ le 22 novembre, la garantie valait environ deux fois la dette maximale.** Le problème était ailleurs : sans liquidation, rien n'obligeait un emprunteur à rendre ses USDS.

[st] **⬡ Comment la sortie a-t-elle rouvert ?**

[p]
**Par la décision du plus gros emprunteur.** Le 30 novembre, la société de Rune Christensen a vendu environ **3,2 milliards de SKY**, soit 14 % de l'offre, à un groupe d'investisseurs mené par Galaxy Digital, pour environ **103 M$**, d'après la Sky Frontier Foundation, qui a organisé la vente. Cela fait environ **0,032 $ le SKY, quelque 40 % sous le cours du 1er décembre**. Sur les 103 M$, environ **69 M** remboursent sa dette dans stUSDS ; le reste rembourse un prêt de la fondation.

[p]
Au 1er décembre [À VÉRIFIER le jour de l'envoi : ces montants changent à chaque retrait] :

[liste]
- **la dette** est passée d'environ 161,6 M le 23 novembre, d'après le forum, à **89,9 M** sur la chaîne, pour 129,5 M de dépôts ;
- **le taux d'utilisation** est tombé à **69 %** : environ **39,6 M USDS** peuvent de nouveau sortir ;
- **les nouveaux emprunts sont fermés** : aucun emprunteur ne peut créer d'USDS en plus.

[p]
**Le mécanisme n'a rien débloqué : les déposants ont retrouvé une sortie parce qu'un emprunteur a vendu ses SKY à prix cassé pour rembourser.**

[st] Le rendement

[p]
Le taux de stUSDS n'est pas fixé par l'offre et la demande, mais par Sky, selon un modèle qui vise un taux d'utilisation de 90 %. Au-dessus, le taux monte pour pousser les emprunteurs à rembourser et attirer de nouveaux dépôts ; en dessous, il redescend progressivement.

[p]
Le même taux s'applique des deux côtés, mais pas sur la même somme. À 50 %, au 1er décembre :

[liste]
- **les déposants** touchent 50 % sur tous les dépôts (129,5 M) : environ **65 M USDS par an** ;
- **les emprunteurs** paient 50 % sur leur seule dette (89,9 M) : environ **45 M par an** ;
- **l'écart**, environ **20 M par an**, est pris sur le surplus du protocole Sky, sa réserve de revenus. Il disparaît quand l'utilisation atteint 100 %.

[image | drafts/issue-13/captures/stusds-taux.png | Taux versé aux déposants de stUSDS, du 1er septembre au 30 novembre, d'après DeFiLlama. En rouge, la période où plus aucun retrait n'était possible ; le taux plafonne à 50 %.]

[p]
D'après DeFiLlama, dont l'historique commence en juillet 2026, le taux est resté entre **5,1 et 8 %** jusqu'à début novembre, puis il a atteint **50 %**, le maximum que permet le modèle, le 23 novembre. **Ce taux mesure la tension sur les retraits, pas la qualité du placement.**

[p]
Au 1er décembre :

[liste]
- **sUSDS** : 3,8 %, retirable à tout moment ;
- **stUSDS** : 50 %, retirable seulement dans la limite de la part libre (environ 39,6 M USDS pour tous les déposants) ; les dépôts restent ouverts.

[st] Les risques — 🔴 Élevé (stUSDS) · 🟢 Faible (sUSDS)

[p]
**Le risque dépend d'abord du jeton** : sUSDS et stUSDS partent du même USDS, mais pas du même rôle. D'après la Sky Frontier Foundation, l'USDS et le sUSDS sont séparés de stUSDS et n'ont pas été touchés par le blocage.

[p]
**🟢 Faible pour sUSDS** : il est rémunéré par Sky et se retire à tout moment ; faible ne veut pas dire nul (contrats, décisions de gouvernance, ancrage de l'USDS). **🔴 Élevé pour stUSDS**, pour trois raisons, en plus d'une sortie qui dépend des remboursements :

[liste]
- **Peu d'emprunteurs, proches de Sky.** Le document des risques de sky.money mentionne lui-même « un petit nombre de gros emprunteurs » ; le plus gros était la société du fondateur de MakerDAO.
- **Des liquidations arrêtées.** Elles ne se rallument que par décision de la gouvernance, qui n'a rien annoncé (le document des risques de sky.money le précise depuis le 19 novembre). En attendant, les intérêts impayés grossissent la dette : à 50 % par an, une garantie qui vaut 2,6 fois la dette n'en vaut plus que 1,8 fois au bout d'un an sans remboursement (2,6 ÷ 1,5).
- **Une perte partagée, décidée par la gouvernance.** C'est elle qui retire la différence des dépôts si une garantie ne couvre pas sa dette.

[st] Pourquoi ça compte

[p]
stUSDS rejoue, avec des emprunteurs, ce qu'on a vu avec Strata dans [notre numéro 12](https://www.cryptoluciole.com/numeros/12) : un rendement plus élevé contre la place en première ligne face aux pertes. La différence tient aux emprunteurs : le déposant ne les choisit pas, ils sont peu nombreux, et aucun mécanisme ne les force aujourd'hui à rembourser.

[avis]
💡 **Notre avis :**
Le 50 % de stUSDS ne rémunère pas un placement en dollars : il paie l'attente, et près d'un tiers est versé par le surplus de Sky, pas par les emprunteurs, tant que les nouveaux emprunts restent fermés. Le signal à surveiller n'est donc pas le taux, mais le retour des liquidations ou un taux d'utilisation durablement sous 90 %. D'ici là, une fois la part libre retirée, la sortie dépend à nouveau du prochain remboursement.

[p]
[→ Voir la fiche complète](https://www.cryptoluciole.com/protocoles/stusds)

---

## Notes du Rédacteur (hors texte, à ne pas assembler)

### Ce qui change en v2 (boucle 1 du vérificateur, 7,5/10)
1. Mécanisme : réponse en tête (« Ton dépôt sert de caution aux emprunts des autres »), dette créée par les emprunteurs dans la limite des dépôts, part engagée, perte au prorata. « Marché de prêt » et « capacité de prêt » supprimés partout (titre, tableau). Vocabulaire : **caution** = le dépôt en stUSDS ; **garantie** = le SKY des emprunteurs.
2. Qui paie : 65 M (50 % × 129,5 M) contre 45 M (50 % × 89,9 M), écart ≈ 20 M/an sur le surplus de Sky (addendum defi-expert, `vat.suck` sur le Vow), nul à 100 % d'utilisation. « Le déposant touche le taux que paie l'emprunteur » retiré ; En bref, tableau (« complétés par Sky ») et avis alignés. Baisse du taux « lente, par paliers », sans vitesse.
3. Vente Galaxy attribuée à la société de Rune, organisée par la SFF ; 69 M vers stUSDS, le reste (≈ 34 M) rembourse le prêt de la fondation. Dette SFF (≈ 40 M, forum) coupée.
4. Coupés : citation de Rune, renvoi à ÇA BRILLE, verrou 2027 ; le paragraphe du 19/11 devient une incise dans la puce « liquidations arrêtées ».
5. Ajout « le taux, monté à 50 %, ne les y obligeait pas non plus ».
6. Rendement : image `captures/stusds-taux.png` (remplace le graphique dépôts/dette, qui n'est plus demandé) ; fourchette DeFiLlama 5,1-8 % de juillet à début novembre, puis 50 % depuis le 23/11 ; comparaison sUSDS / stUSDS en puces.
7. « sur Ethereum » ; sous-titres gardés, puces « deux questions » retirées ; « nouveaux emprunts fermés » (on-chain 01/12) ; puce « sortie qui dépend des emprunteurs » fusionnée dans la phrase d'annonce des risques.

### Pour `meta.json` et l'assembleur
- `loupeNom` « stUSDS (Sky) » · `loupeSlug` « stusds » · `loupeSousTitre` « à qui tu prêtes en déposant tes USDS ».
- `risqueSens` « eleve » · `risqueBadges` : `[{"label":"stUSDS","niveau":"élevé","sens":"eleve"},{"label":"sUSDS","niveau":"faible","sens":"faible"}]`.
- Fiche `/protocoles/stusds` inexistante : page « en construction » ou retirer le lien. Mention « rédigé avec l'aide de l'IA » sur la fiche site.

### Chiffres et sources (pour le fact-checker)
- Taux : sUSDS `ssr` 3,80 % (on-chain 30/11) ; stUSDS `str` = `duty` = 50,00 % (on-chain 01/12). Historique DeFiLlama, pool 9f71f0fd-cfac-54b1-865e-37338f481708 (depuis le 13/07/2026) : 5,1 % (27/09) à ~8 % ; 8 % (10/11), 24,7 % (19/11), 39,7 % (21/11), 50 % depuis le 23/11.
- Écart : 129,5 × 0,5 ≈ 65 M ; 89,9 × 0,5 ≈ 45 M ; écart ≈ 20 M (calcul, addendum defi-expert).
- Mécanique : StUsds.sol (`_setLine`, `_burn`, `cut`), User Risks 5.4. Nouveaux emprunts fermés : `stUSDS.line()` = 0 et `Vat.ilks.line` = 0, au 01/12 00:01 UTC ; date de fermeture inconnue.
- 88 → 99 % (29/10-02/11) : BA Labs, t/27161 #100. 3 M retirés en ~4 blocs : t/28450 #11.
- Calteram ≈ 75 M, 47 % ; vente ≈ 3,227 Md SKY, 14 % de l'offre, ≈ 103 M$, 69 M vers stUSDS, ≈ 34 M vers la SFF : communiqué SFF du 30/11. 103/3,227 ≈ 0,0319 $ ; −42 % contre 0,055 $.
- Liquidations : `clip.stopped` = 3, `kicks` = 0 ; promesse de liquidations manuelles : t/27315. Plafond 0,025 $, ratio 120 % (on-chain). 1 000 SKY → 20,8 USDS ; 55 $ (2,64×) ; 42 $ (2,0×), hypothèse : levier maximal.
- Dette 161,6 M (23/11, forum mn89) → 89,9 M ; dépôts 129,5 M ; 69 % ; 39,6 M retirables (on-chain 01/12) : **à relire le jour de l'envoi**.
- 2,6 ÷ 1,5 ≈ 1,76 : intérêts impayés capitalisés (User Risks), intérêt simple sur un an.
- « Un petit nombre de gros emprunteurs » et position laissée ouverte sous le seuil : User Risks (Skybase International), version du 19/11.

### Points qui demandent l'avis de Marc
1. **Longueur** : environ 1 400 mots de texte publié (hors tableau et encadrés), au-dessus des 1 300 visés : j'ai préféré garder les liaisons du mécanisme.
2. **« Surplus du protocole Sky, sa réserve de revenus »** : formulation simplifiée du Vow ; à valider.

### Passages que Marc couperait le plus probablement
- **Les 3 M retirés « en moins d'une minute »** : détail de forum ; gardé parce qu'il montre concrètement que chaque remboursement était raflé.
- **L'exemple des 1 000 SKY** : gardé parce qu'il prouve que le prix n'était pas en cause, ce qui porte la thèse.
- **La phrase « Le risque dépend d'abord du jeton… »** : recoupe le tableau ; gardée parce que Marc l'a demandée avant les badges au numéro 12.

### Glossaire
| Terme | Slug | Statut |
|---|---|---|
| First loss | `first-loss` | NOUVEAU |
| Taux d'utilisation | `taux-utilisation` | NOUVEAU |
| CDP, liquidation, tranching | existants | liens |

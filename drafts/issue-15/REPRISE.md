# Reprise du numéro 15 (2026-12-24, publication reportée)

> **Mise à jour du 24/12, au soir, prioritaire sur la suite.** Marc a demandé le retour aux consignes d'avant le 24/12 :
> fiche de style longue, rédacteur, vérificateur du 19/12 et `CLAUDE.md` restaurés (versions retirées : mémoire,
> `_archive/consignes-2026-12-24/`). Les passages ci-dessous sur la fiche courte et « l'ouverture d'abord » sont périmés.
> Méthode : **une section à la fois**, entière, conforme au mini-brief, validée par Marc avant la suivante.
> ON ÉCLAIRE : sujet = l'avis de la SEC du 16/12 ; titre « Ce que dit l'avis de la SEC sur les pools de lending ».

À lire en premier, avec `PLAN.md` (plan, faits lus, transactions USDS). Rien n'est commité, publié ni envoyé.

## Où on en est
Marc a tout arrêté le 24/12 en relisant ON ÉCLAIRE. Ordre décidé avec lui :
1. **Audit des consignes** : fait le 24/12, agents mis à jour, fiche courte validée et en place (voir l'avancement en tête d'`AUDIT-CONSIGNES.md`).
2. Ensuite le numéro, **une section à la fois**, en commençant par l'angle d'ON ÉCLAIRE.

Proposé par Claude, accepté avec la mise à jour de ce fichier (« Yes, do it ») : pour chaque section, montrer d'abord le titre et les trois premières phrases, attendre son oui, puis faire écrire par l'agent `redacteur`. Ne pas tout rédiger dans la session principale.

## Ce que Marc reproche
- ON ÉCLAIRE : « this is catastrophic », « It has nothing to do here » (titre et intro) ; puis, sur le corps : « this is also very bad ». Il n'a pas encore détaillé le corps.
- Méthode : « you wrote everything straight. Before you used to separate different parts, write each part separately ».
- Il craint que toutes les autres parties aient le même défaut.

## Diagnostic (hypothèses de Claude, sauf mention)
- **Intro à l'envers** : la SEC n'arrivait qu'au 3e paragraphe, après un bloc en gras de conclusions non expliquées. L'idée centrale, « peser de façon importante sur le rendement », n'était pas expliquée.
- **Angle glissé** : Marc avait retenu l'actu de la SEC ; le brief l'a réduite à un argument.
- **Règle en cause probable** : `style-regles.md`, rubrique ON ÉCLAIRE, « L'actu ne sert que d'accroche, au strict nécessaire ».
- **Trop de règles** : environ 145 points dans `style-regles.md`, 3 400 mots dans le `CLAUDE.md` du projet. Le vérificateur a donné 8/10 sans voir le défaut de construction.
- **Sections du 24/12** : toutes écrites d'un coup par la session principale, contexte presque plein (fait). Aux numéros 13 et 14, le rédacteur écrivait actus et LOUPE (fait).
- **Opus 5.6** : pas la cause de l'intro, déjà enregistrée le 22/12 à 20 h 21 ; Marc dit avoir changé de modèle le 23. Le guide officiel conseille de garder ses consignes et de ne changer que ce qui pose un problème constaté ; rien trouvé sur les « règles strictes ». « Préférer des consignes générales à des étapes imposées » est un conseil général. https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6

## Paragraphe d'ouverture écrit par Marc (à garder comme point de départ)
> Le 16 décembre, la SEC, le régulateur américain des marchés financiers a affirmé dans un avis que lorsque personne ne peut **peser de façon importante sur le rendement d'une pool**, y déposer des actifs n'est pas considéré comme une vente de titres financiers : il n'y a rien à enregistrer auprès de la SEC.
>
> A partir de là il faut donc comprendre ce qu'on peut entendre par **peser de façon importante sur le rendement**

Ordre proposé, PAS ENCORE validé : ce que dit la SEC ; ce que veut dire « peser », avec un exemple ; les cinq pouvoirs ; qui les détient sur Aave et Morpho ; ce que ça change pour le lecteur.
Précision de fait : l'avis vient des services de la SEC (Division of Corporation Finance), pas de la Commission.

## État des fichiers
| Fichier | État |
|---|---|
| `on-eclaire.md` | **Contient les modifications de Marc, en cours. Ne pas écraser.** Avant lui : `versions/on-eclaire.avant-marc.md`. |
| `dans-le-faisceau.md`, `sous-la-loupe.md`, `reperes.md`, `fin.md`, `chronologie.md` | Textes de la session principale, corrigés après le defi-expert et la boucle 1 du vérificateur. **À réécrire** : réserve de faits et de sources (voir leurs notes). |
| `captures/usds-remontee.png` | Graphique fait, lisible, copié dans `site/public/numeros/15/`. |
| `site/app/numeros/issues.ts`, `site/app/emails/issues/issue-15.ts` | Entrée du n° 15 générée depuis des versions **périmées**. Un push mettrait le numéro en ligne : ne pas pousser en l'état. |
| `build_issue.py`, `numeros/[id]/page.tsx` | Rubrique facultative « 📅 Le point » ajoutée (chronologie), pas encore validée par Marc. |
| `glossaire/terms.ts` | `curateur`, `timelock`, `nonce` ajoutés. |

Assemblage bloqué tant qu'il reste des accents graves dans le texte publié d'`on-eclaire.md` (`timelock`, `0x70897b23`). Le n° 15 n'est pas dans `emails/latest.ts`.

## Faits établis le 24/12, à réutiliser
- **Ledger** (rapport officiel LU) : la phrase de récupération n'est pas touchée ; passer à l'adresse suivante ne suffit pas ; Ordinals et Runes d'abord ; sept autres applications ont leur guide. « 55 signatures » et 5,67 BTC : Galaxy, via Coin-Turk, original PAS LU.
- **DEATH BETS Act** (S. 4035, LU) : Sénat 19/11, Chambre 21/12, signature de Trump non trouvée. Khamenei a été tué ; Kalshi a suspendu le marché, 54 M$ échangés (presse).
- **Aave V4** : trois Hubs au lancement (billet Aave, LU par le defi-expert). Perte supportée par les déposants de l'actif dans le Hub : presse et forum, documentation primaire PAS LUE.
- **Midnight** : 110 M$ prêtés ; les 225 M$ de DeFiLlama comptent surtout les garanties. En novembre, la plupart des prêts arrivaient à échéance le 25/12. Notional a cessé fin 2025.
- **Hyperliquid** (API) : emprunteurs 5 %, prêteurs 3,0 % ; emprunt à 50 % ; vente au-delà de 75 % (FAQ) ; le « BTC » en garantie est de l'UBTC (pont Unit).
- **Metric** : 35,6 M$, 2,181 Md$ en 7 jours ; 60 % de la marge reperdue = une semaine fin octobre, 22 plus grosses pools (notre dossier).
- **USDS** : 4,51 Md ; deux portefeuilles 851,8 M et 350,4 M, soit 26,7 %. Ne nommer personne sans source.
- **Bitcoin, 22/12** : hausse reliée par la presse à des recherches d'Anthropic. CNBC : pas de menace immédiate ; CoinDesk : failles dans le plan de protection de Bitcoin. À formuler avec soin.
- **Nasdaq, actions tokenisées** : accord de la SEC le 18/03, date de lancement non trouvée.
- **Périssables, à relever le jour de l'envoi** : cours, FedWatch, signature de Trump, TVL, offre d'USDS.

## Pas fait
- Fact-check du numéro : lancé puis arrêté, aucun rapport. Boucle 2 du vérificateur : arrêtée, aucun résultat.
- ON ÉCLAIRE : rôles de listing et d'urgence d'Aave V3, page USDC d'Aave V4, libellé « Read Contract » [À VÉRIFIER].
- Questions restées sans réponse, à reposer seulement si le passage survit : vérification Etherscan, « 20 points » d'Aave V3, Security Council d'Aave V4, schéma USDC → vault → marchés.
- Après publication : journal de style, `style-regles.md`, calibrage, `etat-projet.md`, miroir `docs/memoire/`.

## Hors numéro
- Dossier post-quantique : réunion Ethereum du 22/12 (PQ Orbit, EIP-8558) à intégrer.
- Numéro 9 : Binance, 6,3 contre 6,4 Md$ à contrôler.
- Nouvelles sources (Protos, Decrypt, mempool.space, newsletter DeFiLlama) : Marc n'a pas répondu.

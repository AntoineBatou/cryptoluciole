// ===== Mail d'annonce du dossier post-quantique — PAS un numéro =====
// NON ajouté à ALL_ISSUES (le mail de bienvenue doit pointer sur le dernier vrai numéro).
// Envoi : node scripts/send-newsletter.mjs app/emails/announce-post-quantique.ts --test <email>
export const announcePostQuantique = {
  subject: "Ton wallet face à l'IA et au quantique : ce qui se prépare",
  html: `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CryptoLuciole — dossier post-quantique</title>
<!--[if mso]><style>*{font-family:Arial,sans-serif!important;}</style><![endif]-->
</head>
<body style="margin:0; padding:0; background-color:#EEF2F2; -webkit-text-size-adjust:100%;">
<div style="display:none; max-height:0; overflow:hidden; opacity:0; color:#EEF2F2; font-size:1px;">
Nouvelles signatures, coût, calendrier : ce que Bitcoin et Ethereum préparent, et ce que tu devras faire.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#EEF2F2;">
<tr><td align="center" style="padding:24px 12px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px; max-width:600px; background-color:#ffffff; border-radius:16px; overflow:hidden; font-family:'Inter',Helvetica,Arial,sans-serif;">

  <!-- ============ EN-TÊTE ============ -->
  <tr><td style="background-color:#1A2332; padding:20px 36px;">
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td valign="middle" width="40"><img src="https://raw.githubusercontent.com/AntoineBatou/cryptoluciole/main/assets/logo/firefly-logo-white.png" width="32" alt="" style="display:block;width:32px;height:auto;"></td>
      <td valign="middle" style="padding-left:10px; font-size:18px; font-weight:800; color:#ffffff;">CryptoLuciole</td>
    </tr></table>
  </td></tr>

  <!-- ============ TITRE ============ -->
  <tr><td style="padding:28px 36px 0 36px;">
      <p style="margin:0; font-size:12px; font-weight:600; color:#94a3b8; letter-spacing:0.6px;">NOUVEAU DOSSIER</p>
      <h1 style="margin:6px 0 0 0; font-size:28px; font-weight:800; color:#1A2332; line-height:1.25;">Bitcoin et Ethereum face à l'IA et au quantique : les plans pour protéger les wallets</h1>
  </td></tr>

  <tr><td style="padding:20px 36px 6px 36px; color:#1A2332;">
      <p style="margin:0 0 16px 0; font-size:16px; line-height:1.65;">Bonjour 👋,</p>
      <p style="margin:0 0 16px 0; font-size:16px; line-height:1.65;">Cette semaine, pas de numéro classique : on publie un <strong>dossier complet</strong> sur le sujet de notre dernier numéro.</p>
      <p style="margin:0 0 16px 0; font-size:16px; line-height:1.65;">Le 7 décembre, on t'expliquait pourquoi les courbes elliptiques, qui protègent les clés de nos wallets, inquiètent. Depuis, les développeurs de Bitcoin ont publié un plan, l'ont remplacé dix jours plus tard, et Ethereum a fait du sujet sa priorité. <strong>Le dossier résume tout ce qui s'est passé</strong>, puis explique ce qui est prévu, sans prérequis en cryptographie.</p>
  </td></tr>

  <tr><td style="padding:0 36px 8px 36px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f7fafa; border-radius:12px;">
        <tr><td style="padding:18px 22px 8px 22px;">
          <p style="margin:0 0 12px 0; font-size:13px; font-weight:700; color:#28B092; letter-spacing:0.4px;">À RETENIR</p>
          <p style="margin:0 0 12px 0; font-size:15px; line-height:1.6; color:#1A2332;"><span style="color:#F5A623;">✦</span> <strong>Bitcoin</strong> : une nouvelle adresse et deux nouvelles signatures sont proposées. Aucune date d'activation n'est fixée.</p>
          <p style="margin:0 0 12px 0; font-size:15px; line-height:1.6; color:#1A2332;"><span style="color:#F5A623;">✦</span> <strong>Ethereum</strong> : chacun pourra changer la signature de son compte en gardant la même adresse, mais un simple envoi consommera environ 18 fois plus de gas.</p>
          <p style="margin:0 0 12px 0; font-size:15px; line-height:1.6; color:#1A2332;"><span style="color:#F5A623;">✦</span> <strong>Les fonds abandonnés</strong> : faut-il les geler, ou les laisser à celui qui cassera la clé ? Personne n'a encore tranché.</p>
          <p style="margin:0 0 12px 0; font-size:15px; line-height:1.6; color:#1A2332;"><span style="color:#F5A623;">✦</span> <strong>Pour toi</strong> : rien à faire dans l'urgence. Méfie-toi surtout des messages qui te proposent de « migrer » ton wallet : ce sont des arnaques.</p>
        </td></tr>
      </table>
  </td></tr>

  <tr><td style="padding:20px 36px 6px 36px;">
      <p style="margin:0 0 14px 0; font-size:14px; line-height:1.5; color:#64748b;">Environ 40 minutes de lecture. Pressé ? La partie IV résume tout en un tableau et quelques conseils.</p>
      <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background-color:#28B092; border-radius:10px;">
          <a href="https://www.cryptoluciole.com/dossiers/post-quantique" style="display:inline-block; padding:14px 28px; font-size:16px; font-weight:700; color:#ffffff; text-decoration:none;">Lire le dossier →</a>
      </td></tr></table>
  </td></tr>

  <tr><td style="padding:22px 36px 30px 36px; color:#1A2332;">
      <p style="margin:0 0 16px 0; font-size:16px; line-height:1.65;">Une question, ou un passage pas clair ? Réponds simplement à ce mail.</p>
      <p style="margin:0; font-size:16px; line-height:1.65;">Bonne lecture 🔦</p>
  </td></tr>

  <!-- ============ PIED ============ -->
  <tr><td style="background-color:#1A2332; padding:24px 36px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td valign="middle" width="40"><img src="https://raw.githubusercontent.com/AntoineBatou/cryptoluciole/main/assets/logo/firefly-logo-white.png" width="32" alt="" style="display:block;width:32px;height:auto;"></td>
      <td valign="middle" style="padding-left:10px; font-size:14px; font-weight:700; color:#F5A623;">CryptoLuciole 🪲✨</td>
    </tr></table>
    <p style="margin:14px 0 0 0; font-size:11px; line-height:1.6; color:#94a3b8;">⚠️ Contenu purement pédagogique — <strong>pas un conseil en investissement</strong>. Fais tes propres recherches.</p>
    <p style="margin:12px 0 0 0; font-size:11px; line-height:1.6; color:#64748b;"><a href="%UNSUBSCRIBE_URL%" style="color:#94a3b8;">Se désabonner</a> &middot; CryptoLuciole</p>
  </td></tr>

</table>
</td></tr></table>
</body>
</html>`,
};

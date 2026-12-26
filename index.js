const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/proxy', async (req, res) => {

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const targetUrl = req.query.url;

  if (!targetUrl) {
    return res.status(400).send('URL manquante');
  }

  try {
    const response = await fetch(targetUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });

    const bodyText = await response.text();

    const modifiedBody = bodyText.replace(/(https?:\/\/[^\s"'<]+)/g, (url) => {
      return `/proxy?url=${encodeURIComponent(url)}`;
    });

    res.send(modifiedBody);
  } catch (error) {
    console.error(error);
    res.status(500).send('Erreur lors de la récupération du flux');
  }
});

app.listen(PORT, () => console.log('Proxy prêt sur le port ' + PORT));

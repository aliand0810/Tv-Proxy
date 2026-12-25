const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/proxy', async (req, res) => {
const targetUrl = req.query.url;
if (!targetUrl) return res.status(400).send('URL manquante');
const response = await fetch(targetUrl);
response.body.pipe(res);
});
app.listen(PORT, () => console.log('Proxy prêt sur le port ' + PORT));

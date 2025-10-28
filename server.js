const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/search', async (req, res) => {
  const query = req.query.query;
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query + ' site:healthline.com')}`;

  try {
    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    });

    const $ = cheerio.load(data);
    const results = [];

    $('a.result__a').each((i, el) => {
      const title = $(el).text();
      if (title) results.push({ title });
    });

    res.json({ results });
  } catch (error) {
    console.error("Error during search:", error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

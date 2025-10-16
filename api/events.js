export default async function handler(req, res) {
  const icalUrl = 'https://wildwellnesscollective.squarespace.com/events?format=ics';

  try {
    const response = await fetch(icalUrl);
    if (!response.ok) {
      return res.status(502).send('Bad Gateway: Failed to fetch events');
    }

    const data = await response.text();

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      return res.status(200).end();
    }

    res.status(200).send(data);
  } catch (err) {
    console.error('Proxy error:', err);
    res.status(500).send('Internal Server Error');
  }
}

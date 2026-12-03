// GET /factory/api/geo/: the visitor's country (from Vercel's geo header) and the currency the site shows
// for it. IN or unknown: rupees; anywhere else: dollars. Used for checks; pages get it from middleware.js.
module.exports = (req, res) => {
  const cc = String(req.headers['x-vercel-ip-country'] || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ country: cc || null, cur: !cc || cc === 'IN' ? 'inr' : 'usd' }));
};

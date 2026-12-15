// Redirects /email to a mailto: link built from the CONTACT_EMAIL env var.
// Falls back to LinkedIn when the variable is not set.
module.exports = (req, res) => {
  const m = (process.env.CONTACT_EMAIL || '').trim();
  const ok = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(m);
  res.statusCode = 302;
  res.setHeader('Location', ok ? 'mailto:' + m : 'https://www.linkedin.com/in/reily-haag/');
  res.setHeader('Cache-Control', 'no-store');
  res.end();
};

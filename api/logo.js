// Serves each company's icon same-origin so the page can redraw it. Fixed sources only (no open proxy).
const SRC = {
  airbills: 'https://www.airbills.ai/AirBills_Logo.svg', // cropped to the square icon below
  sfr3: 'https://www.sfr3.com/favicon.png',
  lekko: 'https://github.com/lekkodev.png?size=400',
  stanford: 'https://www.stanford.edu/icon1.png'
};
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
module.exports = async (req, res) => {
  const k = new URL(req.url, 'http://x').searchParams.get('k');
  if (!SRC[k]) { res.statusCode = 404; return res.end('unknown'); }
  try {
    const r = await fetch(SRC[k], { headers: { 'user-agent': UA }, redirect: 'follow' });
    const type = r.headers.get('content-type') || '';
    if (!r.ok || !/image|svg/i.test(type)) throw new Error('bad');
    let buf = Buffer.from(await r.arrayBuffer());
    if (k === 'airbills') {
      buf = Buffer.from(buf.toString('utf8')
        .replace(/viewBox="0 0 [\d.]+ ([\d.]+)"/, (m, h) => 'viewBox="0 0 ' + h + ' ' + h + '"')
        .replace(/width="[\d.]+"/, 'width="871"')
        .replace(/\sfilter="url\(#[^)]*\)"/g, '')); // drop the drop-shadow so edges stay crisp
    }
    res.setHeader('content-type', type);
    res.setHeader('cache-control', 'public, s-maxage=86400, max-age=3600');
    res.end(buf);
  } catch (e) { res.statusCode = 404; res.end('no logo'); }
};

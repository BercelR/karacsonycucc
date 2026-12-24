let latest = { id: 0, msg: "" };

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { msg } = req.body;
    latest = { id: Date.now(), msg: msg || "" };
    return res.status(200).json({ ok: true });
  }
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  return res.status(200).send(`${latest.id}|${latest.msg}`);
}

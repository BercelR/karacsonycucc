let state = {
  qId: 0,
  question: "",
  aId: 0,
  answer: ""
};

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { role, text } = req.body;
    if (role === 'user') {
      state.qId = Date.now();
      state.question = text || "";
    } else if (role === 'ai') {
      state.aId = Date.now();
      state.answer = text || "";
    } else if (role === 'clear') {
      state = { qId: 0, question: "", aId: 0, answer: "" };
    }
    return res.status(200).json({ ok: true, state });
  }

  // Plain-text format for Arduino: "qId|aId|question|answer"
  if (req.query.raw === '1') {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.status(200).send(`${state.qId}|${state.aId}|${state.question}|${state.answer}`);
  }

  return res.status(200).json(state);
}

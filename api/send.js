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
    return res.status(200).json({ ok: true });
  }

  return res.status(200).json(state);
}

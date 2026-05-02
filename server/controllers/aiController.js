exports.chat = async (req, res) => {
  const { message } = req.body;

  res.json({
    reply: "AI response for: " + message,
  });
};

exports.summarize = async (req, res) => {
  res.json({
    summary: "This is AI summary...",
  });
};
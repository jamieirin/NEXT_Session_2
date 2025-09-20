const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public")); // 프론트엔드 파일 제공

let votes = {
  야구: 0,
  농구: 0,
  하키: 0,
  럭비: 0,
  축구: 0,
};

// 투표 API
app.post("/vote", (req, res) => {
  const { option } = req.body;
  if (votes[option] !== undefined) {
    votes[option]++;
  }
  res.json(votes);
});

// SSE 스트림
app.get("/stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  const sendVotes = () => {
    res.write(`data: ${JSON.stringify(votes)}\n\n`);
  };

  // 1초마다 데이터 전송
  const interval = setInterval(sendVotes, 1000);

  req.on("close", () => {
    clearInterval(interval);
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

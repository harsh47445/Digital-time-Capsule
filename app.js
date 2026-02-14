const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.post("/save", (req, res) => {
  const capsule = {
    message: req.body.message,
    time: req.body.time
  };                                                    

  fs.writeFileSync("capsule.json", JSON.stringify(capsule));
  res.send("Message saved in JSON file. Go back.");
});

app.post("/open", (req, res) => {
  const data = fs.readFileSync("capsule.json");
  const capsule = JSON.parse(data);

  let now = new Date();
  let unlockTime = new Date(capsule.time);

  if (now < unlockTime) {
    res.send("Wrong date & time. Message locked.");
  } else {
    res.send("Message: " + capsule.message);
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

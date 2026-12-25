import express from "express";

const app = new express();

app.get("/api/questions", (req, res) => {
  res.send("you got 5 questions");
});

app.listen(5001, () => {
  console.log("Server started on PORT: 5001");
});

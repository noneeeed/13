import express from "express";
const port = process.env.PORT || 3000;

const app = express();

app.get("/", (req, res) => {
  res.status(500).send("Not Implemented!");
});

// Start the server and listen on the specified port
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

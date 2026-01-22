
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/signup.html");
});

app.post("/signup", (req, res) => {
  const { name, email } = req.body;

  res.send(`
    <h2>Signup Successful 🎉</h2>
    <p>Name: ${name}</p>
    <p>Email: ${email}</p>
    <a href="/">Go back</a>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});

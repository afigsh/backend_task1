const express = require("express");
const app = express();
const PORT = 3000;

const employees = [
  { id: 1, ad: "Cavid", yas: 25 },
  { id: 2, ad: "Vasib", yas: 30 },
  { id: 3, ad: "Affa", yas: 28 }
];

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.listen(PORT, () => {
  console.log(`Server işləyir: http://localhost:${PORT}`);
});

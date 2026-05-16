const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors({
  origin: '*',
  methods: '*',
  allowedHeaders: '*'
}));

app.get('/saudacao', (req, res) => {
  const name = req.query.name;
  console.log(name);

  res.json(`Olá, ${name}! Bem-vindo à aplicação Node.js com Express.`);
});

app.listen(3000, () => {
  console.log("servidor rodando na porta 3000");
});
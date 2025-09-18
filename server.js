const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const USERS_FILE = './users.json';

// Ler usuários
function lerUsuarios() {
  const data = fs.readFileSync(USERS_FILE, 'utf8');
  return JSON.parse(data);
}

// Salvar usuários
function salvarUsuarios(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// Cadastro
app.post('/cadastro', (req, res) => {
  const { email, senha } = req.body;
  const users = lerUsuarios();

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ msg: 'Usuário já existe' });
  }

  users.push({ email, senha });
  salvarUsuarios(users);
  res.json({ msg: 'Cadastro realizado' });
});

// Login
app.post('/login', (req, res) => {
  const { email, senha } = req.body;
  const users = lerUsuarios();

  const user = users.find(u => u.email === email && u.senha === senha);
  if (!user) return res.status(400).json({ msg: 'Email ou senha incorretos' });

  res.json({ msg: 'Login bem-sucedido' });
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));

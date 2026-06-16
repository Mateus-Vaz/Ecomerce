var bancoProdutos = new PouchDB('mvz_produtos');
var bancoUsuarios = new PouchDB('mvz_usuarios');

//Para apaga tudo que tive no banco
//bancoProdutos.destroy();
//bancoUsuarios.destroy();

async function buscarTodosProdutos() {
  var resultado = await bancoProdutos.allDocs({ include_docs: true });
  return resultado.rows.map(function(row) { return row.doc; });
}

async function buscarProdutosPorCategoria(categoria) {
  var todos = await buscarTodosProdutos();
  return todos.filter(function(p) { return p.categoria === categoria; });
}

async function buscarProdutoPorId(id) {
  return await bancoProdutos.get(id);
}

async function adicionarProduto(nome, categoria, descricao, preco, imagemUrl) {
  var produto = {
    _id: 'produto_' + Date.now(),
    nome: nome,
    categoria: categoria,
    descricao: descricao,
    preco: preco,
    imagemUrl: imagemUrl
  };
  await bancoProdutos.put(produto);
  return produto;
}

async function atualizarProduto(id, nome, categoria, descricao, preco, imagemUrl) {
  var atual = await bancoProdutos.get(id);
  await bancoProdutos.put({
    _id: atual._id,
    _rev: atual._rev,
    nome: nome,
    categoria: categoria,
    descricao: descricao,
    preco: preco,
    imagemUrl: imagemUrl
  });
}

async function deletarProduto(id) {
  var produto = await bancoProdutos.get(id);
  await bancoProdutos.remove(produto);
}

async function buscarTodosUsuarios() {
  var resultado = await bancoUsuarios.allDocs({ include_docs: true });
  return resultado.rows.map(function(row) { return row.doc; });
}

async function adicionarUsuario(nome, email, senha, tipo) {
  var usuario = {
    _id: 'usuario_' + Date.now(),
    nome: nome,
    email: email,
    senha: senha,
    tipo: tipo
  };
  await bancoUsuarios.put(usuario);
  return usuario;
}

async function atualizarUsuario(id, nome, email, senha, tipo) {
  var atual = await bancoUsuarios.get(id);
  await bancoUsuarios.put({
    _id: atual._id,
    _rev: atual._rev,
    nome: nome,
    email: email,
    senha: senha,
    tipo: tipo
  });
}

async function deletarUsuario(id) {
  var usuario = await bancoUsuarios.get(id);
  await bancoUsuarios.remove(usuario);
}

async function fazerLogin(email, senha) {
  var todos = await buscarTodosUsuarios();
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].email === email && todos[i].senha === senha) {
      return todos[i];
    }
  }
  return null;
}

function salvarSessao(usuario) {
  sessionStorage.setItem('usuarioLogado', JSON.stringify(usuario));
}

function obterSessao() {
  var dados = sessionStorage.getItem('usuarioLogado');
  return dados ? JSON.parse(dados) : null;
}

function encerrarSessao() {
  sessionStorage.removeItem('usuarioLogado');
}

function verificaLogado() {
  return obterSessao() !== null;
}

function verificaAdmin() {
  var sessao = obterSessao();
  return sessao !== null && sessao.tipo === 'admin';
}

async function inicializarDados() {
  var usuarios = await buscarTodosUsuarios();
  if (usuarios.length > 0) return;

  await adicionarUsuario('Administrador', 'admin@mvz.com', 'admin123', 'admin');
  await adicionarUsuario('Cliente Teste', 'cliente@teste.com', '123456', 'cliente');

  await adicionarProduto('Notebook Gamer', 'Notebooks', 'Processador i7, 16GB RAM, SSD 512GB, placa de vídeo RTX 3060.', 3999.90, '');
  await adicionarProduto('Notebook Slim', 'Notebooks', 'Processador i5, 8GB RAM, SSD 256GB, peso 1.2kg, bateria 12h.', 2499.90, '');
  await adicionarProduto('Iphone 17 pro', 'Smartphones', 'Tela AMOLED 6.5", câmera 108MP, bateria 5000mAh, carregamento rápido.', 1899.00, '');
  await adicionarProduto('Samsung Galaxy S25fe ', 'Smartphones', 'Tela LCD 6.3", câmera 64MP, bateria 4500mAh, 4G.', 899.00, '');
  await adicionarProduto('Tablet Pro', 'Tablets', 'Tela 11" 120Hz, chip octa-core, 8GB RAM, 256GB de armazenamento.', 1499.90, '');
  await adicionarProduto('Tablet Lite', 'Tablets', 'Tela 10" HD, processador quad-core, 4GB RAM, 64GB armazenamento.', 649.90, '');
  await adicionarProduto('PC Gamer Avançado', 'Computadores', 'Processador Ryzen 7, 32GB RAM, RTX 4070, SSD 1TB NVMe.', 5999.00, '');
  await adicionarProduto('PC Básico', 'Computadores', 'Tela 24" Full HD, Core i5, 16GB RAM, SSD 512GB integrado.', 3299.00, '');
}

inicializarDados();
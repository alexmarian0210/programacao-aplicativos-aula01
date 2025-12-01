// Menu hambúrguer mobile
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu ul');

hamburger.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// Mudar cor de fundo
const cores = ['#f0f4f8', '#e8f5e9', '#fff3e0', '#f3e5f5', '#e1f5fe'];
let indice = 0;

document.getElementById('mudarCor').addEventListener('click', () => {
  indice = (indice + 1) % cores.length;
  document.body.style.background = cores[indice];
  
  // Contador de cliques
  let cliques = localStorage.getItem('cliques') || 0;
  cliques++;
  localStorage.setItem('cliques', cliques);
  document.getElementById('cliques').textContent = cliques;
});

// Carregar contador ao abrir a página
window.onload = () => {
  const cliquesSalvos = localStorage.getItem('cliques') || 0;
  document.getElementById('cliques').textContent = cliquesSalvos;
};
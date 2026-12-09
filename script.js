const botao = document.getElementById('botao-interacao');
const mensagem = document.getElementById('mensagem');
let cliques = 0;

botao.addEventListener('click', function() {
    cliques++;
    if (cliques === 1) {
        mensagem.textContent = "Uau! Você clicou pela primeira vez! 🎉";
        document.body.style.backgroundColor = "#e6e6fa";
    } else if (cliques === 2) {
        mensagem.textContent = "Segundo clique! A página está mudando de cor.";
        document.body.style.backgroundColor = "#fff0f5";
    } else {
        mensagem.textContent = `Você já clicou ${cliques} vezes! Continue explorando.`;
        const cores = ["#f0fff0", "#f5f5dc", "#e0ffff", "#ffe4e1"];
        const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
        document.body.style.backgroundColor = corAleatoria;
    }
});

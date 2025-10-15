function abrirMensagem() {
    const mensagem = document.getElementById('mensagem');
    mensagem.style.display = 'block';

    // anima as pétalas abrindo
    document.querySelectorAll('.petala').forEach((p, i) => {
        p.style.transform = `rotate(${i * 90}deg) translate(0, -90px)`;
    });

     // esconder o texto da flor
    const textoFlor = document.querySelector('.texto-flor');
    if (textoFlor) {
        textoFlor.style.opacity = 0;
    }

    // inicia os corações caindo após abrir a flor
    if (!window.coracoesAtivos) { // impede iniciar várias vezes
        window.coracoesAtivos = true;
        setInterval(criarCoracao, 300);
    }
}

// Função que cria os corações caindo
function criarCoracao() {
    const coracao = document.createElement('div');
    coracao.classList.add('heart');
    coracao.textContent = '💖';
    coracao.style.left = Math.random() * 100 + 'vw';
    coracao.style.fontSize = Math.random() * 20 + 15 + 'px';
    coracao.style.animationDuration = (Math.random() * 3 + 4) + 's';
    document.body.appendChild(coracao);

    // remove o coração após a animação
    setTimeout(() => coracao.remove(), 5000);
}

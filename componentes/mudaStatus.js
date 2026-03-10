const BotaoStatus = () => {
    const botao = document.createElement('button');
    botao.innerHTML = '<i class="fa-solid fa-check"></i>';
    botao.addEventListener('click', mudarStatus);
    return botao;
}

const mudarStatus = (evento) => {
    const botao = evento.target.closest('button');
    const filme = botao.parentElement;

    const status = filme.querySelector('.status');

    if (status.innerText === "Não assistido") {
        status.innerText = "Assistido";
        filme.classList.add('assistido');
    } else {
        status.innerText = "Não assistido";
        filme.classList.remove('assistido');
    }
}

export default BotaoStatus;
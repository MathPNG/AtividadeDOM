const BotaoExcluir = () => {
    const botao = document.createElement('button');
    botao.innerHTML = '<i class="fa-solid fa-x"></i>';
    botao.addEventListener('click', excluirFilme);
    return botao;
}

const excluirFilme = (evento) => {
    const botao = evento.target.closest('button');
    const filme = botao.parentElement;
    filme.remove();
}

export default BotaoExcluir;
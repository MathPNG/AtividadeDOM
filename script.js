import BotaoStatus from "./componentes/mudaStatus.js";
import BotaoExcluir from "./componentes/excluirFilme.js";

const botaoAdicionar = document.querySelector('[data-form-button]');

const criarFilme = (evento) => {
    evento.preventDefault();

    const lista = document.querySelector('[data-list]');
    const inputNome = document.querySelector('[data-form-nome]');
    const inputGenero = document.querySelector('[data-form-genero]');

    const nome = inputNome.value;
    const genero = inputGenero.value;

    const filme = document.createElement('li');
    filme.classList.add('filme');

    const info = document.createElement('div');
    info.innerHTML = `
        <p><strong>${nome}</strong></p>
        <p>${genero}</p>
        <p class="status">Não assistido</p>
    `;

    filme.appendChild(info);
    filme.appendChild(BotaoStatus());
    filme.appendChild(BotaoExcluir());

    lista.appendChild(filme);

    inputNome.value = '';
    inputGenero.value = '';
};

botaoAdicionar.addEventListener('click', criarFilme);
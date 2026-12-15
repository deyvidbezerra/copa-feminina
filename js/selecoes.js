const botoes = document.querySelectorAll('.filtro');
const cards = document.querySelectorAll('.card');
const campoBusca = document.getElementById('busca');
const resultado = document.getElementById('resultado');
const aviso = document.getElementById('aviso');

let filtroAtual = 'todas';

function normalizar(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/-/g, ' ')
        .toLowerCase();
}

function atualizarLista() {

    const original = campoBusca.value;
    const apenasLetras = original.replace(/[^\p{L}\s\-']/gu, '');

    if (original !== apenasLetras) {
        campoBusca.value = apenasLetras;
        aviso.textContent = 'Digite apenas letras.';
    } else {
        aviso.textContent = '';
    }

    const texto = normalizar(apenasLetras.trim());
    let visiveis = 0;

    cards.forEach(function (card) {
        const nome = normalizar(card.querySelector('h3').textContent);
        const confederacao = card.dataset.confederacao;

        const passaFiltro = filtroAtual === 'todas' || confederacao === filtroAtual;
        const passaBusca = nome.includes(texto);

        if (passaFiltro && passaBusca) {
            card.hidden = false;
            visiveis++;
        } else {
            card.hidden = true;
        }
    });

    if (visiveis === 0) {
        resultado.textContent = 'Nenhuma seleção encontrada';
    } else if (visiveis === 1) {
        resultado.textContent = 'Mostrando 1 seleção';
    } else {
        resultado.textContent = 'Mostrando ' + visiveis + ' seleções';
    }
}

botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
        botoes.forEach(function (b) { b.classList.remove('ativo'); });
        botao.classList.add('ativo');
        filtroAtual = botao.dataset.filtro;
        atualizarLista();
    });
});


campoBusca.addEventListener('input', atualizarLista);

const lista = document.getElementById('selecoes');

Array.from(cards)
    .sort(function (a, b) {
        const nomeA = a.querySelector('h3').textContent.trim();
        const nomeB = b.querySelector('h3').textContent.trim();
        return nomeA.localeCompare(nomeB, 'pt-BR');
    })
    .forEach(function (card) {
        lista.appendChild(card);
    });
    
atualizarLista();
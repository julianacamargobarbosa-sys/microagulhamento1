
Action: file_editor create /app/site_microagulhamento/script.js --file-text "/* ==========================================================
   SCRIPT DO SITE - MICROAGULHAMENTO
   Juliana Camargo - Colégio Gabriel de Lara
   ========================================================== */

// ---------- MENU DE CONFIGURAÇÃO (três pontinhos) ----------
const botaoConfig = document.getElementById('botaoConfig');
const menuConfig = document.getElementById('menuConfig');

botaoConfig.addEventListener('click', (e) => {
    e.stopPropagation();
    menuConfig.classList.toggle('ativo');
});

// Fecha o menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!menuConfig.contains(e.target) && !botaoConfig.contains(e.target)) {
        menuConfig.classList.remove('ativo');
    }
});

// Ações do menu de configuração
document.querySelectorAll('.menu-config a').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const acao = item.textContent.trim();

        if (acao === 'Compartilhar') {
            if (navigator.share) {
                navigator.share({
                    title: 'Site sobre Microagulhamento',
                    text: 'Confira o trabalho da Juliana Camargo sobre microagulhamento!',
                    url: window.location.href
                });
            } else {
                alert('Link copiado! Compartilhe: ' + window.location.href);
            }
        } else if (acao === 'Imprimir') {
            window.print();
        } else if (acao === 'Modo escuro') {
            document.body.classList.toggle('modo-escuro');
        } else if (acao === 'Sobre o site') {
            alert('Site desenvolvido por Juliana Camargo\nColégio Gabriel de Lara - Matinhos/PR\nTema: Microagulhamento');
        }
        menuConfig.classList.remove('ativo');
    });
});

// ---------- PESQUISA (lupa) ----------
const campoPesquisa = document.getElementById('campoPesquisa');
const botaoLupa = document.getElementById('botaoLupa');

function realizarPesquisa() {
    const termo = campoPesquisa.value.trim().toLowerCase();

    // Remove destaques anteriores
    document.querySelectorAll('.destaque-pesquisa').forEach(el => {
        const pai = el.parentNode;
        pai.replaceChild(document.createTextNode(el.textContent), el);
        pai.normalize();
    });

    if (termo === '') {
        return;
    }

    // Procura o termo em todos os tópicos
    const topicos = document.querySelectorAll('.topico, .introducao, .conclusao');
    let primeiroEncontrado = null;

    topicos.forEach(topico => {
        const textos = topico.querySelectorAll('p, li, h3, h4');
        textos.forEach(el => {
            if (el.textContent.toLowerCase().includes(termo)) {
                destacarTermo(el, termo);
                if (!primeiroEncontrado) primeiroEncontrado = topico;
            }
        });
    });

    if (primeiroEncontrado) {
        primeiroEncontrado.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        alert('Nenhum resultado encontrado para: \"' + termo + '\"');
    }
}

function destacarTermo(elemento, termo) {
    const regex = new RegExp('(' + termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    const html = elemento.innerHTML;
    if (!html.includes('<span class=\"destaque-pesquisa\">')) {
        elemento.innerHTML = html.replace(regex, '<span class=\"destaque-pesquisa\">$1</span>');
    }
}

botaoLupa.addEventListener('click', realizarPesquisa);
campoPesquisa.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') realizarPesquisa();
});

// ---------- ROLAGEM SUAVE ----------
document.querySelectorAll('a[href^=\"#\"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const alvo = document.querySelector(link.getAttribute('href'));
        if (alvo) {
            e.preventDefault();
            alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ---------- MENSAGEM DE BOAS-VINDAS NO CONSOLE ----------
console.log('%c✦ Site sobre Microagulhamento ✦', 'color: #c97b8b; font-size: 20px; font-weight: bold;');
console.log('Desenvolvido por Juliana Camargo - Colégio Gabriel de Lara - Matinhos/PR');
"

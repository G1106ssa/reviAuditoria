// Estado da Aplicação
let state = {
    currentTab: 'conceitos',
    filtroAtual: 'todas',
    paginaAtual: 1,
    questoesPorPagina: 5,
    progresso: {},
    favoritos: new Set(),
    fontSize: 16,
    focoAtivo: false,
    questaoFocoIndex: 0
};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
    renderizarConceitos();
    verificarStreak();
    atualizarUI();
    setupKeyboardNavigation();

    // Verificar dica do dia
    const ultimaDica = localStorage.getItem('ultimaDica');
    const hoje = new Date().toDateString();
    if (ultimaDica !== hoje) {
        mostrarNovaDica();
        localStorage.setItem('ultimaDica', hoje);
    }
});

// Persistência de Dados
function carregarDados() {
    const dadosSalvos = localStorage.getItem('sefaz_progresso');
    if (dadosSalvos) {
        state.progresso = JSON.parse(dadosSalvos);
    }

    const favSalvos = localStorage.getItem('sefaz_favoritos');
    if (favSalvos) {
        state.favoritos = new Set(JSON.parse(favSalvos));
    }

    const fonteSalva = localStorage.getItem('sefaz_fonte');
    if (fonteSalva) {
        state.fontSize = parseInt(fonteSalva);
        document.documentElement.style.setProperty('--font-size-base', state.fontSize + 'px');
    }

    const tema = localStorage.getItem('sefaz_tema');
    if (tema) {
        document.documentElement.setAttribute('data-theme', tema);
    }
}

function salvarProgresso() {
    localStorage.setItem('sefaz_progresso', JSON.stringify(state.progresso));
    localStorage.setItem('sefaz_favoritos', JSON.stringify([...state.favoritos]));
    atualizarEstatisticas();
}

// Sistema de Questões Interativas
function renderizarQuestoes() {
    const container = document.getElementById('questions-container');
    const questoesFiltradas = getQuestoesFiltradas();

    if (questoesFiltradas.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h3>Nenhuma questão encontrada</h3>
                <p>Tente ajustar os filtros ou a busca.</p>
            </div>`;
        document.getElementById('pagination').innerHTML = '';
        return;
    }

    const inicio = (state.paginaAtual - 1) * state.questoesPorPagina;
    const fim = inicio + state.questoesPorPagina;
    const questoesPagina = questoesFiltradas.slice(inicio, fim);

    container.innerHTML = questoesPagina.map((q, index) => {
        const progresso = state.progresso[q.numero] || {};
        const isFavorita = state.favoritos.has(q.numero);
        const jaRespondida = progresso.respostaUsuario !== undefined;
        // Check strict equality but handle case sensitivity if necessary (assuming data is clean primarily)
        // Data seems to be clean: "Certo", "Errado", "a", "b", "c", etc.
        const acertou = jaRespondida && progresso.respostaUsuario === q.respostaCorreta;

        let alternativasHTML = '';
        if (q.alternativas) {
            alternativasHTML = `
                <div class="alternativas-list">
                    ${q.alternativas.map(alt => {
                const letra = alt.charAt(0);
                const isSelected = progresso.respostaUsuario === letra;
                const isCorrect = letra === q.respostaCorreta;
                const isWrong = isSelected && !isCorrect;

                let classe = '';
                if (jaRespondida) {
                    if (isCorrect) classe = 'correct disabled';
                    else if (isWrong) classe = 'wrong disabled';
                    else classe = 'disabled';
                }

                // data-letra is critical for correct highlighting logic in update
                return `
                            <div class="alternativa ${classe}" onclick="responderQuestao('${q.numero}', '${letra}')" data-letra="${letra}">
                                <span class="alternativa-label">${letra.toUpperCase()})</span>
                                <span>${alt.substring(3)}</span>
                                ${isCorrect && jaRespondida ? '<span class="feedback-icon">✓</span>' : ''}
                                ${isWrong ? '<span class="feedback-icon">✗</span>' : ''}
                            </div>
                        `;
            }).join('')}
                </div>
            `;
        } else {
            // Certo ou Errado
            alternativasHTML = `
                <div class="alternativas-list">
                    ${['Certo', 'Errado'].map((opcao, idx) => {
                const valor = idx === 0 ? 'Certo' : 'Errado';
                const isSelected = progresso.respostaUsuario === valor;
                const isCorrect = valor === q.respostaCorreta;
                const isWrong = isSelected && !isCorrect;

                let classe = '';
                if (jaRespondida) {
                    if (isCorrect) classe = 'correct disabled';
                    else if (isWrong) classe = 'wrong disabled';
                    else classe = 'disabled';
                }

                // For C/E we don't put data-letra "a/b", we can put data-resposta or just rely on text
                // but better to be consistent. Let's add data-letra so logic is uniform.
                return `
                            <div class="alternativa ${classe}" onclick="responderQuestao('${q.numero}', '${valor}')" data-letra="${valor}">
                                <span class="alternativa-label">${idx === 0 ? 'C' : 'E'}</span>
                                <span>${opcao}</span>
                                ${isCorrect && jaRespondida ? '<span class="feedback-icon">✓</span>' : ''}
                                ${isWrong ? '<span class="feedback-icon">✗</span>' : ''}
                            </div>
                        `;
            }).join('')}
                </div>
            `;
        }

        return `
            <div class="question-card ${q.categoria}" id="questao-${q.numero}">
                <div class="question-header">
                    <div class="question-meta">
                        <span class="question-number">${q.numero}</span>
                        <span class="badge badge-${q.categoria}">${q.categoria.replace('-', ' ').toUpperCase()}</span>
                        <span style="color: var(--text-secondary); font-size: 0.9rem;">${q.tipo}</span>
                    </div>
                    <div class="question-actions">
                        <button class="btn-action ${isFavorita ? 'active' : ''}" onclick="toggleFavorito('${q.numero}')" title="Favoritar">
                            ${isFavorita ? '⭐' : '☆'}
                        </button>
                        <button class="btn-action" onclick="entrarModoFoco('${q.numero}')" title="Modo Foco">
                            🔍
                        </button>
                    </div>
                </div>
                <div class="question-fonte">📚 ${q.fonte}</div>
                <div class="question-enunciado">${q.enunciado}</div>
                
                ${alternativasHTML}
                
                <div class="resultado-box ${acertou ? 'acerto' : 'erro'} ${jaRespondida ? 'show' : ''}" id="resultado-${q.numero}">
                    ${acertou ? '✓ Acertou! Parabéns!' : '✗ Errado. Revise o conceito!'}
                    <div style="margin-top: 0.5rem; font-weight: 700;">
                        Resposta correta: ${q.respostaCorreta}
                    </div>
                </div>

                <div class="comentario-box ${jaRespondida ? 'show' : ''}" id="comentario-${q.numero}">
                    <h5>💡 Comentário e Base Jurídica:</h5>
                    <p>${q.comentario || 'Comentário em elaboração...'}</p>
                    <div style="margin-top: 0.8rem; padding-top: 0.8rem; border-top: 1px solid var(--border-color); font-size: 0.85rem; color: var(--text-secondary);">
                        <strong>Tópico:</strong> ${q.topico || 'Geral'}
                    </div>
                </div>

                ${!jaRespondida ? `
                    <div style="text-align: center; margin-top: 1rem; padding: 1rem; background: var(--bg-color); border-radius: 8px; color: var(--text-secondary);">
                        👆 Clique em uma alternativa para responder
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');

    renderizarPaginacao(questoesFiltradas.length);
    atualizarEstatisticas();
}

function responderQuestao(numero, resposta) {
    if (state.progresso[numero]) return; // Já respondida

    const questao = questoes.find(q => q.numero === numero);

    // Helper para normalizar strings (remove espaços e deixa minúsculo)
    const normalize = (str) => String(str).trim().toLowerCase();

    const respostaUser = normalize(resposta);
    const respostaCerta = normalize(questao.respostaCorreta);

    const acertou = respostaUser === respostaCerta;

    console.log(`Questão ${numero}: Respondido '${resposta}' (norm: '${respostaUser}') | Correto '${questao.respostaCorreta}' (norm: '${respostaCerta}') | Acertou: ${acertou}`);

    state.progresso[numero] = {
        respostaUsuario: resposta, // Mantém original para display
        acertou: acertou,
        data: new Date().toISOString(),
        categoria: questao.categoria
    };

    salvarProgresso();

    // Mostrar resultado com animação
    const resultadoBox = document.getElementById(`resultado-${numero}`);
    const comentarioBox = document.getElementById(`comentario-${numero}`);

    if (resultadoBox) {
        resultadoBox.classList.remove('acerto', 'erro');
        resultadoBox.classList.add(acertou ? 'acerto' : 'erro');
        resultadoBox.innerHTML = `
            ${acertou ? '✓ Acertou! Parabéns!' : '✗ Errado. Revise o conceito!'}
            <div style="margin-top: 0.5rem; font-weight: 700;">
                Resposta correta: ${questao.respostaCorreta}
            </div>
        `;
        resultadoBox.classList.add('show');
    }
    if (comentarioBox) comentarioBox.classList.add('show');

    // Atualizar visual das alternativas
    const card = document.getElementById(`questao-${numero}`);
    if (card) {
        const alternativas = card.querySelectorAll('.alternativa');

        alternativas.forEach(alt => {
            const dataLetra = alt.getAttribute('data-letra');
            // Fallback robusto
            let letra = dataLetra;
            if (!letra) {
                if (alt.textContent.toLowerCase().includes('certo')) letra = 'Certo';
                else if (alt.textContent.toLowerCase().includes('errado')) letra = 'Errado';
                else letra = alt.getAttribute('data-letra'); // Tenta de novo ou mantem undefined
            }

            const valLetra = normalize(letra);

            alt.classList.add('disabled');

            if (valLetra === respostaCerta) {
                // É a alternativa correta
                alt.classList.add('correct');
                if (!alt.innerHTML.includes('✓')) {
                    alt.innerHTML += '<span class="feedback-icon">✓</span>';
                }
            }

            if (valLetra === respostaUser && !acertou) {
                // Usuário marcou esta e errou
                alt.classList.add('wrong');
                if (!alt.innerHTML.includes('✗')) {
                    alt.innerHTML += '<span class="feedback-icon">✗</span>';
                }
            }
        });
    }

    // Feedback visual
    showToast(acertou ? '✓ Resposta correta!' : '✗ Resposta incorreta', acertou ? 'success' : 'error');

    // Atualizar dashboard se estiver visível
    if (state.currentTab === 'dashboard') {
        renderizarDashboard();
    }
}

function toggleFavorito(numero) {
    if (state.favoritos.has(numero)) {
        state.favoritos.delete(numero);
        showToast('Removido dos favoritos');
    } else {
        state.favoritos.add(numero);
        showToast('⭐ Adicionado aos favoritos!');
    }
    localStorage.setItem('sefaz_favoritos', JSON.stringify([...state.favoritos]));
    renderizarQuestoes();
    atualizarEstatisticas();
}

// Filtros e Busca
function getQuestoesFiltradas() {
    let resultado = [...questoes];

    // Filtro por categoria/status
    if (state.filtroAtual === 'nao-respondidas') {
        resultado = resultado.filter(q => !state.progresso[q.numero]);
    } else if (state.filtroAtual === 'erradas') {
        resultado = resultado.filter(q => state.progresso[q.numero] && !state.progresso[q.numero].acertou);
    } else if (state.filtroAtual === 'favoritas') {
        resultado = resultado.filter(q => state.favoritos.has(q.numero));
    }

    // Busca por texto
    const termo = document.getElementById('search-input')?.value.toLowerCase() || '';
    if (termo) {
        resultado = resultado.filter(q =>
            q.enunciado.toLowerCase().includes(termo) ||
            (q.comentario && q.comentario.toLowerCase().includes(termo)) ||
            q.topico?.toLowerCase().includes(termo)
        );
    }

    return resultado;
}

function filterQuestions(filtro, btn) {
    state.filtroAtual = filtro;
    state.paginaAtual = 1;

    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    renderizarQuestoes();
}

let searchTimeout;
function debounceSearch() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        state.paginaAtual = 1;
        renderizarQuestoes();
    }, 300);
}

// Paginação
function renderizarPaginacao(totalQuestoes) {
    const totalPaginas = Math.ceil(totalQuestoes / state.questoesPorPagina);
    const paginationDiv = document.getElementById('pagination');

    if (totalPaginas <= 1) {
        paginationDiv.innerHTML = '';
        return;
    }

    let html = `
        <button class="page-btn" onclick="mudarPagina(${state.paginaAtual - 1})" ${state.paginaAtual === 1 ? 'disabled' : ''}>
            ←
        </button>
    `;

    for (let i = 1; i <= totalPaginas; i++) {
        if (i === 1 || i === totalPaginas || (i >= state.paginaAtual - 1 && i <= state.paginaAtual + 1)) {
            html += `<button class="page-btn ${i === state.paginaAtual ? 'active' : ''}" onclick="mudarPagina(${i})">${i}</button>`;
        } else if (i === state.paginaAtual - 2 || i === state.paginaAtual + 2) {
            html += `<span style="padding: 0.5rem;">...</span>`;
        }
    }

    html += `
        <button class="page-btn" onclick="mudarPagina(${state.paginaAtual + 1})" ${state.paginaAtual === totalPaginas ? 'disabled' : ''}>
            →
        </button>
    `;

    paginationDiv.innerHTML = html;
}

function mudarPagina(pagina) {
    state.paginaAtual = pagina;
    renderizarQuestoes();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Conceitos (Flashcards)
let conceitosEstudados = new Set();

function renderizarConceitos() {
    const grid = document.getElementById('concepts-grid');
    if (!grid) return; // Se não estiver na aba certa, pode não existir, mas o JS carrega sempre

    const salvos = localStorage.getItem('sefaz_conceitos');
    if (salvos) conceitosEstudados = new Set(JSON.parse(salvos));

    grid.innerHTML = conceitos.map((c, index) => {
        const estudado = conceitosEstudados.has(index);
        return `
            <div class="concept-card ${estudado ? 'flipped' : ''}" onclick="virarConceito(${index}, this)">
                <div class="concept-front">
                    <h4>${c.titulo}</h4>
                    ${estudado ? '<span style="color: var(--success); font-size: 0.8rem;">✓ Estudado</span>' : '<p style="color: var(--text-secondary); font-size: 0.9rem;">Clique para revelar</p>'}
                </div>
                <div class="concept-back">
                    <h4>${c.titulo}</h4>
                    <p>${c.definicao}</p>
                </div>
            </div>
        `;
    }).join('');

    atualizarContadorConceitos();
}

function virarConceito(index, element) {
    element.classList.toggle('flipped');
    if (element.classList.contains('flipped')) {
        conceitosEstudados.add(index);
        localStorage.setItem('sefaz_conceitos', JSON.stringify([...conceitosEstudados]));
        atualizarContadorConceitos();
    }
}

function atualizarContadorConceitos() {
    const count = conceitosEstudados.size;
    const counterEl = document.getElementById('conceitos-studied');
    if (counterEl) counterEl.textContent = `${count}/${conceitos.length} estudados`;
}

// Dashboard e Estatísticas
function atualizarEstatisticas() {
    const total = questoes.length;
    const respondidas = Object.keys(state.progresso).length;
    const acertos = Object.values(state.progresso).filter(p => p.acertou).length;
    const erros = respondidas - acertos;
    const taxa = respondidas > 0 ? Math.round((acertos / respondidas) * 100) : 0;

    // Sidebar
    const elResolvidas = document.getElementById('stat-resolvidas');
    if (elResolvidas) elResolvidas.textContent = `${respondidas}/${total}`;

    const elAcerto = document.getElementById('stat-acerto');
    if (elAcerto) elAcerto.textContent = `${taxa}%`;

    const elFavoritas = document.getElementById('stat-favoritas');
    if (elFavoritas) elFavoritas.textContent = state.favoritos.size;

    const comentadasTotal = questoes.filter(q => q.categoria === 'comentada').length;
    const comentadasEstudadas = questoes.filter(q => q.categoria === 'comentada' && state.progresso[q.numero]).length;

    const elComentadas = document.getElementById('stat-comentadas');
    if (elComentadas) elComentadas.textContent = `${comentadasEstudadas}/${comentadasTotal}`;

    // Progress bars
    const progResolvidas = document.getElementById('prog-resolvidas');
    if (progResolvidas) progResolvidas.style.width = `${(respondidas / total) * 100}%`;

    const progAcerto = document.getElementById('prog-acerto');
    if (progAcerto) progAcerto.style.width = `${taxa}%`;

    const progComentadas = document.getElementById('prog-comentadas');
    if (progComentadas) progComentadas.style.width = `${(comentadasEstudadas / comentadasTotal) * 100}%`;
}

function renderizarDashboard() {
    const respondidas = Object.keys(state.progresso).length;
    const acertos = Object.values(state.progresso).filter(p => p.acertou).length;
    const erros = respondidas - acertos;
    const pendentes = questoes.length - respondidas;
    const taxa = respondidas > 0 ? Math.round((acertos / respondidas) * 100) : 0;

    // Cards principais
    document.getElementById('dash-acertos').textContent = acertos;
    document.getElementById('dash-erros').textContent = erros;
    document.getElementById('dash-pendentes').textContent = pendentes;
    document.getElementById('dash-precisao').textContent = `${taxa}%`;

    // Charts por categoria
    ['comentada', 'nao-comentada', 'complementar'].forEach(cat => {
        const totalCat = questoes.filter(q => q.categoria === cat).length;
        const respCat = questoes.filter(q => q.categoria === cat && state.progresso[q.numero]).length;
        const acertoCat = questoes.filter(q => q.categoria === cat && state.progresso[q.numero]?.acertou).length;
        const taxaCat = respCat > 0 ? Math.round((acertoCat / respCat) * 100) : 0;

        const chartEl = document.getElementById(`chart-${cat === 'nao-comentada' ? 'nao-comentadas' : cat + 's'}`);
        if (chartEl) {
            chartEl.style.width = `${taxaCat}%`;
            chartEl.textContent = `${taxaCat}%`;
            chartEl.className = `progress-fill-chart ${taxaCat >= 70 ? 'fill-good' : taxaCat >= 40 ? 'fill-medium' : 'fill-bad'}`;
        }
    });

    // Log de atividades recentes
    const atividades = Object.entries(state.progresso)
        .sort((a, b) => new Date(b[1].data) - new Date(a[1].data))
        .slice(0, 10);

    const logContainer = document.getElementById('activity-log');
    if (atividades.length > 0) {
        logContainer.innerHTML = atividades.map(([num, prog]) => {
            const q = questoes.find(quest => quest.numero === num);
            const data = new Date(prog.data).toLocaleDateString('pt-BR');
            const hora = new Date(prog.data).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            return `
                <div style="padding: 0.8rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>Questão ${num}</strong> - ${q?.topico || 'Geral'}
                        <div style="font-size: 0.85rem; color: var(--text-secondary);">${data} às ${hora}</div>
                    </div>
                    <span style="color: ${prog.acertou ? 'var(--success)' : 'var(--danger)'}; font-weight: 700;">
                        ${prog.acertou ? '✓ Acerto' : '✗ Erro'}
                    </span>
                </div>
            `;
        }).join('');
    }
}

// Modo Foco
function toggleFocusMode() {
    state.focoAtivo = !state.focoAtivo;
    const overlay = document.getElementById('focus-mode');

    if (state.focoAtivo) {
        const questoesFiltradas = getQuestoesFiltradas();
        if (questoesFiltradas.length === 0) {
            showToast('Nenhuma questão disponível para o modo foco');
            state.focoAtivo = false;
            return;
        }
        entrarModoFoco(questoesFiltradas[0].numero);
        overlay.classList.add('active');
    } else {
        overlay.classList.remove('active');
        state.focoAtivo = false;
    }
}

function entrarModoFoco(numero) {
    const q = questoes.find(quest => quest.numero === numero);
    if (!q) return;

    state.questaoFocoIndex = getQuestoesFiltradas().findIndex(quest => quest.numero === numero);

    document.getElementById('focus-number').textContent = parseInt(numero);

    // Reutiliza a lógica de renderização mas em formato limpo
    const progresso = state.progresso[q.numero] || {};
    const jaRespondida = progresso.respostaUsuario !== undefined;

    let html = `
        <div class="question-card ${q.categoria}" style="margin-bottom: 2rem;">
            <div class="question-header">
                <div class="question-meta">
                    <span class="question-number">${q.numero}</span>
                    <span class="badge badge-${q.categoria}">${q.categoria.toUpperCase()}</span>
                </div>
            </div>
            <div class="question-fonte">📚 ${q.fonte}</div>
            <div class="question-enunciado" style="font-size: 1.2rem;">${q.enunciado}</div>
    `;

    if (q.alternativas) {
        html += `<div class="alternativas-list">`;
        q.alternativas.forEach(alt => {
            const letra = alt.charAt(0);
            html += `
                <div class="alternativa" onclick="responderFoco('${numero}', '${letra}')" id="foco-alt-${letra}" data-letra="${letra}">
                    <span class="alternativa-label">${letra.toUpperCase()})</span>
                    <span>${alt.substring(3)}</span>
                </div>
            `;
        });
        html += `</div>`;
    } else {
        // Certo/Errado logic for Foco Mode was missing in original code properly
        html += `<div class="alternativas-list">`;
        ['Certo', 'Errado'].forEach((opcao, idx) => {
            const valor = idx === 0 ? 'Certo' : 'Errado';
            html += `
                <div class="alternativa" onclick="responderFoco('${numero}', '${valor}')" id="foco-alt-${valor}" data-letra="${valor}">
                    <span class="alternativa-label">${valor.charAt(0)}</span>
                    <span>${opcao}</span>
                </div>
            `;
        });
        html += `</div>`;
    }

    html += `
            <div class="resultado-box ${progresso.acertou ? 'acerto' : 'erro'} ${jaRespondida ? 'show' : ''}" id="foco-resultado">
                ${progresso.acertou ? '✓ Acertou!' : '✗ Errado'}
                <div>Resposta: ${q.respostaCorreta}</div>
            </div>
            <div class="comentario-box ${jaRespondida ? 'show' : ''}" id="foco-comentario">
                <h5>💡 Comentário:</h5>
                <p>${q.comentario}</p>
            </div>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-top: 2rem;">
            <button class="button" onclick="navegarFoco(-1)" ${state.questaoFocoIndex === 0 ? 'disabled' : ''}>← Anterior</button>
            <button class="button secondary" onclick="navegarFoco(1)">Próxima →</button>
        </div>
    `;

    document.getElementById('focus-content').innerHTML = html;

    // Se já respondida, mostrar estado
    if (jaRespondida) {
        marcarAlternativaFoco(q.numero, progresso.respostaUsuario);
    }
}

function responderFoco(numero, resposta) {
    responderQuestao(numero, resposta);
    marcarAlternativaFoco(numero, resposta);

    // Mostrar no foco também
    setTimeout(() => {
        const fr = document.getElementById('foco-resultado');
        const fc = document.getElementById('foco-comentario');
        if (fr) fr.classList.add('show');
        if (fc) fc.classList.add('show');
    }, 100);
}

function marcarAlternativaFoco(numero, resposta) {
    const q = questoes.find(quest => quest.numero === numero);
    const alternativas = document.querySelectorAll('#focus-content .alternativa');

    alternativas.forEach(alt => {
        const dataLetra = alt.getAttribute('data-letra');
        const letra = dataLetra ? dataLetra : (alt.innerText.includes('Certo') ? 'Certo' : 'Errado');

        alt.classList.add('disabled');

        if (letra === q.respostaCorreta) {
            alt.classList.add('correct');
            if (!alt.innerHTML.includes('✓')) alt.innerHTML += '<span class="feedback-icon">✓</span>';
        } else if (letra === resposta && resposta !== q.respostaCorreta) {
            alt.classList.add('wrong');
            if (!alt.innerHTML.includes('✗')) alt.innerHTML += '<span class="feedback-icon">✗</span>';
        }
    });
}

function navegarFoco(direcao) {
    const questoesFiltradas = getQuestoesFiltradas();
    const novoIndex = state.questaoFocoIndex + direcao;

    if (novoIndex >= 0 && novoIndex < questoesFiltradas.length) {
        entrarModoFoco(questoesFiltradas[novoIndex].numero);
    }
}

// Utilitários
function switchTab(tabName, btn) {
    state.currentTab = tabName;

    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    const tab = document.getElementById(tabName);
    if (tab) tab.classList.add('active');

    document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    if (tabName === 'simulado') {
        renderizarQuestoes();
    } else if (tabName === 'dashboard') {
        renderizarDashboard();
    } else if (tabName === 'conceitos') {
        renderizarConceitos();
    }
}

function toggleTheme() {
    const atual = document.documentElement.getAttribute('data-theme');
    const novo = atual === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', novo);
    localStorage.setItem('sefaz_tema', novo);
}

function adjustFontSize(delta) {
    state.fontSize = Math.max(12, Math.min(24, state.fontSize + delta));
    document.documentElement.style.setProperty('--font-size-base', state.fontSize + 'px');
    localStorage.setItem('sefaz_fonte', state.fontSize);
}

function resetProgress() {
    if (confirm('⚠️ Tem certeza que deseja apagar TODO o progresso? Esta ação não pode ser desfeita.')) {
        state.progresso = {};
        state.favoritos.clear();
        conceitosEstudados.clear();
        localStorage.removeItem('sefaz_progresso');
        localStorage.removeItem('sefaz_favoritos');
        localStorage.removeItem('sefaz_conceitos');
        showToast('Progresso resetado com sucesso');
        atualizarUI();
    }
}

function verificarStreak() {
    const hoje = new Date().toDateString();
    const ultimoAcesso = localStorage.getItem('sefaz_ultimo_acesso');
    let streak = parseInt(localStorage.getItem('sefaz_streak') || 0);

    if (ultimoAcesso) {
        const ultimo = new Date(ultimoAcesso);
        const diff = (new Date() - ultimo) / (1000 * 60 * 60 * 24);

        if (diff > 1 && diff < 2) {
            streak++;
        } else if (diff >= 2) {
            streak = 1;
        }
    } else {
        streak = 1;
    }

    localStorage.setItem('sefaz_streak', streak);
    localStorage.setItem('sefaz_ultimo_acesso', hoje);

    if (streak > 1) {
        const badge = document.getElementById('streak-badge');
        if (badge) {
            badge.style.display = 'flex';
            document.getElementById('streak-count').textContent = streak;
        }
    }
}

function mostrarNovaDica() {
    const dicas = [
        "O Planejamento de Auditoria não é uma fase isolada. É um processo contínuo e iterativo que começa na aceitação do cliente.",
        "Materialidade não é apenas valor monetário! Erros qualitativos (ex: fraude) podem ser materialmente relevantes mesmo sendo pequenos.",
        "Ceticismo profissional é obrigatório: o auditor deve questionar a confiabilidade de evidências e responderas da administração.",
        "Na Asseguração Razoável, o auditor reduz o risco a um nível BAIXO (não apenas aceitável).",
        "Documentação deve ser clara o suficiente para que um auditor experiente (que não participou) entenda o trabalho realizado."
    ];
    const dica = dicas[Math.floor(Math.random() * dicas.length)];
    const dicaEl = document.getElementById('daily-tip-text');
    if (dicaEl) dicaEl.textContent = dica;
}

function showToast(mensagem, tipo = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeftColor = tipo === 'success' ? 'var(--success)' : tipo === 'error' ? 'var(--danger)' : 'var(--accent)';
    toast.textContent = mensagem;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (state.focoAtivo) {
            if (e.key === 'Escape') toggleFocusMode();
            if (e.key === 'ArrowLeft') navegarFoco(-1);
            if (e.key === 'ArrowRight') navegarFoco(1);
        } else {
            if (e.key === 'ArrowLeft' && state.paginaAtual > 1) mudarPagina(state.paginaAtual - 1);
            if (e.key === 'ArrowRight') mudarPagina(state.paginaAtual + 1);
            if (e.key.toLowerCase() === 'f') toggleFocusMode();
        }
    });
}

function atualizarUI() {
    atualizarEstatisticas();
    if (state.currentTab === 'simulado') renderizarQuestoes();
}

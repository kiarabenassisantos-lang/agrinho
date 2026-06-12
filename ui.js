/**
 * Gerenciamento da Interface do Usuário (UI)
 */

function updateStats() {
    document.getElementById('money').innerText = Math.floor(GameState.money);
    document.getElementById('day').innerText = GameState.day;
    
    const ecoScore = Math.floor(GameState.ecoScore);
    document.getElementById('eco-score').innerText = `${ecoScore}%`;
    document.getElementById('eco-bar').style.width = `${ecoScore}%`;
    
    // Mudar cor da barra baseado na sustentabilidade
    const bar = document.getElementById('eco-bar');
    if (ecoScore < 30) bar.style.backgroundColor = '#f44336';
    else if (ecoScore < 70) bar.style.backgroundColor = '#ffc107';
    else bar.style.backgroundColor = '#4caf50';
}

function renderGrid() {
    const grid = document.getElementById('farm-grid');
    grid.innerHTML = '';
    
    GameState.plots.forEach((plot, index) => {
        const plotEl = document.createElement('div');
        plotEl.className = 'plot';
        if (plot.watered) plotEl.classList.add('watered');
        
        let content = '';
        if (plot.state === 'planted') content = '🌱';
        else if (plot.state === 'growing') content = '🌿';
        else if (plot.state === 'ready') {
            const plant = Object.values(PlantTypes).find(p => p.name === plot.type);
            content = plant.emoji;
            plotEl.classList.add('animate-float');
        }
        
        plotEl.innerHTML = content;
        
        // Adicionar ícone de status (sede)
        if (plot.state !== 'empty' && plot.state !== 'ready' && !plot.watered) {
            const drop = document.createElement('span');
            drop.className = 'status-icon';
            drop.innerText = '💧';
            plotEl.appendChild(drop);
        }
        
        plotEl.onclick = () => handlePlotClick(index);
        grid.appendChild(plotEl);
    });
}

// Configurar botões de controle
document.querySelectorAll('.control-btn').forEach(btn => {
    btn.onclick = function() {
        document.querySelectorAll('.control-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        GameState.currentAction = this.getAttribute('data-action');
    };
});

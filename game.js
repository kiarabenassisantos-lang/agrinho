/**
 * Lógica do Jogo Fazenda Sustentável Agrinho
 */

const GameState = {
    money: 100,
    ecoScore: 50,
    day: 1,
    plots: Array(16).fill(null).map(() => ({
        state: 'empty', // empty, planted, growing, ready
        type: null,
        watered: false,
        age: 0
    })),
    currentAction: 'plant'
};

const PlantTypes = {
    MILHO: { name: 'Milho', emoji: '🌽', cost: 10, value: 25, growthTime: 3, ecoBonus: 2 },
    SOJA: { name: 'Soja', emoji: '🌱', cost: 15, value: 40, growthTime: 4, ecoBonus: 3 },
    ARVORE: { name: 'Árvore Nativa', emoji: '🌳', cost: 30, value: 0, growthTime: 5, ecoBonus: 15 }
};

function initGame() {
    renderGrid();
    updateStats();
    
    // Ciclo de tempo (um "dia" a cada 10 segundos)
    setInterval(nextDay, 10000);
}

function nextDay() {
    GameState.day++;
    
    GameState.plots.forEach((plot, index) => {
        if (plot.state === 'planted' || plot.state === 'growing') {
            if (plot.watered) {
                plot.age++;
                plot.watered = false; // Solo seca no novo dia
                
                const plant = Object.values(PlantTypes).find(p => p.name === plot.type);
                if (plot.age >= plant.growthTime) {
                    plot.state = 'ready';
                } else {
                    plot.state = 'growing';
                }
            } else {
                // Se não regar, a sustentabilidade cai um pouco
                GameState.ecoScore = Math.max(0, GameState.ecoScore - 0.5);
            }
        }
    });
    
    updateStats();
    renderGrid();
    showMessage("Um novo dia começou! O solo secou.");
}

function handlePlotClick(index) {
    const plot = GameState.plots[index];
    const action = GameState.currentAction;

    switch(action) {
        case 'plant':
            if (plot.state === 'empty') {
                if (GameState.money >= PlantTypes.MILHO.cost) {
                    GameState.money -= PlantTypes.MILHO.cost;
                    plot.state = 'planted';
                    plot.type = PlantTypes.MILHO.name;
                    plot.age = 0;
                    plot.watered = false;
                    showMessage(`Plantou ${plot.type}! Não esqueça de regar.`);
                } else {
                    showMessage("Dinheiro insuficiente!");
                }
            }
            break;
            
        case 'water':
            if (plot.state !== 'empty' && !plot.watered) {
                plot.watered = true;
                showMessage("Planta regada! Ela vai crescer no próximo dia.");
            }
            break;
            
        case 'harvest':
            if (plot.state === 'ready') {
                const plant = Object.values(PlantTypes).find(p => p.name === plot.type);
                GameState.money += plant.value;
                GameState.ecoScore = Math.min(100, GameState.ecoScore + plant.ecoBonus);
                plot.state = 'empty';
                plot.type = null;
                showMessage(`Colheita realizada! +$${plant.value} e +${plant.ecoBonus}% Sustentabilidade.`);
            }
            break;
            
        case 'eco':
            if (plot.state === 'empty') {
                if (GameState.money >= PlantTypes.ARVORE.cost) {
                    GameState.money -= PlantTypes.ARVORE.cost;
                    plot.state = 'planted';
                    plot.type = PlantTypes.ARVORE.name;
                    plot.age = 0;
                    showMessage("Você plantou uma árvore nativa! Isso ajuda muito o meio ambiente.");
                } else {
                    showMessage("Dinheiro insuficiente para preservar!");
                }
            }
            break;
    }
    
    updateStats();
    renderGrid();
}

function showMessage(text) {
    const msgEl = document.getElementById('game-msg');
    msgEl.innerText = text;
    msgEl.classList.remove('animate-pop');
    void msgEl.offsetWidth; // Trigger reflow
    msgEl.classList.add('animate-pop');
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', initGame);

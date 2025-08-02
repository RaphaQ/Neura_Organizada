// Funções principais do sistema

// Variáveis globais
let currentUser = null;
let tasks = [];
let alarmIntervals = [];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Verificar se o usuário está logado
    checkUserAuth();
    
    // Inicializar alarmes se estiver na página principal
    if (window.location.pathname === '/') {
        loadUserInfo();
        loadTasks();
        startAlarmSystem();
    }
}

// Autenticação
async function checkUserAuth() {
    try {
        const response = await fetch('/api/user-info');
        const result = await response.json();
        
        if (result.success) {
            currentUser = result.user;
        } else if (window.location.pathname === '/') {
            window.location.href = '/login';
        }
    } catch (error) {
        console.error('Erro ao verificar autenticação:', error);
        if (window.location.pathname === '/') {
            window.location.href = '/login';
        }
    }
}

async function loadUserInfo() {
    try {
        const response = await fetch('/api/user-info');
        const result = await response.json();
        
        if (result.success) {
            currentUser = result.user;
            // Atualizar interface com informações do usuário
            updateUserInterface();
        }
    } catch (error) {
        console.error('Erro ao carregar informações do usuário:', error);
    }
}

function updateUserInterface() {
    // Atualizar nome do usuário na navbar se existir
    const userNameElement = document.querySelector('.navbar-nav .nav-link');
    if (userNameElement && currentUser) {
        userNameElement.innerHTML = `<i class="fas fa-user me-1"></i>${currentUser.nome}`;
    }
}

// Logout
async function logout() {
    try {
        const response = await fetch('/api/logout', {
            method: 'POST'
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Limpar alarmes
            clearAllAlarms();
            
            // Redirecionar para login
            window.location.href = '/login';
        }
    } catch (error) {
        console.error('Erro ao fazer logout:', error);
        // Mesmo com erro, redirecionar para login
        window.location.href = '/login';
    }
}

// Sistema de Toast/Notificações
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastBody = document.getElementById('toast-body');
    
    if (!toast || !toastBody) return;
    
    // Remover classes anteriores
    toast.classList.remove('toast-success', 'toast-error', 'toast-warning', 'toast-info');
    
    // Adicionar classe baseada no tipo
    toast.classList.add(`toast-${type}`);
    
    // Definir mensagem
    toastBody.textContent = message;
    
    // Mostrar toast
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
}

// Sistema de Alarmes
function startAlarmSystem() {
    // Verificar alarmes a cada 30 segundos
    setInterval(checkAlarms, 30000);
    
    // Verificar imediatamente
    checkAlarms();
}

function checkAlarms() {
    if (!tasks || tasks.length === 0) return;
    
    const now = new Date();
    
    tasks.forEach(task => {
        if (task.status === 'concluida') return;
        
        const startTime = new Date(task.data_inicio);
        const endTime = new Date(task.data_fim);
        
        // Verificar se é hora de iniciar a tarefa (5 minutos antes)
        const startAlarmTime = new Date(startTime.getTime() - 5 * 60000);
        if (now >= startAlarmTime && now < startTime && !task.start_alarm_shown) {
            showTaskAlarm(task, 'start');
            task.start_alarm_shown = true;
        }
        
        // Verificar se é hora de terminar a tarefa
        if (now >= endTime && !task.end_alarm_shown) {
            showTaskAlarm(task, 'end');
            task.end_alarm_shown = true;
        }
    });
}

function showTaskAlarm(task, type) {
    const modal = document.getElementById('alarmModal');
    const alarmContent = document.getElementById('alarm-content');
    
    if (!modal || !alarmContent) return;
    
    let title, message, icon;
    
    if (type === 'start') {
        title = 'Tarefa Iniciando em Breve!';
        message = `A tarefa "${task.titulo}" começará em 5 minutos.`;
        icon = 'fas fa-play-circle';
    } else {
        title = 'Hora de Finalizar!';
        message = `A tarefa "${task.titulo}" deve ser finalizada agora.`;
        icon = 'fas fa-stop-circle';
    }
    
    alarmContent.innerHTML = `
        <div class="alarm-icon mb-3">
            <i class="${icon}"></i>
        </div>
        <h5>${title}</h5>
        <p class="mb-3">${message}</p>
        <div class="task-details">
            <small class="text-muted">
                <i class="fas fa-clock me-1"></i>
                ${formatDateTime(task.data_inicio)} - ${formatDateTime(task.data_fim)}
            </small>
        </div>
    `;
    
    // Tocar som de alarme
    playAlarmSound();
    
    // Mostrar modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    // Mostrar notificação também
    showToast(message, 'warning');
}

function playAlarmSound() {
    // Criar um beep usando Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
    } catch (error) {
        console.log('Não foi possível tocar o som do alarme:', error);
    }
}

function clearAllAlarms() {
    alarmIntervals.forEach(interval => clearInterval(interval));
    alarmIntervals = [];
}

// Utilitários
function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
}

function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getTaskStatusText(status) {
    const statusMap = {
        'pendente': 'Pendente',
        'em_andamento': 'Em Andamento',
        'concluida': 'Concluída',
        'atrasada': 'Atrasada'
    };
    return statusMap[status] || status;
}

function getTaskTypeText(type) {
    const typeMap = {
        'diaria': 'Diária',
        'semanal': 'Semanal',
        'mensal': 'Mensal'
    };
    return typeMap[type] || type;
}

function isTaskOverdue(task) {
    const now = new Date();
    const endTime = new Date(task.data_fim);
    return now > endTime && task.status !== 'concluida';
}

function getTaskStatus(task) {
    if (task.status === 'concluida') return 'concluida';
    if (isTaskOverdue(task)) return 'atrasada';
    
    const now = new Date();
    const startTime = new Date(task.data_inicio);
    
    if (now >= startTime) return 'em_andamento';
    return 'pendente';
}

// Validação de formulários
function validateTaskForm(formData) {
    const errors = [];
    
    if (!formData.titulo || formData.titulo.trim() === '') {
        errors.push('Título é obrigatório');
    }
    
    if (!formData.data_inicio) {
        errors.push('Data/hora de início é obrigatória');
    }
    
    if (!formData.data_fim) {
        errors.push('Data/hora de fim é obrigatória');
    }
    
    if (formData.data_inicio && formData.data_fim) {
        const startDate = new Date(formData.data_inicio);
        const endDate = new Date(formData.data_fim);
        
        if (startDate >= endDate) {
            errors.push('Data/hora de fim deve ser posterior à data/hora de início');
        }
    }
    
    return errors;
}

// Função para definir data/hora padrão nos campos
function setDefaultDateTime() {
    const now = new Date();
    const startInput = document.getElementById('data_inicio');
    const endInput = document.getElementById('data_fim');
    
    if (startInput) {
        // Definir início para agora
        startInput.value = now.toISOString().slice(0, 16);
    }
    
    if (endInput) {
        // Definir fim para 1 hora depois
        const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
        endInput.value = oneHourLater.toISOString().slice(0, 16);
    }
}

// Inicializar campos de data/hora quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar um pouco para garantir que os elementos estejam carregados
    setTimeout(setDefaultDateTime, 100);
});
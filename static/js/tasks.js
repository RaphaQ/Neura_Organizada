// Gerenciamento de Tarefas

// Variáveis globais para tarefas
let allTasks = [];
let filteredTasks = [];
let currentFilter = 'todas';

// Inicialização das tarefas
document.addEventListener('DOMContentLoaded', function() {
    initializeTasks();
});

function initializeTasks() {
    // Carregar tarefas
    loadTasks();
    
    // Configurar formulário de nova tarefa
    setupTaskForm();
    
    // Configurar formulário de edição
    setupEditTaskForm();
}

// Carregar tarefas do servidor
async function loadTasks() {
    try {
        showLoadingState();
        
        const response = await fetch('/api/tarefas');
        const result = await response.json();
        
        if (result.success) {
            allTasks = result.tarefas || [];
            
            // Atualizar status das tarefas
            allTasks = allTasks.map(task => ({
                ...task,
                computed_status: getTaskStatus(task)
            }));
            
            // Aplicar filtro atual
            applyCurrentFilter();
            
            // Renderizar tarefas
            renderTasks();
        } else {
            showToast(result.message || 'Erro ao carregar tarefas', 'error');
            showEmptyState('Erro ao carregar tarefas');
        }
    } catch (error) {
        console.error('Erro ao carregar tarefas:', error);
        showToast('Erro ao conectar com o servidor', 'error');
        showEmptyState('Erro de conexão');
    }
}

// Configurar formulário de nova tarefa
function setupTaskForm() {
    const form = document.getElementById('taskForm');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const taskData = {
            titulo: formData.get('titulo'),
            descricao: formData.get('descricao'),
            tipo: formData.get('tipo'),
            data_inicio: formData.get('data_inicio'),
            data_fim: formData.get('data_fim')
        };
        
        // Validar dados
        const errors = validateTaskForm(taskData);
        if (errors.length > 0) {
            showToast(errors.join(', '), 'error');
            return;
        }
        
        await createTask(taskData);
    });
}

// Criar nova tarefa
async function createTask(taskData) {
    try {
        const response = await fetch('/api/tarefas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('Tarefa criada com sucesso!', 'success');
            
            // Limpar formulário
            document.getElementById('taskForm').reset();
            setDefaultDateTime();
            
            // Recarregar tarefas
            loadTasks();
        } else {
            showToast(result.message || 'Erro ao criar tarefa', 'error');
        }
    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
        showToast('Erro ao conectar com o servidor', 'error');
    }
}

// Configurar formulário de edição
function setupEditTaskForm() {
    const form = document.getElementById('editTaskForm');
    if (!form) return;
    
    // O evento de submit será tratado pela função updateTask()
}

// Abrir modal de edição
function editTask(taskId) {
    const task = allTasks.find(t => t.id === taskId);
    if (!task) return;
    
    // Preencher formulário de edição
    document.getElementById('edit_task_id').value = task.id;
    document.getElementById('edit_titulo').value = task.titulo;
    document.getElementById('edit_descricao').value = task.descricao || '';
    document.getElementById('edit_tipo').value = task.tipo;
    document.getElementById('edit_data_inicio').value = task.data_inicio.slice(0, 16);
    document.getElementById('edit_data_fim').value = task.data_fim.slice(0, 16);
    document.getElementById('edit_status').value = task.status;
    
    // Mostrar modal
    const modal = new bootstrap.Modal(document.getElementById('editTaskModal'));
    modal.show();
}

// Atualizar tarefa
async function updateTask() {
    const form = document.getElementById('editTaskForm');
    const formData = new FormData(form);
    
    const taskId = formData.get('task_id');
    const taskData = {
        titulo: formData.get('titulo'),
        descricao: formData.get('descricao'),
        tipo: formData.get('tipo'),
        data_inicio: formData.get('data_inicio'),
        data_fim: formData.get('data_fim'),
        status: formData.get('status')
    };
    
    // Validar dados
    const errors = validateTaskForm(taskData);
    if (errors.length > 0) {
        showToast(errors.join(', '), 'error');
        return;
    }
    
    try {
        const response = await fetch(`/api/tarefas/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('Tarefa atualizada com sucesso!', 'success');
            
            // Fechar modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('editTaskModal'));
            modal.hide();
            
            // Recarregar tarefas
            loadTasks();
        } else {
            showToast(result.message || 'Erro ao atualizar tarefa', 'error');
        }
    } catch (error) {
        console.error('Erro ao atualizar tarefa:', error);
        showToast('Erro ao conectar com o servidor', 'error');
    }
}

// Deletar tarefa
async function deleteTask(taskId) {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) {
        return;
    }
    
    try {
        const response = await fetch(`/api/tarefas/${taskId}`, {
            method: 'DELETE'
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('Tarefa excluída com sucesso!', 'success');
            loadTasks();
        } else {
            showToast(result.message || 'Erro ao excluir tarefa', 'error');
        }
    } catch (error) {
        console.error('Erro ao excluir tarefa:', error);
        showToast('Erro ao conectar com o servidor', 'error');
    }
}

// Marcar tarefa como concluída
async function completeTask(taskId) {
    try {
        const response = await fetch(`/api/tarefas/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status: 'concluida' })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('Tarefa marcada como concluída!', 'success');
            loadTasks();
        } else {
            showToast(result.message || 'Erro ao atualizar tarefa', 'error');
        }
    } catch (error) {
        console.error('Erro ao atualizar tarefa:', error);
        showToast('Erro ao conectar com o servidor', 'error');
    }
}

// Filtrar tarefas
function filterTasks(filter) {
    currentFilter = filter;
    applyCurrentFilter();
    renderTasks();
    
    // Atualizar botões de filtro
    updateFilterButtons(filter);
}

function applyCurrentFilter() {
    if (currentFilter === 'todas') {
        filteredTasks = [...allTasks];
    } else {
        filteredTasks = allTasks.filter(task => task.tipo === currentFilter);
    }
}

function updateFilterButtons(activeFilter) {
    // Remover classe active de todos os botões
    document.querySelectorAll('[onclick^="filterTasks"]').forEach(btn => {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-outline-primary');
    });
    
    // Adicionar classe active ao botão selecionado
    const activeBtn = document.querySelector(`[onclick="filterTasks('${activeFilter}')"]`);
    if (activeBtn) {
        activeBtn.classList.remove('btn-outline-primary');
        activeBtn.classList.add('btn-primary');
    }
}

// Renderizar tarefas
function renderTasks() {
    const container = document.getElementById('tasks-container');
    if (!container) return;
    
    if (filteredTasks.length === 0) {
        showEmptyState();
        return;
    }
    
    // Ordenar tarefas por data de início
    const sortedTasks = [...filteredTasks].sort((a, b) => 
        new Date(a.data_inicio) - new Date(b.data_inicio)
    );
    
    const tasksHTML = sortedTasks.map(task => createTaskHTML(task)).join('');
    container.innerHTML = tasksHTML;
    
    // Atualizar variável global tasks para o sistema de alarmes
    tasks = sortedTasks;
}

// Criar HTML para uma tarefa
function createTaskHTML(task) {
    const status = task.computed_status || task.status;
    const statusText = getTaskStatusText(status);
    const typeText = getTaskTypeText(task.tipo);
    
    return `
        <div class="task-card card task-${task.tipo} task-${status}">
            <div class="card-body">
                <div class="row align-items-center">
                    <div class="col-md-8">
                        <div class="d-flex align-items-center mb-2">
                            <h6 class="card-title mb-0 me-3">${task.titulo}</h6>
                            <span class="type-badge type-${task.tipo}">${typeText}</span>
                            <span class="status-badge status-${status} ms-2">${statusText}</span>
                        </div>
                        
                        ${task.descricao ? `<p class="card-text text-muted mb-2">${task.descricao}</p>` : ''}
                        
                        <div class="task-time">
                            <i class="fas fa-clock"></i>
                            <strong>Início:</strong> ${formatDateTime(task.data_inicio)}
                            <br>
                            <i class="fas fa-flag-checkered"></i>
                            <strong>Fim:</strong> ${formatDateTime(task.data_fim)}
                        </div>
                    </div>
                    
                    <div class="col-md-4 text-end">
                        <div class="task-actions">
                            ${status !== 'concluida' ? `
                                <button class="btn btn-success btn-sm" onclick="completeTask(${task.id})" title="Marcar como concluída">
                                    <i class="fas fa-check"></i>
                                </button>
                            ` : ''}
                            
                            <button class="btn btn-primary btn-sm" onclick="editTask(${task.id})" title="Editar tarefa">
                                <i class="fas fa-edit"></i>
                            </button>
                            
                            <button class="btn btn-danger btn-sm" onclick="deleteTask(${task.id})" title="Excluir tarefa">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Mostrar estado de carregamento
function showLoadingState() {
    const container = document.getElementById('tasks-container');
    if (!container) return;
    
    container.innerHTML = `
        <div class="text-center py-5">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Carregando...</span>
            </div>
            <p class="mt-2">Carregando tarefas...</p>
        </div>
    `;
}

// Mostrar estado vazio
function showEmptyState(message = null) {
    const container = document.getElementById('tasks-container');
    if (!container) return;
    
    const defaultMessage = currentFilter === 'todas' 
        ? 'Nenhuma tarefa encontrada. Crie sua primeira tarefa!' 
        : `Nenhuma tarefa ${getTaskTypeText(currentFilter).toLowerCase()} encontrada.`;
    
    container.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-tasks"></i>
            <h5>${message || defaultMessage}</h5>
            <p class="text-muted">
                ${message ? 'Tente novamente mais tarde.' : 'Use o formulário ao lado para adicionar uma nova tarefa.'}
            </p>
        </div>
    `;
}
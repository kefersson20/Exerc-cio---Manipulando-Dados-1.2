// Carrega do localStorage ou inicia vazio
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const inputDescricao = document.getElementById("descricao");
const btnAdicionar = document.getElementById("btnAdicionar");
const listaTarefas = document.getElementById("listaTarefas");

function salvarLocalStorage() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizarTarefas() {
  listaTarefas.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    const divInfo = document.createElement("div");
    divInfo.className = "tarefa-info";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.status;
    checkbox.addEventListener("change", () => alterarStatus(index));

    const span = document.createElement("span");
    span.textContent = tarefa.descricao;
    if (tarefa.status) {
      span.classList.add("concluida");
    }

    divInfo.appendChild(checkbox);
    divInfo.appendChild(span);

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.className = "delete-btn";
    btnExcluir.addEventListener("click", () => excluirTarefa(index));

    li.appendChild(divInfo);
    li.appendChild(btnExcluir);

    listaTarefas.appendChild(li);
  });
}

function adicionarTarefa() {
  const descricao = inputDescricao.value.trim();
  if (descricao === "") return;

  tarefas.push({
    descricao: descricao,
    status: false
  });

  inputDescricao.value = "";
  salvarLocalStorage();
  renderizarTarefas();
}

function alterarStatus(index) {
  tarefas[index].status = !tarefas[index].status;
  salvarLocalStorage();
  renderizarTarefas();
}

function excluirTarefa(index) {
  tarefas.splice(index, 1);
  salvarLocalStorage();
  renderizarTarefas();
}

btnAdicionar.addEventListener("click", adicionarTarefa);

// Permite adicionar com Enter
inputDescricao.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    adicionarTarefa();
  }
});

// Renderiza ao carregar a página
renderizarTarefas();

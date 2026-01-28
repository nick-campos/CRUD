///CRUD
const meuApp = {
    users: [
        {
            username: "nickcampos"
        }
    ],
    tasks: [
        {
            id: 1,
            owner: "nickcampos",  
            content: "Meu APP"
        }
    ],
};


//CREATE
function criarTask(dados) {
    meuApp.tasks.push({
        id: meuApp.tasks.length + 1,
        owner: dados.owner,
        content: dados.content
    });
}

criarTask({owner: "nickcampos", content: "segunda tarefa"});
console.log(meuApp.tasks) 

//READ
function pegaTasks() {
    return meuApp.tasks;
}
console.log(pegaTasks()) 

//UPDATE
function updateTask(id, novaTask) {
   const task = meuApp.tasks.find(task => task.id === id);
   if (!task) {
        console.log("Task não encontrada");
        return false;
        }

        task.content = novaTask;
        return true;
    }

//DELETE
function deleteTask(id) {
    meuApp.tasks = pegaTasks().filter(taskAtual => taskAtual.id !== id);
}

//TESTANDO
criarTask({ owner: "nickcampos", content: "segunda tarefa" });
updateTask(1, "Nova tarefa criada");
deleteTask(2);
console.log(pegaTasks());

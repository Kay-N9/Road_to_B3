document.addEventListener('DOMContentLoaded', function() {

    // Au chargement, on relit les tâches sauvegardées
    chargerTaches();

    document.getElementById('todo-input')
        .addEventListener('keypress', function(e) {
            if (e.key === 'Enter') addTodo();
        });
});

function chargerTaches() {
    const taches = JSON.parse(localStorage.getItem('taches')) || [];
    taches.forEach(texte => afficherTache(texte));
}

function sauvegarderTaches() {
    const items = document.querySelectorAll('#todo-list li');
    const taches = Array.from(items).map(li => li.firstChild.textContent);
    localStorage.setItem('taches', JSON.stringify(taches));
}

function addTodo() {
    //Récupération de la valeur

    const input = document.getElementById('todo-input');
    const todoText = input.value.trim();

    if (todoText === '') return;

    //Récupératrion de la list
    const todoList = document.getElementById('todo-list');

    //Créer une tache
    const li = document.createElement('li');
    li.textContent = todoText;

    // Boutton supprimer
    const deleteButton = document.createElement('button');
    deleteButton.textContent = "Fait";
    deleteButton.classList.add("del-btn");
    deleteButton.onclick = function (){
        todoList.removeChild(li)
    }

    //Association de tache et boutton
    li.appendChild(deleteButton);

    todoList.appendChild(li);
    //Réinitialisation de l'input
    input.value = "";
};
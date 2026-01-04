const URL = "https://jsonplaceholder.typicode.com/todos";

async function getTodos(req, res) {
    try {
        const response = await fetch(URL);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.json({ message: error.message });
    }
}

async function getTodoById(req, res) {
    try {
        const id = req.params.id;
        const response = await fetch(`${URL}/${id}`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.json({ message: error.message });
    }
}

async function getTodosByUserId(req, res) {
    try {
        const userId = req.params.userId;
        const response = await fetch(`${URL}/user/${userId}`);
        const data = await response.json();
        return data;
    } catch (e) {
        res.json({ message: e.message });
    }
}

async function addTodo(req, res) {
    try {
        const todoData = req.body;
        const reponse = await fetch(`${URL}/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(todoData),
        });
        const data = await reponse.json();
        console.log(data);
        res.json(data);
    } catch (e) {
        res.error({ message: e.message });
    }
}

module.exports = { getTodos, getTodoById, getTodosByUserId, addTodo };

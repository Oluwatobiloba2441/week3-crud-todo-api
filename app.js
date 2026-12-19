const express = require('express');
const app = express();
app.use(express.json()); // Parse JSON bodies

let todos = [
	{ id: 1, task: 'Learn Node.js', completed: false },
	{ id: 2, task: 'Build CRUD API', completed: false },
	{ id: 3, task: 'Practicing backend', completed: true },
];

app.get('/todos', (req, res) => {
	res
		.status(200)
		.json({ message: 'Todos retrieved successfully', todos: todos });
});

app.post('/todos', (req, res) => {
	const { task } = req.body;
	if (typeof task !== 'string' || task.trim() === '') {
		return res.status(400).json({ message: 'Task is required' });
	}

	const newId = todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
	const newTodo = {
		id: newId,
		task: task.trim(),
		completed: false,
	};
	todos.push(newTodo);
	res.status(201).json({ message: 'Todo created successfully', todo: newTodo });
});

app.patch('/todos/:id', (req, res) => {
	const todo = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
	if (!todo) return res.status(404).json({ message: 'Todo not found' });
	Object.assign(todo, req.body);
	res.status(200).json({ message: 'Todo updated successfully', todo });
});

// DELETE Remove
app.delete('/todos/:id', (req, res) => {
	const id = parseInt(req.params.id);
	const initialLength = todos.length;
	todos = todos.filter((t) => t.id !== id);
	if (todos.length === initialLength)
		return res.status(404).json({ message: 'Todo not found' });
	res.status(200).json({ message: 'Todo deleted successfully' }); // Silent success
});

app.get('/todos/completed', (req, res) => {
	const completed = todos.filter((t) => t.completed === true);
	res
		.status(200)
		.json({
			message: 'Completed todos retrieved successfully',
			todos: completed,
		});
});

app.get('/todos/active', (req, res) => {
	const incomplete = todos.filter((t) => t.completed === false);
	res.status(200).json({ message: 'Active todos', todos: incomplete });
});

app.use((err, req, res, next) => {
	res.status(500).json({ message: 'Server error!' });
});

const PORT = 3002;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));

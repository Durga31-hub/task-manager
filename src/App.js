import React, { useState } from "react";

function App() {
const [task, setTask] = useState("");
const [tasks, setTasks] = useState([]);
const [search, setSearch] = useState("");
const [editIndex, setEditIndex] = useState(null);
const [editText, setEditText] = useState("");

const addTask = () => {
if (task.trim() !== "") {
setTasks([...tasks, { text: task, completed: false }]);
setTask("");
}
};

const deleteTask = (index) => {
setTasks(tasks.filter((_, i) => i !== index));
};

const toggleComplete = (index) => {
const updated = [...tasks];
updated[index].completed = !updated[index].completed;
setTasks(updated);
};

const startEdit = (index) => {
setEditIndex(index);
setEditText(tasks[index].text);
};

const saveEdit = () => {
const updated = [...tasks];
updated[editIndex].text = editText;
setTasks(updated);
setEditIndex(null);
setEditText("");
};

const clearAll = () => {
setTasks([]);
};

const filteredTasks = tasks.filter((t) =>
t.text.toLowerCase().includes(search.toLowerCase())
);

return (
<div>
<h2>Task Manager App</h2>

<input
type="text"
placeholder="Enter task"
value={task}
onChange={(e) => setTask(e.target.value)}
/>

<button onClick={addTask}>Add</button>

<br /><br />

<input
type="text"
placeholder="Search tasks"
value={search}
onChange={(e) => setSearch(e.target.value)}
/>

<ul>
{filteredTasks.map((t, index) => (
<li key={index}>
{editIndex === index ? (
<>
<input
type="text"
value={editText}
onChange={(e) => setEditText(e.target.value)}
/>
<button onClick={saveEdit}>Save</button>
</>
) : (
<>
<span>
{t.completed ? "✔️ " : ""}{t.text}
</span>
<button onClick={() => toggleComplete(index)}>Done</button>
<button onClick={() => startEdit(index)}>Edit</button>
<button onClick={() => deleteTask(index)}>Delete</button>
</>
)}
</li>
))}
</ul>

<button onClick={clearAll}>Clear All</button>
</div>
);
}

export default App;

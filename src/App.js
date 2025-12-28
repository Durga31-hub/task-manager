import React, { useState } from "react";
import "./App.css";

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

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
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
    if (editText.trim() !== "") {
      const updated = [...tasks];
      updated[editIndex].text = editText;
      setTasks(updated);
      setEditIndex(null);
      setEditText("");
    }
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditText("");
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all tasks?")) {
      setTasks([]);
    }
  };

  const filteredTasks = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="app-container">
      <div className="app-card">
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-icon">✓</span>
            Task Manager
          </h1>
          <p className="app-subtitle">Stay organized and productive</p>
        </header>

        <div className="task-input-section">
          <div className="input-group">
            <input
              type="text"
              className="task-input"
              placeholder="What needs to be done?"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button className="btn btn-primary" onClick={addTask}>
              <span className="btn-icon">+</span>
              Add Task
            </button>
          </div>
        </div>

        {tasks.length > 0 && (
          <div className="search-section">
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        )}

        {tasks.length > 0 && (
          <div className="stats-bar">
            <span className="stat-item">
              Total: <strong>{totalCount}</strong>
            </span>
            <span className="stat-item">
              Completed: <strong>{completedCount}</strong>
            </span>
            <span className="stat-item">
              Pending: <strong>{totalCount - completedCount}</strong>
            </span>
          </div>
        )}

        <div className="tasks-section">
          {filteredTasks.length === 0 && tasks.length > 0 ? (
            <div className="empty-state">
              <p>No tasks match your search.</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <p>No tasks yet. Add one above to get started!</p>
            </div>
          ) : (
            <ul className="task-list">
              {filteredTasks.map((t, index) => {
                const originalIndex = tasks.findIndex(
                  (task) => task === t
                );
                return (
                  <li
                    key={originalIndex}
                    className={`task-item ${t.completed ? "completed" : ""}`}
                  >
                    {editIndex === originalIndex ? (
                      <div className="edit-mode">
                        <input
                          type="text"
                          className="edit-input"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === "Enter") saveEdit();
                            if (e.key === "Escape") cancelEdit();
                          }}
                          autoFocus
                        />
                        <div className="edit-actions">
                          <button
                            className="btn btn-success btn-small"
                            onClick={saveEdit}
                          >
                            Save
                          </button>
                          <button
                            className="btn btn-secondary btn-small"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="task-content">
                          <button
                            className={`checkbox ${t.completed ? "checked" : ""}`}
                            onClick={() => toggleComplete(originalIndex)}
                            aria-label="Toggle complete"
                          >
                            {t.completed && <span className="checkmark">✓</span>}
                          </button>
                          <span className="task-text">{t.text}</span>
                        </div>
                        <div className="task-actions">
                          {!t.completed && (
                            <button
                              className="btn-icon"
                              onClick={() => toggleComplete(originalIndex)}
                              title="Mark as complete"
                            >
                              ✓
                            </button>
                          )}
                          <button
                            className="btn-icon"
                            onClick={() => startEdit(originalIndex)}
                            title="Edit task"
                          >
                            ✏️
                          </button>
                          <button
                            className="btn-icon btn-icon-danger"
                            onClick={() => deleteTask(originalIndex)}
                            title="Delete task"
                          >
                            🗑️
                          </button>
                        </div>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {tasks.length > 0 && (
          <div className="footer-actions">
            <button className="btn btn-danger" onClick={clearAll}>
              Clear All Tasks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

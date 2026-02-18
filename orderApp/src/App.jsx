import { useEffect, useState } from "react";
import { getTasks, createTask, completeTask, deleteTask } from "./api/api";
import "./App.scss";
function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async () => {
    if (!newTitle.trim()) return;
    try {
      await createTask({ title: newTitle });
      setNewTitle("");
      fetchTasks();
    } catch (err) {
      console.error("Error creating task:", err);
    }
  };

  const handleCompleteTask = async (id) => {
    try {
      await completeTask(id);
      fetchTasks();
    } catch (err) {
      console.error("Error completing task:", err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  return (
    <div className="app-container">
      <h1>Task Manager</h1>

      <div className="input-group">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New task"
        />
        <button onClick={handleAddTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <span>{task.title}</span>
            <div>
              {!task.completed && (
                <button
                  className="complete-btn"
                  onClick={() => handleCompleteTask(task.id)}
                >
                  Complete
                </button>
              )}
              <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

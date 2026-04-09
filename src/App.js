import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (task === "") return;
    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  }

  function completeTask(index) {
    const newTasks = [...tasks];
    newTasks[index].done = true;
    setTasks(newTasks);
  }

  function undoTask(index) {
    const newTasks = [...tasks];
    newTasks[index].done = false;
    setTasks(newTasks);
  }

  // ✅ Delete function
  function deleteTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  return (
    <div>
      <h2>To Do List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Add Task</th>
            <th>Yet to Complete</th>
            <th>Completed</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            {/* Column 1 */}
            <td>
              <input
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <br /><br />
              <button onClick={addTask}>Add</button>
            </td>

            {/* Column 2 */}
            <td>
              {tasks.map((t, index) => {
                if (!t.done) {
                  return (
                    <p key={index}>
                      {t.text}
                      <button onClick={() => completeTask(index)}>Done</button>
                      <button onClick={() => deleteTask(index)}>Delete</button>
                    </p>
                  );
                }
              })}
            </td>

            {/* Column 3 */}
            <td>
              {tasks.map((t, index) => {
                if (t.done) {
                  return (
                    <p key={index}>
                      {t.text}
                      <button onClick={() => undoTask(index)}>Undo</button>
                      <button onClick={() => deleteTask(index)}>Delete</button>
                    </p>
                  );
                }
              })}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default App;
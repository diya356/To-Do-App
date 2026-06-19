import "./style.css";
import React, { useState, useEffect } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useState(
  localStorage.getItem("theme") || "midnight"
);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("smart_tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("smart_tasks", JSON.stringify(tasks));
  }, [tasks]);


  useEffect(() => {
  localStorage.setItem("theme", theme);
}, [theme]);

  const getPriority = (text) => {
    const t = text.toLowerCase();

    if (
      t.includes("urgent") ||
      t.includes("tomorrow") ||
      t.includes("submit") ||
      t.includes("exam") ||
      t.includes("assignment")
    ) return "high";

    if (
      t.includes("study") ||
      t.includes("watch") ||
      t.includes("learn") ||
      t.includes("project")
    ) return "medium";

    return "low";
  };

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      dueDate,
      priority: getPriority(task),
      createdAt: new Date().toISOString(),
    };

    setTasks([newTask, ...tasks]);
    setTask("");
    setDueDate("");
  };

  const deleteTask = (id) =>
    setTasks(tasks.filter((t) => t.id !== id));

  const toggleComplete = (id) =>
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, text: editText } : t
      )
    );
    setEditingId(null);
  };

  const isOverdue = (task) => {
    if (!task.dueDate || task.completed) return false;
    return new Date(task.dueDate) < new Date();
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "all") return true;
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return t.priority === filter;
  });

  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;
  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completed / tasks.length) * 100);

  const priorityColor = {
    high: "#ef4444",
    medium: "#f59e0b",
    low: "#22c55e",
  };






const themes = {
  midnight: {
    bg: "#0b1220",
    card: "#111827",
    text: "#ffffff",
    accent: "#3b82f6",
  },

  cyberpunk: {
    bg: "#0f0f23",
    card: "#1a1a40",
    text: "#ffffff",
    accent: "#ff00ff",
  },

  ocean: {
    bg: "#071b2f",
    card: "#102a43",
    text: "#ffffff",
    accent: "#00c2ff",
  },

  forest: {
    bg: "#0b1f14",
    card: "#163924",
    text: "#ffffff",
    accent: "#22c55e",
  },

  matrix: {
    bg: "#000000",
    card: "#111111",
    text: "#00ff41",
    accent: "#00ff41",
  },
};

const currentTheme = themes[theme];






  return (
    <div
  className="app"
  style={{
    background: currentTheme.bg,
    color: currentTheme.text,
    transition: "all 0.3s ease",
  }}
>
      <div className="container">

        <div
  style={{
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "20px",
  }}
>
  <select
    value={theme}
    onChange={(e) => setTheme(e.target.value)}
    style={{
      padding: "10px",
      borderRadius: "10px",
      background: "#111827",
      color: "white",
      border: "1px solid #374151",
    }}
  >
    <option value="midnight"> Midnight</option>
    <option value="cyberpunk"> Cyberpunk</option>
    <option value="ocean"> Ocean</option>
    <option value="forest"> Forest</option>
    <option value="matrix"> Matrix</option>
  </select>
</div>
        <h1 className="title"> Smart Task Flow</h1>
<p className="subtitle">
  Plan smarter. Work faster.
</p>

        <div className="dashboard">
          {[
            ["Total Tasks", tasks.length],
            ["Completed", completed],
            ["Pending", pending],
            ["Progress", progress + "%"],
          ].map(([title, value]) => (
            <div
  key={title}
  className="card"
  style={{
    background: currentTheme.card,
    border: `1px solid ${currentTheme.accent}`,
  }}
>
              <div style={{ opacity: 0.7 }}>{title}</div>
              <h2>{value}</h2>
            </div>
          ))}
        </div>

        <div
          style={{
            background: "#111827",
            height: "10px",
            borderRadius: "999px",
            marginTop: "15px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: progress + "%",
              height: "100%",
              background: currentTheme.accent,
            }}
          />
        </div>

        <div
          style={{
            marginTop: "25px",
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
            style={{
              flex: 1,
              minWidth: "220px",
              padding: "12px",
              borderRadius: "12px",
              border: "none",
            }}
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "12px",
              border: "none",
            }}
          />

          <button onClick={addTask}>Add Task</button>
        </div>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          {["all", "high", "medium", "low", "completed", "pending"].map(
            (f) => (
              <button key={f} onClick={() => setFilter(f)}>
                {f}
              </button>
            )
          )}
        </div>

        <div style={{ marginTop: "25px" }}>
          {filteredTasks.map((t) => (
           <div
  key={t.id}
  className={`task-card ${isOverdue(t) ? "overdue" : ""}`}
  style={{
    background: currentTheme.card,
    border: `1px solid ${currentTheme.accent}`,
  }}
>
              {editingId === t.id ? (
                <>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <button onClick={() => saveEdit(t.id)}>
                    Save
                  </button>
                </>
              ) : (
                <>
                  <div
                    style={{
                      textDecoration: t.completed
                        ? "line-through"
                        : "none",
                    }}
                  >
                    {t.text}
                  </div>

                  <div className={`priority-${t.priority}`}>
                    ● {t.priority.toUpperCase()}
                  </div>

                  {t.dueDate && (
  <div className="due-date">
    📅 Due: {t.dueDate}

    {isOverdue(t) && (
      <span className="overdue-badge">
        OVERDUE
      </span>
    )}

    {!isOverdue(t) && !t.completed && (
      <span className="active-badge">
        ACTIVE
      </span>
    )}

    {t.completed && (
      <span className="completed-badge">
        DONE
      </span>
    )}
  </div>
)}
                </>
              )}

              <div
                style={{
                  marginTop: "10px",
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <button onClick={() => toggleComplete(t.id)}>
                  {t.completed ? "Undo" : "Done"}
                </button>

                <button onClick={() => startEdit(t)}>
                  Edit
                </button>

                <button onClick={() => deleteTask(t.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: '40px 16px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
    padding: '36px 32px',
    width: '100%',
    maxWidth: '480px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: '8px',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: '14px',
    color: '#718096',
    textAlign: 'center',
    marginBottom: '28px',
  },
  inputRow: {
    display: 'flex',
    gap: '8px',
    marginBottom: '24px',
  },
  input: {
    flex: 1,
    padding: '10px 14px',
    borderRadius: '8px',
    border: '2px solid #e2e8f0',
    fontSize: '15px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  addButton: {
    padding: '10px 18px',
    backgroundColor: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 0',
    borderBottom: '1px solid #f0f4f8',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    accentColor: '#4f46e5',
  },
  taskText: {
    flex: 1,
    fontSize: '15px',
    color: '#2d3748',
  },
  taskTextDone: {
    flex: 1,
    fontSize: '15px',
    color: '#a0aec0',
    textDecoration: 'line-through',
  },
  deleteButton: {
    padding: '4px 10px',
    backgroundColor: '#fff5f5',
    color: '#e53e3e',
    border: '1px solid #fed7d7',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
  },
  empty: {
    textAlign: 'center',
    color: '#a0aec0',
    padding: '24px 0',
    fontSize: '15px',
  },
  stats: {
    marginTop: '20px',
    fontSize: '13px',
    color: '#718096',
    textAlign: 'right',
  },
};

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Reactを学ぶ', done: true },
    { id: 2, text: 'Todoアプリを作る', done: false },
    { id: 3, text: 'デプロイする', done: false },
  ]);
  const [input, setInput] = useState('');

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks([...tasks, { id: Date.now(), text: trimmed, done: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.title}>📝 Todoリスト</div>
        <div style={styles.subtitle}>シンプルなサンプルアプリ</div>
        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder="新しいタスクを入力..."
          />
          <button style={styles.addButton} onClick={addTask}>
            追加
          </button>
        </div>
        {tasks.length === 0 ? (
          <div style={styles.empty}>タスクがありません</div>
        ) : (
          <ul style={styles.list}>
            {tasks.map((task) => (
              <li key={task.id} style={styles.item}>
                <input
                  type="checkbox"
                  style={styles.checkbox}
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span style={task.done ? styles.taskTextDone : styles.taskText}>
                  {task.text}
                </span>
                <button style={styles.deleteButton} onClick={() => deleteTask(task.id)}>
                  削除
                </button>
              </li>
            ))}
          </ul>
        )}
        <div style={styles.stats}>
          {doneCount} / {tasks.length} 完了
        </div>
      </div>
    </div>
  );
}

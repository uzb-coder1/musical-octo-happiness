import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('todo');
  const [calcRes, setCalcRes] = useState("");
  const [todos, setTodos] = useState(() => JSON.parse(localStorage.getItem("todos")) || []);
  const [todoInput, setTodoInput] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const today = new Date();
  const monthName = today.toLocaleString('uz-UZ', { month: 'long' });
  const days = [...Array(new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate())];

  const solve = () => {
    try {
      // eslint-disable-next-line no-eval
      setCalcRes(eval(calcRes).toString());
    } catch {
      setCalcRes("Xato");
    }
  };

  return (
    <div className="dark-theme">
      <div className="glass-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="logo">APP</div>
          <button className={activeTab === 'todo' ? 'active' : ''} onClick={() => setActiveTab('todo')}>📅 Rejalar</button>
          <button className={activeTab === 'calc' ? 'active' : ''} onClick={() => setActiveTab('calc')}>🔢 Hisoblagich</button>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {activeTab === 'todo' ? (
            <div className="todo-layout">
              <section className="calendar-card">
                <h2>{monthName} {today.getFullYear()}</h2>
                <div className="days-grid">
                  {days.map((_, i) => (
                    <div key={i} className={`day-cell ${i + 1 === today.getDate() ? 'today' : ''}`}>
                      {i + 1}
                    </div>
                  ))}
                </div>
              </section>

              <section className="todo-card">
                <div className="add-todo">
                  <input 
                    value={todoInput} 
                    onChange={(e) => setTodoInput(e.target.value)} 
                    placeholder="Yangi vazifa..." 
                  />
                  <button onClick={() => { if(todoInput) setTodos([...todos, {id: Date.now(), text: todoInput}]); setTodoInput(""); }}>+</button>
                </div>
                <div className="todo-list">
                  {todos.map(t => (
                    <div key={t.id} className="todo-item">
                      <span>{t.text}</span>
                      <button onClick={() => setTodos(todos.filter(x => x.id !== t.id))}>×</button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="calc-container">
              <div className="calc-layout">
                <div className="calc-screen">{calcRes || "0"}</div>
                <div className="calc-keys">
                  {['C', '⌫', '/', '*', '7', '8', '9', '-', '4', '5', '6', '+', '1', '2', '3', '0', '.', '='].map(key => (
                    <button 
                      key={key} 
                      className={isNaN(key) && key !== '.' ? 'operator' : ''}
                      onClick={() => {
                        if (key === '=') solve();
                        else if (key === 'C') setCalcRes("");
                        else if (key === '⌫') setCalcRes(calcRes.slice(0, -1));
                        else setCalcRes(prev => prev + key);
                      }}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
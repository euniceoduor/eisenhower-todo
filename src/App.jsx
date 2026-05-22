import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import ToDo from './ToDo.jsx'
import Eisenhower from './Eisenhower.jsx'


function App() {

  const[todoList, setTodoList] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [showInfo, setShowInfo ] = useState(false);

  // ⭐ Load saved todos on first render
  useEffect(() => {
    const saved = localStorage.getItem("todoList");
    if (saved) {
      setTodoList(JSON.parse(saved));
    }
    setLoaded(true);
  }, []);

// ⭐ Save todos whenever they change
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("todoList", JSON.stringify(todoList));
    }
    
  }, [todoList, loaded]);


  const addTodo = (todo) => {
    setTodoList((todoList) => [todo, ...todoList])
  };

  const removeTodo = (id) => {
    const todoIdToRemove = id;
    setTodoList((todoList) => todoList.filter((todo) => todo.id !== todoIdToRemove));
  };
  
  const urgentTodo = todoList.filter((todo) => todo.urgency === "Do now");
  const scheduleTodo = todoList.filter((todo) => todo.urgency === "Schedule");
  const delegateTodo = todoList.filter((todo) => todo.urgency === "Delegate");
  const deleteTodo = todoList.filter((todo) => todo.urgency === "Delete");

  return (
    <div className="container">
      <header>
        <h1>Today's plan:</h1>
        <h4>Inspired by the Eisenhower matrix</h4>
      </header>
      {showInfo && <Eisenhower/>}

      <button
        className="info-toggle"
        onClick={() => setShowInfo(!showInfo)}
      >
        <h4>{showInfo ? "Hide Eisenhower Matrix" : "What is the Eisenhower Matrix?"}</h4>
      </button>

      
      <main>
        
        <div className="add-todo">
          
          <ToDo addTodo={addTodo}/>
        </div>
        
        <div className="todo-card">
          <h4>TO-DO LIST</h4>
          <ol>
            {todoList.map((todo) => (
              <li key={todo.id}>
                {todo.text} - {todo.time}hrs - {todo.urgency} - {todo.dueDate}
                <button onClick={() => removeTodo(todo.id)}>x</button>
              </li>
              
            ))}
          </ol>
        </div>
        
        <div className="card-grid">
          <div className="card-urgent">
            <h4>
              DO NOW! (Today)<br/>
              Urgent and Important
            </h4>
            
            <ol>
                {urgentTodo.map((todo) => (
                  <li key={todo.id}>
                    {todo.text} - {todo.time}hrs
                    <button onClick={() => removeTodo(todo.id)}>x</button>
                  </li>
                ))}
            </ol> 
          </div>
        

          <div className="card-schedule">
            <h4>
              SCHEDULE<br/>
              Important and Not Urgent
            </h4>
            
            <ol>
                {scheduleTodo.map((todo) => (
                  <li key={todo.id}>
                    {todo.text} - {todo.time}hrs - {todo.dueDate}
                    <button onClick={() => removeTodo(todo.id)}>x</button>
                  </li>
                ))}
            </ol> 
          </div>

          <div className="card-delegate">
            <h4>
              DELEGATE<br/>
              Urgent and Not Important
            </h4>
            
            <ol>
                {delegateTodo.map((todo) => (
                  <li key={todo.id}>
                    {todo.text} - {todo.time}hrs - {todo.dueDate}
                    <button onClick={() => removeTodo(todo.id)}>x</button>
                  </li>
                ))}
            </ol> 
          </div>

          <div className="card-delete">
            <h4>
              DELETE<br/>
              Not Important and Not Urgent
            </h4>
            
            <ol>
                {deleteTodo.map((todo) => (
                  <li key={todo.id}>
                    {todo.text} - {todo.time}hrs - {todo.dueDate}
                    <button onClick={() => removeTodo(todo.id)}>x</button>
                  </li>
                ))}
            </ol> 
          </div>
        </div>
      </main>
    
    </div>
  )
}

export default App;

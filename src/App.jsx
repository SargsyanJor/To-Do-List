import React, { useState } from 'react'
import './App.css'
import { Input } from './components/Input/Input';
import { Todos } from './components/Todos/Todos';

function App() {

  const [text, setText] = useState("")
  const [todos, setTodos] = useState([])


  const handleChangeText = (e) => {
    setText(e.target.value)
  }

  const addTodo = (e) => {
    e.preventDefault()
    if (text.trim()) {
      setTodos((prev) => {
        return [...prev, { id: Date.now(), title: text, isDone: false }]
      })
    }
    setText('')
  }

  const handleRemove = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const handleChangeIsDone = (id) => {
    setTodos(todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          isDone: !todo.isDone
        }
      } else {
        return todo
      }
    }))
  }

  return (
    <section>
      <div className="sectionBox">
        <h1>To-Do List 📓</h1>
        <Input
          text={text}
          handleChangeText={handleChangeText}
          addTodo={addTodo}
        />

        <div className="todoItem">
          {todos.map((todo) => (
            <Todos
              todo={todo}
              key={todo.id}
              handleRemove={handleRemove}
              handleChangeIsDone={handleChangeIsDone}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default App

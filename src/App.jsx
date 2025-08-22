import { useState } from 'react'

function App() {
  const [vazifa, setVazifa] = useState("")
  const [searchToDo, setSearchTodo] = useState("")
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos")
    return saved ? JSON.parse(saved) : []
  })
  const [filterMode, setFilterMode] = useState("all")
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState("")

  const saveTodos = (newTodos) => {
    setTodos(newTodos)
    localStorage.setItem("todos", JSON.stringify(newTodos))
  }

  const addToDo = () => {
    if (!vazifa.trim()) return alert("Vazifa bosh bolishi mumkin emas!")

    const newTodo = {
      id: todos.length ? todos[todos.length - 1].id + 1 : 1,
      text: vazifa,
      completed: false
    }
    const newTodos = [...todos, newTodo]
    saveTodos(newTodos)
    setVazifa("")
  }

  const toggleCompleted = (id) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
    saveTodos(newTodos)
  }

  const deleteTodo = (id) => {
    const newTodos = todos.filter(todo => todo.id !== id)
    saveTodos(newTodos)
  }

  const startEdit = (id, currentText) => {
    setEditId(id)
    setEditText(currentText)
  }

  const saveEdit = (id) => {
    if (!editText.trim()) return alert("Vazifa bosh bolishi mumkin emas!")
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, text: editText } : todo
    )
    saveTodos(newTodos)
    setEditId(null)
    setEditText("")
  }

  const cancelEdit = () => {
    setEditId(null)
    setEditText("")
  }

  const completeAll = () => {
    const newTodos = todos.map(todo => ({ ...todo, completed: true }))
    saveTodos(newTodos)
  }

  const clearCompleted = () => {
    const newTodos = todos.filter(todo => !todo.completed)
    saveTodos(newTodos)
  }

  const clearAll = () => {
    saveTodos([])
  }

  const getFilteredTodos = () => {
    let filtered = todos

    if (filterMode === "active") {
      filtered = filtered.filter(todo => !todo.completed)
    } else if (filterMode === "completed") {
      filtered = filtered.filter(todo => todo.completed)
    }

    if (searchToDo.trim() !== "") {
      filtered = filtered.filter(todo =>
        todo.text.toLowerCase().includes(searchToDo.toLowerCase())
      )
    }

    return filtered
  }

  const filteredTodos = getFilteredTodos()

  return (
    <div className="w-full h-screen flex justify-center items-center shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700">
      <div className='w-[900px] m-auto'>
        <div className='flex justify-between'>
          <h1 className='text-4xl'><strong>Todo-List</strong></h1>
          <button
            onClick={completeAll}
            className='shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border-gray-400 rounded-2xl w-[25%] h-[50px]'
          >
            <strong>Barchasini bajarilgan qilish</strong>
          </button>
        </div>

        <div className='mt-10 flex justify-between'>
          <div className="relative w-[75%]">
            <input
              type="text"
              onChange={(e) => setVazifa(e.target.value)}
              value={vazifa}
              placeholder="Yangi vazifa..."
              className="w-full h-[50px] px-4 py-2 shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 pr-16"
              onKeyDown={e => e.key === 'Enter' && addToDo()}
            />
            <button
              onClick={addToDo}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black text-white px-4 py-1 rounded-lg hover:bg-blue-600"
            >
              Qo‘shish
            </button>
          </div>

          <input
            type="text"
            onChange={e => setSearchTodo(e.target.value)}
            value={searchToDo}
            placeholder='Qidirish...'
            className='w-[23%] px-4 py-2 shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border-gray-400 h-[50px] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
          />
        </div>

        <div className="mt-10 flex justify-between items-center">
          <div className="flex gap-[10px] w-[50%]">
            <button
              onClick={() => setFilterMode("all")}
              className={`shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border-gray-400 flex-1 basis-0 rounded-2xl h-[40px] ${filterMode === "all" ? "bg-black text-white" : ""}`}
            >
              Barchasi
            </button>
            <button
              onClick={() => setFilterMode("active")}
              className={`shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border-gray-400 flex-1 basis-0 rounded-2xl h-[40px] ${filterMode === "active" ? "bg-black text-white" : ""}`}
            >
              Faol
            </button>
            <button
              onClick={() => setFilterMode("completed")}
              className={`shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border-gray-400 flex-1 basis-0 rounded-2xl h-[40px] ${filterMode === "completed" ? "bg-black text-white" : ""}`}
            >
              Bajarilgan
            </button>
          </div>
          <h1>Qolgan: {todos.filter(el => !el.completed).length}</h1>
        </div>

        <div className="mt-10 relative flex flex-col gap-y-2.5">
          {filteredTodos.length ? (
            filteredTodos.map(el => (
              <div key={el.id} className="relative group">
                {editId !== el.id && (
                  <div className="absolute right-4 top-2 hidden group-hover:flex gap-x-5 justify-center items-center h-[100%]">
                    <i
                      className="fa-solid fa-pen cursor-pointer text-gray-700 hover:text-blue-500 text-2xl"
                      onClick={() => startEdit(el.id, el.text)}
                      title="Tahrirlash"
                    ></i>
                    <i
                      className="fa-solid fa-trash cursor-pointer text-gray-700 hover:text-red-500 text-2xl"
                      onClick={() => deleteTodo(el.id)}
                      title="O‘chirish"
                    ></i>
                  </div>
                )}

                <div className="shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border border-gray-400 h-[80px] w-full rounded-2xl pr-12 pl-4 flex items-center">
                  <input
                    type="checkbox"
                    checked={el.completed}
                    onChange={() => toggleCompleted(el.id)}
                    className="w-[30px] h-[30px] mr-4"
                  />
                  {editId === el.id ? (
                    <>
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="flex-1 px-2 py-1 rounded-lg border"
                      />
                      <button
                        onClick={() => saveEdit(el.id)}
                        className="ml-3 bg-green-500 text-white px-3 py-1 rounded"
                      >
                        Saqlash
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="ml-2 bg-gray-400 text-white px-3 py-1 rounded"
                      >
                        Bekor qilish
                      </button>
                    </>
                  ) : (
                    // ✅ Bajarilgan bo‘lsa ustiga chiziladi
                    <span
                      className={`text-lg ${el.completed ? "line-through text-gray-500" : ""}`}
                    >
                      {el.text}
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <h1 className="text-center text-2xl">Vazifa mavjud emas</h1>
          )}
        </div>

        <div className='mt-10 flex gap-[10px]'>
          <button
            onClick={clearCompleted}
            className='shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border-gray-400 w-[20%] rounded-2xl h-[40px]'
          >
            Bajarilganlarni tozalash
          </button>
          <button
            onClick={clearAll}
            className='shadow-[0px_0px_8px_0.2px_rgba(0,_0,_0,_0.3)] shadow-gray-700 border-gray-400 w-[20%] rounded-2xl h-[40px]'
          >
            <strong>Hammasini tozalash</strong>
          </button>
        </div>
      </div>
    </div>
  )
}

export default App

import { useState } from 'react'

function App() {
  let [inp, setinp] = useState('')
  let [todos, setTodos] = useState([])
  function addtask() {
    if (inp == '') { alert('Enter A Todo Name'); return }
    setTodos([...todos, { id: Date.now(), Todo: inp }])
    setinp('')
  }
  function del(id) {
    console.log(id);
    setTodos(todos.filter((data) => data.id != id))
  }
  function edit(id) {

    let tododata = todos.filter((data) => data.id == id)
    setinp(tododata[0].Todo)
    setTodos(todos.filter((data) => data.id != id))

  }

  return (
    <div className='flex h-[100vh] justify-center items-center'>
      <div className='border-2 border-black p-4 rounded-3xl'>

        <h1 className='text-5xl'>Todo App</h1>
        <br />
        <div>

          <input className='p-3 rounded-3xl w-2xl border-2 border-black ' onChange={e => setinp(e.target.value)} value={inp} placeholder='Enter A Todo Name' type="text" />
          <button className='mx-3  p-3 rounded-3xl border-2 border-black bg-green-600 text-white' onClick={addtask}>Add Todo</button>
          <button className='border-2 border-black p-3 rounded-3xl bg-red-600 text-white' onClick={() => setTodos([])}>Delete All</button>
        </div>
        <ul className='mt-3 ml-4'>
          {todos.map((value, index) => {
            return (<li key={index}>
              {value.Todo}
              <button className='mx-3  px-5 py-2 rounded-3xl border-2 border-black bg-green-600 text-white' onClick={() => edit(value.id)}>Edit</button>
              <button className='mx-3  px-5 py-2 rounded-3xl border-black border-2  bg-red-600 text-white' onClick={() => del(value.id)}>Remove</button>
            </li>)
          })}
        </ul>
      </div>
    </div>
  )
}

export default App

import React,{useState} from 'react'

const Count = () => {
    const [count, setCount] = useState(0)
    const increment = () => setCount(count+1)
    const decrement = () => setCount(count-1)
  return (
    <div>
        <p>current count : {count}</p>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
    </div>
  )
}

export default Count;

import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import { increment,decrement,reset } from './CounterSlice';
import './App.css'
function App() {
  const count=useSelector((state)=>state.counter);
  const dispatch=useDispatch();
  return (
    <div className="App">
      <p>{count}</p>
      <button onClick={()=>dispatch(increment())}>inc</button>
      <button onClick={()=>dispatch(decrement())}>dec</button>
      <button onClick={()=>dispatch(reset())}>reset</button>
    </div>
  )
}

export default App

import './App.css';
import {useState} from 'react';

function App() {
  const [count,setCount] = useState(0);
  const [step,setStep] = useState(1);

  let increase = () => {
    setCount(count+step);
  }

  let decrease =()=>{
    setCount(count-step>0?count-step:0);
  }

  let reset = () =>{
    setCount(0)
  }

  let handleSet = (event)=>{
    setStep(Number(event.target.value))
  }
  return (
    <div className="App">
      <h1>Counter Application</h1>
      <h2>Current Count: {count}</h2>
      <input 
            type="number" 
            value={step} 
            onChange={handleSet} 
            min="1" 
          />
      <div>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;

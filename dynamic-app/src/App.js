import './App.css';
import {useState} from 'react';

function App() {
  const [text,setText] = useState();

  const handleChange = (event) =>{
    setText(event.target.value);
  }
  return (
    <div className="App">
      <h1>Dynamic Text Display</h1>
      <input type="text" value={text} onChange={handleChange} placeholder='Type Something...' />
      <p>You Typed: {text}</p>
    </div>
  );
}

export default App;

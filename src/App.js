// src/App.js - REPLACE ALL CONTENT with this:
import React from 'react';
import './App.css';

function App() {
  const [count, setCount] = React.useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);
  const double = () => setCount(count * 2);

  return (
    <div className="App">
      <h1>My First React Counter</h1>
      <h2 className="count">Count: {count}</h2>
      
      <div className="button-group">
        <button onClick={decrement} className="btn decrement">
          Decrease (-)
        </button>
        <button onClick={reset} className="btn reset">
          Reset (0)
        </button>
        <button onClick={increment} className="btn increment">
          Increase (+)
        </button>
        <button onClick={double} className="btn double">
          Double (x2)
        </button>
      </div>

      <div className="stats">
        <p>Is {count} even? {count % 2 === 0 ? '✅ Yes' : '❌ No'}</p>
        <p>Square: {count * count}</p>
        <p>Status: 
          {count === 0 && ' Start counting!'}
          {count > 0 && ' Positive number 👍'}
          {count < 0 && ' Negative number 👎'}
          {count > 10 && ' High number! 🎉'}
        </p>
      </div>
    </div>
  );
}

export default App;
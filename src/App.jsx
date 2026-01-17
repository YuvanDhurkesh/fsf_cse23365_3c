import { useState } from 'react';
import './App.css';

function App() {
  const [valA, setValA] = useState('');
  const [valB, setValB] = useState('');
  const [result, setResult] = useState(null);

  const calculateExpression = () => {
    const a = parseFloat(valA);
    const b = parseFloat(valB);

    if (isNaN(a) || isNaN(b)) {
      setResult('Please enter valid numbers for both inputs.');
      return;
    }

    if (a - b === 0) {
      setResult('Error: Division by zero (a - b = 0)');
      return;
    }

    // Formula: (a+b)/(a-b)*(a+b)
    const res = ((a + b) / (a - b)) * (a + b);
    setResult(Number.isInteger(res) ? res : res.toFixed(4));
  };

  const calculateModSumSquare = () => {
    if (valA === '') {
      setResult('Please enter a value for Number (a).');
      return;
    }
    
    // Treating the input as a string to iterate over digits
    // We remove the decimal point if present to just sum squares of visual digits
    // or strictly integers? Usually suggests integers. 
    // Let's handle it by cleaning the string to only digits.
    const cleanStr = valA.toString().replace(/[^0-9]/g, '');
    
    if (cleanStr.length === 0) {
        setResult('No digits found to calculate.');
        return;
    }

    let sum = 0;
    for (let char of cleanStr) {
      const digit = parseInt(char);
      sum += (digit * digit);
    }
    setResult(`MoD Sum Square: ${sum}`);
  };

  const checkEvenOdd = () => {
    if (valA === '') {
      setResult('Please enter a value for Number (a).');
      return;
    }
    const num = Number(valA);
    if (isNaN(num)) {
       setResult('Invalid Number');
       return;
    }
    
    if (num % 2 === 0) {
      setResult('Even');
    } else {
      setResult('Odd');
    }
  };

  return (
    <div className="container">
      <div className="calculator-card">
        <div className="header">
          <h1>React Calculator</h1>
        </div>

        <div className="input-group">
          <label htmlFor="inputA">Enter Number (a)</label>
          <input
            id="inputA"
            type="number"
            className="styled-input"
            value={valA}
            onChange={(e) => setValA(e.target.value)}
            placeholder="Enter value for a..."
          />
        </div>

        <div className="input-group">
          <label htmlFor="inputB">Enter Number (b) (Textbox-15)</label>
          <input
            id="inputB"
            type="number"
            className="styled-input"
            value={valB}
            onChange={(e) => setValB(e.target.value)}
            placeholder="Enter value for b..."
          />
        </div>

        <div className="actions">
          <button className="styled-button" onClick={calculateExpression}>
            Evaluate Expression
          </button>
          
          <button className="styled-button secondary" onClick={calculateModSumSquare}>
            MoD_Sum_square
          </button>
          
          <button className="styled-button secondary" onClick={checkEvenOdd}>
            Even_ODD
          </button>
        </div>

        {result !== null && (
          <div className="result-area">
            <div className="result-title">Result</div>
            <div className="result-value">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

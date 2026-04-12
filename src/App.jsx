import { useState } from 'react';
import './index.css';

function App() {
  const [current, setCurrent] = useState("");
  const [previous, setPrevious] = useState("");
  const [operation, setOperation] = useState(null);

  const clear = () => {
    setCurrent("");
    setPrevious("");
    setOperation(null);
  };

  const deleteNumber = () => {
    setCurrent(current.toString().slice(0, -1));
  };

  const appendNumber = (number) => {
    if (number === "." && current.includes(".")) return;
    setCurrent(current.toString() + number.toString());
  };

  const chooseOperation = (op) => {
    if (current === "") return;
    if (previous !== "") {
      const result = compute(previous, current, operation);
      setPrevious(result);
      setCurrent("");
      setOperation(op);
      return;
    }
    setOperation(op);
    setPrevious(current);
    setCurrent("");
  };

  const compute = (prev, curr, op) => {
    const prevNum = parseFloat(prev);
    const currNum = parseFloat(curr);
    if (isNaN(prevNum) || isNaN(currNum)) return "";
    let comp = "";
    switch (op) {
      case "+":
        comp = prevNum + currNum;
        break;
      case "-":
        comp = prevNum - currNum;
        break;
      case "×":
        comp = prevNum * currNum;
        break;
      case "÷":
        comp = prevNum / currNum;
        break;
      default:
        return "";
    }
    return comp.toString();
  };

  const evaluate = () => {
    if (operation == null || current === "" || previous === "") return;
    const result = compute(previous, current, operation);
    setCurrent(result);
    setOperation(null);
    setPrevious("");
  };

  return (
    <div className="calculator">
      <div className="display">
        <div className="previous-operand">{previous} {operation}</div>
        <div className="current-operand">{current || "0"}</div>
      </div>
      <div className="buttons">
        <button className="btn double danger" onClick={clear}>AC</button>
        <button className="btn danger" onClick={deleteNumber}>DEL</button>
        <button className="btn operator" onClick={() => chooseOperation('÷')}>÷</button>
        <button className="btn" onClick={() => appendNumber('7')}>7</button>
        <button className="btn" onClick={() => appendNumber('8')}>8</button>
        <button className="btn" onClick={() => appendNumber('9')}>9</button>
        <button className="btn operator" onClick={() => chooseOperation('×')}>×</button>
        <button className="btn" onClick={() => appendNumber('4')}>4</button>
        <button className="btn" onClick={() => appendNumber('5')}>5</button>
        <button className="btn" onClick={() => appendNumber('6')}>6</button>
        <button className="btn operator" onClick={() => chooseOperation('-')}>-</button>
        <button className="btn" onClick={() => appendNumber('1')}>1</button>
        <button className="btn" onClick={() => appendNumber('2')}>2</button>
        <button className="btn" onClick={() => appendNumber('3')}>3</button>
        <button className="btn operator" onClick={() => chooseOperation('+')}>+</button>
        <button className="btn" onClick={() => appendNumber('.')}>.</button>
        <button className="btn" onClick={() => appendNumber('0')}>0</button>
        <button className="btn double equals" onClick={evaluate}>=</button>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import "./index.css";

const Calculator = () => {
  const [inputvalue, setinputvalue] = useState("");

  function display(value) {
    setinputvalue(inputvalue + value);
  }

  function calculate() {
    try {
      const answers = eval(inputvalue);
      setinputvalue(answers.toString());
    } catch {
      setinputvalue("Error");
    }
  }

  function clear() {
    setinputvalue("");
  }

  return (
    <form className="calculator" name="calc">
      <input type="text" className="value" value={inputvalue} readOnly />

      <span className="num clear" onClick={clear}>c</span>
      <span className="num" onClick={() => display("/")}>/</span>
      <span className="num" onClick={() => display("*")}>*</span>
      <span className="num" onClick={() => display("7")}>7</span>
      <span className="num" onClick={() => display("8")}>8</span>
      <span className="num" onClick={() => display("9")}>9</span>
      <span className="num" onClick={() => display("-")}>-</span>
      <span className="num" onClick={() => display("4")}>4</span>
      <span className="num" onClick={() => display("5")}>5</span>
      <span className="num" onClick={() => display("6")}>6</span>
      <span className="plus" onClick={() => display("+")}>+</span>
      <span className="num" onClick={() => display("1")}>1</span>
      <span className="num" onClick={() => display("2")}>2</span>
      <span className="num" onClick={() => display("3")}>3</span>
      <span className="num" onClick={() => display("0")}>0</span>
      <span className="num" onClick={() => display("00")}>00</span>
      <span className="num" onClick={() => display(".")}>.</span>
      <span className="num equal" onClick={calculate}>=</span>
    </form>
  );
};

export default Calculator;
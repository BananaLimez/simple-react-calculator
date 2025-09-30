import { useState } from "react";
import Screen from "./Screen";
import Button from "./Button"; // check capitalization
import { evaluate } from "mathjs";

function Calculator() {
  const [input, setInput] = useState("");

  const addNumber = (num) => {
    setInput((prevNum) => prevNum + num);
  };

  const calculateResult = () => {
    try {
      const result = evaluate(input);
      setInput(result.toString()); // ✅ update state so it shows on screen
    } catch {
      setInput("Error"); // if invalid expression
    }
  };

  return (
    <div className="w-[450px] h-[600px] bg-gray-800 rounded-lg shadow-2xl flex flex-col items-center">
      {/* Show the input as the "screen" */}
      <Screen output={input || "0"} />
  

      <div className="grid grid-cols-4 m-4">
        <Button symbol={7} onClick={() => addNumber("7")} />
        <Button symbol={8} onClick={() => addNumber("8")} />
        <Button symbol={9} onClick={() => addNumber("9")} />
        <Button symbol={"/"} onClick={() => addNumber("/")} />

        <Button symbol={4} onClick={() => addNumber("4")} />
        <Button symbol={5} onClick={() => addNumber("5")} />
        <Button symbol={6} onClick={() => addNumber("6")} />
        <Button symbol={"*"} onClick={() => addNumber("*")} /> {/* ✅ FIXED */}

        <Button symbol={1} onClick={() => addNumber("1")} />
        <Button symbol={2} onClick={() => addNumber("2")} />
        <Button symbol={3} onClick={() => addNumber("3")} />
        <Button symbol={"-"} onClick={() => addNumber("-")} />

        <Button symbol={0} onClick={() => addNumber("0")} />
        <Button symbol={"."} onClick={() => addNumber(".")} />
        <Button symbol={"+"} onClick={() => addNumber("+")} />
        <Button
          symbol={"="}
          onClick={calculateResult}
          color="bg-amber-600" line="border-amber-800"
        />
      </div>
    </div>
  );
}

export default Calculator;

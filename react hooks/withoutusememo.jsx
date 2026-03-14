import React, { useState } from "react";

function Withoutmemo() {
  const [number, setNumber] = useState(5);

  function slowSquare(num) {
    console.log("Calculating...");
    return num * num;
  }

  const result = slowSquare(number);

  return (
    <div>
      <h2>Square: {result}</h2>
      <button onClick={() => setNumber(number + 1)}>
        Change Number
      </button>
    </div>
  );
}

export default Withoutmemo;
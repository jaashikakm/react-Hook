import React from "react";
import useCounter from "./usecounter.jsx";

function Custom() {
  const { count, increment } = useCounter();

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increase</button>
    </div>
  );
}

export default Custom;
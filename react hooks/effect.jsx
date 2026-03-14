import React, { useState, useEffect } from "react";

function Effect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component rendered");
  });

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </>
  );
}

export default Effect;
//useState → Used to create and manage state in a functional component.

//useEffect → Used to run side effects (like logging, API calls, DOM updates).
import React, { useState } from "react";

function State() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default State;
//useState(0) → sets the initial value of count to 0.

//count → current state value.

//setCount() → function used to update the state.

//Clicking the Increase button updates the value and re-renders the component.
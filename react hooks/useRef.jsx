import React, { useRef } from "react";

function Ref() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <h1>useRef Example</h1>
      <input type="text" ref={inputRef} />
      <br /><br />
      <button onClick={focusInput}>Focus Input</button>
    </>
  );
}

export default Ref;
//useRef(null) → creates a reference.

//ref={inputRef} → connects the ref to the input element.

//inputRef.current.focus() → focuses the input when the button is clicked.
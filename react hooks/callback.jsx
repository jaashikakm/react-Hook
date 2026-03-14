import React, { useState } from "react";

function Call() {
  const [message, setMessage] = useState("");

  // Callback function in parent
  const receiveData = (data) => {
    setMessage(data);
  };

  return (
    <div>
      <h2>Message from Child: {message}</h2>

      {/* Passing callback function to child */}
      <Child sendData={receiveData} />
    </div>
  );
}

// Child component
function Child({ sendData }) {

  const handleClick = () => {
    sendData("Hello Parent! Data sent from Child.");
  };

  return (
    <div>
      <button onClick={handleClick}>Send Data</button>
    </div>
  );
}

export default Call;
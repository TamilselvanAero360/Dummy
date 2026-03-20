import React from "react";

function AlertButton() {
  const showAlert = () => {
    alert("Vaalthukkal Vaalthukkal");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button onClick={showAlert}>Login</button>
    </div>
  );
}

export default AlertButton;

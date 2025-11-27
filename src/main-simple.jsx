import React from "react";
import ReactDOM from "react-dom/client";

function SimpleApp() {
  return <div>Hello World - React is working!</div>;
}

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");

ReactDOM.createRoot(rootElement).render(<SimpleApp />);
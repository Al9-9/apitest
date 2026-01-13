import React from "react";
import { Component } from "./Button";

function App() {
  return (
    <>
      <div className="bg-sky-500 md:flex">
        <button type="button" className="bg-amber-300 hover:bg-amber-900">
          Contador
        </button>
        <Component />
      </div>
    </>
  );
}

export default App;

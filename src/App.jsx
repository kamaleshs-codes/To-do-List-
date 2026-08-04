import React from "react";
import Todo from "./components/Todo";
import { Navbar } from "./components/Navbar";

const App = () => {
  return (
    <div className="bg-black">
      <Navbar />
      <Todo></Todo>
    </div>
  );
};

export default App;

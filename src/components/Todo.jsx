import React, { useEffect, useRef, useState } from "react";
import Todo_icon from "../assets/todo_icon.png";
import TodoItems from "./TodoItems";

const Todo = () => {
  const [todolist, setTodolist] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : [],
  );

  const [searchTasks, setSearchTasks] = useState("");

  const searchedTask = (searchItem) => {
    setSearchTasks(searchItem.target.value);
  };

  const filteredTasks = todolist.filter((todo) => {
    const filterTask = todo.text
      .toLowerCase()
      .includes(searchTasks.toLowerCase());
    return filterTask;
  });

  const inputRef = useRef();
  const addTask = () => {
    const inputText = inputRef.current.value.trim();

    if (inputText === "") {
      return null;
    }
    const newTodo = {
      id: Date.now(),
      text: inputText,
      isComplete: false,
    };
    setTodolist((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTodo = (id) => {
    setTodolist((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== id);
    });
  };

  const toggle = (id) => {
    setTodolist((prevTodos) => {
      return prevTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isComplete: !todo.isComplete };
        }
        return todo;
      });
    });
  };
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todolist));
  }, [todolist]);

  return (
    <div className='min-h-screen flex justify-center'>
      <div className='bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 rounded-xl'>
        <div className='flex items-center mt-7 gap-2'>
          <img src={Todo_icon} alt='' className='w-8' />
          <h1 className='text-3xl font-semibold'>To-Do List</h1>
        </div>
        <div className='flex items-center my-7 bg-gray-200 rounded-full'>
          <input
            ref={inputRef}
            className='bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2
             placeholder:text-slate-600'
            type='text'
            placeholder='Add your tasks..'
          />
          <button
            onClick={addTask}
            className='border-none rounded-full bg-orange-600 w-32 h-14 text-white text-lg font-medium 
            cursor-point'>
            ADD +
          </button>
        </div>

        <div>
          <input
            type='text'
            placeholder='Search Tasks..'
            value={searchTasks}
            onChange={searchedTask}
            className='bg-gray-200 placeholder:text-slate-600 p-3 rounded-md w-full mb-2'
          />
        </div>

        <div>
          {filteredTasks.map((item, index) => {
            return (
              <TodoItems
                key={index}
                text={item.text}
                id={item.id}
                isComplete={item.isComplete}
                deleteTodo={deleteTodo}
                toggle={toggle}></TodoItems>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Todo;

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Components/Navbar";

const Home = () => {
  const [tab, setTab] = useState(1);
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [isEdit, setisEdit] = useState(false);
  const [updateId, setUpdateId] = useState(null);
  const [Due_date, setdueDate] = useState("");

  const total = todos.length;
  const completedCount = todos.filter((t) => t.Status === "Completed").length;

  const handleTabs = (tab) => {
    setTab(tab);
  };

  const handleComplete = (id) => {
    axios.post("http://localhost:5000/Complete-task", { id }).then((res) => {
      setTodos(res.data);
    });
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:5000/new-task", { task, Due_date })
      .then((res) => {
        setTodos(res.data);
        setdueDate("");
        setTask("");
      });
  };

  useEffect(() => {
    axios.get("http://localhost:5000/read-tasks").then((res) => {
      setTodos(res.data);
    });
  }, []);

  

  const handleEdit = (id, task) => {
    setisEdit(true);
    setTask(task);
    setUpdateId(id);
  };

  const updateTask = () => {
    axios
      .post("http://localhost:5000/update-task", { updateId, task })
      .then((res) => {
        setTodos(res.data);
        setTask("");
        setUpdateId(null);
        setisEdit(false);
      });
  };

  const handleDelete = (id) => {
    axios.post("http://localhost:5000/delete-task", { id }).then((res) => {
      setTodos(res.data);
    });
  };
  return (
    <div className="bg-linear-to-tl from-slate-300 to-slate-500 w-screen h-screen">
      <Navbar />

      <div className="flex flex-col justify-center items-center p-5">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-800">
            My Daily <span className="text-blue-600">Tasks</span>
          </h2>
          <p>
            You've completed{" "}
            <span className="text-green-400">
              {completedCount}/{total}
            </span>{" "}
            tasks today!
          </p>
        </div>

        <div className="flex gap-3">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            type="text"
            placeholder="Enter task"
            className="bg-white/20 border border-white/30 text-white placeholder-white/70 backdrop-blur-sm rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-white/50"
          />
          <input
            value={Due_date}
            onChange={(e) => setdueDate(e.target.value)}
            type="datetime-local"
            className="bg-white/20 border border-white/30 text-white backdrop-blur-sm rounded-lg px-2 py-2 outline-none"
          />
          <button
            onClick={isEdit ? updateTask : handleAddTask}
            className="bg-blue-600 text-white px-4 rounded-md hover:bg-blue-700 hover:scale-110 transition transform duration-200 shadow-gray-400 hover:shadow-sm hover:text-amber-50"
          >
            {isEdit ? "Update" : "Add"}
          </button>
        </div>

        <div className="flex text-sm w-80 justify-evenly mt-4">
          <p
            onClick={() => handleTabs(1)}
            className={
              tab === 1
                ? "text-blue-600 font-bold cursor-pointer"
                : "cursor-pointer"
            }
          >
            All
          </p>
          <p
            onClick={() => handleTabs(2)}
            className={
              tab === 2
                ? "text-blue-600 font-bold cursor-pointer"
                : "cursor-pointer"
            }
          >
            Active
          </p>
          <p
            onClick={() => handleTabs(3)}
            className={
              tab === 3
                ? "text-blue-600 font-bold cursor-pointer"
                : "cursor-pointer"
            }
          >
            Completed
          </p>
          <p
            onClick={() => handleTabs(4)}
            className={
              tab === 4
                ? "text-blue-600 font-bold cursor-pointer"
                : "cursor-pointer"
            }
          >
            Late⚠️
          </p>
        </div>

        <div className="bg-wh rounded-xl m-2 h-100 w-86 overflow-auto [ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tab === 1 &&
            todos?.map((todo) => {
              const isOverdue =
                todo.Due_date &&
                new Date(todo.Due_date) < new Date() &&
                todo.Status !== "Completed";

              return (
                <div
                  key={todo.id}
                  className={`flex justify-between p-2 w-80 m-3 rounded-md shadow-lg transition duration-300 hover:-translate-y-1 ${
                    isOverdue
                      ? "border-2 border-red-500 bg-red-50"
                      : "bg-white/80 backdrop-blur-sm border border-white/20 hover:shadow-blue-100"
                  }`}
                >
                  <div>
                    <p className="text-lg text-slate-700 mt-1">{todo.task}</p>
                    {isOverdue && (
                      <p className="text-[10px] text-red-600 font-bold animate-pulse">
                        LATE ⚠️
                      </p>
                    )}
                    <p className="text-xs text-slate-600 mt-1">
                      {new Date(todo.createdAt).toLocaleString()}
                    </p>
                    {todo.Due_date && (
                      <p className="text-xs text-slate-500">
                        Due: {new Date(todo.Due_date).toLocaleString()}
                      </p>
                    )}
                    <p className="text-sm text-gray-700">
                      Status:{" "}
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        {todo.Status}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-col text-sm justify-start p-3">
                    <button
                      className="text-blue-500 hover:text-blue-700 font-medium text-sm transition-colors"
                      onClick={() => handleEdit(todo.id, todo.task)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-400 hover:text-red-600 font-medium text-sm transition-colors"
                      onClick={() => handleDelete(todo.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="text-gray-400 hover:text-gray-600 font-medium text-sm transition-colors"
                      onClick={() => handleComplete(todo.id)}
                    >
                      Completed
                    </button>
                  </div>
                </div>
              );
            })}
          {tab === 2 &&
            todos
              ?.filter((todo) => todo.Status === "Active")
              .map((todo) => (
                <div
                  key={todo.id}
                  className="flex justify-between bg-white/80 backdrop-blur-sm border border-white/20 p-2 w-80 m-3 rounded-md shadow-lg overflow-hidden hover:shadow-blue-100 transition duration-300 hover:-translate-y-1"
                >
                  <div>
                    <p className="text-lg font-semibold">{todo.task}</p>
                    <p className="text-xs text-gray-600">
                      {new Date(todo.createdAt).toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-700">
                      Status:{" "}
                      <span className="text-green-600">{todo.Status}</span>
                    </p>
                  </div>
                  <div className="flex flex-col text-sm justify-start p-3">
                    <button
                      className="text-orange-400 cursor-pointer"
                      onClick={() => handleEdit(todo.id, todo.task)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-500 cursor-pointer"
                      onClick={() => handleDelete(todo.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="text-black cursor-pointer"
                      onClick={() => handleComplete(todo.id)}
                    >
                      Completed
                    </button>
                  </div>
                </div>
              ))}

          {/* ===== COMPLETED TAB ===== */}
          {tab === 3 &&
            todos
              ?.filter((todo) => todo.Status === "Completed")
              .map((todo) => (
                <div
                  key={todo.id}
                  className="flex justify-between bg-white/80 backdrop-blur-sm border border-white/20 p-2 w-80 m-3 rounded-md shadow-lg overflow-hidden hover:shadow-blue-100 transition duration-300 hover:-translate-y-1"
                >
                  <div>
                    <p className="text-lg font-semibold">{todo.task}</p>
                    <p className="text-xs text-gray-600">
                      {new Date(todo.createdAt).toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-700">
                      Status:{" "}
                      <span className="text-green-600">{todo.Status}</span>
                    </p>
                  </div>
                  <div className="flex flex-col text-sm justify-center p-3">
                    <button
                      className="text-red-500 cursor-pointer"
                      onClick={() => handleDelete(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
          {tab === 4 &&
            todos
    ?.filter((todo) => {
      const deadline = new Date(todo.Due_date);
      const now = new Date();
      return todo.Due_date && deadline < now && todo.Status !== "Completed";
    })
    .map((todo) => {
      const isOverdue = true;

              return (
                <div
                  key={todo.id}
                  className={`flex justify-between p-2 w-80 m-3 rounded-md shadow-lg transition duration-300 hover:-translate-y-1 ${
                    isOverdue
                      ? "border-2 border-red-500 bg-red-50"
                      : "bg-white/80 backdrop-blur-sm border border-white/20 hover:shadow-blue-100"
                  }`}
                >
                  <div>
                    <p className="text-lg text-slate-700 mt-1">{todo.task}</p>
                    {isOverdue && (
                      <p className="text-[10px] text-red-600 font-bold animate-pulse">
                        LATE ⚠️
                      </p>
                    )}
                    <p className="text-xs text-slate-600 mt-1">
                      {new Date(todo.createdAt).toLocaleString()}
                    </p>
                    {todo.Due_date && (
                      <p className="text-xs text-slate-500">
                        Due: {new Date(todo.Due_date).toLocaleString()}
                      </p>
                    )}
                    <p className="text-sm text-gray-700">
                      Status:{" "}
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        {todo.Status}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-col text-sm justify-start p-3">
                    <button
                      className="text-blue-500 hover:text-blue-700 font-medium text-sm transition-colors"
                      onClick={() => handleEdit(todo.id, todo.task)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-400 hover:text-red-600 font-medium text-sm transition-colors"
                      onClick={() => handleDelete(todo.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="text-gray-400 hover:text-gray-600 font-medium text-sm transition-colors"
                      onClick={() => handleComplete(todo.id)}
                    >
                      Completed
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default Home;

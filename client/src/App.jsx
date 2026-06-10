import { useEffect, useState } from "react";
import API from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addTask = async (task) => {
    try {
      await API.post("/tasks", task);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };
  const editTask = async (id, updatedData) => {
  await axios.put(`http://localhost:5000/api/tasks/edit/${id}`, updatedData);
  fetchTasks();
};

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = async (
    id,
    status
  ) => {
    try {
      await API.put(`/tasks/${id}`, {
        status,
      });

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10">
  <div className="w-full max-w-3xl px-4">
    <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
      Task Manager 🚀
    </h1>

    <TaskForm addTask={addTask} />
    <TaskList
      tasks={tasks}
      deleteTask={deleteTask}
      updateStatus={updateStatus}
    />
  </div>
</div>
  );
}

export default App;
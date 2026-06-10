const TaskList = ({
  tasks,
  deleteTask,
  updateStatus,
}) => {
  return (
    <div className="grid md:grid-cols-2 gap-4 mt-6">
      {tasks.length === 0 ? (
        <h2>No Tasks Found</h2>
      ) : (
        tasks.map((task) => (
         <div
  key={task.id}
  className="bg-white rounded-2xl shadow-md p-5 border hover:shadow-lg transition"
>
<h2 className="text-lg font-semibold text-gray-800">
  {task.title}
</h2>

<p className="text-gray-600 mt-2">
  {task.description}
</p>

        <span
  className={`inline-block mt-3 px-3 py-1 text-sm rounded-full font-medium ${
    task.status === "Completed"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700"
  }`}
>
  {task.status}
</span>
<div className="flex gap-3 mt-4">
  <button
    onClick={() => updateStatus(task.id)}
    className="px-4 py-2 text-sm rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
  >
    Toggle
  </button>

  <button
    onClick={() => deleteTask(task.id)}
    className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
  >
    Delete
  </button>
</div>
<div className="text-center text-gray-500 mt-10">
  <p className="text-lg">No tasks yet 📝</p>
  <p className="text-sm">Add your first task to get started</p>
</div>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;
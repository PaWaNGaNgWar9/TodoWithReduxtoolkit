import { useSelector, useDispatch } from "react-redux";
import { removeTodo } from "../features/todo/todoSlice";

const Todo = () => {
  const todos = useSelector((state) => state.todo.todo);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-3">
      <div className="w-full max-w-xl bg-white shadow-lg rounded-2xl p-6">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Todo List
        </h2>

        <ul className="space-y-4">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl shadow-sm"
            >
              <span className="text-lg text-gray-700">
                {todo.text}
              </span>

              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-300"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default Todo;
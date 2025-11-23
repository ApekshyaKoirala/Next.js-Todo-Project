import Image from "next/image";
import AddTask from './components/AddTask'
import TodoList from "./components/TodoList";
import { getAllTodos } from "../../api";
import { CgLogIn } from "react-icons/cg";

export default async function Home() {
  const tasks = await getAllTodos();
 
  return (
    
    <main className="max-w-4xl mx-auto mt-4">
      <div className="text-center my-5 flex flex-col gap-4">
        <h1 className="text-2xl text-center mt-10 ">Todo App</h1>
        <AddTask />
        <div>
          <TodoList tasks={tasks} />
      </div>
       </div>
      </main>
   
  );
}

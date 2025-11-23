import React from 'react'
import { ITask } from "../../../types/tasks";
import Task from './Task';
interface TodoListProps{
  tasks: ITask[];
}
const TodoList: React.FC<TodoListProps> = ({ tasks }) => {
  console.log(tasks)
  

  return (
    <>
      <div className="overflow-x-auto flex justify-center mt-6">
        <table  >
          <thead
          >
            <tr className='bg-gray-300 h-10'>
              <th >Tasks</th>

              <th>
                Actions
              </th>
            </tr>
          </thead>

          <tbody className='border'>
            {tasks.map((task) => (
              <Task key={task.id} task={task} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default TodoList

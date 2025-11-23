'use client'
import React, { useState } from "react";
import { ITask } from "../../../types/tasks";
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import Modal from "./Modal";
import { useRouter } from "next/navigation";
import { EditTodo,DeleteTodo } from "../../../api";
import  { Children, FormEventHandler } from "react";
interface TaskProps {
  task: ITask;
}


const Task: React.FC<TaskProps> = ({ task }) => {
  const router = useRouter();
  const [modalOpenEdit,setModalOpenEdit]=useState<boolean>(false)
  const [modalOpenDelete, setModalOpenDelete] = useState<boolean>(false)
  const [taskToEdit, setTaskToEdit]=useState<string>(task.text)
   const handleSubmitEditTodo: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
     await EditTodo({
       id: task.id,
          text:taskToEdit,
          
        })
        setTaskToEdit("");
        setModalOpenEdit(false);
        router.refresh();
  }
   const handleSubmitDeleteTodo = async(id:string) => {
  await DeleteTodo(id);
       
        setModalOpenDelete(false);
    router.refresh();
  }
  return (
    <tr className="border-b border-gray-200 text-gray-700">
      <td className="py-4 px-4 align-middle">{task.text}</td>

      <td className="py-4 px-4 align-middle">
        <div className="flex items-center justify-end gap-4">
          <FaEdit
            onClick={() => setModalOpenEdit(true)}
            cursor="pointer"
            className="text-blue-500 cursor-pointer"
          />
          <Modal modalOpen={modalOpenEdit} setModalOpen={setModalOpenEdit}>
            <form onSubmit={handleSubmitEditTodo}>
              <h3 className="font-bold text-lg">Add new task</h3>
              <div className="modal-action ">
                <input
                  value={taskToEdit}
                  onChange={(e) => setTaskToEdit(e.target.value)}
                  type="text"
                  placeholder="Type here"
                  className="input input-bordered w-full"
                />
                <button type="submit" className="btn">
                  Submit
                </button>
              </div>
            </form>
          </Modal>
          <FaTrash
            onClick={() => setModalOpenDelete(true)}
            cursor="pointer"
            className="text-red-500 cursor-pointer"
          />
          <Modal modalOpen={modalOpenDelete} setModalOpen={setModalOpenDelete}>
            <h3 className="text-lg">Are you sure you want to delete?</h3>
            <div className="modal-action"></div>
            <button onClick={()=>handleSubmitDeleteTodo(task.id)}>Yes</button>
          </Modal>
        </div>
      </td>
  </tr>
);
}


export default Task;

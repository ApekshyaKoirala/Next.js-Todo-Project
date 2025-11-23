'use client'
interface ModalProps {
  modalOpen: boolean;
  setModalOpen: (open: boolean) =>  void;
  children: React.ReactNode;
}

const Modal = ({ modalOpen,setModalOpen,children }:ModalProps) => {
    if(!modalOpen) return null;
    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white p-6 rounded-xl w-96 relative">
        {children}
        <button
          onClick={() => setModalOpen(false)}
          className="absolute  text-black right-2 top-2"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default Modal;

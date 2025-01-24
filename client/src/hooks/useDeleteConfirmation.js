import { toast } from "react-toastify";

const useDeleteConfirmation = () => {
  const showDeleteToast = (id, onConfirm, message) => {
    toast.info(
      <div>
        <div>{message}</div>
        <div style={{ marginTop: '10px' }}>
          <button 
            onClick={() => {
              onConfirm(id);
              toast.dismiss();
            }} 
            style={{ marginRight: '10px' }}
          >
            Sí
          </button>
          <button onClick={() => toast.dismiss()}>No</button>
        </div>
      </div>,
      {
        autoClose: false,
      }
    );
  };

  return { showDeleteToast };
};

export default useDeleteConfirmation;
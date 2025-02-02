import { toast } from "react-toastify";
import SoftButton from "components/SoftButton";
const useDeleteConfirmation = () => {
  const showDeleteToast = (id, onConfirm, message) => {
    toast.info(
      <div>
        <div>{message}</div>
        <div style={{ marginTop: '10px' }}>
          <SoftButton color="error"
            onClick={() => {
              onConfirm(id);
              toast.dismiss();
            }} 
            style={{ marginRight: '10px' }}
          >
            Sí
          </SoftButton>
          <SoftButton color='success'
            onClick={() => toast.dismiss()}>
              No
            </SoftButton>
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
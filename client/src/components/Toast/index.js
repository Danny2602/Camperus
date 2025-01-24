import React from "react";
import { toast } from "react-toastify";

const DeleteConfirmation = ({ onConfirm }) => {
  const showDeleteToast = (id) => {
    toast.info(
      <div>
        <div>¿Deseas eliminar la regla?</div>
        <div style={{ marginTop: '10px' }}>
          <button onClick={() => onConfirm(id)} style={{ marginRight: '10px' }}>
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

export {DeleteConfirmation};
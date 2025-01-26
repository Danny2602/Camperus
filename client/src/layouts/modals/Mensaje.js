import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import SoftInput from "components/SoftInput";
import { useInsertNotificaciones } from "hooks/Notificaciones/useInsertNotificaciones";
import { toast } from "react-toastify";

const MensajeModal = ({ open, onClose, onSave, trabajadorEmail, padreEmail }) => {
  const [formData, setFormData] = useState({
    destinatario: trabajadorEmail,
    asunto: "",
    descripcion: "",
    enviado_por: padreEmail,
  });

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      destinatario: trabajadorEmail,
      enviado_por: padreEmail,
    }));
  }, [trabajadorEmail, padreEmail]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    const { destinatario, asunto, descripcion, enviado_por } = formData;

    if (!destinatario || !asunto || !descripcion || !enviado_por) {
      toast.error("Todos los campos son obligatorios.");
      return;
    }

    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error("Error al enviar el mensaje:", error);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ textAlign: 'center', backgroundColor: '#255632' }}>
        <SoftTypography variant="h6" color='white'>Enviar Mensaje</SoftTypography>
      </DialogTitle>
      <DialogContent>
        <SoftBox component="form" role="form" sx={{ width: '100%', maxWidth: '400vh', margin: '0 auto' }}>
          <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
            Correo del trabajador destinatario
          </SoftTypography>
          <SoftBox mb={2}>
            <SoftInput
              fullWidth
              placeholder="Destinatario"
              name="destinatario"
              value={formData.destinatario}
              onChange={handleChange}
              required
              disabled
            />
          </SoftBox>
          <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
            Asunto:
          </SoftTypography>
          <SoftBox mb={2}>
            <SoftInput
              fullWidth
              placeholder="Asunto"
              name="asunto"
              value={formData.asunto}
              onChange={handleChange}
              required
            />
          </SoftBox>
          <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
            Descripcion:
          </SoftTypography>
          <SoftBox mb={2}>
            <SoftInput
              fullWidth
              placeholder="Descripción"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              multiline
              rows={4}
              required
            />
          </SoftBox>
        </SoftBox>
      </DialogContent>
      <DialogActions>
        <SoftButton onClick={onClose} color="secondary">Cancelar</SoftButton>
        <SoftButton onClick={handleSubmit} color="green">Enviar</SoftButton>
      </DialogActions>
    </Dialog>
  );
};

MensajeModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  trabajadorEmail: PropTypes.string.isRequired,
  padreEmail: PropTypes.string.isRequired,
};

export default MensajeModal;
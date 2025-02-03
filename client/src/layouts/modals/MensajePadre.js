import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import SoftInput from "components/SoftInput";
import { toast } from "react-toastify";
import { useInsertNotificaciones } from "hooks/Notificaciones/useInsertNotificaciones";
import { useFetchTrabajadorId } from "hooks/trabajadores/useTrabajador";

const MensajePadre = ({ open, onClose, padreEmail, campistaNombre }) => {
  const trabajadorId = localStorage.getItem('user_id');
  const { data: trabajador, loading: loadingTrabajador, error: errorTrabajador } = useFetchTrabajadorId(trabajadorId);
  const [formData, setFormData] = useState({
    destinatario: padreEmail,
    asunto: "",
    descripcion: `El campista ${campistaNombre} `,
    enviado_por: trabajador?.email || "",
  });

  const { insertNewNotificacion, loading, error } = useInsertNotificaciones();

  useEffect(() => {
    if (trabajador) {
      setFormData((prevData) => ({
        ...prevData,
        enviado_por: trabajador.email,
      }));
    }
  }, [trabajador]);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      destinatario: padreEmail,
    }));
  }, [padreEmail]);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      descripcion: `El campista ${campistaNombre} `,
    }));
  }, [campistaNombre]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    const { destinatario, asunto, descripcion, enviado_por } = formData;
    console.log(formData);
    if (!destinatario || !asunto || !descripcion || !enviado_por) {
      toast.error("Todos los campos son obligatorios.");
      return;
    }

    try {
      console.log("Enviando notificación con los siguientes datos:", formData);
      await insertNewNotificacion(formData);
      toast.success("Mensaje enviado exitosamente");
      setFormData({
        destinatario: padreEmail,
        asunto: "",
        descripcion: `El campista ${campistaNombre} `,
        enviado_por: trabajador.email,
      });
      onClose();
    } catch (error) {
      toast.error("Error al enviar el mensaje. Intenta de nuevo.");
      console.error("Error al enviar el mensaje:", error);
    }
  };

  if (loadingTrabajador) return <div>Cargando...</div>;
  if (errorTrabajador) return <div>Error al cargar los datos del trabajador</div>;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ textAlign: 'center', backgroundColor: '#255632' }}>
        <SoftTypography variant="h6" color='white'>Enviar Mensaje</SoftTypography>
      </DialogTitle>
      <DialogContent>
        <SoftBox component="form" role="form" sx={{ width: '100%', maxWidth: '400vh', margin: '0 auto' }}>
          <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
            Correo del padre destinatario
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
            Descripción:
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
        <SoftButton onClick={handleSubmit} color="green" disabled={loading}>
          {loading ? "Enviando..." : "Enviar"}
        </SoftButton>
      </DialogActions>
    </Dialog>
  );
};

MensajePadre.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  padreEmail: PropTypes.string.isRequired,
  campistaNombre: PropTypes.string.isRequired,
};

export default MensajePadre;
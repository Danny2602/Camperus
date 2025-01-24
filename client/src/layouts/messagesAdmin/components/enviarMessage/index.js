import React, { useState } from 'react';
import PropTypes from "prop-types";
import { Card, CircularProgress } from '@mui/material';
import SoftBox from 'components/SoftBox';
import SoftTypography from 'components/SoftTypography';
import SoftInput from 'components/SoftInput';
import CustomAutocomplete from 'components/Autocomplete';
import SoftButton from "components/SoftButton";
import AddIcon from "@mui/icons-material/Add";
import { useFetchTrabajador } from 'hooks/trabajadores/useTrabajador';
import { toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const EnviarMensajeForm = ({ onSubmit }) => {
  const { trabajadores, loading, error } = useFetchTrabajador();
  const [formData, setFormData] = useState({
    destinatario: '',
    asunto: '',
    descripcion: '',
    enviado_por: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      toast.success("Mensaje enviado exitosamente");
      setFormData({
        destinatario: '',
        asunto: '',
        descripcion: '',
        enviado_por: '',
      });
    } catch (error) {
      toast.error("Error al enviar el mensaje");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#255632' }}>
        <SoftTypography color='white' variant="h4" fontWeight="bold" gutterBottom>
          Enviar mensajes a Trabajadores
        </SoftTypography>
      </SoftBox>
      <SoftBox component="form" onSubmit={handleSubmit} p={3}>
        <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
          Destinatario
        </SoftTypography>
        <SoftBox mb={2}>
          <CustomAutocomplete
            options={trabajadores}
            value={formData.destinatario}
            onChange={(event, newValue) => setFormData({ ...formData, destinatario: newValue?.email || '' })}
            getOptionLabel={(option) => option.email}
            placeholder="Destinatario"
          />
        </SoftBox>
        <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
          Asunto
        </SoftTypography>
        <SoftBox mb={2}>
          <SoftInput
            placeholder="Asunto"
            name="asunto"
            value={formData.asunto}
            onChange={handleChange}
            fullWidth
            required
          />
        </SoftBox>
        <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
          Descripción
        </SoftTypography>
        <SoftBox mb={2}>
          <SoftInput
            placeholder="Descripción"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            fullWidth
            required
            multiline
            rows={4}
          />
        </SoftBox>

        <SoftBox mt={2}>
          <SoftButton type="submit" variant="gradient" color="green" startIcon={<AddIcon />} disabled={loading} fullWidth>
            {loading ? <CircularProgress size={24} /> : "Enviar"}
          </SoftButton>
        </SoftBox>
      </SoftBox>
    </Card>
  );
};

EnviarMensajeForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default EnviarMensajeForm;
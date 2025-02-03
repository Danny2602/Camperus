import React, { useState } from 'react';
import PropTypes from "prop-types";
import { Card, CircularProgress, FormControl, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import SoftBox from 'components/SoftBox';
import SoftTypography from 'components/SoftTypography';
import SoftInput from 'components/SoftInput';
import CustomAutocomplete from 'components/Autocomplete';
import SoftButton from 'components/SoftButton';
import AddIcon from '@mui/icons-material/Add';
import { useFetchTrabajadoresAutocomplete } from 'hooks/trabajadores/useTrabajadoresAutocomplete';
import { useFetchPadresAutocomplete } from 'hooks/padres/usePadresAutocomplete';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useInsertNotificaciones } from 'hooks/Notificaciones/useInsertNotificaciones';

const EnviarMensajeForm = ({ onSubmit }) => {
  const { trabajadores, loading: trabajadoresLoading, error: trabajadoresError, loadMore: loadMoreTrabajadores, setFilterAndReset: setFilterAndResetTrabajadores } = useFetchTrabajadoresAutocomplete();
  const { padres, loading: padresLoading, error: padresError, loadMore: loadMorePadres, setFilterAndReset: setFilterAndResetPadres } = useFetchPadresAutocomplete();
  const { insertNewNotificacion, loading: insertLoading, error: insertError } = useInsertNotificaciones();
  
  const [formData, setFormData] = useState({
    destinatario: null, // Cambiado a null para almacenar objeto completo
    asunto: '',
    descripcion: '',
    enviado_por: '',
  });

  const [recipientType, setRecipientType] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRecipientTypeChange = (e) => {
    setRecipientType(e.target.value);
    setFormData({ ...formData, destinatario: null }); // Reset destinatario a null
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAutocompleteChange = (event, newValue) => {
    setFormData({
      ...formData,
      destinatario: newValue, // Almacenar objeto completo
    });
  };

  const handleLoadMore = (inputValue) => {
    if (recipientType === 'Trabajadores') {
      loadMoreTrabajadores();
    } else if (recipientType === 'Padres') {
      loadMorePadres();
    }
  };

  const handleInputChange = (event, newInputValue) => {
    if (recipientType === 'Trabajadores') {
      setFilterAndResetTrabajadores(newInputValue);
    } else if (recipientType === 'Padres') {
      setFilterAndResetPadres(newInputValue);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!recipientType) {
      toast.error('Selecciona el tipo de destinatario.');
      return;
    }

    if (!formData.destinatario) {
      toast.error('Selecciona un destinatario válido.');
      return;
    }

    setLoading(true);
    try {
      const notificationData = {
        destinatario: formData.destinatario.email, // Extraer email del objeto
        asunto: formData.asunto,
        descripcion: formData.descripcion,
        enviado_por: null,
      };
      await insertNewNotificacion(notificationData);
      toast.success('Mensaje enviado exitosamente');
      setFormData({
        destinatario: null,
        asunto: '',
        descripcion: '',
        enviado_por: '',
      });
      setRecipientType('');
      if (onSubmit) {
        onSubmit(); // Notificar al padre para recargar notificaciones enviadas
      }
    } catch (error) {
      toast.error('Error al enviar el mensaje');
      console.error('Error al enviar el mensaje:', error);
    } finally {
      setLoading(false);
    }
  };

  const destinatariosOptions = recipientType === 'Trabajadores' 
    ? trabajadores 
    : (recipientType === 'Padres' ? padres : []);

  // Utilizar email para la etiqueta
  const getOptionLabel = (option) => option.email;

  return (
    <Card>
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#255632' }}>
        <SoftTypography color='white' variant="h4" fontWeight="bold" gutterBottom>
          Enviar mensajes
        </SoftTypography>
      </SoftBox>
      <SoftBox component="form" onSubmit={handleSubmit} p={3}>
        <FormControl component="fieldset" mb={2}>
          <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
            Enviar para
          </SoftTypography>
          <RadioGroup
            row
            aria-label="recipientType"
            name="recipientType"
            value={recipientType}
            onChange={handleRecipientTypeChange}
          >
            <FormControlLabel value="Padres" control={<Radio />} label="Padres" />
            <FormControlLabel value="Trabajadores" control={<Radio />} label="Trabajadores" />
          </RadioGroup>
        </FormControl>

        <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
          Destinatario
        </SoftTypography>
        <SoftBox mb={2}>
          <CustomAutocomplete
            options={destinatariosOptions}
            value={formData.destinatario}
            onChange={handleAutocompleteChange}
            getOptionLabel={getOptionLabel}
            placeholder="Destinatario"
            disabled={!recipientType}
            loading={padresLoading || trabajadoresLoading}
            onLoadMore={handleLoadMore}
            onInputChange={handleInputChange}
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
          <SoftButton type="submit" variant="gradient" color="green" startIcon={<AddIcon />} disabled={loading || insertLoading} fullWidth>
            {loading || insertLoading ? <CircularProgress size={24} /> : 'Enviar'}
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
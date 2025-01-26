import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Grid } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { usePadre } from "hooks/padres/usePadres";
import { useUpdatePadre } from "hooks/padres/useUpdatePadre";

function ProfileForm({ formData, handleChange, padreId }) {
  const { updatePadreData, loading: loadingUpdate, error } = useUpdatePadre();

  const validateAndSubmit = async (e) => {
    e.preventDefault();

    // Validar campos obligatorios
    for (const key in formData) {
      if (formData[key] === '') {
        toast.error(`El campo ${key} es obligatorio.`);
        return;
      }
    }

    // Validar número de teléfono
    const phoneRegex = /^09\d{8}$/;
    if (!phoneRegex.test(formData.tlf)) {
      toast.error('El número de teléfono debe comenzar con "09" y contener exactamente 10 dígitos.');
      return;
    }

    // Validar que el número de teléfono no contenga letras
    if (/\D/.test(formData.tlf)) {
      toast.error('El número de teléfono no debe contener letras.');
      return;
    }

    try {
      await updatePadreData(padreId, formData);
      toast.success('Perfil actualizado con éxito');
    } catch (error) {
      toast.error(error.error);
    }
  };

  return (
    <SoftBox>
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={1.5} px={2} sx={{ backgroundColor: '#255632' }}>
              <SoftTypography variant="h4" fontWeight="bold" color='white' gutterBottom>
                Actualizar perfil
              </SoftTypography>
      </SoftBox>
      <SoftBox p={3}>
      <form onSubmit={validateAndSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
              Nombre
            </SoftTypography>
            <SoftInput
              fullWidth
              placeholder="Nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
              Apellido
            </SoftTypography>
            <SoftInput
              fullWidth
              placeholder="Apellido"
              name="apellido"
              value={formData.apellido}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
              Email
            </SoftTypography>
            <SoftInput
              fullWidth
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
              Teléfono
            </SoftTypography>
            <SoftInput
              fullWidth
              placeholder="Teléfono"
              name="tlf"
              value={formData.tlf}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <SoftButton variant="gradient" color="green" type="submit" fullWidth>
              Actualizar mi perfil
            </SoftButton>
          </Grid>
        </Grid>
      </form>
      </SoftBox>
      <ToastContainer />
    </SoftBox>
  );
}

ProfileForm.propTypes = {
  formData: PropTypes.shape({
    nombre: PropTypes.string.isRequired,
    apellido: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    tlf: PropTypes.string.isRequired,
  }).isRequired,
  handleChange: PropTypes.func.isRequired,
  padreId: PropTypes.string.isRequired,
};

export default ProfileForm;
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Grid } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useVerifyPassword, useUpdatePassword } from 'hooks/validate/usePasswordTrabajador';
import { usePadre } from "hooks/padres/usePadres";

function PasswordForm() {
  const [formData, setFormData] = useState({
    password: '',
    new_password: '',
    confirm_password: ''
  });
  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    number: false
  });
  const { verify, data, error, loading } = useVerifyPassword();
  const { update, data: updateData, error: updateError, loading: updateLoading } = useUpdatePassword();
  const [isVerified, setIsVerified] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));

    if (name === 'new_password') {
      validatePassword(value);
    }
  };

  const validatePassword = (password) => {
    setPasswordValidations({
      length: password.length >= 8,
      number: /\d/.test(password)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isVerified) {
      try {
        await verify(padre?.user_id, formData.password);
        toast.success('Verificación exitosa');
        setIsVerified(true);
        setFormData((prevData) => ({ ...prevData, password: '' }));
      } catch (err) {
        toast.error(err.message || 'Error al verificar la contraseña');
      }
    } else {
      if (formData.new_password !== formData.confirm_password) {
        toast.error('Las nuevas contraseñas no coinciden');
        return;
      }

      if (!passwordValidations.length || !passwordValidations.number) {
        toast.error('La nueva contraseña no cumple con los requisitos');
        return;
      }

      try {
        await update(padre?.user_id, formData.new_password);
        toast.success('Contraseña actualizada exitosamente');
        setFormData({ password: '', new_password: '', confirm_password: '' });
      } catch (err) {
        toast.error(err.message || 'Error al actualizar la contraseña');
      }
    }
  };

  const padreId = localStorage.getItem('user_id');
  const { data: padre, loading: loadingPadre, error: errorPadre } = usePadre(padreId);

  return (
    <SoftBox p={3}>
      <SoftTypography variant="h4" fontWeight="bold" gutterBottom>
        Contraseña
      </SoftTypography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          {!isVerified ? (
            <Grid item xs={12}>
              <SoftInput
                fullWidth
                placeholder="Ingrese su contraseña actual"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </Grid>
          ) : (
            <>
              <Grid item xs={12}>
                <SoftInput
                  fullWidth
                  placeholder="Nueva contraseña"
                  name="new_password"
                  type="password"
                  value={formData.new_password}
                  onChange={handleChange}
                  required
                />
                
              </Grid>
              <Grid item xs={12}>
                <SoftInput
                  fullWidth
                  placeholder="Repita la nueva contraseña"
                  name="confirm_password"
                  type="password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  required
                />
                <SoftTypography variant="caption" color={passwordValidations.length ? 'success' : 'error'}>
                  {passwordValidations.length ? '✔' : '✘'} Al menos 8 caracteres
                </SoftTypography>
                <br />
                <SoftTypography variant="caption" color={passwordValidations.number ? 'success' : 'error'}>
                  {passwordValidations.number ? '✔' : '✘'} Al menos un número
                </SoftTypography>
              </Grid>
              
            </>
          )}
          <Grid item xs={12}>
            <SoftButton variant="gradient" color="green" type="submit" disabled={loading || updateLoading}>
              {isVerified ? 'Actualizar Contraseña' : 'Comprobar'}
            </SoftButton>
          </Grid>
        </Grid>
      </form>
      <ToastContainer />
    </SoftBox>
  );
}

PasswordForm.propTypes = {
  formData: PropTypes.shape({
    password: PropTypes.string.isRequired,
    new_password: PropTypes.string,
    confirm_password: PropTypes.string,
  }),
  handleChange: PropTypes.func,
  setFormData: PropTypes.func,
};

export default PasswordForm;
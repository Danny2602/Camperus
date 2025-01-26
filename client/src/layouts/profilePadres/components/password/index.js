import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Grid, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useVerifyPassword, useUpdatePassword } from 'hooks/validate/usePassword';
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
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleClickShowNewPassword = () => setShowNewPassword(!showNewPassword);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);

  return (
    <SoftBox>
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={1.5} px={2} sx={{ backgroundColor: '#C3ED09' }}>
        <SoftTypography variant="h4" fontWeight="bold" color='white' gutterBottom>
          Contraseña
        </SoftTypography>
      </SoftBox>
      <SoftBox p={3}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          {!isVerified ? (
            <Grid item xs={12}>
            <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                Contraseña actual
            </SoftTypography>
            <SoftBox mb={2} display="flex" justifyContent="center">
              <SoftInput
                fullWidth
                placeholder="Ingrese su contraseña actual"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                required
                
              />
              <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
            </SoftBox>
            </Grid>
          ) : (
            <>
              <Grid item xs={12}>
              <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                Ingrese la nueva contraseña
              </SoftTypography>
              <SoftBox mb={2} display="flex" justifyContent="center">
              
                <SoftInput
                  fullWidth
                  placeholder="Nueva contraseña"
                  name="new_password"
                  type={showNewPassword ? "text" : "password"}
                  value={formData.new_password}
                  onChange={handleChange}
                  required
                />
                <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowNewPassword}
                        edge="end"
                      >
                        {showNewPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
                </SoftBox>
              </Grid>
              <Grid item xs={12}>
              <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                Repita la contraseña
              </SoftTypography>
              <SoftBox mb={2} display="flex" justifyContent="center">
              
                <SoftInput
                  fullWidth
                  placeholder="Repita la nueva contraseña"
                  name="confirm_password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirm_password}
                  onChange={handleChange}
                  required

                />
                <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowConfirmPassword}
                        edge="end"
                      >
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
                </SoftBox>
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
      </SoftBox>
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
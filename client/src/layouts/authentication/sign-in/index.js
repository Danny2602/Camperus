import { useState } from "react";

// react-router-dom components
import { Link, useNavigate } from "react-router-dom";

// @mui material components
import Switch from "@mui/material/Switch";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import { Visibility, VisibilityOff } from "@mui/icons-material";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
//importancion de la API
import { verifyEmail, verifyPassword } from "api/authentication/signIn";

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// Authentication layout components
import CoverLayout from "layouts/authentication/components/CoverLayout";

// Images
import curved9 from "assets/images/curved-images/curved-6.webp";
import DisableTools from "components/DisableTools";
import Disable from "components/DisableTools/disable";

function SignIn() {
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userId, setUserId] = useState(null);
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSetRememberMe = () => setRememberMe(!rememberMe);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await verifyEmail(email);
      setUserId(data.user_id);
      setStep(2);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response.data.error);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await verifyPassword(userId, password);
      localStorage.setItem('access_token', data.tokens.access);
      localStorage.setItem('refresh_token', data.tokens.refresh);
      localStorage.setItem('user_type', data.user_type);
      if (data.padre_id === null) {
        localStorage.setItem('user_id', null);
      } else {
        localStorage.setItem('user_id', data.padre_id.id);
      }
      toast.success('Inicio de sesión exitoso!');
      if (data.user_type === "administrador") {
        navigate('/adminDashboard');
      } else if (data.user_type === "padre") {
        navigate('/parentDashboard');
      } else if (data.user_type === "trabajador") {
        navigate('/trabajadorDashboard');
      } else {
        toast.error('Tipo de usuario no reconocido.');
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      toast.error('Error al iniciar sesión. Verifica tus credenciales.');
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <CoverLayout
      title="Bienvenido"
      description="Ingrese su email y contraseña para ingresar"
      image={curved9}
    >
      {/* <DisableTools />
      <Disable /> */}

      <SoftBox
        component="form"
        role="form"
        onSubmit={step === 1 ? handleEmailSubmit : handlePasswordSubmit}
        id="login-form"
        sx={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}
      >
        {step === 1 ? (
          <SoftBox mb={2}>
            <SoftBox mb={1} ml={0.5}>
              <SoftTypography component="label" variant="caption" fontWeight="bold">
                Correo Electrónico
              </SoftTypography>
            </SoftBox>
            <SoftInput
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              onCopy={(e) => e.preventDefault()}
              onPaste={(e) => e.preventDefault()}
              onCut={(e) => e.preventDefault()}
            />
          </SoftBox>
        ) : (
          <SoftBox mb={2}>
            <SoftBox mb={1} ml={0.5}>
              <SoftTypography component="label" variant="caption" fontWeight="bold">
                Contraseña
              </SoftTypography>
            </SoftBox>
            <SoftBox mb={2} display="flex" alignItems="center">
            <SoftInput
              type={showPassword ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              onCopy={(e) => e.preventDefault()}
              onPaste={(e) => e.preventDefault()}
              onCut={(e) => e.preventDefault()}

            />
            <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
            </SoftBox>
            
          </SoftBox>
        )}
        <SoftBox mt={4} mb={1}>
          <SoftButton variant="gradient" color="success" fullWidth type="submit">
            {step === 1 ? "Verificar Email" : "Acceder"}
          </SoftButton>
        </SoftBox>
        <SoftBox mt={3} textAlign="center">
          <SoftTypography variant="button" color="text" fontWeight="regular">
            No tienes una cuenta?{" "}
            <SoftTypography
              component={Link}
              to="/authentication/sign-up"
              variant="button"
              color="green"
              fontWeight="medium"
              textGradient
            >
              Registrarse
            </SoftTypography>
          </SoftTypography>
        </SoftBox>
        <ToastContainer />
      </SoftBox>
    </CoverLayout>
  );
}

export default SignIn;

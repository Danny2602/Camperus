import { useState, useEffect } from "react";

// react-router-dom components
import { Link, useNavigate } from "react-router-dom";

// @mui material components
import Switch from "@mui/material/Switch";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
//importancion de la API
import { signIn_service } from "api/authentication/signIn";

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// Authentication layout components
import CoverLayout from "layouts/authentication/components/CoverLayout";

// Images
import curved9 from "assets/images/curved-images/curved-6.webp";

function SignIn() {
  const [rememberMe, setRememberMe] = useState(true);

  const handleSetRememberMe = () => setRememberMe(!rememberMe);
  //configuracion del llamdo de la Api
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await signIn_service(email, password); // Llama a la función signIn
      // Guardar los tokens en localStorage o en el estado global
      localStorage.setItem('access_token', data.tokens.access);
      localStorage.setItem('refresh_token', data.tokens.refresh);
      console.log("token recibido"+data.tokens.refresh);
      localStorage.setItem('user_type', data.user_type);
      if (data.padre_id === null) {
        localStorage.setItem('user_id', null);
      } else {
        localStorage.setItem('user_id', data.padre_id.id);
      }
      toast.success('Inicio de sesión exitoso!');

      // Redirigir según el tipo de usuario
      if (data.user_type === "administrador") {
        navigate('/adminDashboard'); // Redirigir al dashboard del administrador
      } else if (data.user_type === "padre") {
        navigate('/parentDashboard'); // Redirigir al dashboard del padre
      } else if (data.user_type === "trabajador") {
        navigate('/trabajadorDashboard'); // Redirigir al dashboard del trabajador
      } else {
        toast.error('Tipo de usuario no reconocido.');
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      toast.error('Error al iniciar sesión. Verifica tus credenciales.');
    }
  };

  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    const form = document.getElementById("login-form");
    if (form) {
      form.addEventListener("contextmenu", handleContextMenu);
    }
    return () => {
      if (form) {
        form.removeEventListener("contextmenu", handleContextMenu);
      }
    };
  }, []);

  return (
    <CoverLayout
      title="Bienvenido"
      description="Ingrese su email y contraseña para ingresar"
      image={curved9}
    >
      <SoftBox
        component="form"
        role="form"
        onSubmit={handleSubmit}
        id="login-form"
        sx={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}
      >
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
        <SoftBox mb={2}>
          <SoftBox mb={1} ml={0.5}>
            <SoftTypography component="label" variant="caption" fontWeight="bold">
              Contraseña
            </SoftTypography>
          </SoftBox>
          <SoftInput
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            onCopy={(e) => e.preventDefault()}
            onPaste={(e) => e.preventDefault()}
            onCut={(e) => e.preventDefault()}
          />
        </SoftBox>
        {/* <SoftBox display="flex" alignItems="center">
          <Switch checked={rememberMe} onChange={handleSetRememberMe} />
          <SoftTypography
            variant="button"
            fontWeight="regular"
            onClick={handleSetRememberMe}
            sx={{ cursor: "pointer", userSelect: "none" }}
          >
            &nbsp;&nbsp;Recuerdame
          </SoftTypography>
        </SoftBox> */}
        <SoftBox mt={4} mb={1}>
          <SoftButton variant="gradient" color="success" fullWidth type="submit">
            Acceder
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
              registrate
            </SoftTypography>
          </SoftTypography>
        </SoftBox>
        <ToastContainer />
      </SoftBox>
    </CoverLayout>
  );
}

export default SignIn;

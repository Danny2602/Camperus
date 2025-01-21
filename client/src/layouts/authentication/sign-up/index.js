import { useState } from "react";

// react-router-dom components
import { Link } from "react-router-dom";

// @mui material components
import Card from "@mui/material/Card";
import Checkbox from "@mui/material/Checkbox";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";

// Authentication layout components
import BasicLayout from "layouts/authentication/components/BasicLayout";
import Socials from "layouts/authentication/components/Socials";
import Separator from "layouts/authentication/components/Separator";
//llamado de mi api
import { signUp_service } from "api/authentication/singUp";
//llamada toast notificaciones 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// Images
import curved6 from "assets/images/curved-images/curved14.webp";
import { ColorLens } from "@mui/icons-material";

function SignUp() {
  const [agreement, setAgremment] = useState(true);
  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    number: false,
  });

  const handleSetAgremment = () => setAgremment(!agreement);
  {/*Comunicacion con mi Api*/ }
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    tlf: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'password') {
      setPasswordValidations({
        length: value.length >= 8,
        number: /\d/.test(value),
      });
    }
  };

  const handleSubmit = async (e) => {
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

    // Validar contraseña
    if (!passwordValidations.length || !passwordValidations.number) {
      toast.error('La contraseña debe tener al menos 8 caracteres y contener al menos un número.');
      return;
    }

    try {
      const response = await signUp_service(formData);
      console.log('Usuario registrado:', response);

      // Mostrar notificación de éxito
      toast.success('Registro exitoso!');

      // Vaciar los campos de entrada
      setFormData({
        nombre: '',
        apellido: '',
        email: '',
        tlf: '',
        password: '',
      });
      setPasswordValidations({
        length: false,
        number: false,
      });
    } catch (error) {
      console.error('Error al registrarse:', error);
      // Mostrar notificación de error
      toast.error(error.error || 'Error al registrarse. Intenta de nuevo.');
    }
  };

  return (
    <BasicLayout
      title="Welcome!"
      description="Crea una nueva cuenta para empezar a explorar"
      image={curved6}
    >
      <Card style={{ backgroundColor: '#255632' }} >
        {/* <SoftBox p={3} mb={1} textAlign="center">
          <SoftTypography variant="h5" fontWeight="medium">
            Register with
          </SoftTypography>
        </SoftBox>
        <SoftBox mb={2}>
          <Socials />
        </SoftBox>
        <Separator /> */}
        <SoftBox mb={2}>

        </SoftBox>
        <SoftTypography variant="h5" fontWeight="medium" textAlign='center' color='white'>
          Registrarse
        </SoftTypography>
        <SoftBox pt={2} pb={3} px={3} >
          <SoftBox component="form" role="form" onSubmit={handleSubmit}>
            <SoftBox mb={2}>
              <SoftInput name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleChange} />
            </SoftBox>
            <SoftBox mb={2}>
              <SoftInput name="apellido" placeholder="Apellido" value={formData.apellido} onChange={handleChange} />
            </SoftBox>
            <SoftBox mb={2}>
              <SoftInput name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} />
            </SoftBox>
            <SoftBox mb={2}>
              <SoftInput name="tlf" placeholder="Número de teléfono" value={formData.tlf} onChange={handleChange} />
            </SoftBox>
            <SoftBox mb={2}>
              <SoftInput name="password" type="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} />
              <SoftTypography variant="caption" color={passwordValidations.length ? 'success' : 'error'}>
                {passwordValidations.length ? '✔' : '✘'} Al menos 8 caracteres
              </SoftTypography>
              <br />
              <SoftTypography variant="caption" color={passwordValidations.number ? 'success' : 'error'}>
                {passwordValidations.number ? '✔' : '✘'} Al menos un número
              </SoftTypography>
            </SoftBox>

            <SoftBox display="flex" alignItems="center">
              <Checkbox checked={agreement} onChange={handleSetAgremment} />
              <SoftTypography
                variant="button"
                fontWeight="regular"
                onClick={handleSetAgremment}
                sx={{ cursor: "pointer", userSelect: "none" }}
                color='light'
              >
                &nbsp;&nbsp;Aceptas nuestras&nbsp;
              </SoftTypography>
              <SoftTypography
                component="a"
                href="#"
                variant="button"
                fontWeight="bold"
                textGradient
                color='light'


              >
                politicas y condiciones
              </SoftTypography>
            </SoftBox>
            <SoftBox mt={4} mb={1}>
              <SoftButton variant="gradient" color="green" fullWidth type="submit">
                Registrarse
              </SoftButton>
            </SoftBox>
            <SoftBox mt={3} textAlign="center">
              <SoftTypography variant="button" color="text" fontWeight="regular" style={{ color: 'white' }}>
                ¿Ya tienes una cuenta?&nbsp;
                <SoftTypography
                  component={Link}
                  to="/authentication/sign-in"
                  variant="button"
                  color="light"
                  fontWeight="bold"
                  textGradient
                >
                  Acceder
                </SoftTypography>
              </SoftTypography>
            </SoftBox>
          </SoftBox>
        </SoftBox>
        <ToastContainer />
      </Card>
    </BasicLayout>
  );
}

export default SignUp;
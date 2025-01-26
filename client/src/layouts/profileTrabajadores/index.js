import React, { useState, useEffect } from "react";
import { Grid, Card } from "@mui/material";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Header from "./components/Header";
import ProfileForm from "./components/profile";
import PasswordForm from "./components/password";
import { useFetchTrabajadorId } from "hooks/trabajadores/useTrabajador";
import Reglas from "./components/regla";
import DisableTools from "components/DisableTools";

function ProfileTrabajadores() {
  const [tabValue, setTabValue] = useState(0);
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
   
  });

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Obtener el padreId de localStorage
  const padreId = localStorage.getItem('user_id');

  // Usar el hook para obtener los detalles del padre
  const { data: padre, loading: loadingPadre, error: errorPadre } = useFetchTrabajadorId(padreId);

  useEffect(() => {
    if (padre) {
      setFormData({
        nombre: padre.nombre,
        apellido: padre.apellido,
        email: padre.email,
        telefono: padre.telefono,
        cargo: padre.cargo,
      });
    }
  }, [padre]);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <DisableTools />
      {loadingPadre ? (
        <div>Cargando...</div>
      ) : errorPadre ? (
        <div>Error al cargar los datos del padre</div>
      ) : (
        <Header tabValue={tabValue} handleSetTabValue={handleSetTabValue} padre={padre} />
      )}
      <Grid container spacing={3} padding={3} justifyContent="center">
        <Grid item xs={12} md={8} lg={6} >
          <Card>
            {tabValue === 0 ? (
              <ProfileForm formData={formData} handleChange={handleChange} padreId={padreId} />
            ) : (
              <PasswordForm formData={formData} handleChange={handleChange} />
            )}
          </Card>
        </Grid>
        <Grid item xs={12} md={8} lg={6}>
          <Reglas />
        </Grid>
      </Grid>
      <Footer />
    </DashboardLayout>
  );
}

export default ProfileTrabajadores;
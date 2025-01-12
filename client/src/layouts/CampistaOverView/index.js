import React from "react";
import { useParams, useNavigate } from "react-router-dom"; // Importar useNavigate
import Icon from "@mui/material/Icon";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";

import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Reglas from "layouts/parentDashboard/components/regla";
import { useCampistaById } from "hooks/campistas/useCampista"; // Importar el hook personalizado

function CampistaOverView() {
  const { campistaId } = useParams();
  const navigate = useNavigate(); 

  const { campista, loading, error } = useCampistaById(campistaId);
  

  const handleGoBack = () => {
    navigate(-1); // Navegar a la página anterior
  };

  if (loading) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <SoftBox display="flex" justifyContent="center" alignItems="center" height="100vh">
          <CircularProgress />
        </SoftBox>
        <Footer />
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <SoftBox display="flex" justifyContent="center" alignItems="center" height="100vh">
          <SoftTypography variant="h6" color="error">
            {error}
          </SoftTypography>
        </SoftBox>
        <Footer />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <SoftBox py={3}>
        {/* Botón de Regresar */}
        <SoftBox mb={3} display="flex" alignItems="center">
          <SoftButton
            variant="outlined"
            color="dark"
            onClick={handleGoBack}
            startIcon={<Icon>arrow_back</Icon>}
          >
            Volver
          </SoftButton>
        </SoftBox>

        {/* Sección de Detalles del Campista Presentados como Formulario Estilizado */}
        <SoftBox mb={3} >
          <SoftTypography variant="h4" gutterBottom>
            Detalles de {campista.nombre}
          </SoftTypography>
          
        </SoftBox>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={7}>
            <SoftBox
            component={Paper}
            p={4}
            boxShadow="sm"
            borderRadius="lg"
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "stretch", md: "flex-start" },
              gap: 4,
              
              backgroundColor: "green.main",
            }}
          >
            {/* Información del Campista */}
            <SoftBox sx={{ flex: 1 }}>
              <SoftBox mb={2}>
                <SoftTypography variant="subtitle1" color="white">
                  <strong>Nombre:</strong> {campista.nombre}
                </SoftTypography>
                <SoftTypography variant="subtitle1" color="white">
                  <strong>Fecha de Nacimiento:</strong>{" "}
                  {new Date(campista.fecha_nacimiento).toLocaleDateString()}
                </SoftTypography>
                <SoftTypography variant="subtitle1" color="white">
                  <strong>Edad:</strong> {campista.edad} años
                </SoftTypography>
                <SoftTypography variant="subtitle1" color="white">
                  <strong>Dirección:</strong> {campista.direccion}
                </SoftTypography>
                <SoftTypography variant="subtitle1" color="white">
                  <strong>Estado:</strong> {campista.estado}
                </SoftTypography>
              </SoftBox>
              {/* Puedes añadir más detalles aquí si es necesario */}
            </SoftBox>

            {/* Imagen del Campista */}
            <SoftBox
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: { xs: "100%", md: "30%" },
              }}
            >
              {campista.imagen_url ? (
                <img
                  src={campista.imagen_url}
                  alt={campista.nombre}
                  style={{
                    width: "150px",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                  }}
                />
              ) : (
                <SoftTypography variant="subtitle1" color="text">
                  No disponible
                </SoftTypography>
              )}
            </SoftBox>
          </SoftBox>
            </Grid>
            <Grid item xs={12} lg={5}>
              <Reglas />
            </Grid>
          </Grid>
        </SoftBox>
     
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default CampistaOverView;
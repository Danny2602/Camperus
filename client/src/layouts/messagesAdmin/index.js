import React, { useState } from "react";
import { Grid, Card, CircularProgress, Typography } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import { useFetchNotificaciones, useFetchNotificacionesId } from "hooks/Notificaciones/useNotificacion"; // Importar el hook personalizado
import NotificacionesRecibidas from "layouts/messagesAdmin/components/notificacionRecibidas"; // Importar el nuevo componente
import NotificacionesEnviadas from "layouts/messagesAdmin/components/notificacionesEnviadas"; // Importar el nuevo componente
import Header from "layouts/messagesAdmin/components/Header"; // Importar el nuevo componente
import EnviarMensajeForm from "./components/enviarMessage"; // Importar el formulario

function NotificacionesAdmin() {
  const [tabValue, setTabValue] = useState(0);

  // Usar el hook para obtener las notificaciones por email
  const { notificaciones: notificacionesRecibidas, loading: loadingNotificacionesRecibidas, error: errorNotificacionesRecibidas } = useFetchNotificaciones('camperus@gmail.com');

  // Usar el hook para obtener las notificaciones enviadas por id
  const { notificaciones: notificacionesEnviadas, loading: loadingNotificacionesEnviadas, error: errorNotificacionesEnviadas } = useFetchNotificacionesId('null');

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  const handleEnviarMensaje = async (formData) => {
    const response = await fetch("/api/notificacion/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error("Error al enviar el mensaje");
    }

    return response.json();
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <Header tabValue={tabValue} handleSetTabValue={handleSetTabValue} />
      <SoftBox py={3}>
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} md={8} lg={6}>
              <EnviarMensajeForm onSubmit={handleEnviarMensaje} />
          </Grid>
          <Grid item xs={12} md={8} lg={6}>
            <Card>
                <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#C3ED09' }}>
                  <SoftTypography variant="h4" fontWeight="bold" color='white' gutterBottom>
                    {tabValue === 0 ? "Notificaciones Recibidas" : "Notificaciones Enviadas"}
                  </SoftTypography>
                </SoftBox>
              <SoftBox p={3}>
              
                {loadingNotificacionesRecibidas ? (
                  <CircularProgress />
                ) : errorNotificacionesRecibidas ? (
                  <SoftTypography variant="h6" color="error">
                    Error al cargar los detalles del padre.
                  </SoftTypography>
                ) : (
                  tabValue === 0 ? (
                    <NotificacionesRecibidas
                      notificaciones={notificacionesRecibidas}
                      loading={loadingNotificacionesRecibidas}
                      error={errorNotificacionesRecibidas}
                    />
                  ) : (
                    <NotificacionesEnviadas
                      notificaciones={notificacionesEnviadas}
                      loading={loadingNotificacionesEnviadas}
                      error={errorNotificacionesEnviadas}
                    />
                  )
                )}
              </SoftBox>
            </Card>
          </Grid>
          
        </Grid>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default NotificacionesAdmin;
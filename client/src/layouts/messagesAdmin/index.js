import React, { useState } from "react";
import { Grid, Card, CircularProgress, Typography } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftButton from "components/SoftButton";
import SoftTypography from "components/SoftTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import { useFetchNotificaciones, useFetchNotificacionesId } from "hooks/Notificaciones/useNotificacion";
import NotificacionesRecibidas from "layouts/messagesAdmin/components/notificacionRecibidas";
import NotificacionesEnviadas from "layouts/messagesAdmin/components/notificacionesEnviadas";
import Header from "layouts/messagesAdmin/components/Header";
import EnviarMensajeForm from "./components/enviarMessage";
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { Refresh } from "@mui/icons-material";
import DisableTools from "components/DisableTools";

function NotificacionesAdmin() {
  const [tabValue, setTabValue] = useState(0);

  // Usar el hook para obtener las notificaciones por email
  const { notificaciones: notificacionesRecibidas, loading: loadingNotificacionesRecibidas, error: errorNotificacionesRecibidas, fetchNotificaciones } = useFetchNotificaciones('camperus@gmail.com');

  // Usar el hook para obtener las notificaciones enviadas por id
  const { notificaciones: notificacionesEnviadas, loading: loadingNotificacionesEnviadas, error: errorNotificacionesEnviadas,fetchNotificacionesId } = useFetchNotificacionesId('null'); // Pasar reloadSent como dependencia


  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  const handleReloadReceived = () => {
    fetchNotificaciones('camperus@gmail.com');
  };

  const handleReloadSent = () => {
    fetchNotificacionesId('null');
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <DisableTools />
      <Header tabValue={tabValue} handleSetTabValue={handleSetTabValue} />
      <SoftBox py={3}>
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} md={8} lg={6}>
              <EnviarMensajeForm />
          </Grid>
          <Grid item xs={12} md={8} lg={6}>
            <Card>
                <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#C3ED09' }}>
                  <SoftTypography variant="h4" fontWeight="bold" color='white' gutterBottom>
                    {tabValue === 0 ? "Notificaciones Recibidas" : "Notificaciones Enviadas"}
                  </SoftTypography>
                  <Refresh  onClick={tabValue === 0 ? handleReloadReceived : handleReloadSent}/>
                </SoftBox>
              <SoftBox p={3}>
              
                {loadingNotificacionesRecibidas ? (
                  <CircularProgress />
                ) : errorNotificacionesRecibidas ? (
                  <SoftTypography variant="h6" color="error">
                    Error al cargar las notificaciones recibidas.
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
          <ToastContainer/>
        </Grid>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default NotificacionesAdmin;
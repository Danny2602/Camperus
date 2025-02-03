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
import SoftInput from "components/SoftInput";

function NotificacionesAdmin() {
  const [tabValue, setTabValue] = useState(0);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Estado para la fecha del filtro

  // Usar el hook para obtener las notificaciones por email
  const { notificaciones: notificacionesRecibidas, loading: loadingNotificacionesRecibidas, error: errorNotificacionesRecibidas, fetchNotificaciones, clearCache: clearCacheRecibidas } = useFetchNotificaciones('camperus@gmail.com', date);

  // Usar el hook para obtener las notificaciones enviadas por id
  const { notificaciones: notificacionesEnviadas, loading: loadingNotificacionesEnviadas, error: errorNotificacionesEnviadas, fetchNotificacionesId, clearCache: clearCacheEnviadas } = useFetchNotificacionesId('null', date); // Pasar reloadSent como dependencia

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  const handleReloadReceived = () => {
    clearCacheRecibidas(); // Borrar el caché
    fetchNotificaciones('camperus@gmail.com', date);
  };

  const handleReloadSent = () => {
    clearCacheEnviadas(); // Borrar el caché
    fetchNotificacionesId('null', date);
  };

  const handleDateChange = (event) => {
    setDate(event.target.value);
    if (tabValue === 0) {
      fetchNotificaciones('camperus@gmail.com', event.target.value);
    } else {
      fetchNotificacionesId('null', event.target.value);
    }
  };

  const handleTodayClick = () => {
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
    if (tabValue === 0) {
      fetchNotificaciones('camperus@gmail.com', today);
    } else {
      fetchNotificacionesId('null', today);
    }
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
                  <Refresh onClick={tabValue === 0 ? handleReloadReceived : handleReloadSent} />
                </SoftBox>
              <SoftBox p={3}>
                {tabValue === 0 ? (
                  <>
                    <SoftBox display="flex" alignItems="center" mb={2}>
                      <SoftInput
                        type="date"
                        value={date}
                        onChange={handleDateChange}
                        label="Filtrar por fecha"
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                      <SoftButton onClick={handleTodayClick} color='green' ml={2} style={{ margin: '8px 16px' }}>
                        Hoy
                      </SoftButton>
                    </SoftBox>
                    {loadingNotificacionesRecibidas ? (
                      <CircularProgress />
                    ) : errorNotificacionesRecibidas ? (
                      <SoftTypography variant="h6" color="error">
                        Error al cargar las notificaciones recibidas.
                      </SoftTypography>
                    ) : (
                      <NotificacionesRecibidas
                        notificaciones={notificacionesRecibidas}
                        loading={loadingNotificacionesRecibidas}
                        error={errorNotificacionesRecibidas}
                      />
                    )}
                  </>
                ) : (
                  <>
                    <SoftBox display="flex" alignItems="center" mb={2}>
                      <SoftInput
                        type="date"
                        value={date}
                        onChange={handleDateChange}
                        label="Filtrar por fecha"
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                      <SoftButton onClick={handleTodayClick} color='green' ml={2} style={{ margin: '8px 16px' }}>
                        Hoy
                      </SoftButton>
                    </SoftBox>
                    {loadingNotificacionesEnviadas ? (
                      <CircularProgress />
                    ) : errorNotificacionesEnviadas ? (
                      <SoftTypography variant="h6" color="error">
                        Error al cargar las notificaciones enviadas.
                      </SoftTypography>
                    ) : (
                      <NotificacionesEnviadas
                        notificaciones={notificacionesEnviadas}
                        loading={loadingNotificacionesEnviadas}
                        error={errorNotificacionesEnviadas}
                      />
                    )}
                  </>
                )}
              </SoftBox>
            </Card>
          </Grid>
          <ToastContainer />
        </Grid>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default NotificacionesAdmin;
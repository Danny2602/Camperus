import React, { useState } from "react";
import { Grid, Card, CircularProgress, Typography } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import { useFetchNotificaciones,useFetchNotificacionesId } from "hooks/Notificaciones/useNotificacion"; // Importar el hook personalizado
import NotificacionesRecibidas from "layouts/messagesPadre/components/notificacionRecibidas"; // Importar el nuevo componente
import NotificacionesEnviadas from "layouts/messagesPadre/components/notificacionesEnviadas"; // Importar el nuevo componente
import { usePadre } from "hooks/padres/usePadres"; // Importar el hook personalizado
import Header from "layouts/messagesPadre/components/Header"; // Importar el nuevo componente

function NotificacionesPadre() {
  const [tabValue, setTabValue] = useState(0);

  // Obtener el padreId de localStorage
  const padreId = localStorage.getItem('user_id');

  // Usar el hook para obtener los detalles del padre
  const { data: padre, loading: loadingPadre, error: errorPadre } = usePadre(padreId);

  // Usar el hook para obtener las notificaciones por email
  const { notificaciones: notificacionesRecibidas, loading: loadingNotificacionesRecibidas, error: errorNotificacionesRecibidas } = useFetchNotificaciones(padre?.email);

  // Usar el hook para obtener las notificaciones enviadas por id
  const { notificaciones: notificacionesEnviadas, loading: loadingNotificacionesEnviadas, error: errorNotificacionesEnviadas } = useFetchNotificacionesId(padre?.user_id);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <Header tabValue={tabValue} handleSetTabValue={handleSetTabValue} />
      <SoftBox py={3}>
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} md={8} lg={6}>
            <Card>
              <SoftBox p={3}>
                <SoftTypography variant="h4" fontWeight="bold" gutterBottom>
                  Notificaciones
                </SoftTypography>
                {loadingPadre ? (
                  <CircularProgress />
                ) : errorPadre ? (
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

export default NotificacionesPadre;
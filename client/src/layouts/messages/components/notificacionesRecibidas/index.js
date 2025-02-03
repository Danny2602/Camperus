import React from "react";
import PropTypes from "prop-types";
import { Grid, Card, CardContent, Typography, CircularProgress, Button } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

function NotificacionesRecibidas({ notificaciones, loading, error, onRefresh }) {
  if (loading) {
    return <CircularProgress />;
  }

  if (error) {
    return (
      <SoftTypography variant="h6" color="error">
        Error al cargar las notificaciones.
      </SoftTypography>
    );
  }

  return (
    <SoftBox
      sx={{
        maxHeight: 400, // Altura máxima del contenedor
        overflowY: "auto", // Habilitar desplazamiento vertical
      }}
    >
      <Grid container spacing={2}>
        {notificaciones.map((notificacion) => {
          // Extraer solo la parte de hora y minutos
          const hora = notificacion.hora.split('.')[0].slice(0, 5);
          return (
            <Grid item xs={12} key={notificacion.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6" component="div">
                    Enviado por: {notificacion.enviado_por}
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    Asunto: {notificacion.asunto}
                  </Typography>
                  <Typography variant="body2">
                    Descripción: {notificacion.descripcion}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Fecha: {notificacion.fecha} {hora}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </SoftBox>
  );
}

NotificacionesRecibidas.propTypes = {
  notificaciones: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      enviado_por: PropTypes.string.isRequired,
      asunto: PropTypes.string.isRequired,
      descripcion: PropTypes.string.isRequired,
      fecha: PropTypes.string.isRequired,
      hora: PropTypes.string.isRequired,
    })
  ).isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  onRefresh: PropTypes.func.isRequired,
};

export default NotificacionesRecibidas;
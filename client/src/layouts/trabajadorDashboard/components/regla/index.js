import React from "react";
import { useFetchReglas } from "hooks/regla/useReglas"; // Import the hook

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import CircularProgress from "@mui/material/CircularProgress";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Images

import curved2 from "assets/images/curved-images/curved2.jpg"

function Reglas() {
  const { reglas, loading, error } = useFetchReglas(); // Use the hook

  // Filter reglas assigned to "Campista"
  const filteredReglas = reglas.filter(regla => regla.asignado === "Trabajador");

  if (loading) {
    return (
      <Card sx={{ height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <CircularProgress />
      </Card>
    );
  }

  if (error) {
    return (
      <Card sx={{ height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <SoftTypography variant="h6" color="error">
          Error al cargar las reglas.
        </SoftTypography>
      </Card>
    );
  }

  return (
    <Card sx={{ height: "100%" }}>
      <SoftBox position="relative" height="100%" p={2}>
        <SoftBox
          display="flex"
          flexDirection="column"
          height="100%"
          py={2}
          px={2}
          borderRadius="lg"
          sx={{
            backgroundImage: ({ functions: { linearGradient, rgba }, palette: { gradients } }) =>
              `${linearGradient(
                rgba(gradients.dark.main, 0.8),
                rgba(gradients.dark.state, 0.8)
              )}, url(${curved2})`,
            backgroundSize: "cover",
          }}
        >
          <SoftBox mb={3} pt={1}>
            <SoftTypography variant="h5" color="white" fontWeight="bold">
              Reglas para Trabajadores
            </SoftTypography>
          </SoftBox>
          {filteredReglas.length === 0 ? (
            <SoftTypography variant="body2" color="white">
              No hay reglas asignadas para Trabajadores
            </SoftTypography>
          ) : (
            filteredReglas.map((regla) => (
              <SoftBox key={regla.id} mb={2}>
                <SoftTypography variant="h6" color="white">
                  {regla.nombre}
                </SoftTypography>
                <SoftTypography variant="body2" color="white">
                  {regla.descripcion}
                </SoftTypography>
              </SoftBox>
            ))
          )}
          <SoftTypography
            component="a"
            href="#"
            variant="button"
            color="white"
            fontWeight="medium"
            sx={{
              mt: "auto",
              mr: "auto",
              display: "inline-flex",
              alignItems: "center",
              cursor: "pointer",

              "& .material-icons-round": {
                fontSize: "1.125rem",
                transform: `translate(2px, -0.5px)`,
                transition: "transform 0.2s cubic-bezier(0.34,1.61,0.7,1.3)",
              },

              "&:hover .material-icons-round, &:focus  .material-icons-round": {
                transform: `translate(6px, -0.5px)`,
              },
            }}
          >
            Leer Más
            <Icon sx={{ fontWeight: "bold" }}>arrow_forward</Icon>
          </SoftTypography>
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

export default Reglas;
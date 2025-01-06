import { useState, useEffect } from "react";
import PropTypes from "prop-types"; // Importar PropTypes para validar las props

// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Soft UI Dashboard React examples
import DashboardNavbar from "components/Navbars/DashboardNavbar";

// Soft UI Dashboard React base styles
import breakpoints from "assets/theme/base/breakpoints";

function Header({ image, title, subtitle }) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");

  useEffect(() => {
    // Función que establece la orientación de las pestañas.
    function handleTabsOrientation() {
      return window.innerWidth < breakpoints.values.sm
        ? setTabsOrientation("vertical")
        : setTabsOrientation("horizontal");
    }

    // Escuchar el evento de redimensionamiento de la ventana.
    window.addEventListener("resize", handleTabsOrientation);

    // Llamar a la función para establecer el estado inicial.
    handleTabsOrientation();

    // Limpiar el event listener al desmontar el componente.
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, [tabsOrientation]);

  return (
    <SoftBox position="relative">
      <DashboardNavbar absolute light />
      <SoftBox
        display="flex"
        alignItems="center"
        position="relative"
        minHeight="18.75rem"
        borderRadius="xl"
        sx={{
          backgroundImage: ({ functions: { rgba, linearGradient }, palette: { gradients } }) =>
            `${linearGradient(
              rgba(gradients.info.main, 0.1),
              rgba(gradients.info.state, 0.1)
            )}, url(${image})`, // Usar la imagen pasada como prop
          backgroundSize: "cover",
          backgroundPosition: "50%",
          overflow: "hidden",
        }}
      />
      <Card
        sx={{
            backdropFilter: `saturate(200%) blur(30px)`,
            backgroundColor: ({ functions: { rgba }, palette: { white } }) => rgba(white.main, 0.8),
            boxShadow: ({ boxShadows: { navbarBoxShadow } }) => navbarBoxShadow,
            position: "relative",
            mt: -8,
            mx: 3,
            py: 2,
            px: 2,
        }}
        >
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <SoftBox height="100%" mt={0.5} lineHeight={1}>
              <SoftTypography variant="h5" fontWeight="medium">
                {title} {/* Usar el título pasado como prop */}
              </SoftTypography>
              <SoftTypography variant="button" color="text" fontWeight="medium">
                {subtitle} {/* Usar el subtítulo pasado como prop */}
              </SoftTypography>
            </SoftBox>
          </Grid>
        </Grid>
      </Card>
    </SoftBox>
  );
}

// Definir las props esperadas
Header.propTypes = {
  image: PropTypes.string.isRequired, // URL de la imagen
  title: PropTypes.string.isRequired, // Título principal
  subtitle: PropTypes.string.isRequired, // Subtítulo
};

export default Header;
import { useState, useEffect } from "react";
import usePadre from "hooks/padres/usePadres"; // Ajusta la ruta según tu estructura de carpetas

// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";

// Soft UI Dashboard React examples
import DashboardNavbar from "components/Navbars/DashboardNavbar";

// Soft UI Dashboard React icons
import Cube from "examples/Icons/Cube";
import Document from "examples/Icons/Document";
import Settings from "examples/Icons/Settings";

// Soft UI Dashboard React base styles
import breakpoints from "assets/theme/base/breakpoints";

// Images
import burceMars from "assets/images/bruce-mars.jpg";
import curved0 from "assets/images/curved-images/curved0.jpg";

function Header() {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0);

  const padreId = localStorage.getItem('user_id'); // Obtener el padreId de localStorage
  const { data: padre, loading, error } = usePadre(padreId); // Usar el hook

  useEffect(() => {
    // Función que establece la orientación de las pestañas
    function handleTabsOrientation() {
      return window.innerWidth < breakpoints.values.sm
        ? setTabsOrientation("vertical")
        : setTabsOrientation("horizontal");
    }

    /** 
     El listener que llama a handleTabsOrientation al redimensionar la ventana.
    */
    window.addEventListener("resize", handleTabsOrientation);

    // Llamar a la función para establecer la orientación inicial
    handleTabsOrientation();

    // Limpiar el listener al desmontar el componente
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, []);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  if (loading) return <SoftTypography>Cargando...</SoftTypography>;
  if (error) return <SoftTypography>Error al cargar los datos del padre.</SoftTypography>;

  return (
    <SoftBox position="relative">
      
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
            )}, url(${curved0})`,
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
            
          </Grid>
          <Grid item>
            <SoftBox height="100%" mt={0.5} lineHeight={1}>
              <SoftTypography variant="h5" fontWeight="medium">
                {`${padre.nombre} ${padre.apellido}`}
              </SoftTypography>
              <SoftTypography variant="button" color="text" fontWeight="medium">
                {padre.email}
              </SoftTypography>
            </SoftBox>
          </Grid>
          <Grid item xs={12} md={6} lg={4} sx={{ ml: "auto" }}>
              <SoftTypography variant="button" color="text" fontWeight="medium">
                Bienvenido otra ves a nuestro sistema
              </SoftTypography>
          </Grid>
        </Grid>
      </Card>
    </SoftBox>
  );
}

export default Header;
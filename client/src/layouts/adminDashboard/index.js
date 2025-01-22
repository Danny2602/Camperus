// @mui material components
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import CircularProgress from "@mui/material/CircularProgress"; // Importar CircularProgress

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Soft UI Dashboard React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import MiniStatisticsCard from "examples/Cards/StatisticsCards/MiniStatisticsCard";

// Soft UI Dashboard React base styles
import typography from "assets/theme/base/typography";

// Dashboard layout components
import Header from "./components/Header";

// Hooks
import { useFetchGrupos } from "hooks/grupos/useGrupos";
import { useFetchReglas } from "hooks/regla/useReglas";
import { useFetchCampistas } from "hooks/campistas/useCampista";
import DisableTools from "components/DisableTools";

function AdminDashboard() {
    const { size } = typography;

    // Llamar a los hooks para obtener los datos
    const { grupos, loading: loadingGrupos, error: errorGrupos } = useFetchGrupos();
    const { reglas, loading: loadingReglas, error: errorReglas } = useFetchReglas();
    const { campistas, loading: loadingCampistas, error: errorCampistas } = useFetchCampistas();

    if (loadingGrupos || loadingReglas || loadingCampistas) {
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

    if (errorGrupos || errorReglas || errorCampistas) {
        return (
            <DashboardLayout>
                <DashboardNavbar />
                <SoftBox display="flex" justifyContent="center" alignItems="center" height="100vh">
                    <SoftTypography variant="h6" color="error">
                        {errorGrupos || errorReglas || errorCampistas}
                    </SoftTypography>
                </SoftBox>
                <Footer />
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <DashboardNavbar />
            < DisableTools />
            <Header />
            <SoftBox py={3}>
                <SoftBox mb={3}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6} xl={3}>
                            <MiniStatisticsCard
                                title={{ text: "Total Grupos" }}
                                count={grupos.length}
                            
                                icon={{ color: "success", component: "group" }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} xl={3}>
                            <MiniStatisticsCard
                                title={{ text: "Total Reglas" }}
                                count={reglas.length}
                         
                                icon={{ color: "success", component: "rule" }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} xl={3}>
                            <MiniStatisticsCard
                                title={{ text: "Total Campistas" }}
                                count={campistas.length}
                       
                                icon={{ color: "warning", component: "face" }}
                            />
                        </Grid>
                        {/* <Grid item xs={12} sm={6} xl={3}>
                            <MiniStatisticsCard
                                title={{ text: "Administrar" }}
                                count="3 Nuevos"
                              
                                icon={{ color: "info", component: "admin_panel_settings" }}
                            />
                        </Grid> */}
                    </Grid>
                </SoftBox>
                <SoftBox mb={3}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} lg={7}>
                            <SoftBox
                                component="div"
                                p={3}
                                borderRadius="lg"
                                shadow="lg"
                                sx={{
                                    backgroundColor: "green.main",
                                }}
                            >
                                <SoftTypography variant="h6" fontWeight="medium" color="white">
                                    ADMINSITRAR
                                </SoftTypography>
                                <SoftTypography variant="body2" color="white">
                                    Administra las actividades de los campistas.
                                </SoftTypography>
                            </SoftBox>
                        </Grid>
                        <Grid item xs={12} lg={5}>
                            <SoftBox
                                component="div"
                                p={3}
                                borderRadius="lg"
                                shadow="lg"
                                sx={{
                                    backgroundColor: "green.main",
                                }}
                            >
                                <SoftTypography variant="h6" fontWeight="medium" color="white">
                                    GESTIONA LOS GRUPOS
                                </SoftTypography>
                                <SoftTypography variant="body2" color="white">
                                    Ver y gestionar grupos de campistas.
                                </SoftTypography>
                            </SoftBox>
                        </Grid>
                    </Grid>
                </SoftBox>
                <SoftBox mb={3}>
                    <Grid container spacing={3}>
                       
                       
                    </Grid>
                </SoftBox>
            </SoftBox>
            <Footer />
        </DashboardLayout>
    );
}

export default AdminDashboard;
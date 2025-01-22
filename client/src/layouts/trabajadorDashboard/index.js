import React, { useState, useEffect } from "react";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import CircularProgress from "@mui/material/CircularProgress";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import ProfilesList from "components/Lists/ProfilesList"; // Importación actualizada

// Soft UI Dashboard React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import MiniStatisticsCard from "examples/Cards/StatisticsCards/MiniStatisticsCard";

// Soft UI Dashboard React base styles
import typography from "assets/theme/base/typography";

// Dashboard layout components
import Reglas from "layouts/trabajadorDashboard/components/regla";

// Data
import reportsBarChartData from "layouts/trabajadorDashboard/data/reportsBarChartData";
import Header from "layouts/trabajadorDashboard/components/Header";
import SoftButton from "components/SoftButton";
// Importar el hook personalizado
import { useFetchTrabajadorGrupoId } from "hooks/trabajadores/useTrabajador";
import DisableTools from "components/DisableTools";

function TrabajadorDashboard() {
  const { size } = typography;
  const { chart, items } = reportsBarChartData;
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("");
  const [randomStat, setRandomStat] = useState("");

  // Obtener el trabajadorId de localStorage
  const trabajadorId = localStorage.getItem('user_id');

  // Usar el hook para obtener datos de los grupos del trabajador
  const { data: grupos, loading, error } = useFetchTrabajadorGrupoId(trabajadorId);

  // Configurar intervalos para actualizar fecha y hora
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const optionsDate = { year: 'numeric', month: 'long', day: 'numeric' };
      const optionsTime = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
      
      setCurrentDate(now.toLocaleDateString(undefined, optionsDate));
      setCurrentTime(now.toLocaleTimeString(undefined, optionsTime));
      
      const days = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
      setDayOfWeek(days[now.getDay()]);
      
      // Generar una estadística aleatoria como ejemplo
      setRandomStat(`${Math.floor(Math.random() * 1000)} visitas`);
    };

    // Actualizar inmediatamente
    updateDateTime();

    // Actualizar cada segundo
    const timer = setInterval(updateDateTime, 1000);

    // Limpiar el intervalo al desmontar
    return () => clearInterval(timer);
  }, []);

  // Manejar estado de carga
  if (loading) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <SoftBox display="flex" justifyContent="center" alignItems="center" height="100vh">
          <CircularProgress />
        </SoftBox>
      </DashboardLayout>
    );
  }

  // Manejar errores
  if (error) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <SoftBox display="flex" justifyContent="center" alignItems="center" height="100vh">
          <SoftTypography variant="h6" color="error">
            Error al cargar los datos de los grupos.
          </SoftTypography>
        </SoftBox>
      </DashboardLayout>
    );
  }

  // Mapear los grupos para que coincidan con la estructura requerida por ProfilesList
  const grupoListData = grupos.map((grupo) => ({
    id: grupo.id, // Asegúrate de que cada grupo tenga un id único
    name: grupo.nombre, // Mostrar solo el nombre
    description: grupo.descripcion, // Incluir descripción
    action: {
      type: "internal",
      route: `/grupo-overview/${grupo.id}`, // Ajusta la ruta según tu configuración de rutas
      color: "success", // Cambiar a verde
      label: <SoftButton color="success"><Icon>visibility</Icon></SoftButton>, // Icono de ojo
    },
  }));

  return (
    <DashboardLayout>
      <DashboardNavbar />
      < DisableTools />
      <Header />
      <SoftBox py={3}>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            {/* Card 1: Fecha Actual */}
            <Grid item xs={12} sm={6} xl={3}>
              <MiniStatisticsCard
                title={{ text: "Fecha Actual" }}
                count={currentDate}
                percentage={{ color: "success", text: "" }}
                icon={{ color: "success", component: "calendar_today" }}
              />
            </Grid>
            
            {/* Card 2: Hora Actual */}
            <Grid item xs={12} sm={6} xl={3}>
              <MiniStatisticsCard
                title={{ text: "Hora Actual" }}
                count={currentTime}
                percentage={{ color: "success", text: "" }}
                icon={{ color: "info", component: "access_time" }}
              />
            </Grid>
            
            {/* Card 3: Día de la Semana */}
            <Grid item xs={12} sm={6} xl={3}>
              <MiniStatisticsCard
                title={{ text: "Día de la Semana" }}
                count={dayOfWeek}
                percentage={{ color: "success", text: "" }}
                icon={{ color: "warning", component: "event" }}
              />
            </Grid>
            
            {/* Card 4: Estadística Aleatoria */}
            
          </Grid>
        </SoftBox>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={8}>
              {grupoListData.length > 0 ? (
                <ProfilesList title="Grupos" profiles={grupoListData} /> // Datos dinámicos
              ) : (
                <SoftTypography variant="h5" color="textSecondary">
                  Sin grupos asignados
                </SoftTypography>
              )}
            </Grid>
            <Grid item xs={12} md={6} lg={4}>
              <Reglas />
            </Grid>
          </Grid>
        </SoftBox>
        
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default TrabajadorDashboard;

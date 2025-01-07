// @mui material components
import React, { useState, useEffect } from "react";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import CircularProgress from "@mui/material/CircularProgress";

// Soft UI Dashboard React componentes
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Soft UI Dashboard React ejemplos
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import MiniStatisticsCard from "examples/Cards/StatisticsCards/MiniStatisticsCard";
import ReportsBarChart from "examples/Charts/BarCharts/ReportsBarChart";
import GradientLineChart from "examples/Charts/LineCharts/GradientLineChart";

// Soft UI Dashboard React estilos base
import typography from "assets/theme/base/typography";

// Componentes de diseño del dashboard
import Reglas from "layouts/parentDashboard/components/regla";
import Projects from "layouts/parentDashboard/components/Projects";
import OrderOverview from "layouts/parentDashboard/components/OrderOverview";

import reportsBarChartData from "layouts/parentDashboard/data/reportsBarChartData";
import gradientLineChartData from "layouts/parentDashboard/data/gradientLineChartData";
import Header from "./components/Header";
import ProfilesList from "components/Lists/ProfilesList"; // Importación actualizada

// Importar el hook personalizado
import { useCampistasByPadre } from "hooks/campistas/useCampista";

// Importar imagen por defecto
import imgesc from "assets/images/logos/imgesc.jpg"; // Asegúrate de tener una imagen por defecto
import SoftButton from "components/SoftButton";

function ParentDashboard() {
  const { size } = typography;
  const { chart, items } = reportsBarChartData;
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("");
  const [randomStat, setRandomStat] = useState("");

  // Obtener el padreId de localStorage
  const padreId = localStorage.getItem('user_id');

  // Usar el hook para obtener campistas
  const { campistas, loading, error } = useCampistasByPadre(padreId);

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
            Error al cargar los campistas.
          </SoftTypography>
        </SoftBox>
      </DashboardLayout>
    );
  }

  // Mapear los campistas para que coincidan con la estructura requerida por ProfilesList
  const campistaListData = campistas.map((campista) => ({
    id: campista.id, // Asegúrate de que cada campista tenga un id único
    image: campista.imagen_url || imgesc, // Usa imagen_url del campista o una imagen por defecto
    name: campista.nombre, // Mostrar solo el nombre
    description: `Edad: ${campista.edad}, Estado: ${campista.estado}`, // Incluir edad y estado
    action: {
      type: "internal",
      route: `/campista-overview/${campista.id}`, // Ajusta la ruta según tu configuración de rutas
      color: "success", // Cambiar a verde
      label: <SoftButton color="success"><Icon>visibility</Icon></SoftButton>, // Icono de ojo
    },
  }));

  return (
    <DashboardLayout>
      <DashboardNavbar />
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
            
            {/* Card 4: Estadística Aleatoria
            <Grid item xs={12} sm={6} xl={3}>
              <MiniStatisticsCard
                title={{ text: "Estadística" }}
                count={randomStat}
                percentage={{ color: "success", text: "" }}
                icon={{ color: "error", component: "bar_chart" }}
              />
            </Grid> */}
          </Grid>
        </SoftBox>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={7}>
              <ProfilesList title="Campistas" profiles={campistaListData} /> {/* Datos dinámicos */}
            </Grid>
            <Grid item xs={12} lg={5}>
              <Reglas />
            </Grid>
          </Grid>
        </SoftBox>
       
        
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default ParentDashboard;
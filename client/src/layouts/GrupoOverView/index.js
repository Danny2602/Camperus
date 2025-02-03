import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Importar useNavigate
import Icon from "@mui/material/Icon";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import { Card, Button, TextField } from "@mui/material";
import { ToastContainer } from "react-toastify";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Reglas from "layouts/trabajadorDashboard/components/regla";
import { useFetchGrupoId } from "hooks/grupos/useGrupos"; // Importar el hook personalizado
import { useFetchCampistasGrupo } from "hooks/campistas/useCampista"; // Importar el hook personalizado
import { useFetchActividadesGrupo } from "hooks/actividades/useActividad"; // Importar el hook personalizado
import { CustomDataGrid } from "components/datagrid"; // Importar CustomDataGrid
import campistaTableData from "./data/campistasTableData"; // Importar campistaTableData
import actividadesTableData from "./data/actividadesTableData"; // Importar actividadesTableData
import DisableTools from "components/DisableTools";

function GrupoOverView() {
  const { grupoId } = useParams(); // Obtener el grupoId de los parámetros de la URL
  const navigate = useNavigate(); 

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Usar el hook para obtener datos del grupo
  const { grupo, loading: loadingGrupo, error: errorGrupo } = useFetchGrupoId(grupoId);
  // Usar el hook para obtener datos de los campistas del grupo
  const { campistas, loading: loadingCampistas, error: errorCampistas } = useFetchCampistasGrupo(grupoId);
  // Usar el hook para obtener datos de las actividades del grupo
  const { actividades, loading: loadingActividades, error: errorActividades } = useFetchActividadesGrupo(grupoId);

  const handleGoBack = () => {
    navigate(-1); // Navegar a la página anterior
  };

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  const handleTodayClick = () => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  };

  const filteredActividades = actividades.filter((actividad) => {
    return actividad.fecha === selectedDate;
  });

  // Manejar estado de carga
  if (loadingGrupo || loadingCampistas || loadingActividades) {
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

  // Manejar errores
  if (errorGrupo || errorCampistas || errorActividades) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <SoftBox display="flex" justifyContent="center" alignItems="center" height="100vh">
          <SoftTypography variant="h6" color="error">
            {errorGrupo || errorCampistas || errorActividades}
          </SoftTypography>
        </SoftBox>
        <Footer />
      </DashboardLayout>
    );
  }

  // Verificar si el grupo existe antes de intentar acceder a sus propiedades
  if (!grupo) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <SoftBox display="flex" justifyContent="center" alignItems="center" height="100vh">
          <SoftBox mb={3} display="flex" alignItems="center">
            <SoftButton
              color="dark"
              onClick={handleGoBack}
              startIcon={<Icon>arrow_back</Icon>}
            >
              Volver
            </SoftButton>
            <SoftTypography variant="h6" color="textSecondary">
              No se encontraron datos del grupo.
            </SoftTypography>
          </SoftBox>
        </SoftBox>
        <Footer />
      </DashboardLayout>
    );
  }

  // Obtener los datos de la tabla de campistas
  const { columns: campistaColumns, rows: campistaRows } = campistaTableData(campistas, grupo.trabajadorEmail);
  // Obtener los datos de la tabla de actividades
  const { columns: actividadColumns, rows: actividadRows } = actividadesTableData(filteredActividades);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <DisableTools />
      <SoftBox py={3}>
        {/* Botón de Regresar */}
        <SoftBox mb={3} display="flex" alignItems="center">
          <SoftButton
            variant="outlined"
            color="dark"
            onClick={handleGoBack}
            startIcon={<Icon>arrow_back</Icon>}
          >
            Volver
          </SoftButton>
        </SoftBox>

        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={5}>
              <Reglas />
            </Grid>
            <Grid item xs={12} lg={7}>
              <SoftBox mb={3}>
                <SoftTypography variant="h4" fontWeight="bold">
                  {grupo.nombre}
                </SoftTypography>
                <SoftTypography variant="subtitle1" color="text">
                  {grupo.descripcion}
                </SoftTypography>
              </SoftBox>
              <Card>
                  <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={1.5} sx={{ backgroundColor: '#255632' }}>
                    <SoftTypography variant="h4" fontWeight="bold" color="white">
                      Campistas
                    </SoftTypography>
                  </SoftBox>
                  <SoftBox>
                    <CustomDataGrid
                      rows={campistaRows}
                      columns={campistaColumns}
                      checkboxSelection={false}
                      autoHeight
                      pageSize={5}
                    />
                  </SoftBox>
              </Card>
            </Grid>
            
          </Grid>
        </SoftBox>

        <SoftBox mb={3}>
          <Card>
            <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={1.5} sx={{ backgroundColor: '#255632' }}>
                <SoftBox display="flex"  alignItems="center" mb={2}>
                  <SoftTypography variant="h5" fontWeight="bold" color="white">
                    Actividades
                  </SoftTypography>
                </SoftBox>
                <SoftBox display="flex" mb={2}>
                  <TextField
                    placeholder="Fecha"
                    type="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    sx={{ mr: 2 }}

                  />
                  <SoftButton variant="gradient" color="green" onClick={handleTodayClick}>
                    Hoy
                  </SoftButton>
                </SoftBox>
              </SoftBox>
                <Card >
                  <CustomDataGrid
                    rows={actividadRows}
                    columns={actividadColumns}
                    checkboxSelection={false}
                    autoHeight
                    pageSize={5}
                  />
                </Card>


            
          </Card>
        </SoftBox>
      </SoftBox>
      <ToastContainer />
      <Footer />
    </DashboardLayout>
  );
}

export default GrupoOverView;
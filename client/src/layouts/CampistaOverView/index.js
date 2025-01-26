import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Importar useNavigate
import Icon from "@mui/material/Icon";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import SoftInput from "components/SoftInput"; // Importar SoftInput
import { CustomDataGrid } from "components/datagrid";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Reglas from "layouts/parentDashboard/components/regla";
import { useCampistaById } from "hooks/campistas/useCampista"; // Importar el hook personalizado
import { useFetchGrupoId } from "hooks/grupos/useGrupos"; // Importar el hook personalizado
import { useFetchActividadesGrupo } from "hooks/actividades/useActividad";
import { useFetchTrabajadorId } from "hooks/trabajadores/useTrabajador"; // Importar el hook personalizado
import ActividadesTableData from "./data/actividadesTableData"; // Importar el componente de datos de la tabla
import MensajeModal from "layouts/modals/Mensaje";
import { useInsertNotificaciones } from "hooks/Notificaciones/useInsertNotificaciones";
import { usePadre } from "hooks/padres/usePadres"; // Importar el hook personalizado
import DisableTools from "components/DisableTools";

function CampistaOverView() {
  const { campistaId } = useParams();
  const navigate = useNavigate(); 

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [currentActivity, setCurrentActivity] = useState(null);
  const [isMensajeModalOpen, setIsMensajeModalOpen] = useState(false);

  // Obtener el padreId de localStorage
  const padreId = localStorage.getItem('user_id');

  const { campista, loading: loadingCampista, error: errorCampista } = useCampistaById(campistaId);
  const { grupo, loading: loadingGrupo, error: errorGrupo } = useFetchGrupoId(campista?.grupo_id);
  const { actividades, loading: loadingActividades, error: errorActividades } = useFetchActividadesGrupo(campista?.grupo_id);
  const { data: trabajador, loading: loadingTrabajador, error: errorTrabajador } = useFetchTrabajadorId(grupo?.trabajador_id);
  const { insertNewNotificacion } = useInsertNotificaciones();
  const { data: padre, loading: loadingPadre, error: errorPadre } = usePadre(padreId);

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

  const handleOpenMensajeModal = () => {
    setIsMensajeModalOpen(true);
  };

  const handleCloseMensajeModal = () => {
    setIsMensajeModalOpen(false);
  };

  const handleSaveMensaje = async (formData) => {
    try {
      await insertNewNotificacion(formData);
      toast.success("Mensaje enviado al trabajador con éxito");
      console.log("Mensaje guardado:", formData);
    } catch (error) {
      console.error("Error al guardar el mensaje:", error);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentActivity = actividades.find(
        (actividad) => {
          const actividadDate = new Date(actividad.fecha).toISOString().split('T')[0];
          const [actividadHour, actividadMinute] = actividad.hora.split(':').map(Number);
          return actividadDate === selectedDate && actividadHour === currentHour && actividadMinute <= currentMinute;
        }
      );
      setCurrentActivity(currentActivity);
    }, 60000); // Actualizar cada minuto

    // Ejecutar inmediatamente para establecer la actividad actual al cargar la página
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentActivity = actividades.find(
      (actividad) => {
        const actividadDate = new Date(actividad.fecha).toISOString().split('T')[0];
        const [actividadHour, actividadMinute] = actividad.hora.split(':').map(Number);
        return actividadDate === selectedDate && actividadHour === currentHour && actividadMinute <= currentMinute;
      }
    );
    setCurrentActivity(currentActivity);

    return () => clearInterval(interval);
  }, [actividades, selectedDate]);

  if (loadingCampista) {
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

  if (errorCampista) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <SoftBox display="flex" justifyContent="center" alignItems="center" height="100vh">
          <SoftTypography variant="h6" color="error">
            {errorCampista}
          </SoftTypography>
        </SoftBox>
        <Footer />
      </DashboardLayout>
    );
  }

  const filteredActividades = actividades.filter(
    (actividad) => new Date(actividad.fecha).toISOString().split('T')[0] === selectedDate
  );

  const { columns, rows } = ActividadesTableData(filteredActividades);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <DisableTools/>
      <ToastContainer />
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

        {/* Sección de Detalles del Campista Presentados como Formulario Estilizado */}
        <SoftBox mb={3}>
          <SoftTypography variant="h4" gutterBottom>
            Detalles de {campista.nombre}
          </SoftTypography>
        </SoftBox>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={7}>
              <SoftBox
                component={Paper}
                p={4}
                boxShadow="sm"
                borderRadius="lg"
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  alignItems: { xs: "stretch", md: "flex-start" },
                  gap: 4,
                  backgroundColor: "green.main",
                }}
              >
                {/* Información del Campista */}
                <SoftBox sx={{ flex: 1 }}>
                  <SoftBox mb={2}>
                    <SoftTypography variant="subtitle1" color="white">
                      <strong>Nombre:</strong> {campista.nombre}
                    </SoftTypography>
                    <SoftTypography variant="subtitle1" color="white">
                      <strong>Fecha de Nacimiento:</strong>{" "}
                      {new Date(campista.fecha_nacimiento).toLocaleDateString()}
                    </SoftTypography>
                    <SoftTypography variant="subtitle1" color="white">
                      <strong>Edad:</strong> {campista.edad} años
                    </SoftTypography>
                    <SoftTypography variant="subtitle1" color="white">
                      <strong>Dirección:</strong> {campista.direccion}
                    </SoftTypography>
                    <SoftTypography variant="subtitle1" color="white">
                      <strong>Estado:</strong> {campista.estado}
                    </SoftTypography>
                  </SoftBox>
                  {/* Puedes añadir más detalles aquí si es necesario */}
                </SoftBox>

                {/* Imagen del Campista */}
                <SoftBox
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: { xs: "100%", md: "30%" },
                  }}
                >
                  {campista.imagen_url ? (
                    <img
                      src={campista.imagen_url}
                      alt={campista.nombre}
                      style={{
                        width: "150px",
                        height: "200px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  ) : (
                    <SoftTypography variant="subtitle1" color="text">
                      No disponible
                    </SoftTypography>
                  )}
                </SoftBox>
              </SoftBox>
            </Grid>
            <Grid item xs={12} lg={5}>
              <Reglas />
            </Grid>
          </Grid>
        </SoftBox>
      
      <Grid container spacing={3}>
        <Grid item xs={12} lg={7}>
        {/* Sección de Detalles del Grupo */}
        <SoftBox mb={3}>
          <SoftTypography variant="h4" gutterBottom>
            Detalles del Grupo
          </SoftTypography>
          {loadingGrupo ? (
            <SoftBox display="flex" justifyContent="center" alignItems="center" height="100%">
              <CircularProgress color='green'/>
              <SoftTypography variant='h6' color='green'>En espera de que se te asigne un grupo</SoftTypography> 
            </SoftBox>
          ) : errorGrupo ? (
            <SoftTypography variant="h6" color="error">
              {errorGrupo}
            </SoftTypography>
          ) : grupo ? (
            <SoftBox
              component={Paper}
              p={4}
              boxShadow="sm"
              borderRadius="lg"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                backgroundColor: "blue.main",
              }}
            >
              <SoftTypography variant="subtitle1">
                <strong>Nombre del Grupo:</strong> {grupo.nombre}
              </SoftTypography>
              <SoftTypography variant="subtitle1">
                <strong>Descripción:</strong> {grupo.descripcion}
              </SoftTypography>
              {/* Puedes añadir más detalles del grupo aquí si es necesario */}
            </SoftBox>
          ) : (
            <SoftTypography variant="h6" color="text">
              No asignado a ningún grupo.
            </SoftTypography>
          )}
        </SoftBox>
        </Grid>
        <Grid item xs={12} lg={5}>
        {/* Sección de Detalles del Trabajador */}
        <SoftBox mb={3}>
          <SoftTypography variant="h4" gutterBottom display="flex" alignItems="center" justifyContent="space-between">
            Detalles del Trabajador
            {trabajador && (
              <SoftButton variant="contained" color="green" onClick={handleOpenMensajeModal}>
                Enviar Comentario
              </SoftButton>
            )}
          </SoftTypography>
          {loadingTrabajador ? (
            <SoftBox display="flex" justifyContent="center" alignItems="center" height="100%">
            <CircularProgress color='green'/>
            <SoftTypography variant='h6' color='green'>En espera de que se te asigne <br></br>un trabajador a cargo</SoftTypography> 
            </SoftBox>
          ) : errorTrabajador ? (
            <SoftTypography variant="h6" color="error">
              {errorTrabajador}
            </SoftTypography>
          ) : trabajador ? (
            <SoftBox
              component={Paper}
              p={4}
              boxShadow="sm"
              borderRadius="lg"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                backgroundColor: "blue.main",
              }}
            >
              <SoftTypography variant="subtitle1">
                <strong>Trabajador a cargo:</strong> {trabajador.nombre}
              </SoftTypography>
              <SoftTypography variant="subtitle1">
                <strong>Email:</strong> {trabajador.email}
              </SoftTypography>
              <SoftTypography variant="subtitle1">
                <strong>Teléfono:</strong> {trabajador.telefono}
              </SoftTypography>
              {/* Puedes añadir más detalles del trabajador aquí si es necesario */}
            </SoftBox>
          ) : (
            <SoftTypography variant="h6" color="text">
              No asignado a ningún trabajador.
            </SoftTypography>
          )}
        </SoftBox>
          </Grid>
          </Grid>
        {/* Sección de Actividades */}
        <SoftBox mb={3}>
          <SoftTypography variant="h4" gutterBottom>
            Actividades del Grupo
          </SoftTypography>
          <SoftBox mb={2} display="flex" alignItems="center">
            <SoftInput
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              sx={{ mr: 2 }}
            />
            <SoftButton variant="contained" color="green" onClick={handleTodayClick}>
              Hoy
            </SoftButton>
          </SoftBox>
          {loadingActividades ? (
            <SoftBox display="flex" justifyContent="center" alignItems="center" height="100%">
            <CircularProgress color='green'/>
            <SoftTypography variant='h6' color='green'>En espera de que se te asigne actividades</SoftTypography> 
            </SoftBox>
          ) : errorActividades ? (
            <SoftTypography variant="h6" color="error">
              {errorActividades}
            </SoftTypography>
          ) : actividades.length > 0 ? (
            <SoftBox
              component={Paper}
              p={4}
              boxShadow="sm"
              borderRadius="lg"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                backgroundColor: "blue.main",
              }}
            >
              <CustomDataGrid
                rows={rows}
                columns={columns}
                checkboxSelection={false}
                autoHeight
                pageSize={5}
              />
            </SoftBox>
          ) : (
            <SoftTypography variant="h6" color="text">
              No hay actividades asignadas.
            </SoftTypography>
          )}
        </SoftBox>
      </SoftBox>
      <Footer />
      <MensajeModal
        open={isMensajeModalOpen}
        onClose={handleCloseMensajeModal}
        onSave={handleSaveMensaje}
        trabajadorEmail={trabajador?.email || ""}
        padreEmail={padre?.email || ""}
      />
    </DashboardLayout>
  );
}

export default CampistaOverView;
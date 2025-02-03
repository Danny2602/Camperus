import React, { useState, useEffect, useCallback } from "react";
import { Grid, Card, CircularProgress, CardContent, Typography, Button } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import SoftSelect from "components/softSelect";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import { useFetchCampistas } from "hooks/campistas/useCampista"; // Importar el hook
import { useFetchNotificaciones, useFetchNotificacionesId } from "hooks/Notificaciones/useNotificacion"; // Importar el hook personalizado
import { useFetchTrabajadorId } from "hooks/trabajadores/useTrabajador"; // Importar el hook personalizado
import { useInsertNotificaciones } from "hooks/Notificaciones/useInsertNotificaciones"; // Importar el hook para insertar notificaciones
import { ToastContainer, toast } from "react-toastify"; // Importar el componente de toaster
import "react-toastify/dist/ReactToastify.css"; // Importar los estilos del toaster
import ReportarMalaConducta from "layouts/messages/components/conducta";
import ReportarFaltaDeSuministros from "layouts/messages/components/suministros";
import ReportarReparaciones from "layouts/messages/components/reparaciones";
import NotificacionesRecibidas from "layouts/messages/components/notificacionesRecibidas"; // Importar el nuevo componente
import NotificacionesEnviadas from "layouts/messages/components/notificacionesEnviadas"; // Importar el nuevo componente
import DisableTools from "components/DisableTools";
import Header from "layouts/messages/components/Header"; // Importar el nuevo componente
import { Refresh } from "@mui/icons-material";
import SoftInput from "components/SoftInput";

function Notificar() {
  const [formData, setFormData] = useState({
    destinatario: "",
    asunto: "",
    descripcion: "",
    campista: "",
    suministros: [""], // Array para manejar la lista de suministros
  });

  const [tabValue, setTabValue] = useState(0); // Estado para manejar las pestañas
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Estado para la fecha del filtro

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  const { campistas, loading: loadingCampistas, error: errorCampistas } = useFetchCampistas(); // Usar el hook para obtener los campistas

  // Obtener el trabajadorId de localStorage
  const trabajadorId = localStorage.getItem('user_id');

  // Usar el hook para obtener los detalles del trabajador
  const { data: trabajador, loading: loadingTrabajador, error: errorTrabajador } = useFetchTrabajadorId(trabajadorId);

  // Usar el hook para insertar notificaciones
  const { insertNewNotificacion, loading: loadingInsert, error: errorInsert } = useInsertNotificaciones();

  // Usar el hook para obtener las notificaciones por email
  const { notificaciones: notificacionesRecibidas, loading: loadingNotificacionesRecibidas, error: errorNotificacionesRecibidas, fetchNotificaciones, clearCache: clearCacheRecibidas } = useFetchNotificaciones(trabajador?.email, date);

  // Usar el hook para obtener las notificaciones enviadas por id
  const { notificaciones: notificacionesEnviadas, loading: loadingNotificacionesEnviadas, error: errorNotificacionesEnviadas, fetchNotificacionesId, clearCache: clearCacheEnviadas } = useFetchNotificacionesId(trabajador?.user_id, date);

  const handleReloadReceived = () => {
    clearCacheRecibidas(); // Borrar el caché
    fetchNotificaciones(trabajador?.email, date);
  };

  const handleReloadSent = () => {
    clearCacheEnviadas(); // Borrar el caché
    fetchNotificacionesId(trabajador?.user_id, date);
  };

  const handleDateChange = (event) => {
    setDate(event.target.value);
    if (tabValue === 0) {
      fetchNotificaciones(trabajador?.email, event.target.value);
    } else {
      fetchNotificacionesId(trabajador?.user_id, event.target.value);
    }
  };

  const handleTodayClick = () => {
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
    if (tabValue === 0) {
      fetchNotificaciones(trabajador?.email, today);
    } else {
      fetchNotificacionesId(trabajador?.user_id, today);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAsuntoChange = (e) => {
    const asunto = e.target.value;
    let destinatario = "";
    let descripcion = "";

    if (asunto === "reportar mala conducta") {
      destinatario = "";
      descripcion = "";
    } else if (asunto === "reportar falta de suministros") {
      destinatario = null;
      descripcion = "";
    } else if (asunto === "reportar reparaciones") {
      destinatario = null;
      descripcion = "";
    }

    setFormData({
      ...formData,
      asunto,
      destinatario,
      descripcion,
      campista: "", // Restablecer la selección del campista
      suministros: [""], // Restablecer la lista de suministros
    });
  };

  const handleSuministroChange = (index, value) => {
    const newSuministros = [...formData.suministros];
    newSuministros[index] = value;
    setFormData({
      ...formData,
      suministros: newSuministros,
    });
  };

  const addSuministroField = () => {
    setFormData({
      ...formData,
      suministros: [...formData.suministros, ""],
    });
  };

  const removeSuministroField = (index) => {
    const newSuministros = formData.suministros.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      suministros: newSuministros,
    });
  };

  const handleEmailChange = (email) => {
    setFormData({
      ...formData,
      destinatario: email,
    });
  };

  const handleDescripcionChange = (descripcion) => {
    setFormData({
      ...formData,
      descripcion,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar los datos antes de enviarlos
    if (!formData.asunto) {
      toast.error("Por favor, selecciona un asunto.");
      return;
    }

    if (formData.asunto === "reportar mala conducta" && (!formData.campista || !formData.descripcion || !formData.destinatario)) {
      toast.error("Por favor, completa todos los campos para reportar mala conducta.");
      return;
    }

    if (formData.asunto === "reportar falta de suministros" && formData.suministros.some(s => !s)) {
      toast.error("Por favor, completa todos los campos de suministros.");
      return;
    }

    if (formData.asunto === "reportar reparaciones" && !formData.descripcion) {
      toast.error("Por favor, completa la descripción para reportar reparaciones.");
      return;
    }

    // Preparar los datos para el envío
    const dataToSend = {
      destinatario: formData.asunto === "reportar mala conducta" ? formData.destinatario : null,
      asunto: formData.asunto,
      descripcion: formData.asunto === "reportar falta de suministros" ? formData.suministros.join(", ") : formData.descripcion,
      enviado_por: trabajador?.email, // Usar el email del trabajador
    };

    try {
      await insertNewNotificacion(dataToSend);
      toast.success("Notificación enviada con éxito");
      // Restablecer el formulario después del envío
      setFormData({
        destinatario: "",
        asunto: "",
        descripcion: "",
        campista: "",
        suministros: [""],
      });
    } catch (error) {
      toast.error("Error al enviar la notificación");
    }
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      < DisableTools />
      <Header tabValue={tabValue} handleSetTabValue={handleSetTabValue} />
      <SoftBox py={3}>
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} md={8} lg={6}>
            <Card>
              <SoftBox>
                <SoftBox display="flex" justifyContent="center" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#255632' }}>
                  <SoftTypography variant="h4" fontWeight="bold" gutterBottom color='white'>
                    Enviar Comentario
                  </SoftTypography>
                </SoftBox>
                <SoftBox p={3}>
                <form onSubmit={handleSubmit}>
                  <SoftBox mb={2}>
                    <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                              Seleccione el asunto
                    </SoftTypography>
                    <SoftSelect
                      name="asunto"
                      value={formData.asunto}
                      onChange={handleAsuntoChange}
                      options={[
                        { value: "reportar mala conducta", label: "Reportar mala conducta" },
                        { value: "reportar falta de suministros", label: "Reportar falta de suministros" },
                        { value: "reportar reparaciones", label: "Reportar reparaciones" },
                      ]}
                      placeholder="Selecciona un asunto"
                      required
                    />
                  </SoftBox>
                  {formData.asunto === "reportar mala conducta" && (
                    <ReportarMalaConducta
                      campistas={campistas || []}
                      value={formData.campista}
                      onChange={handleChange}
                      onEmailChange={handleEmailChange}
                      onDescripcionChange={handleDescripcionChange}
                    />
                  )}
                  {formData.asunto === "reportar falta de suministros" && (
                    <ReportarFaltaDeSuministros
                      suministros={formData.suministros}
                      onSuministroChange={handleSuministroChange}
                      addSuministroField={addSuministroField}
                      removeSuministroField={removeSuministroField}
                    />
                  )}
                  {formData.asunto === "reportar reparaciones" && (
                    <ReportarReparaciones
                      descripcion={formData.descripcion}
                      onChange={handleDescripcionChange}
                    />
                  )}
                  <SoftBox display="flex" justifyContent="center">
                    <SoftButton variant="contained" color="green" type="submit" disabled={loadingInsert}>
                      {loadingInsert ? "Enviando..." : "Enviar"}
                    </SoftButton>
                  </SoftBox>
                </form>
                </SoftBox>
              </SoftBox>
            </Card>
          </Grid>
          <Grid item xs={12} md={8} lg={6}>
            <Card>
              <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#C3ED09' }}>
                <SoftTypography variant="h4" fontWeight="bold" color='white' gutterBottom>
                  {tabValue === 0 ? "Notificaciones Recibidas" : "Notificaciones Enviadas"}
                </SoftTypography>
                <Refresh onClick={tabValue === 0 ? handleReloadReceived : handleReloadSent} />
              </SoftBox>
              <SoftBox p={3}>
                {tabValue === 0 ? (
                  <>
                    <SoftBox display="flex" alignItems="center" mb={2}>
                      <SoftInput
                        type="date"
                        value={date}
                        onChange={handleDateChange}
                        label="Filtrar por fecha"
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                      <SoftButton onClick={handleTodayClick} color='green' ml={2} style={{ margin: '8px 16px' }}>
                        Hoy
                      </SoftButton>
                    </SoftBox>
                    {loadingNotificacionesRecibidas ? (
                      <CircularProgress />
                    ) : errorNotificacionesRecibidas ? (
                      <SoftTypography variant="h6" color="error">
                        Error al cargar las notificaciones recibidas.
                      </SoftTypography>
                    ) : (
                      <NotificacionesRecibidas
                        notificaciones={notificacionesRecibidas}
                        loading={loadingNotificacionesRecibidas}
                        error={errorNotificacionesRecibidas}
                      />
                    )}
                  </>
                ) : (
                  <>
                    <SoftBox display="flex" alignItems="center" mb={2}>
                      <SoftInput
                        type="date"
                        value={date}
                        onChange={handleDateChange}
                        label="Filtrar por fecha"
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                      <SoftButton onClick={handleTodayClick} color='green' ml={2} style={{ margin: '8px 16px' }}>
                        Hoy
                      </SoftButton>
                    </SoftBox>
                    {loadingNotificacionesEnviadas ? (
                      <CircularProgress />
                    ) : errorNotificacionesEnviadas ? (
                      <SoftTypography variant="h6" color="error">
                        Error al cargar las notificaciones enviadas.
                      </SoftTypography>
                    ) : (
                      <NotificacionesEnviadas
                        notificaciones={notificacionesEnviadas}
                        loading={loadingNotificacionesEnviadas}
                        error={errorNotificacionesEnviadas}
                      />
                    )}
                  </>
                )}
              </SoftBox>
            </Card>
          </Grid>
        </Grid>
      </SoftBox>
      <Footer />
      <ToastContainer />
    </DashboardLayout>
  );
}

export default Notificar;
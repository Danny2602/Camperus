import React, { useState } from "react";
import { Grid, Card } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import SoftSelect from "components/softSelect"; // Asegúrate de que la ruta sea correcta
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import CampistaSelect from "layouts/messages/components/campistas"; // Importar el nuevo componente
import { useFetchCampistas } from "hooks/campistas/useCampista"; // Importar el hook

function Notificar() {
  const [formData, setFormData] = useState({
    destinatario: "",
    asunto: "",
    descripcion: "",
    fecha: new Date().toISOString().split('T')[0],
    campista: "",
  });

  const { campistas, loading, error } = useFetchCampistas(); // Usar el hook para obtener los campistas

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
      descripcion = "Descripción y nombre del hijo:";
    } else if (asunto === "reportar falta de suministros") {
      destinatario = "admin@gmail.com";
      descripcion = "Lista de suministros:";
    } else if (asunto === "reportar reparaciones") {
      destinatario = "admin@gmail.com";
      descripcion = "Lista de reparaciones:";
    }

    setFormData({
      ...formData,
      asunto,
      destinatario,
      descripcion,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar los datos a tu backend
    console.log("Formulario enviado:", formData);
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <SoftBox py={3}>
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} md={8} lg={6}>
            <Card>
              <SoftBox p={3}>
                <SoftTypography variant="h4" fontWeight="bold" gutterBottom>
                  Enviar Comentario
                </SoftTypography>
                <form onSubmit={handleSubmit}>
                  <SoftBox mb={2}>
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
                    <CampistaSelect
                      campistas={campistas || []} // Asegúrate de que campistas no sea undefined
                      value={formData.campista}
                      onChange={handleChange}
                    />
                  )}
                  <SoftBox mb={2}>
                    <SoftInput
                      fullWidth
                      label="Descripción"
                      name="descripcion"
                      value={formData.descripcion}
                      onChange={handleChange}
                      multiline
                      rows={4}
                      required
                    />
                  </SoftBox>
                  <SoftBox mb={2}>
                    <SoftInput
                      fullWidth
                      label="Fecha"
                      type="date"
                      name="fecha"
                      value={formData.fecha}
                      onChange={handleChange}
                      InputLabelProps={{
                        shrink: true,
                      }}
                      required
                    />
                  </SoftBox>
                  <SoftBox display="flex" justifyContent="center">
                    <SoftButton variant="contained" color="primary" type="submit">
                      Enviar
                    </SoftButton>
                  </SoftBox>
                </form>
              </SoftBox>
            </Card>
          </Grid>
        </Grid>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Notificar;
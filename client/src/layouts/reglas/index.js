
// @mui material components
import React, { useState } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import AddIcon from "@mui/icons-material/Add";
// @mui icons
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/material/IconButton";
import curved14 from "assets/images/curved-images/curved0.jpg";
import { CustomDataGrid } from "components/datagrid";
import { ToastContainer, toast } from "react-toastify";
// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftSelect from "components/softSelect";
import Header from "components/header";
// Soft UI Dashboard React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import Footer from "examples/Footer";


// Data
import ReglasTableData from "./data/reglasTableData";
import ReglaModal from "layouts/modals/Regla";
import { useInsertRegla } from "hooks/regla/useInsertRegla";
import { useFetchReglas } from "hooks/regla/useReglas";
import { useDeleteRegla } from "hooks/regla/useDeleteRegla";
import { useUpdateRegla } from "hooks/regla/useUpdateRegla";

function Reglas() {

  

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    asignado: "",
  });
 
  
  const { insertRegla, loading, error } = useInsertRegla();
  const { reglas, loading:getLoading, error:getError, fetchReglas} = useFetchReglas();
  const { deleteExistingRegla, loading: deleteLoading, error: deleteError } = useDeleteRegla();
  const { updateRegla } = useUpdateRegla();
  const [selectedRegla, setSelectedReglaId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  if (getLoading) {
    return <div>Cargando reglas...</div>;
  }

  if (getError) {
    return <div>Error al cargar las reglas: {error.message}</div>;
  }
  
  const opcionesAsignado = [
    { value: "Trabajador", label: "Trabajador" },
    { value: "Campista", label: "Campista" },
  ];
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  // Manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.descripcion || !formData.asignado) {
      toast.error("Todos los campos son obligatorios.");
      return;
    }
    try {
      const response = await insertRegla(formData);
      toast.success("Regla insertada correctamente.");
      fetchReglas();
      setFormData({ nombre: "", descripcion: "", asignado: "" });
    } catch (err) {
      toast.error("Error al insertar la regla. Intenta de nuevo.");
    }
  };
  const handleDeleteButtonClick = async (id) => {
      try {
        await deleteExistingRegla(id);
        toast.success("Regla eliminada con éxito");
        fetchReglas(); 
      } catch (error) {
        
          toast.error("Error al eliminar la Regla");
      
      }
    };

  const handleEditButtonClick = (regla) => {
      setSelectedReglaId(regla);
      setIsModalOpen(true);
    };

  const handleUpdateRegla = async (reglaData,formData) => {
    console.log(formData);
      try {
          await updateRegla(reglaData, formData);
          fetchReglas() // Refresca la lista de actividades
          toast.success(`Actualizacion Correcta`);
      } catch (error) {
        toast.error(`Error al actualizar la regla Intenta de nuevo.`);
      }
    };
  const handleRowClick = (params) => {
      setSelectedReglaId(params.id); // Establece el ID de la regla seleccionada
    };
  const filteredTrabajador = reglas.filter((regla) =>
    regla.asignado === "Trabajador"
  );
  
  const filteredCampista = reglas.filter((regla) =>
    regla.asignado === "Campista"
  );
  const { columns, rows } = ReglasTableData(reglas,handleDeleteButtonClick,handleEditButtonClick);
  return (
    <DashboardLayout>
      <Header
        image={curved14} // Pasar la URL de la imagen
        title="REGLAS DE CAMPERPLUS" // Pasar el título personalizado
        subtitle="REGLAS CAMPISTAS & TRABAJADORES" // Pasar el subtítulo personalizado
      />
      
      <SoftBox mt={5} mb={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} xl={4}>
            <Card sx={{ padding: 2 }}>
            <SoftBox component="form" onSubmit={handleSubmit}>
              <SoftBox mb={2}>
                <SoftTypography variant="h4" fontWeight="bold" gutterBottom>
                Agregar Nuevo Regla
                <IconButton color="green" onClick={() => fetchReglas()}><RefreshIcon /></IconButton>
                </SoftTypography>
                <SoftBox mb={2}>
                  <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                    Nombre
                  </SoftTypography>
                  <SoftInput
                    type="text"
                    placeholder="Nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    />
                </SoftBox>
                <SoftBox mb={2}>
                  <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                    Descripción
                  </SoftTypography>
                  <SoftInput
                    type="text"
                    placeholder="Descripción"
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleChange}
                    required
                  />
                </SoftBox>
                <SoftBox mb={2}>
                  <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                    Asignado
                  </SoftTypography>
                  <SoftSelect
                      name="asignado"
                      value={formData.asignado}
                      onChange={handleChange}
                      options={opcionesAsignado}
                      placeholder="Seleccione una opción"
                      required
                    />
                </SoftBox>
                <SoftButton
                  type="submit"
                  variant="gradient"
                  startIcon={<AddIcon />}
                  color="green"
                  fullWidth
                  disabled={loading}
                >
                  {loading ? "Insertando..." : "Insertar Regla"}
                </SoftButton>
              </SoftBox>
              <ToastContainer />
              </SoftBox>
            </Card>
          </Grid>
          <Grid item xs={12} md={6} xl={4}>
            
            <Card sx={{ padding: 2 }}>
              <SoftTypography variant="h4" fontWeight="bold" gutterBottom>
                Reglas Campista
              </SoftTypography>
              <CustomDataGrid 
              rows={filteredCampista} 
              columns={columns} 
              disableSelectionOnClick
              autoHeight
              onRowClick={handleRowClick} // Manejar el clic en la fila
              />
            </Card>
            
          </Grid>

          <Grid item xs={12} xl={4}>
          
            <Card sx={{ padding: 2 }}>
              <SoftTypography variant="h4" fontWeight="bold" gutterBottom>
                Reglas Trabajador
                
              </SoftTypography>

              <CustomDataGrid 
                rows={filteredTrabajador} 
                columns={columns} 
                disableSelectionOnClick
                autoHeight
                onRowClick={handleRowClick} // Manejar el clic en la fila
                />
            </Card>
          </Grid>
        </Grid>
        <ReglaModal 
                open={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onUpdate={handleUpdateRegla} 
                regla={selectedRegla} // Pasa la actividad seleccionada para editar

              />
      </SoftBox>
      <SoftBox mb={3}>
        <Card>
          <SoftBox pt={2} px={2}>
            <SoftBox mb={0.5}>
              <SoftTypography variant="h6" fontWeight="medium">
                Projects
              </SoftTypography>
            </SoftBox>
            <SoftBox mb={1}>
              <SoftTypography variant="button" fontWeight="regular" color="text">
                Architects design houses
              </SoftTypography>
            </SoftBox>
          </SoftBox>
          
        </Card>
      </SoftBox>

      <Footer />
    </DashboardLayout>
  );
}

export default Reglas;

import React, { useState } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/material/IconButton";
import curved14 from "assets/images/curved-images/curved0.jpg";
import { ToastContainer, toast } from "react-toastify";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import Header from "components/header";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import Footer from "examples/Footer";
import {useInsertTrabajador} from "hooks/trabajadores/useInsertTrabajador";
import { useFetchTrabajador } from "hooks/trabajadores/useTrabajador";
import { useDeleteTrabajador } from "hooks/trabajadores/useDeleteRegla";
import { useUpdateTrabajador } from "hooks/trabajadores/useUpdateTrabajador";
import SoftSelect from "components/softSelect";
import TrabajadorTableData from "./data/trabajadorTableData";
import { CustomDataGrid } from "components/datagrid";
import TrabajadorModal from "layouts/modals/Trabajador";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import DisableTools from "components/DisableTools";

function Trabajador() {
  const opcionesAsignado = [
    { value: "trabajador", label: "Trabajador" },
    { value: "consejero", label: "Consejero" },
  ];
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    cargo: "",
    email: "",
    password: "",
  });

  const { trabajadores, loading:getLoading, error:getError, fetchTrabajador} = useFetchTrabajador();
  const { insertTrabajador, loading, error } = useInsertTrabajador();
  const { removeTrabajador, loading: deleteLoading, error: deleteError } = useDeleteTrabajador();
  const { updateTrabajador } = useUpdateTrabajador();
  const [selectedTrabajador, setSelectedTrabajadorId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  if (getLoading) {
    return <div>Cargando Trabadores...</div>;
  }

  if (getError) {
    return <div>Error al cargar los trabajores: {error.message}</div>;
  }
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.telefono || !formData.cargo || !formData.email || !formData.password) {
      toast.error("Todos los campos son obligatorios.");
      return;
    }
    try {
      const response = await insertTrabajador(formData);
      toast.success("Trabajador insertado correctamente.");
      fetchTrabajador();
      setFormData({ nombre: "", telefono: "", cargo: "", email: "", password: "" });
    } catch (err) {
      toast.error("Error al insertar el trabajador. Intenta de nuevo.");
    }
  };
  const handleDeleteButtonClick = async (id) => {
    console.log(id);
    try {
      await removeTrabajador(id);
      
      fetchTrabajador(); 
      toast.success("Trabajador eliminada con éxito");
    } catch (error) {
        toast.error("Error al eliminar el trabajador");
    
    }
  };
  const handleEditButtonClick = (trabajador) => {
    setSelectedTrabajadorId(trabajador);
    setIsModalOpen(true);
  };
  const handleUpdateTrabajador = async (trabajadorData,formData) => {
    
        try {
            await updateTrabajador(trabajadorData, formData);
            fetchTrabajador() // Refresca la lista de actividades
            toast.success(`Actualizacion Correcta`);
        } catch (error) {
          toast.error(`Error al actualizar la regla Intenta de nuevo.`);
        }
  };
  const handleRowClick = (params) => {
    setSelectedTrabajadorId(params.id);
  };
const { columns, rows } = TrabajadorTableData(trabajadores,handleDeleteButtonClick,handleEditButtonClick);
  return (
    <DashboardLayout>
    < DisableTools />
      <SoftBox mt={5} mb={3}>
      <DashboardNavbar />
        <Header image={curved14} title="Trabajadores" subtitle=" TRABAJADORES" />
        <Grid container spacing={3} padding={3}>
          <Grid item xs={12} md={6} xl={4}>
            <Card sx={{ height: "100%" }}>
              <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#255632' }}>
                  <SoftTypography variant="h4" color='white' fontWeight="bold" gutterBottom>
                    Agregar Nuevo Trabajador
                  </SoftTypography>
              </SoftBox>
              <SoftBox component="form" onSubmit={handleSubmit} >
                <SoftBox mb={2} pt={3} pb={2} px={2}>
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
                      Teléfono
                    </SoftTypography>
                    <SoftInput
                      type="text"
                      placeholder="Teléfono"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      required
                    />
                  </SoftBox>
                  
                  <SoftBox mb={2}>
                                    <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                                    Cargo
                                    </SoftTypography>
                                    <SoftSelect
                                        name="cargo"
                                        value={formData.cargo}
                                        onChange={handleChange}
                                        options={opcionesAsignado}
                                        placeholder="Seleccione una opción"
                                        required
                                      />
                  </SoftBox>
                  <SoftBox mb={2}>
                    <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                      Email
                    </SoftTypography>
                    <SoftInput
                      type="email"
                      placeholder="Email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </SoftBox>
                  <SoftBox mb={2}>
                    <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
                      Contraseña
                    </SoftTypography>
                    <SoftInput
                      type="password"
                      placeholder="Contraseña"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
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
                    {loading ? "Insertando..." : "Insertar Trabajador"}
                  </SoftButton>
                </SoftBox>
                <ToastContainer />
              </SoftBox>
            </Card>
          </Grid>
          <Grid item xs={12} md={6} xl={8}>
            <Card sx={{ height: "100%" }}>
            <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#C3ED09' }}>
              <SoftTypography variant="h4" color='white' fontWeight="bold" gutterBottom>
                Trabajadores
                <IconButton  onClick={fetchTrabajador}>
                      <RefreshIcon />
                </IconButton>
              </SoftTypography>
                  
              </SoftBox>
              <CustomDataGrid 
              rows={rows} 
              columns={columns} 
              disableSelectionOnClick
              autoHeight
              onRowClick={handleRowClick} // Manejar el clic en la fila 
              />
            </Card>
          </Grid>
        </Grid>
      </SoftBox>
      <TrabajadorModal 
                      open={isModalOpen} 
                      onClose={() => setIsModalOpen(false)} 
                      onUpdate={handleUpdateTrabajador} 
                      trabajador={selectedTrabajador} // Pasa la actividad seleccionada para editar
      
                    />
      <Footer />
    </DashboardLayout>
  );
}

export default Trabajador;

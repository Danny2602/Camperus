import React, { useState, useEffect } from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/material/IconButton";
import curved14 from "assets/images/curved-images/curved0.jpg";
import { toast,ToastContainer } from "react-toastify";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftSelect from "components/softSelect";
import Header from "components/header";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import Footer from "examples/Footer";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import ReglasTableData from "./data/reglasTableData";
import ReglaModal from "layouts/modals/Regla";
import { useInsertRegla } from "hooks/regla/useInsertRegla";
import { useFetchReglas } from "hooks/regla/useReglas";
import { useDeleteRegla } from "hooks/regla/useDeleteRegla";
import { useUpdateRegla } from "hooks/regla/useUpdateRegla";
import DisableTools from "components/DisableTools";
import useDeleteConfirmation from "hooks/useDeleteConfirmation";
import { CustomDataGrid } from "components/datagrid";

function Reglas() {
  const opcionesAsignado = [
    { value: "Trabajador", label: "Trabajador" },
    { value: "Campista", label: "Campista" },
  ];

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    asignado: "",
  });

  const { reglas, loading: getLoading, error: getError, fetchReglas } = useFetchReglas();
  const { insertRegla, loading: insertLoading, error: insertError } = useInsertRegla();
  const { deleteExistingRegla, loading: deleteLoading, error: deleteError } = useDeleteRegla();
  const { updateRegla } = useUpdateRegla();
  const [selectedRegla, setSelectedRegla] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showDeleteToast } = useDeleteConfirmation();
  const [reglasData, setReglasData] = useState([]);

  useEffect(() => {
    if (reglas) {
      setReglasData(reglas);
    }
  }, [reglas]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.descripcion || !formData.asignado) {
      toast.error("Todos los campos son obligatorios.");
      return;
    }

    try {
      await insertRegla(formData);
      toast.success("Regla insertada correctamente.");
      setFormData({ nombre: "", descripcion: "", asignado: "" });
      fetchReglas();
    } catch (err) {
      toast.error("Error al insertar la regla. Intenta de nuevo.");
    }
  };

  const handleDeleteButtonClick = (id) => {
    showDeleteToast(id, async (id) => {
      try {
        await deleteExistingRegla(id);
        toast.success("Regla eliminada con éxito");
        setReglasData(reglasData.filter((regla) => regla.id !== id));
      } catch (error) {
        toast.error("Error al eliminar la regla");
      }
    }, "¿Estás seguro de que deseas eliminar esta regla?");
  };

  const handleEditButtonClick = (regla) => {
    setSelectedRegla(regla);
    setIsModalOpen(true);
  };

  const handleUpdateRegla = async (id, updatedData) => {
    try {
      const updatedRegla = await updateRegla(id, updatedData);
      toast.success("Regla actualizada correctamente.");
      fetchReglas();
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Error al actualizar la regla. Intenta de nuevo.");
    }
  };

  const handleRowClick = (params) => {
    setSelectedRegla(params.row);
  };

  const handleRefresh = () => {
    fetchReglas();
  };

  if (getLoading) {
    return <div>Cargando reglas...</div>;
  }

  if (getError) {
    return <div>Error al cargar las reglas: {getError.message}</div>;
  }

  const filteredTrabajador = reglasData.filter((regla) => regla.asignado === "Trabajador");
  const filteredCampista = reglasData.filter((regla) => regla.asignado === "Campista");
  const { columns, rows } = ReglasTableData(reglas, handleDeleteButtonClick, handleEditButtonClick);

  return (
    <DashboardLayout>
      <DisableTools />
      <SoftBox mt={5} mb={3}>
        <DashboardNavbar />
        <Header image={curved14} title="REGLAS DE CAMPERPLUS" subtitle="REGLAS CAMPISTAS & TRABAJADORES" />
        <Grid container spacing={3} padding={3}>
          <Grid item xs={12} md={6} xl={4}>
            <Card sx={{ height: "100%" }}>
              <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#255632' }}>
                <SoftTypography variant="h4" color='white' fontWeight="bold" gutterBottom>
                  Agregar Nueva Regla
                </SoftTypography>
                <IconButton color="white" onClick={handleRefresh}>
                  <RefreshIcon />
                </IconButton>
              </SoftBox>
              <SoftBox component="form" onSubmit={handleSubmit} p={3}>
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
                    multiline
                    rows={4}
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
                  disabled={insertLoading}
                >
                  {insertLoading ? "Insertando..." : "Insertar Regla"}
                </SoftButton>
              </SoftBox>
              
            </Card>
          </Grid>
          <Grid item xs={12} xl={4}>
            <Card sx={{ height: "100%" }}>
              <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#C3ED09' }}>
                <SoftTypography color='white' variant="h4" fontWeight="bold" gutterBottom>
                  Reglas Campista
                </SoftTypography>
              </SoftBox>
              <CustomDataGrid
                rows={filteredCampista}
                columns={columns}
                disableSelectionOnClick
                autoHeight
                onRowClick={handleRowClick}
              />
            </Card>
          </Grid>
          <Grid item xs={12} xl={4}>
            <Card sx={{ height: "100%" }}>
              <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#C3ED09' }}>
                <SoftTypography color='white' variant="h4" fontWeight="bold" gutterBottom>
                  Reglas Trabajador
                </SoftTypography>
              </SoftBox>
              <CustomDataGrid
                rows={filteredTrabajador}
                columns={columns}
                disableSelectionOnClick
                autoHeight
                onRowClick={handleRowClick}
              />
            </Card>
          </Grid>
        </Grid>
        <ReglaModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onUpdate={handleUpdateRegla}
          regla={selectedRegla}
        />
      </SoftBox>
      <Footer />
      <ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
/>
    </DashboardLayout>
  );
}

export default Reglas;

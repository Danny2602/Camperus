import React, { useState, useEffect } from "react";
import Card from "@mui/material/Card";

import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Table from "components/Tables/Table";

import SoftButton from "components/SoftButton";
import FormDialog from "layouts/modals/Campista";
import { getCampistas } from "api/campista/campistaApi";
import { updateCampista } from "api/campista/campistaApi";
import { postCampista } from "api/campista/campistaApi";
import { deleteCampista } from "api/campista/campistaApi";
import campistaTableData from "layouts/tables/admin/data/campistasTableData";
import padresTableData from "./data/padresTableData";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { colors } from "@mui/material";

function TablesAdmin() {

  const { columns: prCols, rows: prRows } = padresTableData;


  // Estados
  const [openDialog, setOpenDialog] = useState(false);
  const [rowsData, setRowsData] = useState([]); // Cambié a un array vacío
  const [columnsData, setColumnsData] = useState([]);
  const [campistas, setCampistas] = useState([]); // Estado para los campistas
  const [selectedCampista, setSelectedCampista] = useState(null); // Estado para el campista seleccionado

  const fetchCampistas = async () => {
    try {
      const campistas = await getCampistas(); // Llama a tu API para obtener los datos
      setCampistas(campistas); // Guarda los campistas en el estado

      const tableData = campistaTableData(campistas, handleEditCampista, handleDeleteCampista); // Genera los datos de la tabla // Genera los datos de la tabla

      setColumnsData(tableData.columns); // Establece las columnas en el estado
      setRowsData(tableData.rows); // Establece las filas en el estado

    } catch (error) {
      toast.error("Error al obtener los campistas");
    }
  };
  const handleDeleteCampista = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este campista?")) {
      try {
        await deleteCampista(id); // Llama a la API para eliminar el campista
        // Actualiza la tabla eliminando el campista de rowsData
        setRowsData((prevRows) => prevRows.filter(row => row.action.props.campista.id !== id));
        toast.success("Campista eliminado exitosamente!"); // Muestra un mensaje de éxito
      } catch (error) {
        toast.error("Error al eliminar el campista. Intenta de nuevo."); // Muestra un mensaje de error
      }
    }
  };
  const handleEditCampista = (campista) => {
    setSelectedCampista(campista); // Establece el campista seleccionado

    setOpenDialog(true); // Abre el modal
  };




  // Efecto para cargar los campistas al montar el componente
  useEffect(() => {

    fetchCampistas();
  }, [selectedCampista]); // El array vacío asegura que se ejecute solo una vez al montar


  // Funciones
  const handleOpenDialog = () => setOpenDialog(true);
  // Funciones
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCampista(null); // Limpia el campista seleccionado al cerrar el modal
  };

  const handleSaveCampista = async (newCampista) => {
    console.log(newCampista)
    if (selectedCampista) {
      // Lógica para actualizar el campista existente

      try {
        const updatedCampista = await updateCampista(selectedCampista.id, newCampista); // Llama a la API para actualizar
        console.log(selectedCampista.id);
        const updatedRows = rowsData.map(row =>
          row.nombre.props.name === selectedCampista.nombre ? updatedCampista : row
        );
        setRowsData(updatedRows);
        toast.success("Campista actualizado exitosamente!");
      } catch (error) {
        toast.error("Error al actualizar el campista. Intenta de nuevo.");
      }
    } else {
      // Lógica para agregar un nuevo campista
      try {
        const newCampistaResponse = await postCampista(newCampista); // Llama a la API para agregar
        setRowsData([...rowsData, newCampistaResponse]); // Asegúrate de que newCampistaResponse contenga los datos correctos

        toast.success("Campista agregado exitosamente!");
      } catch (error) {
        toast.error("Error al agregar el campista. Intenta de nuevo.");
      }
    }
    setOpenDialog(false); // Cierra el modal
  };
  return (
    <DashboardLayout>
      <DashboardNavbar />
      {/* Tabla de Proyectos */}
      <Card>
        <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={3} sx={{ backgroundColor: '#C3ED09' }}>
          <SoftTypography variant="h6" color='white'>Tabla de Padres</SoftTypography>
          <SoftButton color="green" onClick={handleOpenDialog}>
            Añadir
          </SoftButton>
        </SoftBox>
        <SoftBox
          sx={{
            "& .MuiTableRow-root:not(:last-child)": {
              "& td": {
                borderBottom: ({ borders: { borderWidth, borderColor } }) =>
                  `${borderWidth[1]} solid ${borderColor}`,
              },
            },
          }}
        >
          <Table columns={prCols} rows={prRows} />

        </SoftBox>

      </Card>
      <SoftBox py={3}>
        {/* Tabla de Hijos Inscritos */}
        <SoftBox mb={3}>
          <Card>
            <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={3} sx={{ backgroundColor: '#255632' }}>
              <SoftTypography variant="h6" color='white'>
                Hijos Inscritos  ({rowsData ? rowsData.length : 0})
              </SoftTypography>
              <SoftButton color="green" onClick={handleOpenDialog}>
                Añadir
              </SoftButton>
            </SoftBox>
            <SoftBox
              sx={{
                "& .MuiTableRow-root:not(:last-child)": {
                  "& td": {
                    borderBottom: ({ borders: { borderWidth, borderColor } }) =>
                      `${borderWidth[1]} solid ${borderColor}`,
                  },
                },
              }}
            >
              <Table columns={columnsData} rows={rowsData} />
            </SoftBox>
          </Card>
        </SoftBox>


      </SoftBox>
      <FormDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onSave={handleSaveCampista}
        campistaData={selectedCampista} // Pasa los datos del campista si es necesario
        isAdmin={true}

      />
      <ToastContainer />
      <Footer />
    </DashboardLayout>
  );
}

export default TablesAdmin;

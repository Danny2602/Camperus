import React, { useState, useEffect } from "react";
import Card from "@mui/material/Card";
import { CustomDataGrid } from "components/datagrid";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

import IconButton from "@mui/material/IconButton";
import RefreshIcon from "@mui/icons-material/Refresh";
import SoftButton from "components/SoftButton";
import FormDialog from "layouts/modals/Campista";
import PadreModal from "layouts/modals/Padre";
import { updateCampista, postCampista, deleteCampista } from "api/campista/campistaApi";
import { getPadres, updatePadre, deletePadre } from "api/padre/padreApi";
import { signUp_service } from "api/authentication/singUp";
import campistaTableData from "layouts/tables/admin/data/campistasTableData";
import padresTableData from "layouts/tables/admin/data/padresTableData";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {useFetchCampistas} from 'hooks/campistas/useCampista';
import Header from "components/header";
import curved14 from "assets/images/curved-images/curved0.jpg";
function TablesAdmin() {
  // Estados
  const [openDialog, setOpenDialog] = useState(false);
  const [columnsData, setColumnsData] = useState([]);
  const [rowsData, setRowsData] = useState([]); // Estado para los datos de los campistas
  const [selectedCampista, setSelectedCampista] = useState(null); // Estado para el campista seleccionado
  const { campistas, loading, error, fetchCampistas } = useFetchCampistas(); // Usar el hook personalizado

  //estados Padres
  const [rowsDataPadre, setRowsDataPadre] = useState([]); // Cambié a un array vacío
  const [columnsDataPadre, setColumnsDataPadre] = useState([]);
  const [padres, setPadres] = useState([]); // Estado para los campistas
  const [openDialogPadre, setOpenDialogPadre] = useState(false); // Estado para el modal del padre
  const [selectedPadre, setSelectedPadre] = useState(null); // Estado para el padre seleccionado

  //datos del Padre
  const fetchPadres = async () => {
    try {
      const padres = await getPadres(); // Llama a tu API para obtener los datos
      setPadres(padres); // Guarda los campistas en el estado
      const tableData = padresTableData(padres, handleEditPadre, handleDeletePadre); // Genera los datos de la tabla // Genera los datos de la tabla
      setColumnsDataPadre(tableData.columns); // Establece las columnas en el estado
      setRowsDataPadre(tableData.rows); // Establece las filas en el estado
    } catch (error) {
      toast.error("Error al obtener los padres");
    }
  };

  useEffect(() => {
    fetchPadres();
  }, []); // Se ejecuta solo una vez al montar

  useEffect(() => {
    if (!loading && !error) {
      const tableData = campistaTableData(campistas, handleEditCampista, handleDeleteCampista);
      setColumnsData(tableData.columns);
      setRowsData(tableData.rows);
    }
  }, [campistas, loading, error]);

  const handleDeletePadre = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este Padre?")) {
      try {
        await deletePadre(id); // Llama a la API para eliminar el campista
        // Actualiza la tabla eliminando el campista de rowsData
        setRowsDataPadre((prevRows) => prevRows.filter(row => row.action.props.padre.id !== id));
        toast.success("Padre eliminado exitosamente!"); // Muestra un mensaje de éxito
      } catch (error) {
        toast.error("Error al eliminar el Padre. Intenta de nuevo."); // Muestra un mensaje de error
      }
    }
  };

  const handleDeleteCampista = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este campista?")) {
      try {
        await deleteCampista(id); // Llama a la API para eliminar el campista
        // Actualiza la tabla eliminando el campista de rowsData
        setRowsData((prevRows) => prevRows.filter(row => row.id !== id));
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

  const handleEditPadre = (padre) => {
    setSelectedPadre(padre);
    setOpenDialogPadre(true); // Abre el modal
  };

  // Funciones para modal campista
  const handleOpenDialog = () => setOpenDialog(true);
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCampista(null); // Limpia el campista seleccionado al cerrar el modal
  };

  //funcion modal para el padre
  const handleOpenDialogPadre = () => setOpenDialogPadre(true);
  const handleCloseDialogPadre = () => {
    setOpenDialogPadre(false);
    setSelectedPadre(null); // Limpia el padre seleccionado al cerrar el modal
  };

  //padre
  const handleSavePadre = async (newPadre) => {
    if (selectedPadre) {
      // Lógica para actualizar el padre existente
      try {
        const updatedPadre = await updatePadre(selectedPadre.id, newPadre); // Llama a la API para actualizar
        const updatedRows = rowsDataPadre.map(row =>
          row.nombre.props.name === selectedPadre.nombre ? updatedPadre : row
        );
        setRowsDataPadre(updatedRows);
        toast.success("Padre actualizado exitosamente!");
      } catch (error) {
        toast.error("Error al actualizar el padre. Intenta de nuevo.");
      }
    } else {
      // Lógica para agregar un nuevo padre
      try {
        const newPadreResponse = await signUp_service(newPadre); // Llama a la API para agregar
        setRowsDataPadre([...rowsDataPadre, newPadreResponse]); // Agrega al estado
        toast.success("Padre agregado exitosamente!");
      } catch (error) {
        toast.error("Error al agregar el padre. Intenta de nuevo.");
      }
    }
    setOpenDialogPadre(false);
    fetchPadres();  // Cierra el modal
  };

  //campista
  const handleSaveCampista = async (newCampista) => {
    console.log(newCampista)
    if (selectedCampista) {
      // Lógica para actualizar el campista existente
      try {
        const updatedCampista = await updateCampista(selectedCampista.id, newCampista); // Llama a la API para actualizar
        const updatedRows = rowsData.map(row =>
          row.id === selectedCampista.id ? { ...row, ...updatedCampista } : row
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
    setOpenDialog(false);
    fetchCampistas();  // Cierra el modal
  };

  const handleRefresh = () => {
    fetchPadres();
  };
  const handleRefreshCampista = () => {
    fetchCampistas();
  };

  if (loading) {
    return <SoftTypography variant="h6">Cargando...</SoftTypography>;
  }

  if (error) {
    return <SoftTypography variant="h6" color="error">Error: {error}</SoftTypography>;
  }

  return (
    
    <DashboardLayout>
    
      <DashboardNavbar />
      <Header
        image={curved14} // Pasar la URL de la imagen
        title="ADMINISTRADOR" // Pasar el título personalizado
        subtitle="PADRES & CAMPISTAS" // Pasar el subtítulo personalizado
      />
      {/* Tabla de Proyectos */}
      <Card>
        <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={3} sx={{ backgroundColor: '#C3ED09' }}>
          <SoftTypography variant="h4" fontWeight="bold" gutterBottom color="white">Tabla de Padres</SoftTypography>
          <SoftBox display="flex" alignItems="center">
            <IconButton color="inherit" onClick={handleRefresh}>
              <RefreshIcon />
            </IconButton>
            <SoftButton color="green" onClick={handleOpenDialogPadre}>
              Añadir
            </SoftButton>
          </SoftBox>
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
          <CustomDataGrid
            rows={rowsDataPadre}
            columns={columnsDataPadre}
          />
        </SoftBox>
      </Card>
      <SoftBox py={3}>
        {/* Tabla de Hijos Inscritos */}
        <SoftBox mb={3}>
          <Card>
            <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={3} sx={{ backgroundColor: '#255632' }}>
              <SoftTypography variant="h4" fontWeight="bold" gutterBottom color="white">
                Hijos Inscritos  ({rowsData ? rowsData.length : 0})
              </SoftTypography>
              <SoftBox display="flex" alignItems="center">
                <IconButton color="inherit" onClick={handleRefreshCampista}>
                  <RefreshIcon color="white" />
                </IconButton>
                <SoftButton color="green" onClick={handleOpenDialog}>
                  Añadir
                </SoftButton>
              </SoftBox>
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
              <CustomDataGrid
                rows={rowsData}
                columns={columnsData}
              />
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
        padres={padres}
      />
      <PadreModal
        open={openDialogPadre}
        onClose={handleCloseDialogPadre}
        onSave={handleSavePadre}
        padreData={selectedPadre} // Cambia a datos específicos del padre si es necesario
        isAdmin={true}
      />
      <ToastContainer />
      <Footer />
    </DashboardLayout>
  );
}

export default TablesAdmin;
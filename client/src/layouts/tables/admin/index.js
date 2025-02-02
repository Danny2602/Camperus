import React, { useState, useEffect } from "react";
import Card from "@mui/material/Card";
import { DataGrid } from '@mui/x-data-grid'; // Importa DataGrid desde @mui/x-data-grid

import { CustomDataGrid, PaginatedDataGrid } from "components/datagrid/index";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import IconButton from "@mui/material/IconButton";
import RefreshIcon from "@mui/icons-material/Refresh";
import SoftButton from "components/SoftButton";
import SoftInput from "components/SoftInput";
import SoftSelect from "components/softSelect"; 
import FormDialog from "layouts/modals/Campista";
import PadreModal from "layouts/modals/Padre";
import { updateCampista, postCampista, deleteCampista } from "api/campista/campistaApi";
import { updatePadre, deletePadre } from "api/padre/padreApi";
import { useInsertPadre } from "hooks/padres/useInsertPadre";
import campistaTableData from "layouts/tables/admin/data/campistasTableData";
import padresTableData from "layouts/tables/admin/data/padresTableData";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useFetchCampistas, useCampistasByPadre } from 'hooks/campistas/useCampista';
import { useFetchPadres } from 'hooks/padres/usePadres';
import Header from "components/header";
import curved14 from "assets/images/curved-images/curved0.jpg";
import DisableTools from "components/DisableTools";

function TablesAdmin() {
  // Estados
  const [openDialog, setOpenDialog] = useState(false);
  const [openDialogPadre, setOpenDialogPadre] = useState(false);
  const [columnsData, setColumnsData] = useState([]);
  const [rowsData, setRowsData] = useState([]);
  const [selectedCampista, setSelectedCampista] = useState(null);
  const { campistas, loading: loadingCampistas, error: errorCampistas, fetchCampistas } = useFetchCampistas();

  // Estados Padres
  const [rowsDataPadre, setRowsDataPadre] = useState([]);
  const [columnsDataPadre, setColumnsDataPadre] = useState([]);
  const [selectedPadre, setSelectedPadre] = useState(null);
  const { padres, loading: loadingPadres, error: errorPadres, fetchPadres, page, setPage, pageSize, setPageSize, total, totalPages, clearCache, filterModel, setFilterModel } = useFetchPadres();
  const { insertPadre } = useInsertPadre();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchField, setSearchField] = useState("email"); // Estado para el campo de búsqueda

  // Estado para los campistas del padre seleccionado
  const [campistasPadre, setCampistasPadre] = useState([]);
  const { campistas: campistasByPadre, loading: loadingCampistasByPadre, error: errorCampistasByPadre, fetchCampistas: fetchCampistasByPadre } = useCampistasByPadre(selectedPadre?.id);

  useEffect(() => {
    if (!loadingPadres && !errorPadres) {
      const tableData = padresTableData(padres, handleEditPadre, handleDeletePadre, handleNombreClick);
      setColumnsDataPadre(tableData.columns);
      setRowsDataPadre(tableData.rows);
    }
  }, [padres, loadingPadres, errorPadres]);

  useEffect(() => {
    if (!loadingCampistas && !errorCampistas) {
      const tableData = campistaTableData(campistas, handleEditCampista, handleDeleteCampista);
      setColumnsData(tableData.columns);
      setRowsData(tableData.rows);
    }
  }, [campistas, loadingCampistas, errorCampistas]);

  useEffect(() => {
    if (selectedPadre) {
      fetchCampistasByPadre();
    }
  }, [selectedPadre, fetchCampistasByPadre]);

  useEffect(() => {
    if (!loadingCampistasByPadre && !errorCampistasByPadre) {
      const tableData = campistaTableData(campistasByPadre, handleEditCampista, handleDeleteCampista);
      setCampistasPadre(tableData.rows);
      setColumnsData(tableData.columns);
    }
  }, [campistasByPadre, loadingCampistasByPadre, errorCampistasByPadre]);

  const handleDeletePadre = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este Padre?")) {
      try {
        await deletePadre(id);
        setRowsDataPadre((prevRows) => prevRows.filter(row => row.id !== id));
        toast.success("Padre eliminado exitosamente!");
        clearCache(); // Clear cache after delete
      } catch (error) {
        toast.error("Error al eliminar el Padre. Intenta de nuevo.");
      }
    }
  };

  const handleDeleteCampista = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este campista?")) {
      try {
        await deleteCampista(id);
        setCampistasPadre((prevRows) => prevRows.filter(row => row.id !== id));
        toast.success("Campista eliminado exitosamente!");
      } catch (error) {
        toast.error("Error al eliminar el campista. Intenta de nuevo.");
      }
    }
  };

  const handleEditCampista = (campista) => {
    setSelectedCampista(campista);
    setOpenDialog(true);
  };

  const handleEditPadre = (padre) => {
    setSelectedPadre(padre);
    setOpenDialogPadre(true);
  };

  const handleOpenDialog = () => setOpenDialog(true);
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCampista(null);
  };

  const handleOpenDialogPadre = () => setOpenDialogPadre(true);
  const handleCloseDialogPadre = () => {
    setOpenDialogPadre(false);
    setSelectedPadre(null);
  };

  const handleSavePadre = async (newPadre) => {
    if (selectedPadre) {
      try {
        const updatedPadre = await updatePadre(selectedPadre.id, newPadre);
        const updatedRows = rowsDataPadre.map(row =>
          row.id === selectedPadre.id ? { ...row, ...updatedPadre } : row
        );
        setRowsDataPadre(updatedRows);
        toast.success("Padre actualizado exitosamente!");
        setOpenDialogPadre(false);
        setSelectedPadre(null);
        clearCache(); // Clear cache after update
      } catch (error) {
        toast.error(error.error || "Error al actualizar el padre. Intenta de nuevo.");
      }
    } else {
      try {
        const newPadreResponse = await insertPadre(newPadre);
        setRowsDataPadre([...rowsDataPadre, newPadreResponse]);
        toast.success("Padre agregado exitosamente!");
        setOpenDialogPadre(false);
        setSelectedPadre(null);
        clearCache(); // Clear cache after insert
      } catch (error) {
        toast.error(error.error || "Error al agregar el padre. Intenta de nuevo.");
      }
    }
  };

  const handleSaveCampista = async (newCampista) => {
    if (selectedCampista) {
      try {
        const updatedCampista = await updateCampista(selectedCampista.id, newCampista);
        setCampistasPadre((prevRows) =>
          prevRows.map(row => row.id === selectedCampista.id ? { ...row, ...updatedCampista } : row)
        );
        toast.success("Campista actualizado exitosamente!");
        fetchCampistasByPadre(); // Actualizar la tabla de campistas después de editar
      } catch (error) {
        toast.error("Error al actualizar el campista. Intenta de nuevo.");
      }
    } else {
      try {
        const newCampistaResponse = await postCampista(newCampista);
        setCampistasPadre((prevRows) => [...prevRows, newCampistaResponse]);
        toast.success("Campista agregado exitosamente!");
      } catch (error) {
        toast.error("Error al agregar el campista. Intenta de nuevo.");
      }
    }
    setOpenDialog(false);
  };

  const handleRefresh = () => {
    clearCache(); // Clear cache on refresh
    fetchPadres();
  };
  const handleRefreshCampista = () => {
    fetchCampistasByPadre(); // Actualizar la tabla de campistas del padre seleccionado
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage); // DataGrid uses 0-based index, API uses 1-based index
    fetchPadres(newPage, pageSize); // Llama a la función para obtener los datos de la nueva página
  };

  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize);
    setPage(1); // Reset to first page
    fetchPadres(1, newPageSize); // Llama a la función para obtener los datos con el nuevo tamaño de página
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSearchFieldChange = (event) => {
    setSearchField(event.target.value);
  };

  const handleSearch = () => {
    if (searchField === "todas") {
      setFilterModel({ items: [] });
    } else {
      setFilterModel({
        items: [
          { field: searchField, operator: "contains", value: searchTerm },
        ],
      });
    }
  };

  const handleRowClick = (params) => {
    setSelectedPadre(params.row);
  };

  const handleNombreClick = (id) => {
    setSelectedPadre(padres.find(padre => padre.id === id));
  };

  if (loadingCampistas || loadingPadres) {
    return <SoftTypography variant="h6">Cargando...</SoftTypography>;
  }

  if (errorCampistas || errorPadres) {
    return <SoftTypography variant="h6" color="error">Error: {errorCampistas?.message || errorPadres?.message}</SoftTypography>;
  }

  return (
    <DashboardLayout>
      <DisableTools />
      <DashboardNavbar />
      <Header
        image={curved14}
        title="ADMINISTRADOR"
        subtitle="PADRES & CAMPISTAS"
      />
      <SoftBox p={3}> </SoftBox>
      <Card >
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
        <SoftBox p={3} display="flex" alignItems="center">
          <SoftSelect
            options={[
              { value: "todas", label: "Todas" },
              { value: "email", label: "Email" },
              { value: "nombre", label: "Nombre" },
              { value: "apellido", label: "Apellido" },
              { value: "telefono", label: "Teléfono" },
            ]}
            value={searchField}
            onChange={handleSearchFieldChange}
            fullWidth
          />
          <SoftInput
            placeholder="Buscar"
            value={searchTerm}
            onChange={handleSearchChange}
            fullWidth
            style={{ marginLeft: '10px' }}
          />
          <SoftButton color="primary" onClick={handleSearch} style={{ marginLeft: '10px' }}>
            Buscar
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
          <PaginatedDataGrid
            rows={rowsDataPadre}
            columns={columnsDataPadre}
            pageSize={pageSize}
            page={page}
            setPage={setPage}
            setPageSize={setPageSize}
            total={total}
            totalPages={totalPages}
            fetchPadres={fetchPadres} // Ensure fetchPadres is passed as a prop
            getRowId={(row) => row.id} // Ensure each row has a unique id
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            onRowClick={handleRowClick} // Add onRowClick event
          />
        </SoftBox>
      </Card>
      <SoftBox py={3}>
        <SoftBox mb={3}>
          <Card>
            <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={3} sx={{ backgroundColor: '#255632' }}>
              <SoftTypography variant="h4" fontWeight="bold" gutterBottom color="white">
                Hijos Inscritos  ({campistasPadre ? campistasPadre.length : 0})
              </SoftTypography>
              <SoftBox display="flex" alignItems="center">
                <IconButton color="inherit" onClick={handleRefreshCampista}>
                  <RefreshIcon color="white" />
                </IconButton>
                {selectedPadre && (
                  <SoftButton color="green" onClick={handleOpenDialog}>
                    Añadir
                  </SoftButton>
                )}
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
                rows={campistasPadre}
                columns={columnsData}
                getRowId={(row) => row.id} // Ensure each row has a unique id
              />
            </SoftBox>
          </Card>
        </SoftBox>
      </SoftBox>
      <FormDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onSave={handleSaveCampista}
        campistaData={selectedCampista}
        isAdmin={true}
        padres={padres}
        selectedPadre={selectedPadre} // Pasar el padre seleccionado al modal
      />
      <PadreModal
        open={openDialogPadre}
        onClose={handleCloseDialogPadre}
        onSave={handleSavePadre}
        padreData={selectedPadre}
        isAdmin={true}
      />
      <ToastContainer />
      <Footer />
    </DashboardLayout>
  );
}

export default TablesAdmin;
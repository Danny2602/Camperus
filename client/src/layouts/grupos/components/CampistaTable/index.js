import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Card from "@mui/material/Card";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { PaginatedDataGrid } from "components/datagrid";
import { useFetchCampistas } from "hooks/campistas/useCampista";
import CampistaTableData from "layouts/grupos/data/campistaTableData";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import SoftSelect from "components/softSelect";
import { useUpdateGroupCampista } from "hooks/campistas/useUpdateCampista";
import { toast } from "react-toastify";
import CloseIcon from '@mui/icons-material/Close';
import IconButton from "@mui/material/IconButton";
import RefreshIcon from "@mui/icons-material/Refresh";

function CampistaTable({ enableCheckboxes, setEnableCheckboxes, grupoId, filterByNull }) {
  const { campistas, loading, error, fetchCampistas, page, setPage, pageSize, setPageSize, total, totalPages, clearCache, filterModel, setFilterModel } = useFetchCampistas();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchField, setSearchField] = useState("nombre");
  const [selectedCampistas, setSelectedCampistas] = useState([]);
  const { updateGroupCampista, loading: updating, error: updateError, success } = useUpdateGroupCampista();

  useEffect(() => {
    if (!enableCheckboxes) {
      setSelectedCampistas([]);
    }
  }, [enableCheckboxes]);

  useEffect(() => {
    console.log("Grupo ID changed:", grupoId);
  }, [grupoId]);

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

  const handleAddClick = async () => {
    try {
      await updateGroupCampista(selectedCampistas, grupoId);
      const updatedCampistas = campistas.filter(campista => selectedCampistas.includes(campista.id));
      clearCache();
      updatedCampistas.forEach(campista => {
        toast.success(`${campista.nombre} añadido al grupo ${grupoId}`);
      });
      setEnableCheckboxes(false);
      setSelectedCampistas([]);
      fetchCampistas(); 
    } catch (error) {
      toast.error('Error al actualizar los campistas');
    }
  };

  const handleSelectionChange = (newSelection) => {
    console.log("Selected Campistas IDs:", newSelection); // Verifica si las IDs están llegando correctamente
    setSelectedCampistas(newSelection);
  };

  const { columns, rows } = CampistaTableData(campistas);

  if (loading) {
    return <SoftTypography variant="h6">Cargando...</SoftTypography>;
  }

  if (error) {
    return <SoftTypography variant="h6" color="error">Error: {error.message}</SoftTypography>;
  }

  const handleCloseCheckboxes = () => {
    setEnableCheckboxes(false);
  };

  const handleRefreshCampista = () => {
    clearCache(); // Clear cache on refresh
    fetchCampistas(); // Llama a la función para volver a obtener los datos
    setEnableCheckboxes(false);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage); // DataGrid uses 0-based index, API uses 1-based index
    fetchCampistas(newPage, pageSize); // Llama a la función para obtener los datos de la nueva página
  };

  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize);
    setPage(1); // Reset to first page
    fetchCampistas(1, newPageSize); // Llama a la función para obtener los datos con el nuevo tamaño de página
  };

  return (
    <Card sx={{ height: "100%" }}>
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={1.5} sx={{ backgroundColor: '#255632' }}>
        <SoftTypography variant="h4" fontWeight="bold" gutterBottom color="white">
          Campistas
        </SoftTypography>
        <SoftBox display="flex" alignItems="center">
          {enableCheckboxes && (
            <SoftButton onClick={handleAddClick} color="green">
              Añadir
            </SoftButton>
          )}
          <IconButton color="white" onClick={enableCheckboxes ? handleCloseCheckboxes : handleRefreshCampista}>
            {enableCheckboxes ? <CloseIcon /> : <RefreshIcon />}
          </IconButton>
        </SoftBox>
      </SoftBox>
      <SoftBox pt={3} pb={2} px={2}>
        <SoftBox display="flex" alignItems="center">
          <SoftSelect
            options={[
              { value: "todas", label: "Todas" },
              { value: "nombre", label: "Nombre" },
              { value: "edad", label: "Edad" },
              { value: "estado", label: "Estado" },
            ]}
            value={searchField}
            onChange={handleSearchFieldChange}
            fullWidth
          />
          <SoftInput 
            placeholder="Buscar"
            variant="outlined"
            fullWidth
            margin="normal"
            value={searchTerm}
            onChange={handleSearchChange}
            style={{ marginLeft: '10px' }}
          />
          <SoftButton color="primary" onClick={handleSearch} style={{ marginLeft: '10px' }}>
            Buscar
          </SoftButton>
        </SoftBox>
        <br></br>
        <PaginatedDataGrid
          rows={rows}
          columns={columns}
          checkboxSelection={enableCheckboxes}
          onSelectionModelChange={(newSelectionModel) => {
            handleSelectionChange(newSelectionModel);
          }}
          pageSize={pageSize}
          page={page}
          setPage={setPage}
          setPageSize={setPageSize}
          total={total}
          totalPages={totalPages}
          fetchData={fetchCampistas} // Cambia fetchPadres por fetchData
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </SoftBox>
    </Card>
  );
}

CampistaTable.propTypes = {
  enableCheckboxes: PropTypes.bool.isRequired,
  setEnableCheckboxes: PropTypes.func.isRequired,
  grupoId: PropTypes.number.isRequired,
  filterByNull: PropTypes.bool.isRequired,
};

export default CampistaTable;
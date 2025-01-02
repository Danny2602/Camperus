import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Card from "@mui/material/Card";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { CustomDataGrid } from "components/datagrid";
import { useFetchCampistas } from "hooks/campistas/useCampista";
import CampistaTableData from "layouts/grupos/data/campistaTableData";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import { useUpdateGroupCampista } from "hooks/campistas/useUpdateCampista";
import { toast } from "react-toastify";

import IconButton from "@mui/material/IconButton";
import RefreshIcon from "@mui/icons-material/Refresh";

function CampistaTable({ enableCheckboxes, setEnableCheckboxes, grupoId, filterByNull }) {
  const { campistas, loading, error, fetchCampistas } = useFetchCampistas();
  const [searchTerm, setSearchTerm] = useState("");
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

  const handleAddClick = async () => {
    try {
      const response = await updateGroupCampista(selectedCampistas, grupoId);
      const updatedCampistas = campistas.filter(campista => selectedCampistas.includes(campista.id));
    
      updatedCampistas.forEach(campista => {
        fetchCampistas();
        toast.success(`${campista.nombre} añadido al grupo ${grupoId}`);
      });
      setEnableCheckboxes(false);
      setSelectedCampistas([]);
      
    } catch (error) {
      toast.error('Error al actualizar los campistas');
    }
  };

  const handleSelectionChange = (newSelection) => {
    console.log("Selected Campistas IDs:", newSelection); // Verifica si las IDs están llegando correctamente
    setSelectedCampistas(newSelection);
  };

  const filteredCampistas = campistas.filter((campista) =>
    campista.nombre.toLowerCase().includes(searchTerm.toLowerCase()) && 
    (filterByNull ? campista.grupo_id === null : campista.grupo_id === grupoId)
  );

  const { columns, rows } = CampistaTableData(filteredCampistas);

  if (loading) {
    return <SoftTypography variant="h6">Cargando...</SoftTypography>;
  }

  if (error) {
    return <SoftTypography variant="h6" color="error">Error: {error.message}</SoftTypography>;
  }

  const handleRefreshCampista = () => {
    fetchCampistas(); // Llama a la función para volver a obtener los datos
    setEnableCheckboxes(false);
  };

  return (
    <Card sx={{ height: "100%" }}>
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#255632' }}>
        <SoftTypography variant="h6" fontWeight="medium" textTransform="capitalize" color="white">
          Campistas
        </SoftTypography>
        {enableCheckboxes && (
          <SoftButton onClick={handleAddClick}>
            Añadir
          </SoftButton>
        )}
        <IconButton color="white" onClick={handleRefreshCampista}>
          <RefreshIcon />
        </IconButton>
      </SoftBox>
      <SoftBox pt={3} pb={2} px={2}>
        <SoftInput 
          placeholder="Buscar por nombre"
          variant="outlined"
          fullWidth
          margin="normal"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <CustomDataGrid 
          rows={rows} 
          columns={columns} 
          checkboxSelection={enableCheckboxes} 
          onSelectionModelChange={(newSelectionModel) => {
            console.log("Selection Changed:", newSelectionModel); // Asegúrate de que los IDs llegan aquí
            handleSelectionChange(newSelectionModel);
          }}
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
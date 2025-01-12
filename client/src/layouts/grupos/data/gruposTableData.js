import React from "react";
import PropTypes from "prop-types";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import Icon from "@mui/material/Icon";
import SoftBox from "components/SoftBox";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
const GruposTableData = (grupos, handleAddButtonClick, handleDeleteButtonClick, handleEditButtonClick, handleNombreClick) => {
  const rows = grupos.map(grupo => {
    const { id, nombre, descripcion, trabajador_id } = grupo;
    
    return {
      id: id,
      nombre: nombre,
      descripcion: descripcion,
      trabajador_id: trabajador_id,
    };
  });

  const columns = [
    { field: "edit", headerName: "", width: 10, renderCell: (params) => (
      <IconButton onClick={() => handleEditButtonClick(params.row)}>
        <EditIcon />
      </IconButton>
    )},
    { field: "nombre", headerName: "Nombre", flex: 1, renderCell: (params) => (
      <SoftTypography variant="button" fontWeight="medium" onClick={() => handleNombreClick(params.row.id, params.row.nombre)}>
        {params.value}
      </SoftTypography>
    )},
    { field: "descripcion", headerName: "Descripción", flex: 2, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "acciones", headerName: "Acciones", width: 100, renderCell: (params) => (
      <SoftBox display="flex" justifyContent="center" alignItems="center" width="100%">
        <SoftButton variant="text" color="green" onClick={() => handleAddButtonClick(params.id)} sx={{ minWidth: 'auto', padding: '0 4px' }}>
          <Icon sx={{ color: 'green' }}>add</Icon>
        </SoftButton>
        <SoftButton variant="text" color="error" onClick={() => handleDeleteButtonClick(params.id)} sx={{ minWidth: 'auto', padding: '0 4px' }}>
          <Icon>delete</Icon>
        </SoftButton>
      </SoftBox>
    )},
  ];

  return { columns, rows };
};

GruposTableData.propTypes = {
  grupos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nombre: PropTypes.string.isRequired,
      descripcion: PropTypes.string.isRequired,
      trabajador_id: PropTypes.number.isRequired,
    })
  ).isRequired,
  handleAddButtonClick: PropTypes.func.isRequired,
  handleDeleteButtonClick: PropTypes.func.isRequired,
  handleEditButtonClick: PropTypes.func.isRequired,
  handleNombreClick: PropTypes.func.isRequired,
};

export default GruposTableData;
import React from "react";
import PropTypes from "prop-types";
import SoftTypography from "components/SoftTypography";
import SoftBox from "components/SoftBox";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const ActividadTableData = (actividades, handleEditButtonClick, handleDeleteButtonClick) => {
  const rows = actividades.map(actividad => {
    const { id, nombre, fecha, hora, lugar, descripcion } = actividad;

    return {
      id: id,
      nombre: nombre,
      fecha: fecha,
      hora: hora,
      lugar: lugar,
      descripcion: descripcion,
    };
  });

  const columns = [
    { field: "edit", headerName: "", width: 50, renderCell: (params) => (
      <IconButton onClick={() => handleEditButtonClick(params.row)}>
        <EditIcon />
      </IconButton>
    )},
    { field: "nombre", headerName: "Nombre", flex: 1, renderCell: (params) => (
      <SoftTypography variant="button" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "fecha", headerName: "Fecha", flex: 1, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "hora", headerName: "Hora", flex: 1, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "lugar", headerName: "Lugar", flex: 1, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "descripcion", headerName: "Descripción", flex: 2, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "delete", headerName: "", width: 10, renderCell: (params) => (
      <IconButton onClick={() => handleDeleteButtonClick(params.row)}>
        <DeleteIcon />
      </IconButton>
    )},
  ];

  return { columns, rows };
};

ActividadTableData.propTypes = {
  actividades: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nombre: PropTypes.string.isRequired,
      fecha: PropTypes.string.isRequired,
      hora: PropTypes.string.isRequired,
      lugar: PropTypes.string.isRequired,
      descripcion: PropTypes.string.isRequired,
    })
  ).isRequired,
  handleEditButtonClick: PropTypes.func.isRequired,
  handleDeleteButtonClick: PropTypes.func.isRequired,
};

export default ActividadTableData;
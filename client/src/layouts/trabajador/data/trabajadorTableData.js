import React from "react";
import PropTypes from "prop-types";
import SoftTypography from "components/SoftTypography";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Icon from "@mui/material/Icon";

const TrabajadorTableData = (trabajadores, handleDeleteButtonClick, handleEditButtonClick) => {
  const rows = trabajadores.map((trabajador) => {
    const { id, nombre, telefono, cargo, email } = trabajador;

    return {
      id: id,
      nombre: nombre,
      telefono: telefono,
      cargo: cargo,
      email: email,
    };
  });

  const columns = [
    {
      field: "edit",
      headerName: "",
      width: 10,
      renderCell: (params) => (
        <IconButton onClick={() => handleEditButtonClick(params.row)}>
          <EditIcon />
        </IconButton>
      ),
    },
    {
      field: "nombre",
      headerName: "Nombre",
      flex: 2,
      renderCell: (params) => (
        <SoftTypography variant="button" fontWeight="medium" sx={{ whiteSpace: "normal" }}>
          {params.value}
        </SoftTypography>
      ),
    },
    {
      field: "telefono",
      headerName: "Teléfono",
      flex: 2,
      renderCell: (params) => (
        <SoftTypography variant="button" fontWeight="medium" sx={{ whiteSpace: "normal" }}>
          {params.value}
        </SoftTypography>
      ),
    },
    {
      field: "cargo",
      headerName: "Cargo",
      flex: 2,
      renderCell: (params) => (
        <SoftTypography variant="button" fontWeight="medium" sx={{ whiteSpace: "normal" }}>
          {params.value}
        </SoftTypography>
      ),
    },
    {
      field: "email",
      headerName: "Email",
      flex: 3,
      renderCell: (params) => (
        <SoftTypography variant="button" fontWeight="medium" sx={{ whiteSpace: "normal" }}>
          {params.value}
        </SoftTypography>
      ),
    },
    {
      field: "accion",
      headerName: "",
      width: 10,
      renderCell: (params) => (
        <IconButton onClick={() => handleDeleteButtonClick(params.id)}>
          <Icon>delete</Icon>
        </IconButton>
      ),
    },
  ];

  return { columns, rows };
};

TrabajadorTableData.propTypes = {
  trabajadores: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nombre: PropTypes.string.isRequired,
      telefono: PropTypes.string.isRequired,
      cargo: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
    })
  ).isRequired,
  handleDeleteButtonClick: PropTypes.func.isRequired,
  handleEditButtonClick: PropTypes.func.isRequired,
};

export default TrabajadorTableData;
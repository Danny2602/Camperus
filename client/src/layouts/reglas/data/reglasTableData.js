import React from "react";
import PropTypes from "prop-types";
import SoftTypography from "components/SoftTypography";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Icon from "@mui/material/Icon";
const ReglasTableData = (reglas, handleDeleteButtonClick, handleEditButtonClick) => {
    const rows = reglas.map((regla) => {
    const { id, nombre, descripcion, asignado } = regla;

    return {
        id: id,
        nombre: nombre,
        descripcion: descripcion,
        asignado: asignado,
        };
});

const columns = [
    { field: "edit", headerName: "", width: 10, renderCell: (params) => (
        <IconButton onClick={() => handleEditButtonClick(params.row)} >
            <EditIcon />
        </IconButton>
        )},
    { field: "nombre", headerName: "Nombre", flex: 2, renderCell: (params) => (
        <SoftTypography variant="button" fontWeight="medium" sx={{ whiteSpace: 'normal' }}>
        {params.value}
        </SoftTypography>
            )},
    { field: "descripcion", headerName: "Descripción", flex: 3, renderCell: (params) => (
        <SoftTypography variant="button" fontWeight="medium" sx={{ whiteSpace: 'normal' }}>
            {params.value}
        </SoftTypography>
        )},
    { field: "accion", headerName: "", width: 10,  renderCell: (params) => (
        <IconButton  onClick={() => handleDeleteButtonClick(params.id)} >
            <Icon>delete</Icon>
        </IconButton>
        )},
    ];
    return { columns, rows };
};

ReglasTableData.propTypes = {
    reglas: PropTypes.arrayOf(
        PropTypes.shape({
        id: PropTypes.number.isRequired,
        nombre: PropTypes.string.isRequired,
        descripcion: PropTypes.string.isRequired,
        asignado: PropTypes.string.isRequired,
        })
    ).isRequired,
    handleDeleteButtonClick: PropTypes.func.isRequired,
    handleEditButtonClick: PropTypes.func.isRequired,
};

export default ReglasTableData;
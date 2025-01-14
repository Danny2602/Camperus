import React from "react";
import PropTypes from "prop-types";
import SoftTypography from "components/SoftTypography";

const ActividadesTableData = (actividades) => {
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
    { field: "nombre", headerName: "Nombre", width:200, renderCell: (params) => (
      <SoftTypography variant="button" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "fecha", headerName: "Fecha", width:200, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "hora", headerName: "Hora", width:200, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "lugar", headerName: "Lugar", width:200, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "descripcion", headerName: "Descripción", width:200, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
  ];

  return { columns, rows };
};

ActividadesTableData.propTypes = {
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
};

export default ActividadesTableData;
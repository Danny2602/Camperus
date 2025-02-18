import React from "react";
import PropTypes from "prop-types";
import SoftTypography from "components/SoftTypography";
import SoftBox from "components/SoftBox";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const ActividadTableData = (actividades, handleEditButtonClick, handleDeleteButtonClick) => {
  const diasSemanaOrdenados = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

  const rows = actividades.map(actividad => {
    const { id, nombre, fecha, hora, lugar, descripcion } = actividad;
    const date = new Date(fecha + 'T00:00:00'); // Asegurarse de que la fecha se interprete correctamente
    const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

    // Obtener el día de la semana correcto según la zona horaria del navegador
    const diaSemana = date.toLocaleDateString('es-ES', { weekday: 'long' });

    // Formatear la hora a AM/PM
    const [hour, minute, second] = hora.split(':');
    const hourInt = parseInt(hour, 10);
    const ampm = hourInt >= 12 ? 'PM' : 'AM';
    const formattedHour = hourInt % 12 || 12; // Convertir 0 a 12 para formato 12 horas
    const formattedTime = `${formattedHour}:${minute} ${ampm}`;

    return {
      id: id,
      nombre: nombre,
      fecha: fecha,
      mes: meses[date.getMonth()],
      diaSemana: diaSemana.charAt(0).toUpperCase() + diaSemana.slice(1), // Capitalizar el primer carácter
      diaSemanaOrden: diasSemanaOrdenados.indexOf(diaSemana.toLowerCase()), // Índice para ordenar por día de la semana
      hora: formattedTime,
      lugar: lugar,
      descripcion: descripcion,
    };
  });

  // Ordenar por fecha descendente y luego por día de la semana
  const rowsOrdenados = rows.sort((a, b) => {
    const fechaA = new Date(a.fecha);
    const fechaB = new Date(b.fecha);
    if (fechaA > fechaB) return -1;
    if (fechaA < fechaB) return 1;
    return a.diaSemanaOrden - b.diaSemanaOrden;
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
    { field: "mes", headerName: "Mes", flex: 1, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "diaSemana", headerName: "Día de la Semana", flex: 1, renderCell: (params) => (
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

  return { columns, rows: rowsOrdenados };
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
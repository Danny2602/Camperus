/* eslint-disable react/prop-types */
// Soft UI Dashboard React components
import React, { useState } from "react";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";
import SoftBadge from "components/SoftBadge";
import Icon from "@mui/material/Icon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// Función para determinar el color del estado
const getStatusColor = (status) => {

  switch (status) {
    case 'Activo':
      return { color: 'success', badgeContent: 'Activo' };
    case 'De baja':
      return { color: 'secondary', badgeContent: 'De baja' };
    case 'Desactivo':
      return { color: 'warning', badgeContent: 'Desactivo' };
    case 'En espera':
      return { color: 'green', badgeContent: 'En espera' };
    default:
      return { color: 'default', badgeContent: 'Desconocido' };
  }
}
const ActionMenu = ({ onEdit, campista, onDelete }) => {
  const [menu, setMenu] = useState(null);

  const openMenu = ({ currentTarget }) => setMenu(currentTarget);
  const closeMenu = () => setMenu(null);

  const handleDelete = async () => {
    closeMenu(); // Cierra el menú
    if (window.confirm("¿Estás seguro de que deseas eliminar este campista?")) {
      try {
        await onDelete(campista.id); // Llama a la función onDelete para eliminar el campista
        toast.success("Campista eliminado exitosamente!"); // Muestra un mensaje de éxito
      } catch (error) {
        toast.error("Error al eliminar el campista. Intenta de nuevo."); // Muestra un mensaje de error
      }
    }
  };

  const renderMenu = (
    <Menu
      id="simple-menu"
      anchorEl={menu}
      anchorOrigin={{
        vertical: "top",
        horizontal: "left",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={Boolean(menu)}
      onClose={closeMenu}
    >
      <MenuItem onClick={() => { closeMenu(); onEdit(campista); }}>Editar</MenuItem>
      <MenuItem onClick={handleDelete}>Eliminar</MenuItem> {/* Opción para eliminar */}
    </Menu>
  );

  return (
    <SoftBox display="flex" alignItems="center">
      <Icon sx={{ cursor: "pointer", fontWeight: "bold" }} fontSize="small" onClick={openMenu}>
        more_vert
      </Icon>
      {renderMenu}
    </SoftBox>
  );
};



function Function({ job, org }) {
  return (
    <SoftBox display="flex" flexDirection="column">
      <SoftTypography variant="caption" fontWeight="medium" color="text">
        {job}
      </SoftTypography>
      <SoftTypography variant="caption" color="secondary">
        {org}
      </SoftTypography>
    </SoftBox>
  );
}

function Author({ image, name, email }) {
  return (
    <SoftBox display="flex" alignItems="center" px={1} py={0.5}>
      <SoftBox mr={2}>
        <SoftAvatar src={image} alt={name} size="sm" variant="rounded" />
      </SoftBox>
      <SoftBox display="flex" flexDirection="column">
        <SoftTypography variant="button" fontWeight="medium">
          {name}
        </SoftTypography>
        <SoftTypography variant="caption" color="secondary">
          {email}
        </SoftTypography>
      </SoftBox>
    </SoftBox>
  );
}

// Cambia esta parte para que use datos de la API
const campistaTableData = (campistas, onEdit, onDelete) => {

  const rows = campistas.map(campista => {

    const { id, nombre, edad, direccion, estado, fecha_nacimiento } = campista; // Ajusta los nombres de acuerdo a la API
    const { color, badgeContent } = getStatusColor(estado); // Asegúrate de que `estado` coincida con el que usas en `getStatusColor`

    return {

      nombre: <Author image={null} name={nombre} email={null} />, // Usa los datos de la API para la imagen y el correo
      // function: <Function job={null} org={null} />, // Asigna `null` si no tienes trabajo u organización
      edad: <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {edad} años
      </SoftTypography>,
      estado: (
        <SoftBadge variant="gradient" badgeContent={badgeContent} color={color} size="xs" container />
      ),
      fecha_nacimiento: (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          {fecha_nacimiento} {/* Cambia esto si tu API devuelve un formato diferente */}
        </SoftTypography>
      ),

      action: <ActionMenu onEdit={onEdit} campista={campista} onDelete={onDelete} />, // Pasa la función onEdit y onDelete

    };
  });

  return {
    columns: [
      { name: "nombre", align: "left" },
      { name: "edad", align: "left" },
      { name: "estado", align: "center" }, // Cambié "status" a "estado"
      { name: "fecha_nacimiento", align: "center" },
      { name: "action", align: "center" },
    ],
    rows,
  };
};

export default campistaTableData;

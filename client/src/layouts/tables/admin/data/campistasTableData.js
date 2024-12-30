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
import defaultImage from "assets/images/logos/imgesc.jpg";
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
      <MenuItem onClick={() => { closeMenu(); onDelete(campista.id); }}>Eliminar</MenuItem> {/* Llama a onDelete directamente */}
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
  // defaultImage = `https://drive.google.com/thumbnail?id=1GRmMWwjTMzKS0x4xULDODYudj3mCgX0-`;
  console.log(image);
  return (
    <SoftBox display="flex" alignItems="center" px={1} py={0.5}>
      <SoftBox mr={2}>
        <SoftAvatar src={image || defaultImage} alt={name} size="sm" variant="rounded" />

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
    const { id, nombre, edad, direccion, estado, fecha_nacimiento, imagen_url } = campista;

    const { color, badgeContent } = getStatusColor(estado);

    return {
      id: id,
      nombre: <Author image={imagen_url} name={nombre} email={null} />,
      edad: (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          {edad} años
        </SoftTypography>
      ),
      direccion: (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          {direccion}
        </SoftTypography>
      ),
      estado: (
        <SoftBadge variant="gradient" badgeContent={badgeContent} color={color} size="xs" container />
      ),
      fecha_nacimiento: (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          {fecha_nacimiento}
        </SoftTypography>
      ),
      action: <ActionMenu onEdit={onEdit} campista={campista} onDelete={onDelete} />,
    };
  });

  const columns = [
    { field: "nombre", headerName: "Nombre", flex: 2, renderCell: (params) => params.value },
    { field: "edad", headerName: "Edad", flex: 2, renderCell: (params) => params.value },
    { field: "direccion", headerName: "Dirección", flex: 2, renderCell: (params) => params.value },
    {
      field: "estado",
      headerName: "Estado",
      flex: 2,
      sortable: false,
      renderCell: (params) => params.value
    },
    { field: "fecha_nacimiento", headerName: "Fecha de Nacimiento", flex: 2, renderCell: (params) => params.value },
    {
      field: "action",
      headerName: "Acciones",
      flex: 2,
      sortable: false,
      renderCell: (params) => params.value
    },
  ];

  return { columns, rows };
};
export default campistaTableData;
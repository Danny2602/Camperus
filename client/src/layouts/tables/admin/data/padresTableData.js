/* eslint-disable react/prop-types */
// @mui material components
import Icon from "@mui/material/Icon";
import React, { useState } from "react";
import { DataGrid, GridToolbar, esEs } from '@mui/x-data-grid';
// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

import { CustomDataGrid } from "components/datagrid";
import { AlignHorizontalLeft } from "@mui/icons-material";

// Componente para el menú de acciones
const ActionMenu = ({ onEdit, padre, onDelete }) => {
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
      <MenuItem onClick={() => { closeMenu(); onEdit(padre); }}>Editar</MenuItem>
      <MenuItem onClick={() => { closeMenu(); onDelete(padre.id); }}>Eliminar</MenuItem>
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

function Author({ image, name, email, onClick }) {
  return (
    <SoftBox display="flex" alignItems="center" px={1} py={0.5} onClick={onClick} sx={{ cursor: 'pointer' }}>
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

const padresTableData = (padres, onEdit, onDelete, onNombreClick) => {
  const rows = padres.map(padre => {
    const { id, nombre, apellido, tlf, email } = padre;
    const pard = nombre + ' ' + apellido;
    return {
      id: id || padre.id, // Asegúrate de que id sea único
      nombre: pard,
      telefono: tlf,
      email: email,
      action: <ActionMenu onEdit={onEdit} padre={padre} onDelete={onDelete} />,
    };
  });

  const columns = [
    {
      field: "nombre",
      headerName: "Nombre",
      flex: 2,
      renderCell: (params) => (
        <Author
          image={null}
          name={params.value}
          email={params.row.email}
          onClick={() => onNombreClick(params.row.id)}
        />
      ),
    },
    {
      field: "telefono",
      headerName: "Teléfono",
      flex: 2,
      renderCell: (params) => (
        <SoftTypography variant="caption" color="text" fontWeight="medium" onClick={() => onNombreClick(params.row.id)} style={{cursor: 'pointer'}}>
          {params.value}
        </SoftTypography>
      ),
    },
    {
      field: "email",
      headerName: "Email",
      flex: 2,
      renderCell: (params) => (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium" onClick={() => onNombreClick(params.row.id)} style={{cursor: 'pointer'}}>
          {params.value}
        </SoftTypography>
      ),
    },
    {
      field: "action",
      headerName: "Acciones",
      flex: 2,
      sortable: false,
      renderCell: (params) => params.value,
    },
  ];

  return { columns, rows };
};

export default padresTableData;
/* eslint-disable react/prop-types */
// @mui material components
import Icon from "@mui/material/Icon";
import React, { useState } from "react";
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftProgress from "components/SoftProgress";
import SoftAvatar from "components/SoftAvatar";
// Images
import logoSpotify from "assets/images/small-logos/logo-spotify.svg";
import logoInvesion from "assets/images/small-logos/logo-invision.svg";
import logoJira from "assets/images/small-logos/logo-jira.svg";
import logoSlack from "assets/images/small-logos/logo-slack.svg";
import logoWebDev from "assets/images/small-logos/logo-webdev.svg";
import logoXD from "assets/images/small-logos/logo-xd.svg";

import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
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
function Completion({ value, color }) {
  return (
    <SoftBox display="flex" alignItems="center">
      <SoftTypography variant="caption" color="text" fontWeight="medium">
        {value}%&nbsp;
      </SoftTypography>
      <SoftBox width="8rem">
        <SoftProgress value={value} color={color} variant="gradient" label={false} />
      </SoftBox>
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


const padresTableData = (padres, onEdit, onDelete) => {

  const rows = padres.map(padre => {
    const { nombre, apellido, tlf, email } = padre
    const pard = nombre + ' ' + apellido;

    return {
      nombre: <Author image={null} name={pard} email={email} />,
      telefono: (
        <SoftTypography variant="caption" color="text" fontWeight="medium">
          {tlf}
        </SoftTypography>
      ),
      email: (
        <SoftTypography variant="caption" color="secondary" fontWeight="medium">
          {email}
        </SoftTypography>
      ),
      action: <ActionMenu onEdit={onEdit} padre={padre} onDelete={onDelete} />,
    };
  });

  return { // Agrega return aquí
    columns: [
      { name: "nombre", align: "left" },
      { name: "telefono", align: "left" },
      // { name: "status", align: "left" },
      // { name: "completion", align: "center" },
      { name: "action", align: "center" },
    ],
    rows,// [
    //   {
    //     project: [logoSpotify, "Spotift"],
    //     budget: (
    //       <SoftTypography variant="button" color="text" fontWeight="medium">
    //         $2,500{nombre}
    //       </SoftTypography>
    //     ),
    //     status: (
    //       <SoftTypography variant="caption" color="text" fontWeight="medium">
    //         working
    //       </SoftTypography>
    //     ),
    //     completion: <Completion value={60} color="info" />,
    //     action: <ActionMenu />,
    //   },

    // ],
  }; // Asegúrate de cerrar el objeto aquí
};

export default padresTableData;

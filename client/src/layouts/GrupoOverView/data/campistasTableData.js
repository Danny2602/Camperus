import React, { useState } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";
import IconButton from "@mui/material/IconButton";
import SendIcon from "@mui/icons-material/Send";
import MensajePadre from "layouts/modals/MensajePadre";
import { usePadre } from "hooks/padres/usePadres";
import defaultImage from "assets/images/logos/imgesc.jpg";

const Author = ({ image, name }) => (
  <SoftBox display="flex" alignItems="center" px={1} py={0.5}>
    <SoftBox mr={2}>
      <SoftAvatar src={image || defaultImage} alt={name} size="sm" variant="rounded" />
    </SoftBox>
    <SoftBox display="flex" flexDirection="column">
      <SoftTypography variant="button" fontWeight="medium">
        {name}
      </SoftTypography>
    </SoftBox>
  </SoftBox>
);

Author.propTypes = {
  image: PropTypes.string,
  name: PropTypes.string.isRequired,
};

const EnviarMensajeButton = ({ campistaId, campistaNombre, padreId, trabajadorEmail }) => {
  const [open, setOpen] = useState(false);
  const { data: padre, loading: loadingPadre, error: errorPadre } = usePadre(padreId);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  if (loadingPadre) return null;
  if (errorPadre) return <div>Error al cargar el padre</div>;

  return (
    <>
      <IconButton onClick={handleOpen}>
        <SendIcon />
      </IconButton>
      <MensajePadre
        open={open}
        onClose={handleClose}
        trabajadorEmail={trabajadorEmail}
        padreEmail={padre?.email}
        campistaNombre={campistaNombre}
      />
    </>
  );
};

EnviarMensajeButton.propTypes = {
  campistaId: PropTypes.number.isRequired,
  campistaNombre: PropTypes.string.isRequired,
  padreId: PropTypes.number.isRequired,
  trabajadorEmail: PropTypes.string.isRequired,
};

const CampistaTableData = (campistas, trabajadorEmail) => {
  const rows = campistas.map(campista => {
    const { id, nombre, edad, direccion, imagen_url, padre_id } = campista;
    return {
      id: id,
      nombre: nombre,
      edad: `${edad} años`,
      direccion: direccion,
      imagen_url: imagen_url,
      action: <EnviarMensajeButton campistaId={id} campistaNombre={nombre} padreId={padre_id} trabajadorEmail={trabajadorEmail} />,
    };
  });

  const columns = [
    { field: "nombre", headerName: "Nombre", flex: 2, renderCell: (params) => (
      <Author image={params.row.imagen_url} name={params.value} />
    )},
    { field: "edad", headerName: "Edad", flex: 2, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "direccion", headerName: "Dirección", flex: 2, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "action", headerName: "Acción", flex: 1, renderCell: (params) => (
      params.value
    )},
  ];

  return { columns, rows };
};

CampistaTableData.propTypes = {
  campistas: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nombre: PropTypes.string.isRequired,
      edad: PropTypes.number.isRequired,
      direccion: PropTypes.string.isRequired,
      imagen_url: PropTypes.string,
      padre_id: PropTypes.number.isRequired,
    })
  ).isRequired,
  trabajadorEmail: PropTypes.string.isRequired,
};

export default CampistaTableData;
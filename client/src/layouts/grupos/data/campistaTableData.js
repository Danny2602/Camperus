import React from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";
import defaultImage from "assets/images/logos/imgesc.jpg";

const Author = ({ image, name, email }) => (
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

Author.propTypes = {
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  email: PropTypes.string,
};

const CampistaTableData = (campistas) => {
  const rows = campistas.map(campista => {
    const { id, nombre, edad, estado, imagen_url } = campista;

    return {
      id: id,
      nombre: nombre,
      edad: `${edad} años`,
      estado: estado,
      imagen_url: imagen_url,
    };
  });

  const columns = [
    { field: "nombre", headerName: "Nombre", flex: 2, renderCell: (params) => (
      <Author image={params.row.imagen_url} name={params.value} email={null} />
    )},
    { field: "edad", headerName: "Edad", flex: 2, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
    )},
    { field: "estado", headerName: "Estado", flex: 2, renderCell: (params) => (
      <SoftTypography variant="caption" color="secondary" fontWeight="medium">
        {params.value}
      </SoftTypography>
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
      estado: PropTypes.string.isRequired,
      imagen_url: PropTypes.string,
      grupo_id: PropTypes.number, // Asegúrate de que grupo_id esté definido en PropTypes
    })
  ).isRequired,
};

export default CampistaTableData;
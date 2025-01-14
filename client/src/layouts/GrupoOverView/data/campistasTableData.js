import React from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";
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

const CampistaTableData = (campistas) => {
  const rows = campistas.map(campista => {
    const { id, nombre, edad, direccion, imagen_url } = campista;

    return {
      id: id,
      nombre: nombre,
      edad: `${edad} años`,
      direccion: direccion,
      imagen_url: imagen_url,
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
    })
  ).isRequired,
};

export default CampistaTableData;
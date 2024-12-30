/* eslint-disable react/prop-types */
// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";
import SoftBadge from "components/SoftBadge";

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
const campistaTableData = (campistas, onEdit) => {
  const rows = campistas.map(campista => {
    const { id, nombre, edad, direccion, estado, fecha_nacimiento, imagen_url } = campista; // Ajusta los nombres de acuerdo a la API
    const { color, badgeContent } = getStatusColor(estado); // Asegúrate de que `estado` coincida con el que usas en `getStatusColor`

    return {
      nombre: <Author image={imagen_url} name={nombre} email={null} />, // Usa los datos de la API para la imagen y el correo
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
          {fecha_nacimiento} {/* Cambia esto si tu API devuelve un formato diferente */}
        </SoftTypography>
      ),
      action: (
        <SoftTypography
          component="a"
          href="#"
          variant="caption"
          color="secondary"
          fontWeight="medium"
          onClick={() => onEdit(campista)} // Llama a la función onEdit con el campista
        >
          Editar
        </SoftTypography>
      ),
    };
  });

  return {
    columns: [
      { name: "nombre", align: "left" },
      { name: "edad", align: "left" },
      { name: "direccion", align: "left" }, // Cambié "address" a "direccion"
      { name: "estado", align: "center" }, // Cambié "status" a "estado"
      { name: "fecha_nacimiento", align: "center" },
      { name: "action", align: "center" },
    ],
    rows,
  };
};

export default campistaTableData;

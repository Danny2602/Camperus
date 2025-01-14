import React from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftSelect from "components/softSelect";
import MenuItem from "@mui/material/MenuItem";

function CampistaSelect({ campistas, value, onChange }) {
  return (
    <SoftBox mb={2}>
      <SoftSelect
        name="campista"
        value={value}
        onChange={onChange}
        placeholder="Selecciona un campista"
        fullWidth
        required
        options={campistas.map((campista) => ({
          value: campista.nombre,
          label: campista.nombre,
        }))}
      />
    </SoftBox>
  );
}

CampistaSelect.propTypes = {
  campistas: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nombre: PropTypes.string.isRequired,
    })
  ).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default CampistaSelect;
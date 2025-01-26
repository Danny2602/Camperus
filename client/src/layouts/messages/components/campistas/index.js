import React from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import CustomAutocomplete from "components/Autocomplete";

function CampistaSelect({ campistas, value, onChange }) {
  return (
    <SoftBox mb={2}>
      <CustomAutocomplete
        options={campistas}
        value={campistas.find(campista => campista.id === value) || null}
        onChange={(event, newValue) => onChange({ target: { name: "campista", value: newValue ? newValue.id : '' } })}
        getOptionLabel={(option) => option.nombre}
        placeholder="Selecciona un campista"
        disabled={false}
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
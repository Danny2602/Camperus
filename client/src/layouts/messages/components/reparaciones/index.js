import React from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";

function ReportarReparaciones({ descripcion, onChange }) {
  return (
    <SoftBox mb={2}>
      <SoftInput
        fullWidth
        label="Descripción"
        name="descripcion"
        value={descripcion}
        onChange={onChange}
        multiline
        rows={4}
        required
      />
    </SoftBox>
  );
}

ReportarReparaciones.propTypes = {
  descripcion: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default ReportarReparaciones;
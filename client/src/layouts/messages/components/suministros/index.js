import React from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftButton from "components/SoftButton";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import SoftTypography from "components/SoftTypography";

function ReportarFaltaDeSuministros({ suministros, onSuministroChange, addSuministroField, removeSuministroField }) {
  return (
    <SoftBox mb={2}>
      <SoftTypography variant="h6" gutterBottom>
        Lista de suministros:
      </SoftTypography>
      {suministros.map((suministro, index) => (
        <SoftBox key={index} display="flex" alignItems="center" mb={1}>
          <SoftInput
            fullWidth
            value={suministro}
            onChange={(e) => onSuministroChange(index, e.target.value)}
            placeholder={`Suministro ${index + 1}`}
            required
          />
          <IconButton onClick={() => removeSuministroField(index)} disabled={suministros.length === 1}>
            <RemoveIcon />
          </IconButton>
        </SoftBox>
      ))}
      <SoftButton variant="outlined" color="green" onClick={addSuministroField} startIcon={<AddIcon />}>
        Añadir Suministro
      </SoftButton>
    </SoftBox>
  );
}

ReportarFaltaDeSuministros.propTypes = {
  suministros: PropTypes.arrayOf(PropTypes.string).isRequired,
  onSuministroChange: PropTypes.func.isRequired,
  addSuministroField: PropTypes.func.isRequired,
  removeSuministroField: PropTypes.func.isRequired,
};

export default ReportarFaltaDeSuministros;
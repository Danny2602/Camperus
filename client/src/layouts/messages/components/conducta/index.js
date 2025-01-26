import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import CampistaSelect from "layouts/messages/components/campistas";
import { useCampistaById } from "hooks/campistas/useCampista";
import { usePadre } from "hooks/padres/usePadres";

function ReportarMalaConducta({ campistas, value, onChange, onEmailChange, onDescripcionChange }) {
  const { campista, loading: loadingCampista, error: errorCampista } = useCampistaById(value);
  const { data: padre, loading: loadingPadre, error: errorPadre } = usePadre(campista?.padre_id);
  const [reportReason, setReportReason] = useState("");

  useEffect(() => {
    if (campista) {
      onDescripcionChange(`El campista: ${campista.nombre} presenta una conducta ${reportReason}`);
    }
    if (padre) {
      onEmailChange(padre.email);
    }
  }, [campista, padre, reportReason, onEmailChange, onDescripcionChange]);

  const handleReportReasonChange = (e) => {
    setReportReason(e.target.value);
    onDescripcionChange(`Campista: ${campista?.nombre}\nDescriba el porqué del reporte: ${e.target.value}`);
  };

  return (
    <SoftBox mb={2}>
      <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
        Selecciones el campista
      </SoftTypography>
      <CampistaSelect campistas={campistas} value={value} onChange={onChange} />
      {campista && padre && (
        <>
        <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
            Email del padre del campista
        </SoftTypography>
          <SoftBox mb={2}>
            <SoftInput
              fullWidth
              label="Email del Padre"
              name="padre_email"
              value={padre.email}
              onChange={(e) => onEmailChange(e.target.value)}
              required
              disabled
            />
          </SoftBox>
          <SoftTypography variant="body2" fontWeight="medium" gutterBottom>
            Descripción
        </SoftTypography>
          <SoftBox mb={2}>
            <SoftInput
              fullWidth
              label="Descripción"
              name="descripcion"
              value={reportReason}
              onChange={handleReportReasonChange}
              multiline
              rows={4}
              required
            />
          </SoftBox>
        </>
      )}
    </SoftBox>
  );
}

ReportarMalaConducta.propTypes = {
  campistas: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nombre: PropTypes.string.isRequired,
    })
  ).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onEmailChange: PropTypes.func.isRequired,
  onDescripcionChange: PropTypes.func.isRequired,
};

export default ReportarMalaConducta;
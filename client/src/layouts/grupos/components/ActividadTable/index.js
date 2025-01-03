import React, { useEffect } from "react";
import PropTypes from "prop-types";
import Card from "@mui/material/Card";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { CustomDataGrid } from "components/datagrid";
import { useFetchActividadesGrupo } from "hooks/actividades/useActividad";
import ActividadTableData from "layouts/grupos/data/actividadTableData";
import { toast, ToastContainer } from "react-toastify";
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/material/IconButton";

function ActividadTable({ grupoId }) {
  const { actividades, loading, error, fetchActividadesByGrupoId } = useFetchActividadesGrupo(grupoId);
  console.log(grupoId);
  useEffect(() => {
    if (grupoId) {
      fetchActividadesByGrupoId(grupoId);
    }
  }, [grupoId, fetchActividadesByGrupoId]);

  const { columns, rows } = ActividadTableData(actividades);

  const handleRefreshActividades = () => {
    if (grupoId) {
      fetchActividadesByGrupoId(grupoId); // Llama a la función para volver a obtener los datos
    }
  };

  return (
    <Card sx={{ height: "100%" }}>
      <ToastContainer />
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={3} px={2} sx={{ backgroundColor: '#255632' }}>
        <SoftTypography variant="h6" fontWeight="medium" textTransform="capitalize" color="white">
          Actividades
        </SoftTypography>
        <SoftBox display="flex" alignItems="center">
          <IconButton color="white" onClick={handleRefreshActividades}><RefreshIcon /></IconButton>
        </SoftBox>
      </SoftBox>
      <SoftBox pt={3} pb={2} px={2}>
        {loading ? (
          <SoftTypography variant="caption" color="secondary">
            Cargando actividades...
          </SoftTypography>
        ) : error ? (
          <SoftTypography variant="caption" color="error">
            Error al cargar las actividades
          </SoftTypography>
        ) : grupoId ? (
          <SoftBox sx={{ overflowX: 'auto' }}>
            <CustomDataGrid 
              rows={rows} 
              columns={columns} 
              disableSelectionOnClick
              autoHeight={false} // Desactiva el autoHeight para permitir el scroll
              pageSize={rows.length} // Muestra todas las filas sin paginación
            />
          </SoftBox>
        ) : (
          <SoftBox display="flex" justifyContent="center" alignItems="center" height="100%">
            <SoftTypography variant="h6" color="secondary">
              Seleccione un grupo para ver sus actividades
            </SoftTypography>
          </SoftBox>
        )}
      </SoftBox>
    </Card>
  );
}

ActividadTable.propTypes = {
  grupoId: PropTypes.number,
};

export default ActividadTable;
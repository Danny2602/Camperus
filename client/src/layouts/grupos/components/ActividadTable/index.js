import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Card from "@mui/material/Card";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftInput from "components/SoftInput";
import { CustomDataGrid } from "components/datagrid";
import { useFetchActividadesGrupo } from "hooks/actividades/useActividad";
import ActividadTableData from "layouts/grupos/data/actividadTableData";
import { toast, ToastContainer } from "react-toastify";
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/material/IconButton";
import SoftButton from "components/SoftButton";
import ActividadModal from "layouts/modals/Actividad";
import { useInsertActividad } from "hooks/actividades/useInsertActividad";
import { useUpdateActividad } from "hooks/actividades/useUpdateActividad";
import { useDeleteActividad } from "hooks/actividades/useDeleteActividad";
import useDeleteConfirmation from "hooks/useDeleteConfirmation";

function ActividadTable({ grupoId, grupoNombre }) {
  const { actividades, loading, error, fetchActividadesByGrupoId } = useFetchActividadesGrupo(grupoId);
  const { insertActividad, error:errorInsert } = useInsertActividad();
  const { updateActividad } = useUpdateActividad();
  const { deleteActividad } = useDeleteActividad();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActividad, setSelectedActividad] = useState(null);
  const [isUpdate, setIsUpdate] = useState(false);
  const { showDeleteToast } = useDeleteConfirmation();

  // Estado para filtro de fecha
  const [fechaFiltro, setFechaFiltro] = useState("");

  useEffect(() => {
    if (grupoId) {
      fetchActividadesByGrupoId(grupoId);
    }
  }, [grupoId, fetchActividadesByGrupoId]);

  // Filtrar por fecha exacta seleccionada
  const filtrarActividades = (lista) => {
    if (!fechaFiltro) return lista;
    const fechaSeleccionada = new Date(fechaFiltro);
    return lista.filter((act) => {
      const fechaAct = new Date(act.fecha);
      return (
        fechaAct.getFullYear() === fechaSeleccionada.getFullYear() &&
        fechaAct.getMonth() === fechaSeleccionada.getMonth() &&
        fechaAct.getDate() === fechaSeleccionada.getDate()
      );
    });
  };

  const handleEditButtonClick = (actividad) => {
    setSelectedActividad(actividad);
    setIsUpdate(true);
    setIsModalOpen(true);
  };

  const handleDeleteButtonClick = (actividad) => {
    showDeleteToast(
      actividad.id,
      async (id) => {
        try {
          await deleteActividad(id);
          toast.success("Actividad eliminada con éxito");
          fetchActividadesByGrupoId(grupoId);
        } catch (error) {
          toast.error("Error al eliminar la actividad. Intenta de nuevo.");
        }
      },
      `¿Deseas eliminar la actividad "${actividad.nombre}"?`
    );
  };

  const handleRefreshActividades = () => {
    setFechaFiltro(""); // Restablecer el filtro de fecha
    if (grupoId) {
      fetchActividadesByGrupoId(grupoId);
    }
  };

  const handleSaveActividad = async (actividadData) => {
    try {
      if (isUpdate) {
        await updateActividad(selectedActividad.id, actividadData);
        toast.success("Actividad actualizada con éxito");
      } else {
        await insertActividad(actividadData);
        toast.success("Actividad creada con éxito");
      }
      fetchActividadesByGrupoId(grupoId);
      setIsModalOpen(false);
    } catch (error) {
      toast.error(error.error ||`Error al ${isUpdate ? "actualizar" : "crear"} la actividad. Intenta de nuevo.`);
    }
  };

  // Obtiene columnas y filas
  const { columns, rows: rowsOriginal } = ActividadTableData(
    actividades,
    handleEditButtonClick,
    handleDeleteButtonClick
  );

  // Aplica el filtro por fecha
  const rowsFiltrados = filtrarActividades(rowsOriginal);

  return (
    <Card sx={{ height: "100%" }}>
      <ToastContainer autoClose={3000} />
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={1.5} px={2} sx={{ backgroundColor: "#255632" }}>
        <SoftTypography variant="h4" fontWeight="bold" gutterBottom color="white">
          Actividades del grupo {grupoNombre}
        </SoftTypography>
        <SoftBox display="flex" alignItems="center">
        <SoftBox px={2} pt={2} display="flex" alignItems="center" gap={2}>
          <SoftBox>

            <SoftInput
              type="date"
              value={fechaFiltro}
              onChange={(e) => setFechaFiltro(e.target.value)}
              sx={{ width: "auto" }}
            />
          </SoftBox>
          <IconButton color="white" onClick={handleRefreshActividades}>
            <RefreshIcon />
          </IconButton>
          {grupoId && (
            <SoftButton color="green" onClick={() => { setIsUpdate(false); setIsModalOpen(true); }}>
              Añadir
            </SoftButton>
          )}
        </SoftBox>
          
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
          <SoftBox sx={{ height: 400, overflowY: "auto" }}>
            <CustomDataGrid
              rows={rowsFiltrados}
              columns={columns}
              disableSelectionOnClick
              pagination={false}
              autoHeight={false}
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

      <ActividadModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveActividad}
        grupoId={grupoId}
        actividad={selectedActividad}
        isUpdate={isUpdate}
      />
    </Card>
  );
}

ActividadTable.propTypes = {
  grupoId: PropTypes.number,
  grupoNombre: PropTypes.string,
};

export default ActividadTable;
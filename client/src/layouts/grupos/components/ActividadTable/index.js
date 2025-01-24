import React, { useEffect, useState } from "react";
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
import SoftButton from "components/SoftButton";
import ActividadModal from "layouts/modals/Actividad";
import { useInsertActividad } from "hooks/actividades/useInsertActividad";
import { useUpdateActividad } from "hooks/actividades/useUpdateActividad";
import { useDeleteActividad } from "hooks/actividades/useDeleteActividad";
import useDeleteConfirmation from "hooks/useDeleteConfirmation";

function ActividadTable({ grupoId, grupoNombre }) {
  const { actividades, loading, error, fetchActividadesByGrupoId } = useFetchActividadesGrupo(grupoId);
  const { insertActividad } = useInsertActividad();
  const { updateActividad } = useUpdateActividad();
  const { deleteActividad } = useDeleteActividad();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActividad, setSelectedActividad] = useState(null);
  const [isUpdate, setIsUpdate] = useState(false);
  const { showDeleteToast } = useDeleteConfirmation();

  useEffect(() => {
    if (grupoId) {
      fetchActividadesByGrupoId(grupoId);
    }
  }, [grupoId, fetchActividadesByGrupoId]);

  const handleEditButtonClick = (actividad) => {
    setSelectedActividad(actividad);
    setIsUpdate(true);
    setIsModalOpen(true);
  };

  const handleDeleteButtonClick = (actividad) => {
    showDeleteToast(actividad.id, async (id) => {
      try {
        await deleteActividad(id);
        toast.success("Actividad eliminada con éxito");
        fetchActividadesByGrupoId(grupoId); // Refresca la lista de actividades
      } catch (error) {
        console.error("Error al eliminar la actividad:", error);
        toast.error("Error al eliminar la actividad. Intenta de nuevo.");
      }
    }, `¿Deseas eliminar la actividad "${actividad.nombre}"?`);
  };

  const { columns, rows } = ActividadTableData(actividades, handleEditButtonClick, handleDeleteButtonClick);

  const handleRefreshActividades = () => {
    if (grupoId) {
      fetchActividadesByGrupoId(grupoId); // Llama a la función para volver a obtener los datos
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
      fetchActividadesByGrupoId(grupoId); // Refresca la lista de actividades
      setIsModalOpen(false);
    } catch (error) {
      console.error(`Error al ${isUpdate ? "actualizar" : "crear"} la actividad:`, error);
      toast.error(`Error al ${isUpdate ? "actualizar" : "crear"} la actividad. Intenta de nuevo.`);
    }
  };

  return (
    <Card sx={{ height: "100%" }}>
      <ToastContainer autoClose={3000} /> {/* Configura el auto-cierre a 3 segundos */}
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={1.5} px={2} sx={{ backgroundColor: '#255632' }}>
        <SoftTypography variant="h4" fontWeight="bold" gutterBottom color="white">
          Actividades del grupo {grupoNombre}
        </SoftTypography>
        <SoftBox display="flex" alignItems="center">
          <IconButton color="white" onClick={handleRefreshActividades}><RefreshIcon /></IconButton>
          {grupoId && (
            <SoftButton color="green" onClick={() => { setIsUpdate(false); setIsModalOpen(true); }}>
              Añadir
            </SoftButton>
          )}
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
      <ActividadModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveActividad} 
        grupoId={grupoId} // Pasa el ID del grupo seleccionado
        actividad={selectedActividad} // Pasa la actividad seleccionada para editar
        isUpdate={isUpdate} // Indica si es una actualización
      />
    </Card>
  );
}

ActividadTable.propTypes = {
  grupoId: PropTypes.number,
  grupoNombre: PropTypes.string,
};

export default ActividadTable;
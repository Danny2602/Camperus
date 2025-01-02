import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomModal from "components/modal/FormDialog";
import { CustomDataGrid } from "components/datagrid";
import { useFetchCampistasGrupo } from "hooks/campistas/useCampista"; // Importar el hook
import { useUpdateGroupCampista } from "hooks/campistas/useUpdateCampista"; // Importar el hook
import CampistaTableData from "layouts/grupos/data/campistaTableData"; // Importar la función para obtener los datos de la tabla
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/material/IconButton";
const GrupoModal = ({ open, onClose, onSave, grupo, onUpdate }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: ""
  });
  const [tempCampistas, setTempCampistas] = useState([]);
  const [selectedCampistaIds, setSelectedCampistaIds] = useState([]);
  const { campistas, loading, error, fetchCampistasByGrupoId } = useFetchCampistasGrupo(grupo ? grupo.id : null); // Usar el hook
  const { updateGroupCampista, loading: updateLoading, error: updateError, success } = useUpdateGroupCampista(); // Usar el hook

  useEffect(() => {
    if (grupo) {
      setFormData({
        nombre: grupo.nombre,
        descripcion: grupo.descripcion
      });
      fetchCampistasByGrupoId(grupo.id); // Obtener los campistas del grupo seleccionado
    } else {
      setFormData({
        nombre: "",
        descripcion: ""
      });
    }
  }, [grupo, fetchCampistasByGrupoId]);

  useEffect(() => {
    if (open && grupo) {
      fetchCampistasByGrupoId(grupo.id); // Actualizar los campistas cada vez que se abre el modal
    }
  }, [open, grupo, fetchCampistasByGrupoId]);

  useEffect(() => {
    setTempCampistas(campistas);
  }, [campistas]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.nombre || !formData.descripcion) {
        toast.error("Todos los campos son obligatorios.");
        return;
      }

      if (grupo) {
        await onUpdate(grupo.id, formData);
        toast.success("Grupo actualizado con éxito");
      } else {
        await onSave(formData);
        toast.success("Grupo creado con éxito");
      }

      setFormData({ nombre: "", descripcion: "" });
      onClose();
    } catch (error) {
      console.error("Error al guardar el grupo:", error);
      toast.error("Error al guardar el grupo. Intenta de nuevo.");
    }
  };

  const handleRemoveCampistas = async () => {
    try {
        console.log("Campista IDs seleccionados para eliminar:", selectedCampistaIds);
      await updateGroupCampista(selectedCampistaIds, null); // Actualizar los campistas seleccionados con grupo_id=null
      
      toast.success("Campistas eliminados del grupo con éxito");
      fetchCampistasByGrupoId(grupo.id); // Refrescar la lista de campistas
      setSelectedCampistaIds([]); // Limpiar la lista de IDs seleccionados
    } catch (error) {
      toast.error("Error al eliminar los campistas del grupo");
    }
  };

  const handleResetCampistas = () => {
    setTempCampistas(campistas);
    setSelectedCampistaIds([]); // Limpiar la lista de IDs seleccionados
  };

  const handleSelectionModelChange = (newSelection) => {
    setSelectedCampistaIds(newSelection);
  };

  const { columns, rows } = CampistaTableData(tempCampistas); // Obtener los datos de la tabla

  return (
    <CustomModal open={open} onClose={onClose} title={grupo ? "Editar Grupo" : "Agregar Grupo"} onSave={handleSubmit}>
      <SoftBox mb={2}>
        <SoftTypography component="label" variant="caption" fontWeight="bold">
          Nombre del grupo
        </SoftTypography>
        <SoftInput
          type="text"
          placeholder="Nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
        />
      </SoftBox>
      <SoftBox mb={2}>
        <SoftTypography component="label" variant="caption" fontWeight="bold">
          Descripción
        </SoftTypography>
        <SoftInput
          type="text"
          placeholder="Descripción"
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          required
        />
      </SoftBox>
      {grupo && (
        <SoftBox mt={3}>
          <SoftTypography variant="h6" fontWeight="medium">
            Campistas del Grupo
          </SoftTypography>
          <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <SoftButton variant="gradient" color="green" onClick={handleRemoveCampistas} disabled={updateLoading}>
              Quitar
            </SoftButton>
            <IconButton color="black" onClick={handleResetCampistas}><RefreshIcon /></IconButton>

          </SoftBox>
          {loading ? (
            <SoftTypography variant="caption" color="secondary">
              Cargando campistas...
            </SoftTypography>
          ) : error ? (
            <SoftTypography variant="caption" color="error">
              Error al cargar los campistas
            </SoftTypography>
          ) : (
            <CustomDataGrid
              rows={rows}
              columns={columns}
              disableSelectionOnClick
              autoHeight
              checkboxSelection
              onSelectionModelChange={handleSelectionModelChange}
            />
          )}
        </SoftBox>
      )}
      <ToastContainer />
    </CustomModal>
  );
};

GrupoModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  grupo: PropTypes.object, // Añadir prop para el grupo seleccionado
  onUpdate: PropTypes.func.isRequired // Añadir prop para la función de actualización
};

export default GrupoModal;
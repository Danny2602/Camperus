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
import { useFetchTrabajadoresAutocomplete } from "hooks/trabajadores/useTrabajadoresAutocomplete";
import CustomAutocomplete from "components/Autocomplete";

const GrupoModal = ({ open, onClose, onSave, grupo, onUpdate }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    trabajador_id: null
  });

  const {
    trabajadores,
    loading: trabajadorLoad,
    error: trabajadorError,
    loadMore: loadMoreTrabajadores,
    setFilterAndReset: setFilterAndResetTrabajadores
  } = useFetchTrabajadoresAutocomplete();

  const [tempCampistas, setTempCampistas] = useState([]);
  const [selectedCampistaIds, setSelectedCampistaIds] = useState([]);

  const { campistas, loading, error, fetchCampistasByGrupoId } = useFetchCampistasGrupo(
    grupo ? grupo.id : null
  );

  const {
    updateGroupCampista,
    loading: updateLoading,
    error: updateError,
    success
  } = useUpdateGroupCampista();

  useEffect(() => {
    if (grupo) {
      const trabajador = trabajadores.find((t) => t.id === grupo.trabajador_id) || null;
      setFormData({
        nombre: grupo.nombre,
        descripcion: grupo.descripcion,
        trabajador_id: trabajador
      });
      fetchCampistasByGrupoId(grupo.id); // Obtener los campistas del grupo seleccionado
    } else {
      setFormData({
        nombre: "",
        descripcion: "",
        trabajador_id: null
      });
    }
  }, [grupo, fetchCampistasByGrupoId]);

  useEffect(() => {
    setTempCampistas(campistas);
  }, [campistas]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleTrabajadorChange = (event, newValue) => {
    setFormData({
      ...formData,
      trabajador_id: newValue
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.nombre || !formData.descripcion) {
        toast.error("Todos los campos son obligatorios.");
        return;
      }

      if (grupo) {
        // Actualizar grupo existente
        await onUpdate(grupo.id, {
          ...formData,
          trabajador_id: formData.trabajador_id ? formData.trabajador_id.id : null
        });
        fetchCampistasByGrupoId(grupo.id);
      } else {
        // Crear grupo nuevo
        await onSave({
          ...formData,
          trabajador_id: formData.trabajador_id ? formData.trabajador_id.id : null
        });
      }

      setFormData({ nombre: "", descripcion: "", trabajador_id: null });
      onClose();
    } catch (error) {
      toast.error("Error al guardar el grupo. Intenta de nuevo.");
    }
  };

  const handleRemoveCampistas = async () => {
    try {
      await updateGroupCampista(selectedCampistaIds, null);
      fetchCampistasByGrupoId(grupo.id);
      setSelectedCampistaIds([]);
      toast.success("Campista(s) quitado(s) del grupo con éxito");
    } catch (error) {
      toast.error("Error al eliminar los campistas del grupo");
    }
  };

  const handleResetCampistas = () => {
    setTempCampistas(campistas);
    setSelectedCampistaIds([]);
  };

  const handleSelectionModelChange = (newSelection) => {
    setSelectedCampistaIds(newSelection);
  };

  const { columns, rows } = CampistaTableData(tempCampistas);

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
          <SoftBox mb={2}>
            <SoftTypography component="label" variant="caption" fontWeight="bold">
              Trabajador
            </SoftTypography>
            <CustomAutocomplete
              options={trabajadores}
              value={formData.trabajador_id}
              onChange={handleTrabajadorChange}
              getOptionLabel={(option) => option.email}
              placeholder="Selecciona un trabajador"
              disabled={trabajadorLoad}
              loading={trabajadorLoad}
              onLoadMore={loadMoreTrabajadores}
              onInputChange={(event, newInputValue) => setFilterAndResetTrabajadores(newInputValue)}
            />
            {!formData.trabajador_id && (
              <SoftTypography variant="caption" color="error">
                No tiene ningún trabajador asignado
              </SoftTypography>
            )}
          </SoftBox>

          <SoftTypography variant="h6" fontWeight="medium">
            Campistas del Grupo
          </SoftTypography>
          <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <SoftButton variant="gradient" color="green" onClick={handleRemoveCampistas} disabled={updateLoading}>
              Quitar
            </SoftButton>
            <IconButton color="black" onClick={handleResetCampistas}>
              <RefreshIcon />
            </IconButton>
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
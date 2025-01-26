import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Card from "@mui/material/Card";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { CustomDataGrid } from "components/datagrid";
import { useFetchGrupos } from "hooks/grupos/useGrupos";
import GruposTableData from "layouts/grupos/data/gruposTableData";
import SoftInput from "components/SoftInput";
import GrupoModal from "layouts/modals/Grupos";
import SoftButton from "components/SoftButton";
import { useInsertGrupo } from "hooks/grupos/useInserGrupo";
import { useDeleteGrupo } from "hooks/grupos/useDeleteGrupo";
import { useUpdateGrupo } from "hooks/grupos/useUpdateGrupo";
import { toast, ToastContainer } from "react-toastify"; // Ensure only toast is imported
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/material/IconButton";
import useDeleteConfirmation from "hooks/useDeleteConfirmation";

function GrupoTable({ onEnableCheckboxes, setGrupoId, setFilterByNull, setSelectedGrupoId, setSelectedGrupoNombre }) {
  const { grupos, loading, error, fetchGrupos } = useFetchGrupos();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGrupo, setSelectedGrupo] = useState(null); // Estado para el grupo seleccionado
  const { insertNewGrupo, loading: insertLoading, error: insertError } = useInsertGrupo();
  const { deleteExistingGrupo, loading: deleteLoading, error: deleteError } = useDeleteGrupo();
  const { updateExistingGrupo, loading: updateLoading, error: updateError } = useUpdateGrupo();
  const { showDeleteToast } = useDeleteConfirmation();

  useEffect(() => {
    if (!isModalOpen) {
      fetchGrupos(); // Refresca la lista de grupos cuando el modal se cierra
    }
  }, [isModalOpen, fetchGrupos]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleAddButtonClick = (grupoId) => {
    setGrupoId(grupoId); // Pasa la ID del grupo
    onEnableCheckboxes();
    setFilterByNull(true); // Filtrar por grupo_id null
  };

  const handleSaveGrupo = async (formData) => {
    try {
      await insertNewGrupo(formData.nombre, formData.descripcion);
      toast.success("Grupo creado con éxito");
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Error al crear el grupo");
    }
  };

  const handleUpdateGrupo = async (id, formData) => {
    try {
      await updateExistingGrupo(id, formData);
      toast.success("Grupo actualizado con éxito");
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Error al actualizar el grupo");
    }
  };

  const handleDeleteButtonClick = (grupo) => {
    if (!grupo || !grupo.id || !grupo.nombre) {
      toast.error("Datos del grupo no válidos");
      return;
    }

    showDeleteToast(grupo.id, async (id) => {
      try {
        await deleteExistingGrupo(id);
        toast.success("Grupo eliminado con éxito");
        fetchGrupos(); 
      } catch (error) {
        if (error.response && error.response.status === 400) {
          toast.error("El grupo tiene campistas asignados, no se puede eliminar.");
        } else {
          toast.error("Error al eliminar el grupo");
        }
        fetchGrupos();
      }
    }, `¿Deseas eliminar el grupo "${grupo.nombre}"?`);
  };

  const handleEditButtonClick = (grupo) => {
    setSelectedGrupo(grupo); // Establece el grupo seleccionado
    setIsModalOpen(true); // Abre el modal
  };

  const handleRowClick = (params) => {
    setSelectedGrupoId(params.id); // Establece el ID del grupo seleccionado
    setSelectedGrupoNombre(params.row.nombre); // Establece el nombre del grupo seleccionado
  };

  const handleNombreClick = (id, nombre) => {
    setSelectedGrupoId(id); // Establece el ID del grupo seleccionado
    setSelectedGrupoNombre(nombre); // Establece el nombre del grupo seleccionado
  };

  const filteredGrupos = grupos.filter((grupo) =>
    grupo.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const { columns, rows } = GruposTableData(filteredGrupos, handleAddButtonClick, handleDeleteButtonClick, handleEditButtonClick, handleNombreClick);

  const handleRefreshGrupo = () => {
    fetchGrupos(); // Llama a la función para volver a obtener los datos
  };

  return (
    <Card sx={{ height: "100%" }}>
      <ToastContainer autoClose={3000} /> {/* Configura el auto-cierre a 3 segundos */}
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={1.5} sx={{ backgroundColor: '#255632' }}>
        <SoftTypography variant="h4" fontWeight="bold" gutterBottom color="white">Grupos</SoftTypography>
        <SoftBox display="flex" alignItems="center">
          <IconButton color="white" onClick={handleRefreshGrupo}>
            <RefreshIcon />
          </IconButton>
          <SoftButton color="green" onClick={() => { setSelectedGrupo(null); setIsModalOpen(true); }}>
            Añadir
          </SoftButton>
        </SoftBox>
      </SoftBox>
      <SoftBox pt={3} pb={2} px={2}>
        <SoftInput
          placeholder="Buscar por nombre"
          variant="outlined"
          fullWidth
          margin="normal"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <br></br>
        <SoftBox sx={{ overflowX: 'auto' }}>
          <CustomDataGrid 
            rows={rows} 
            columns={columns} 
            disableSelectionOnClick
            autoHeight
            onRowClick={handleRowClick} // Manejar el clic en la fila
          />
        </SoftBox>
      </SoftBox>
      <GrupoModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveGrupo} 
        onUpdate={handleUpdateGrupo} // Pasa la función de actualización al modal
        grupo={selectedGrupo} // Pasa el grupo seleccionado al modal
      />
    </Card>
  );
}

GrupoTable.propTypes = {
  onEnableCheckboxes: PropTypes.func.isRequired,
  setGrupoId: PropTypes.func.isRequired,
  setFilterByNull: PropTypes.func.isRequired,
  setSelectedGrupoId: PropTypes.func.isRequired,
  setSelectedGrupoNombre: PropTypes.func.isRequired,
};

export default GrupoTable;
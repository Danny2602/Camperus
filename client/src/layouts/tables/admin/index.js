import React, { useState, useEffect } from "react";
import Card from "@mui/material/Card";
import { DataGrid } from "@mui/x-data-grid";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Table from "components/Tables/Table";

import SoftButton from "components/SoftButton";
import FormDialog from "layouts/modals/Campista";
import PadreModal from "layouts/modals/Padre";
import { getCampistas, updateCampista, postCampista, deleteCampista } from "api/campista/campistaApi";
import { getPadres, updatePadre, deletePadre } from "api/padre/padreApi";
import { signUp_service } from "api/authentication/singUp";
import campistaTableData from "layouts/tables/admin/data/campistasTableData";
import padresTableData from "layouts/tables/admin/data/padresTableData";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { colors } from "@mui/material";

function TablesAdmin() {

  const { columns: prCols, rows: prRows } = padresTableData;


  // Estados
  const [openDialog, setOpenDialog] = useState(false);
  const [rowsData, setRowsData] = useState([]); // Cambié a un array vacío
  const [columnsData, setColumnsData] = useState([]);
  const [campistas, setCampistas] = useState([]); // Estado para los campistas
  const [selectedCampista, setSelectedCampista] = useState(null); // Estado para el campista seleccionado
  //estados Padres


  const [rowsDataPadre, setRowsDataPadre] = useState([]); // Cambié a un array vacío
  const [columnsDataPadre, setColumnsDataPadre] = useState([]);
  const [padres, setPadres] = useState([]); // Estado para los campistas
  const [openDialogPadre, setOpenDialogPadre] = useState(false); // Estado para el modal del padre
  const [selectedPadre, setSelectedPadre] = useState(null); // Estado para el padre seleccionado

  //datos del Padre
  const fetchPadres = async () => {
    try {
      const padres = await getPadres(); // Llama a tu API para obtener los datos
      setPadres(padres); // Guarda los campistas en el estado
      const tableData = padresTableData(padres, handleEditPadre, handleDeletePadre); // Genera los datos de la tabla // Genera los datos de la tabla
      setColumnsDataPadre(tableData.columns); // Establece las columnas en el estado
      setRowsDataPadre(tableData.rows); // Establece las filas en el estado
    } catch (error) {
      toast.error("Error al obtener los padres");
    }
  };
  //datos del campista
  const fetchCampistas = async () => {
    try {
      const campistas = await getCampistas(); // Llama a tu API para obtener los datos
      setCampistas(campistas); // Guarda los campistas en el estado

      const tableData = campistaTableData(campistas, handleEditCampista, handleDeleteCampista); // Genera los datos de la tabla // Genera los datos de la tabla

      setColumnsData(tableData.columns); // Establece las columnas en el estado
      setRowsData(tableData.rows); // Establece las filas en el estado

    } catch (error) {
      toast.error("Error al obtener los campistas");
    }
  };
  // Columnas para DataGrid
  const campistasColumns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "nombre", headerName: "Nombre", width: 200 },
    { field: "edad", headerName: "Edad", width: 100 },
    { field: "estado", headerName: "Estado", width: 100 },
    {
      field: "accion", headerName: "Acción", width: 150, renderCell: (params) => (
        <>
          <SoftButton color="info" onClick={() => handleEditCampista(params.row)}>
            Editar
          </SoftButton>
          <SoftButton color="error" onClick={() => handleDeleteCampista(params.row.id)}>
            Eliminar
          </SoftButton>
        </>
      )
    },
  ];

  const padresColumns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "nombre", headerName: "Nombre", width: 200 },
    { field: "telefono", headerName: "Teléfono", width: 150 },
    {
      field: "accion", headerName: "Acción", width: 150, renderCell: (params) => (
        <>
          <SoftButton color="info" onClick={() => handleEditPadre(params.row)}>
            Editar
          </SoftButton>
          <SoftButton color="error" onClick={() => handleDeletePadre(params.row.id)}>
            Eliminar
          </SoftButton>
        </>
      )
    },
  ];


  const handleDeletePadre = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este Padre?")) {
      try {
        await deletePadre(id); // Llama a la API para eliminar el campista
        // Actualiza la tabla eliminando el campista de rowsData
        setRowsDataPadre((prevRows) => prevRows.filter(row => row.action.props.padre.id !== id));
        toast.success("Padre eliminado exitosamente!"); // Muestra un mensaje de éxito
      } catch (error) {
        toast.error("Error al eliminar el Padre. Intenta de nuevo."); // Muestra un mensaje de error
      }
    }
  };

  const handleDeleteCampista = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este campista?")) {
      try {
        await deleteCampista(id); // Llama a la API para eliminar el campista
        // Actualiza la tabla eliminando el campista de rowsData
        setRowsData((prevRows) => prevRows.filter(row => row.action.props.campista.id !== id));
        toast.success("Campista eliminado exitosamente!"); // Muestra un mensaje de éxito
      } catch (error) {
        toast.error("Error al eliminar el campista. Intenta de nuevo."); // Muestra un mensaje de error
      }
    }
  };

  const handleEditCampista = (campista) => {
    setSelectedCampista(campista); // Establece el campista seleccionado
    setOpenDialog(true); // Abre el modal
  };

  const handleEditPadre = (padre) => {

    setSelectedPadre(padre);
    setOpenDialogPadre(true); // Abre el modal
  };

  useEffect(() => {
    fetchPadres();
    fetchCampistas();
  }, []); // Se ejecuta solo una vez al montar

  // Funciones para modal campista
  const handleOpenDialog = () => setOpenDialog(true);
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCampista(null); // Limpia el campista seleccionado al cerrar el modal
  };

  //funcion modal para el padre
  const handleOpenDialogPadre = () => setOpenDialogPadre(true);
  const handleCloseDialogPadre = () => {
    setOpenDialogPadre(false);
    setSelectedPadre(null); // Limpia el padre seleccionado al cerrar el modal
  };
  //padre
  const handleSavePadre = async (newPadre) => {
    if (selectedPadre) {
      // Lógica para actualizar el padre existente
      try {

        const updatedPadre = await updatePadre(selectedPadre.id, newPadre); // Llama a la API para actualizar
        const updatedRows = rowsDataPadre.map(row =>
          row.nombre.props.name === selectedPadre.nombre ? updatedPadre : row
        );
        setRowsDataPadre(updatedRows);
        toast.success("Padre actualizado exitosamente!");
      } catch (error) {
        toast.error("Error al actualizar el padre. Intenta de nuevo.");
      }
    } else {
      // Lógica para agregar un nuevo padre
      try {
        const newPadreResponse = await signUp_service(newPadre); // Llama a la API para agregar
        setRowsDataPadre([...rowsDataPadre, newPadreResponse]); // Agrega al estado
        toast.success("Padre agregado exitosamente!");
      } catch (error) {
        toast.error("Error al agregar el padre. Intenta de nuevo.");
      }
    }
    setOpenDialogPadre(false);
    fetchPadres();  // Cierra el modal
  };

  //campista
  const handleSaveCampista = async (newCampista) => {
    console.log(newCampista)
    if (selectedCampista) {
      // Lógica para actualizar el campista existente
      try {
        const updatedCampista = await updateCampista(selectedCampista.id, newCampista); // Llama a la API para actualizar
        console.log(selectedCampista.id);
        const updatedRows = rowsData.map(row =>
          row.nombre.props.name === selectedCampista.nombre ? updatedCampista : row
        );
        setRowsData(updatedRows);
        toast.success("Campista actualizado exitosamente!");
      } catch (error) {
        toast.error("Error al actualizar el campista. Intenta de nuevo.");
      }
    } else {
      // Lógica para agregar un nuevo campista
      try {
        const newCampistaResponse = await postCampista(newCampista); // Llama a la API para agregar
        setRowsData([...rowsData, newCampistaResponse]); // Asegúrate de que newCampistaResponse contenga los datos correctos

        toast.success("Campista agregado exitosamente!");
      } catch (error) {
        toast.error("Error al agregar el campista. Intenta de nuevo.");
      }
    }
    setOpenDialog(false);
    fetchCampistas();  // Cierra el modal
  };
  return (
    <DashboardLayout>
      <DashboardNavbar />
      {/* Tabla de Proyectos */}
      <Card>
        <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={3} sx={{ backgroundColor: '#C3ED09' }}>
          <SoftTypography variant="h6" color='white'>Tabla de Padres</SoftTypography>
          <SoftButton color="green" onClick={handleOpenDialogPadre}>
            Añadir
          </SoftButton>
        </SoftBox>
        <SoftBox
          sx={{
            "& .MuiTableRow-root:not(:last-child)": {
              "& td": {
                borderBottom: ({ borders: { borderWidth, borderColor } }) =>
                  `${borderWidth[1]} solid ${borderColor}`,
              },
            },
          }}
        >
          <Table columns={columnsDataPadre} rows={rowsDataPadre} />

        </SoftBox>

      </Card>
      <SoftBox py={3}>
        {/* Tabla de Hijos Inscritos */}
        <SoftBox mb={3}>
          <Card>
            <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={3} sx={{ backgroundColor: '#255632' }}>
              <SoftTypography variant="h6" color='white'>
                Hijos Inscritos  ({rowsData ? rowsData.length : 0})
              </SoftTypography>
              <SoftButton color="green" onClick={handleOpenDialog}>
                Añadir
              </SoftButton>
            </SoftBox>
            <SoftBox
              sx={{
                "& .MuiTableRow-root:not(:last-child)": {
                  "& td": {
                    borderBottom: ({ borders: { borderWidth, borderColor } }) =>
                      `${borderWidth[1]} solid ${borderColor}`,
                  },
                },
              }}
            >
              <Table columns={columnsData} rows={rowsData} />
              <DataGrid
                rows={rowsData}
                columns={columnsData}
                pageSize={5}
                rowsPerPageOptions={[5, 10, 15]}
                autoHeight
              />
            </SoftBox>
          </Card>
        </SoftBox>


      </SoftBox>
      <FormDialog
        open={openDialog}
        onClose={handleCloseDialog}
        onSave={handleSaveCampista}
        campistaData={selectedCampista} // Pasa los datos del campista si es necesario
        isAdmin={true}

      />
      <PadreModal
        open={openDialogPadre}
        onClose={handleCloseDialogPadre}
        onSave={handleSavePadre}
        padreData={selectedPadre} // Cambia a datos específicos del padre si es necesario
        isAdmin={true}
      />
      <ToastContainer />
      <Footer />
    </DashboardLayout>
  );
}

export default TablesAdmin;

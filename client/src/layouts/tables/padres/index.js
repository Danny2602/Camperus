import React, { useState, useEffect } from "react";
import Card from "@mui/material/Card";

import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import Table from "components/Tables/Table";

import SoftButton from "components/SoftButton";
import FormDialog from "layouts/modals/Campista";
import { getCampistas } from "api/campista/campistaApi";
import campistaTableData from "layouts/tables/padres/data/campistasTableData";
import projectsTableData from "layouts/tables/data/projectsTableData";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { colors } from "@mui/material";

function TablesPadres() {
  const { columns, rows } = campistaTableData;
  const { columns: prCols, rows: prRows } = projectsTableData;


  // Estados
  const [openDialog, setOpenDialog] = useState(false);
  const [rowsData, setRowsData] = useState([]); // Cambié a un array vacío
  const [columnsData, setColumnsData] = useState([]);
  const fetchCampistas = async () => {
    try {
      const campistas = await getCampistas(); // Llama a tu API para obtener los datos

      const tableData = campistaTableData(campistas); // Genera los datos de la tabla

      setColumnsData(tableData.columns); // Establece las columnas en el estado
      setRowsData(tableData.rows); // Establece las filas en el estado
      console.log(setRowsData(tableData.rows));
    } catch (error) {
      toast.error("Error al obtener los campistas");
    }
  };


  // Efecto para cargar los campistas al montar el componente
  useEffect(() => {
    fetchCampistas();
  }, []); // El array vacío asegura que se ejecute solo una vez al montar


  // Funciones
  const handleOpenDialog = () => setOpenDialog(true);
  const handleCloseDialog = () => setOpenDialog(false);

  const handleSaveCampista = (newCampista) => {
    setRowsData([...rowsData, newCampista]);

    toast.success("Campista agregado exitosamente!");
    setOpenDialog(false); // Cierra el modal
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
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
            </SoftBox>
          </Card>
        </SoftBox>

        {/* Tabla de Proyectos */}
        <Card>
          <SoftBox display="flex" justifyContent="space-between" alignItems="center" p={3}>
            <SoftTypography variant="h6">Projects table</SoftTypography>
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
            <Table columns={prCols} rows={prRows} />

          </SoftBox>

        </Card>
      </SoftBox>
      <FormDialog open={openDialog} onClose={handleCloseDialog} onSave={handleSaveCampista} />
      <ToastContainer />
      <Footer />
    </DashboardLayout>
  );
}

export default TablesPadres;

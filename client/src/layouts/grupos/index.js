import React, { useState } from "react";
import Grid from "@mui/material/Grid";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";

// Soft UI Dashboard React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import curved1 from "assets/images/curved-images/curved0.jpg";

import GrupoTable from "layouts/grupos/components/GrupoTable";
import CampistaTable from "layouts/grupos/components/CampistaTable";
import ActividadTable from "layouts/grupos/components/ActividadTable";
import { useFetchCampistasGrupo } from "hooks/campistas/useCampista";
import Header from "components/header/index";
function Grupos() {
  const [enableCheckboxes, setEnableCheckboxes] = useState(false);
  const [grupoId, setGrupoId] = useState(null);
  const [filterByNull, setFilterByNull] = useState(false);
  const [selectedCampistas, setSelectedCampistas] = useState([]);
  const [selectedGrupoId, setSelectedGrupoId] = useState(null); // Estado para el ID del grupo seleccionado
  const { fetchCampistasByGrupoId } = useFetchCampistasGrupo(grupoId);

  const handleEnableCheckboxes = () => {
    setEnableCheckboxes(true);
  };

  return (
    <DashboardLayout>
    <Header
        image={curved1} // Pasar la URL de la imagen
        title="GRUPOS CAMPERPLUS" // Pasar el título personalizado
        subtitle="GRUPOS, ACTIVIDADES & CAMPISTAS" // Pasar el subtítulo personalizado
      />
      <DashboardNavbar />
      
      <SoftBox mt={8}>
        <SoftBox mb={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} lg={6}>
              <GrupoTable 
                onEnableCheckboxes={handleEnableCheckboxes} 
                setGrupoId={setGrupoId} 
                setFilterByNull={setFilterByNull} 
                fetchCampistasByGrupoId={fetchCampistasByGrupoId} 
                setSelectedCampistas={setSelectedCampistas} 
                setSelectedGrupoId={setSelectedGrupoId} // Pasa la función para establecer el ID del grupo seleccionado
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <CampistaTable 
                enableCheckboxes={enableCheckboxes} 
                setEnableCheckboxes={setEnableCheckboxes} 
                grupoId={grupoId} 
                filterByNull={filterByNull} 
                selectedCampistas={selectedCampistas} 
                setSelectedCampistas={setSelectedCampistas} 
              />
            </Grid>
          </Grid>
        </SoftBox>
        <SoftBox my={3}>
          <ActividadTable grupoId={selectedGrupoId} /> {/* Pasa el ID del grupo seleccionado */}
        </SoftBox>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Grupos;
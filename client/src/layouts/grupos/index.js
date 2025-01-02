import React, { useState } from "react";
import Grid from "@mui/material/Grid";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";

// Soft UI Dashboard React components
import MasterCard from "examples/Cards/MasterCard";
import DefaultInfoCard from "examples/Cards/InfoCards/DefaultInfoCard";

// Soft UI Dashboard React examples
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "components/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// Billing page components
import PaymentMethod from "layouts/grupos/components/PaymentMethod";

import GrupoTable from "layouts/grupos/components/GrupoTable";
import CampistaTable from "layouts/grupos/components/CampistaTable";
import { useFetchCampistasGrupo } from "hooks/campistas/useCampista";

function Grupos() {
  const [enableCheckboxes, setEnableCheckboxes] = useState(false);
  const [grupoId, setGrupoId] = useState(null);
  const [filterByNull, setFilterByNull] = useState(false);
  const [selectedCampistas, setSelectedCampistas] = useState([]);
  const { fetchCampistasByGrupoId } = useFetchCampistasGrupo(grupoId);

  const handleEnableCheckboxes = () => {
    setEnableCheckboxes(true);
  };

  return (
    <DashboardLayout>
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
        </SoftBox>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Grupos;
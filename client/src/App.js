import { useState, useEffect, useMemo } from "react";
import React from "react";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

// react-router components
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

// @mui material components
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Icon from "@mui/material/Icon";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";

// Soft UI Dashboard React examples
import Sidenav from "examples/Sidenav";
import Configurator from "examples/Configurator";

// Soft UI Dashboard React themes
import theme from "assets/theme";
import themeRTL from "assets/theme/theme-rtl";

// RTL plugins
import rtlPlugin from "stylis-plugin-rtl";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";

// Rutas
import { parentRoutes, adminRoutes,trabajadorRoutes, commonRoutes } from "./routes"; // Asegúrate de que la ruta sea correcta

// Soft UI Dashboard React contexts
import { useSoftUIController, setMiniSidenav, setOpenConfigurator } from "context";

// Images
import brand from "assets/images/logos/logo5.png";

import Disable from "components/DisableTools/disable";


export default function App() {
  const [controller, dispatch] = useSoftUIController();
  const { miniSidenav, direction, layout, openConfigurator, sidenavColor } = controller;
  const [onMouseEnter, setOnMouseEnter] = useState(false);
  const [rtlCache, setRtlCache] = useState(null);
  const { pathname } = useLocation();
  // Leer el tipo de usuario desde localStorage
  const userType = localStorage.getItem('user_type');

  // Cache for the rtl
  useMemo(() => {
    const cacheRtl = createCache({
      key: "rtl",
      stylisPlugins: [rtlPlugin],
    });

    setRtlCache(cacheRtl);
  }, []);

  // Open sidenav when mouse enter on mini sidenav
  const handleOnMouseEnter = () => {
    if (miniSidenav && !onMouseEnter) {
      setMiniSidenav(dispatch, false);
      setOnMouseEnter(true);
    }
  };

  // Close sidenav when mouse leave mini sidenav
  const handleOnMouseLeave = () => {
    if (onMouseEnter) {
      setMiniSidenav(dispatch, true);
      setOnMouseEnter(false);
    }
  };

  // Change the openConfigurator state
  const handleConfiguratorOpen = () => setOpenConfigurator(dispatch, !openConfigurator);

  // Setting the dir attribute for the body element
  useEffect(() => {
    document.body.setAttribute("dir", direction);
  }, [direction]);

  // Setting page scroll to 0 when changing the route
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
  }, [pathname]);
  //maneja las rutas
  // Configurar las rutas según el tipo de usuario
  const getRoutes = () => {
    if (userType === "administrador") {
      return adminRoutes.map((route) => (
        <Route key={route.key} path={route.route} element={route.component} />
      ));
    } else if (userType === "padre") {
      return parentRoutes.map((route) => (
        <Route key={route.key} path={route.route} element={route.component} />
      ));
    }else if (userType === "trabajador") {
      return trabajadorRoutes.map((route) => (
        <Route key={route.key} path={route.route} element={route.component} />
      ));
    } else {
      return <Route path="*" element={<Navigate to="/authentication/sign-in" />} />;
    }
  };
  //dahsboard
  const configsButton = (
    <SoftBox
      display="flex"
      justifyContent="center"
      alignItems="center"
      width="3.5rem"
      height="3.5rem"
      bgColor="white"
      shadow="sm"
      borderRadius="50%"
      position="fixed"
      right="2rem"
      bottom="2rem"
      zIndex={99}
      color="dark"
      sx={{ cursor: "pointer" }}
      onClick={handleConfiguratorOpen}
    >
      <Icon fontSize="default" color="inherit">
        settings
      </Icon>
    </SoftBox>
  );

  return direction === "rtl" ? (

    <CacheProvider value={rtlCache}>
      <ThemeProvider theme={themeRTL}>
        <CssBaseline />
        <Disable />
        {layout === "dashboard" && (
          <>
            <Sidenav
              color={sidenavColor}
              brand={brand}
              brandName="Camperus"
              routes={
                userType === "administrador"
                ? adminRoutes
                : userType === "padre"
                ? parentRoutes
                : trabajadorRoutes
              }
              onMouseEnter={handleOnMouseEnter}
              onMouseLeave={handleOnMouseLeave}
            />
            {/* <Configurator />
            {configsButton} */}
          </>
        )}
        {layout === "vr" && <Configurator />}
        <Routes>
          {commonRoutes.map((route) => (
            <Route key={route.key} path={route.route} element={route.component} />
          ))}
          {getRoutes()}

          {/*cambio de ruta de inicio*/}
          <Route path="*" element={<Navigate to="/authentication/sign-in" />} />
        </Routes>
        {/* Add ToastContainer here */}
        
      </ThemeProvider>
    </CacheProvider>
  ) : (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Disable />
      {layout === "dashboard" && (
        <>
          <Sidenav
            color='green'
            brand={brand}
            brandName="Camperus"
            routes={
                userType === "administrador"
                ? adminRoutes
                : userType === "padre"
                ? parentRoutes
                : trabajadorRoutes
              }
            onMouseEnter={handleOnMouseEnter}
            onMouseLeave={handleOnMouseLeave}
          />
          {/* <Configurator />
          {configsButton} */}
        </>
      )}
      {layout === "vr" && <Configurator />}
      <Routes>
        {commonRoutes.map((route) => (
          <Route key={route.key} path={route.route} element={route.component} />
        ))}
        {getRoutes()}
        <Route path="*" element={<Navigate to="/authentication/sign-in" />} />
      </Routes>
      {/* Add ToastContainer here */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </ThemeProvider>
  );
}

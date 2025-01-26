
import { Navigate } from "react-router-dom";

//importar el dahsboard del padre
import ParentDashboard from "layouts/parentDashboard";
import AdminDashboard from "layouts/adminDashboard";
import TrabajadorDashboard from "layouts/trabajadorDashboard";
import Trabajador from "layouts/trabajador";
import TablesAdmin from "layouts/tables/admin";
import TablesPadres from "layouts/tables/padres";
import CampistaOverView from "layouts/CampistaOverView";
import GrupoOverView from "layouts/GrupoOverView";
import Notificar from "layouts/messages"
import NotificacionesPadre from "layouts/messagesPadre";
import NotificacionesAdmin from "layouts/messagesAdmin";
import Grupos from "layouts/grupos";
import Reglas from "layouts/reglas";

// import Profile from "layouts/profile";
import SignIn from "layouts/authentication/sign-in";
import SignUp from "layouts/authentication/sign-up";

// Soft UI Dashboard React icons
import Shop from "examples/Icons/Shop";
import Office from "examples/Icons/Office";
import Settings from "examples/Icons/Settings";
import Document from "examples/Icons/Document";
import SpaceShip from "examples/Icons/SpaceShip";
import CustomerSupport from "examples/Icons/CustomerSupport";
import CreditCard from "examples/Icons/CreditCard";
import Cube from "examples/Icons/Cube";
import { colors } from "@mui/material";
import ProfilePadres from "layouts/profilePadres";
import ProfileTrabajadores from "layouts/profileTrabajadores";
// Rutas para el panel de control de Padres
const parentRoutes = [
  {
    type: "collapse",
    name: "Padre",
    key: "parentDashboard",
    route: "/parentDashboard",

    icon: <Cube size="12px" />,
    component: <ParentDashboard />,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Incripciones",
    key: "tablesPadres",
    route: "/tablesPadres",
    icon: <Office size="12px" />,
    component: <TablesPadres />,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Notificaciones",
    key: "Notificaciones",
    route: "/Notificaciones",
    icon: <Document size="12px" />,
    component: <NotificacionesPadre/>,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Perfil",
    key: "perfil",
    route: "/perfil",
    icon: <Settings size="12px" />,
    component: <ProfilePadres />,
    noCollapse: true,
  },
  {
    route: "/campista-overview/:campistaId",
    component: <CampistaOverView />,
    noCollapse: true,
    hidden: true,
  },
  // Agrega más rutas específicas para padres aquí
];

// Rutas para el panel de control de Administradores
const adminRoutes = [
  {
    type: "collapse",
    name: "Admin",
    key: "adminDashboard",
    route: "/adminDashboard",
    icon: <Cube size="12px" />,
    component: <AdminDashboard />,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Campistas",
    key: "tablesAdmin",
    route: "/tablesAdmin",
    icon: <Office size="12px" />,
    component: <TablesAdmin />,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Grupos",
    key: "grupos",
    route: "/grupos",
    icon: <CreditCard size="12px" />,
    component: <Grupos />,
    noCollapse: true,
  },{
    type: "collapse",
    name: "Reglas",
    key: "reglas",
    route: "/reglas",
    icon: <CustomerSupport size="12px" />,
    component: <Reglas />,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Trabajadores",
    key: "Trabajadores",
    route: "/Trabajadores",
    icon: <CustomerSupport size="12px" />,
    component: <Trabajador />,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Notificaciones",
    key: "Notificaciones",
    route: "/Notificaciones",
    icon: <Document size="12px" />,
    component: <NotificacionesAdmin/>,
    noCollapse: true,
  },
  // Agrega más rutas específicas para administradores aquí
  // {
  //       type: "collapse",
  //       name: "Billing",
  //       key: "billing",
  //       route: "/billing",
  //       icon: <CreditCard size="12px" />,
  //       component: <Billing />,
  //       noCollapse: true,
  //     },
  
  
  // Agrega más rutas específicas para administradores aquí
];
const trabajadorRoutes = [
  {
    type: "collapse",
    name: "Trabajador",
    key: "trabajadorDashboard",
    route: "/trabajadorDashboard",
    icon: <Cube size="12px" />,
    component: <TrabajadorDashboard />,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Notificar",
    key: "Notificar",
    route: "/Notificar",
    icon: <Document size="12px" />,
    component: <Notificar/>,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Perfil",
    key: "perfil",
    route: "/perfil",
    icon: <Settings size="12px" />,
    component: <ProfileTrabajadores />,
    noCollapse: true,
  },
  {
    route: "/grupo-overview/:grupoId",
    component: <GrupoOverView />,
    noCollapse: true,
    hidden: true,
  },

];
// Rutas comunes
const commonRoutes = [
  {
    path: "/",
    element: <Navigate to="/authentication/sign-in" replace />,
    key: "redirect-sign-in",
    hidden: true,
  },
  {
    type: "collapse",
    name: "Sign In",
    key: "sign-in",
    route: "/authentication/sign-in",
    icon: <Document size="12px" />,
    component: <SignIn />,
    noCollapse: true,
  },
  {
    type: "collapse",
    name: "Sign Up",
    key: "sign-up",
    route: "/authentication/sign-up",
    icon: <SpaceShip size="12px" />,
    component: <SignUp />,
    noCollapse: true,
  },
  
];

export { parentRoutes, adminRoutes,trabajadorRoutes, commonRoutes };
// const routes = [
//   //ruta padre
//   {
//     type: "collapse",
//     name: "Padre",
//     key: "parentDashboard",
//     route: "/parentDashboard",
//     icon: <Cube size="12px" />,
//     component: <ParentDashboard />,
//     noCollapse: true,
//   },
//   // ruta admin dashboard

//   {
//     type: "collapse",
//     name: "Admin",
//     key: "adminDashboard",
//     route: "/adminDashboard",
//     icon: <Cube size="12px" />,
//     component: <AdminDashboard />,
//     noCollapse: true,
//   },

//   //dashboard normal
//   // {
//   //   type: "collapse",
//   //   name: "Dashboard",
//   //   key: "dashboard",
//   //   route: "/dashboard",
//   //   icon: <Shop size="12px" />,
//   //   component: <Dashboard />,
//   //   noCollapse: true,
//   // },
//   {
//     type: "collapse",
//     name: "Tables",
//     key: "tables",
//     route: "/tables",
//     icon: <Office size="12px" />,
//     component: <Tables />,
//     noCollapse: true,
//   },
//   {
//     type: "collapse",
//     name: "Billing",
//     key: "billing",
//     route: "/billing",
//     icon: <CreditCard size="12px" />,
//     component: <Billing />,
//     noCollapse: true,
//   },
//   {
//     type: "collapse",
//     name: "Virtual Reality",
//     key: "virtual-reality",
//     route: "/virtual-reality",
//     icon: <Cube size="12px" />,
//     component: <VirtualReality />,
//     noCollapse: true,
//   },
//   {
//     type: "collapse",
//     name: "RTL",
//     key: "rtl",
//     route: "/rtl",
//     icon: <Settings size="12px" />,
//     component: <RTL />,
//     noCollapse: true,
//   },
//   { type: "title", title: "Account Pages", key: "account-pages" },
//   {
//     type: "collapse",
//     name: "Profile",
//     key: "profile",
//     route: "/profile",
//     icon: <CustomerSupport size="12px" />,
//     component: <Profile />,
//     noCollapse: true,
//   },
//   {
//     type: "collapse",
//     name: "Sign In",
//     key: "sign-in",
//     route: "/authentication/sign-in",
//     icon: <Document size="12px" />,
//     component: <SignIn />,
//     noCollapse: true,
//   },
//   {
//     type: "collapse",
//     name: "Sign Up",
//     key: "sign-up",
//     route: "/authentication/sign-up",
//     icon: <SpaceShip size="12px" />,
//     component: <SignUp />,
//     noCollapse: true,
//   },
// ];

// export default routes;

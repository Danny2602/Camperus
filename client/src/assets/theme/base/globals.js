/**
=========================================================
* Soft UI Dashboard React - v3.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-pro-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// Soft UI Dashboard React Base Styles
import colors from "assets/theme/base/colors";

const { info, dark } = colors;

const globals = {
  html: {
    scrollBehavior: "smooth",
    height: "100%",

  },
  body: {
    margin: 0,
    padding: 0,
    height: "100%", // Asegúrate de que el body ocupe el 100% de la altura
    display: 'flex',
    flexDirection: 'column', // Permite que los elementos se apilen verticalmente
  },
  "#root": {
    height: "100%", // Asegúrate de que el contenedor raíz ocupe el 100% de la altura
  },
  "*, *::before, *::after": {
    margin: 0,
    padding: 0,


  },
  "a, a:link, a:visited": {
    textDecoration: "none !important",
  },
  "a.link, .link, a.link:link, .link:link, a.link:visited, .link:visited": {
    color: `${dark.main} !important`,
    transition: "color 150ms ease-in !important",
  },
  "a.link:hover, .link:hover, a.link:focus, .link:focus": {
    color: `${info.main} !important`,
  },
};

export default globals;

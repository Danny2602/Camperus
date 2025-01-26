/**
=========================================================
* Soft UI Dashboard React - v4.0.1
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Link from "@mui/material/Link";

// Soft UI Dashboard React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

function Footer({ company }) {
  const { href, name } = company || {}; // Desestructurar con un valor por defecto

  return (
    <SoftBox
      width="100%"
      display="flex"
      flexDirection={{ xs: "column", lg: "row" }}
      justifyContent="space-between"
      alignItems="center"
      px={1.5}
    >
      <SoftTypography
        variant="button"
        fontWeight="regular"
      >
        &copy; {new Date().getFullYear()}, Desarrollado por 2s y {" "}
        <SoftTypography
          component="span"
          variant="button"
          fontWeight="regular"
        >
          Distribuido
        </SoftTypography>{" "}
        por{" "}
        <Link href={href} target="_blank">
          {name}
        </Link>
      </SoftTypography>
    </SoftBox>
  );
}

Footer.propTypes = {
  company: PropTypes.shape({
    href: PropTypes.string,
    name: PropTypes.string,
  }),
};

Footer.defaultProps = {
  company: {
    href: "#",
    name: "Camperu Plus",
  },
};

export default Footer;

import React from "react";
import PropTypes from "prop-types";
import { Dialog, DialogTitle, DialogContent, DialogActions, Divider } from "@mui/material";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";

const CustomModal = ({ open, onClose, title, children, onSave }) => {
    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <SoftBox py={3} title='center' sx={{ textAlign: 'center', backgroundColor: '#255632' }}>
                <SoftTypography variant="h6" color='white'>
                    {title}
                </SoftTypography>
            </SoftBox>
            <DialogContent style={{ width: '100%' }}>
                <SoftBox component="form" role="form" sx={{ width: '100%', maxWidth: '400vh', margin: '0 auto' }}>
                    {children}
                </SoftBox>
            </DialogContent>
            <DialogActions>
                <SoftButton onClick={onClose} color="secondary">Cancelar</SoftButton>
                <SoftButton onClick={onSave} color="green">Guardar</SoftButton>
            </DialogActions>
        </Dialog>
    );
};

// Validación de las props
CustomModal.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    title: PropTypes.string,
    children: PropTypes.node.isRequired, // Contenido dinámico
    onSave: PropTypes.func.isRequired,
};

CustomModal.defaultProps = {
    title: "Modal",
};

export default CustomModal;

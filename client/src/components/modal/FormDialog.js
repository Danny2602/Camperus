import React from "react";
import PropTypes from "prop-types";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import SoftBox from "components/SoftBox";

const CustomModal = ({ open, onClose, title, children, onSave }) => {
    return (
        <Dialog open={open} onClose={onClose} >
            <DialogTitle>{title}</DialogTitle>
            <DialogContent style={{ width: '60vh' }}>
                <SoftBox component="form" role="form" sx={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}>
                    {children}
                </SoftBox>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancelar</Button>
                <Button onClick={onSave}>Guardar</Button>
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

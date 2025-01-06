import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomModal from "components/modal/FormDialog";
import SoftSelect from "components/softSelect";

const ReglaModal = ({ open, onClose, onUpdate, regla }) => {
    const opcionesAsignado = [
        { value: "Trabajador", label: "Trabajador" },
        { value: "Campista", label: "Campista" },
    ];

    const [formData, setFormData] = useState({
        nombre: "",
        descripcion: "",
        asignado: ""
    });

    useEffect(() => {
        if (regla) {
            setFormData({
                nombre: regla.nombre,
                descripcion: regla.descripcion,
                asignado: regla.asignado
            });
        } else {
            setFormData({
                nombre: "",
                descripcion: "",
                asignado: ""
            });
        }
    }, [regla]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (!formData.nombre || !formData.descripcion || !formData.asignado) {
                toast.error("Todos los campos son obligatorios.");
                return;
            }

            await onUpdate(regla.id, formData);

            onClose();
        } catch (error) {
            console.error("Error al actualizar la regla:", error);
            toast.error("Error al actualizar la regla. Intenta de nuevo.");
        }
    };

    return (
        <CustomModal open={open} onClose={onClose} title="Actualizar Regla" onSave={handleSubmit}>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Nombre de la regla
                </SoftTypography>
                <SoftInput
                    type="text"
                    placeholder="Nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Descripción
                </SoftTypography>
                <SoftInput
                    type="text"
                    placeholder="Descripción"
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Asignado
                </SoftTypography>
                <SoftSelect
                    name="asignado"
                    value={formData.asignado}
                    onChange={handleChange}
                    options={opcionesAsignado}
                    placeholder="Selecciona una opción"
                    required
                />
            </SoftBox>
            <ToastContainer />
        </CustomModal>
    );
};

ReglaModal.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onUpdate: PropTypes.func.isRequired,
    regla: PropTypes.object // Propiedad opcional para la regla
};

ReglaModal.defaultProps = {
    regla: null // Valor por defecto para regla
};

export default ReglaModal;
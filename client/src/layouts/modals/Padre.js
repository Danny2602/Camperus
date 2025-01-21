import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomModal from "components/modal/FormDialog";

const PadreModal = ({ open, onClose, onSave, padreData }) => {
    const [formData, setFormData] = useState({
        nombre: "",
        apellido: "",
        tlf: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    useEffect(() => {
        if (padreData) {
            setFormData({
                nombre: padreData.nombre,
                apellido: padreData.apellido,
                tlf: padreData.tlf,
                email: padreData.email,
                password: "",
            });
        } else {
            setFormData({
                nombre: "",
                apellido: "",
                tlf: "",
                email: "",
                password: "",
            });
        }
    }, [padreData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Validación simple
            if (!formData.nombre || !formData.apellido || !formData.tlf || !formData.email) {
                toast.error("Todos los campos son obligatorios.");
                return;
            }

            // Validación del número de teléfono
            const phoneRegex = /^09\d{8}$/;
            if (!phoneRegex.test(formData.tlf)) {
                toast.error('El número de teléfono debe comenzar con "09" y contener exactamente 10 dígitos.');
                return;
            }

            await onSave(formData); // Enviar datos al padre
            setFormData({
                nombre: "",
                apellido: "",
                tlf: "",
                email: "",
                password: "",
            });
            onClose();
        } catch (error) {
            toast.error(error.error || "Error al agregar el padre. Intenta de nuevo.");
        }
    };

    return (
        <CustomModal open={open} onClose={onClose} title={padreData ? "Actualizar Padre" : "Agregar Padre"} onSave={handleSubmit}>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Nombre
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
                    Apellido
                </SoftTypography>
                <SoftInput
                    type="text"
                    placeholder="Apellido"
                    name="apellido"
                    value={formData.apellido}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Teléfono
                </SoftTypography>
                <SoftInput
                    type="text"
                    placeholder="Teléfono"
                    name="tlf"
                    value={formData.tlf}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Correo Electrónico
                </SoftTypography>
                <SoftInput
                    type="email"
                    placeholder="Correo Electrónico"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            {!padreData && (
                <SoftBox mb={2}>
                    <SoftTypography component="label" variant="caption" fontWeight="bold">
                        Contraseña
                    </SoftTypography>
                    <SoftInput
                        type="password"
                        placeholder="Contraseña"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </SoftBox>
            )}
            <ToastContainer />
        </CustomModal>
    );
};

PadreModal.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
    padreData: PropTypes.object
};

export default PadreModal;
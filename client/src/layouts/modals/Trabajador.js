import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomModal from "components/modal/FormDialog";

const TrabajadorModal = ({ open, onClose, onUpdate, trabajador }) => {
    
    const [formData, setFormData] = useState({
        nombre: "",
        telefono: "",
        cargo: "",
        email: ""
    });

    useEffect(() => {
        if (trabajador) {
            setFormData({
                nombre: trabajador.nombre,
                telefono: trabajador.telefono,
                cargo: trabajador.cargo,
                email: trabajador.email
            });
        } else {
            setFormData({
                nombre: "",
                telefono: "",
                cargo: "",
                email: ""
            });
        }
    }, [trabajador]);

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
            if (!formData.nombre || !formData.telefono || !formData.cargo || !formData.email) {
                toast.error("Todos los campos son obligatorios.");
                return;
            }

            const telefonoRegex = /^09\d{8}$/;
            if (!telefonoRegex.test(formData.telefono)) {
                toast.error("El número de teléfono debe tener al menos 10 dígitos y comenzar con 09.");
                return;
            }

            await onUpdate(trabajador.id, formData);

            onClose();
        } catch (error) {
            console.error("Error al actualizar el trabajador:", error);
            toast.error("Error al actualizar el trabajador. Intenta de nuevo.");
        }
    };

    return (
        <CustomModal open={open} onClose={onClose} title="Actualizar Trabajador" onSave={handleSubmit}>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Nombre del trabajador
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
                    Teléfono
                </SoftTypography>
                <SoftInput
                    type="text"
                    placeholder="Teléfono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Cargo
                </SoftTypography>
                <SoftInput
                    type="text"
                    placeholder="Cargo"
                    name="cargo"
                    value={formData.cargo}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Email
                </SoftTypography>
                <SoftInput
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            
        </CustomModal>
    );
};

TrabajadorModal.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onUpdate: PropTypes.func.isRequired,
    trabajador: PropTypes.object // Propiedad opcional para el trabajador
};

TrabajadorModal.defaultProps = {
    trabajador: null // Valor por defecto para trabajador
};

export default TrabajadorModal;
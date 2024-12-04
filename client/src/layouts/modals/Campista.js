import React, { useState } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomModal from "components/modal/FormDialog";
import { postCampista } from "api/campista/campistaApi";

const FormDialog = ({ open, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        nombre: "",
        fecha_nacimiento: "",
        edad: "",
        direccion: "",
        estado: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const newCampista = await postCampista(formData);
            onSave(newCampista);
            setFormData({
                nombre: "",
                fecha_nacimiento: "",
                edad: "",
                direccion: "",
                estado: "",
            });
            onClose();

        } catch (error) {
            console.error("Error al guardar el campista:", error);
            toast.error("Error al agregar el campista. Intenta de nuevo.");
        }
    };

    return (
        <CustomModal open={open} onClose={onClose} title="Agregar Hijo" onSave={handleSubmit}>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Nombre del campista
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
                    Fecha de nacimiento
                </SoftTypography>
                <SoftInput
                    type="date"
                    name="fecha_nacimiento"
                    value={formData.fecha_nacimiento}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Edad
                </SoftTypography>
                <SoftInput
                    type="number"
                    name="edad"
                    value={formData.edad}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Dirección
                </SoftTypography>
                <SoftInput
                    type="text"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Estado
                </SoftTypography>
                <SoftInput
                    type="text"
                    name="estado"
                    value={formData.estado}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <ToastContainer />
        </CustomModal>
    );
};

FormDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
};

export default FormDialog;

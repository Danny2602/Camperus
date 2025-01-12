import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomModal from "components/modal/FormDialog";

const ActividadModal = ({ open, onClose, onSave, grupoId, actividad, isUpdate }) => {
    const [formData, setFormData] = useState({
        nombre: "",
        fecha: "",
        hora: "",
        lugar: "",
        descripcion: "",
        grupo: grupoId,
    });

    useEffect(() => {
        if (actividad && isUpdate) {
            setFormData({
                nombre: actividad.nombre,
                fecha: actividad.fecha,
                hora: actividad.hora,
                lugar: actividad.lugar,
                descripcion: actividad.descripcion,
                grupo: grupoId,
            });
        } else if (!isUpdate) {
            setFormData({
                nombre: "",
                fecha: "",
                hora: "",
                lugar: "",
                descripcion: "",
                grupo: grupoId,
            });
        }
    }, [actividad, grupoId, isUpdate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSetCurrentDate = () => {
        const currentDate = new Date().toISOString().split("T")[0];
        setFormData({ ...formData, fecha: currentDate });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const currentDate = new Date().toISOString().split("T")[0];
        if (!isUpdate && formData.fecha < currentDate) {
            toast.error("La fecha de la actividad no puede ser anterior a la fecha actual.");
            return;
        }
        try {
            await onSave(formData);
            toast.success(`Actividad ${isUpdate ? "actualizada" : "creada"} con éxito`);
            setFormData({
                nombre: "",
                fecha: "",
                hora: "",
                lugar: "",
                descripcion: "",
                grupo: grupoId,
            });
            onClose();
        } catch (error) {
            console.error(`Error al ${isUpdate ? "actualizar" : "crear"} la actividad:`, error);
            toast.error(`Error al ${isUpdate ? "actualizar" : "crear"} la actividad. Intenta de nuevo.`);
        }
    };

    return (
        <CustomModal open={open} onClose={onClose} title={isUpdate ? "Actualizar Actividad" : "Agregar Actividad"} onSave={handleSubmit}>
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
            <SoftBox mb={2} display="flex" alignItems="center">
                <SoftBox flex={1} mr={1}>
                    <SoftTypography component="label" variant="caption" fontWeight="bold">
                        Fecha
                    </SoftTypography>
                    <SoftInput
                        type="date"
                        name="fecha"
                        value={formData.fecha}
                        onChange={handleChange}
                        required
                    />
                </SoftBox>
                    <SoftButton color="warning" onClick={handleSetCurrentDate}>
                        Fecha Actual
                    </SoftButton>
    
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Hora
                </SoftTypography>
                <SoftInput
                    type="time"
                    name="hora"
                    value={formData.hora}
                    onChange={handleChange}
                    required
                />
            </SoftBox>
            <SoftBox mb={2}>
                <SoftTypography component="label" variant="caption" fontWeight="bold">
                    Lugar
                </SoftTypography>
                <SoftInput
                    type="text"
                    placeholder="Lugar"
                    name="lugar"
                    value={formData.lugar}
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
            <ToastContainer />
        </CustomModal>
    );
};

ActividadModal.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
    grupoId: PropTypes.number.isRequired,
    actividad: PropTypes.object,
    isUpdate: PropTypes.bool,
};

export default ActividadModal;
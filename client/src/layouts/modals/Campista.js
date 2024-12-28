import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomModal from "components/modal/FormDialog";
import { grey } from "@mui/material/colors";
import SoftSelect from "components/softSelect";

const FormDialog = ({ open, onClose, onSave, campistaData, isAdmin }) => {
    const estadoOptions = [
        { value: "Activo", label: "Activo" },
        { value: "Inactivo", label: "Inactivo" },
        { value: "Baja", label: "Baja" },
        { value: "En espera", label: "En espera" },
    ];
    const padreId = localStorage.getItem('user_id');
    const [formData, setFormData] = useState({
        nombre: "",
        fecha_nacimiento: "",
        edad: "",
        direccion: "",
        estado: isAdmin ? "" : "En espera", // Establecer estado por defecto
        padre_id: isAdmin ? null : padreId,
        imagen: null
    });

    useEffect(() => {
        if (campistaData) {
            setFormData({
                nombre: campistaData.nombre,
                fecha_nacimiento: campistaData.fecha_nacimiento,
                edad: campistaData.edad,
                direccion: campistaData.direccion,
                estado: campistaData.estado || (isAdmin ? "" : "En espera"),
                padre_id: campistaData.padre_id || (isAdmin ? null : padreId), // Restablece padre_id
                imagen: null
            });
        } else {
            setFormData({
                nombre: "",
                fecha_nacimiento: "",
                edad: "",
                direccion: "",
                estado: isAdmin ? "" : "En espera",
                padre_id: isAdmin ? null : padreId, // Restablece padre_id
                imagen: null
            });
        }
    }, [campistaData]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'imagen') {
            setFormData({
                ...formData,
                imagen: files[0]
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Crear un objeto FormData solo para la imagen
            const data = new FormData();
            if (formData.imagen) {
                data.append('imagen', formData.imagen);
            }

            // Llamar a onSave con el objeto FormData para manejar la subida de la imagen
            await onSave({ ...formData, imagen: data.get('imagen') });

            // Restablecer el formulario
            setFormData({
                nombre: "",
                fecha_nacimiento: "",
                edad: "",
                direccion: "",
                estado: "",
                // padre_id: formData.padre_id, // Mantén el padre_id en el estado
                imagen: null
            });
            onClose();
        } catch (error) {
            console.error("Error al guardar el campista:", error);
            toast.error("Error al agregar el campista. Intenta de nuevo.");
        }
    };

    return (
        <CustomModal open={open} onClose={onClose} title={campistaData ? "Actualizar Hijo" : "Agregar Hijo"} onSave={handleSubmit} >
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
                <label>Imagen:</label>
                <SoftInput type="file" name="imagen" onChange={handleChange} />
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

            {
                isAdmin && (
                    <SoftBox mb={2}>
                        <SoftTypography component="label" variant="caption" fontWeight="bold" >
                            Selecciona el estado
                        </SoftTypography>
                        <SoftBox></SoftBox>
                        <SoftSelect
                            name="estado"
                            value={formData.estado}
                            onChange={handleChange}
                            options={estadoOptions}
                            placeholder="Selecciona un estado"
                        />
                    </SoftBox>
                )
            }
            <ToastContainer />
        </CustomModal>
    );
};


FormDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
    campistaData: PropTypes.object, // Propiedad opcional para los datos del campista
    isAdmin: PropTypes.bool, //  validación para isAdmin
};
FormDialog.defaultProps = {
    campistaData: null, // Valor por defecto para campistaData
    isAdmin: false, // Valor por defecto para isAdmin
};


export default FormDialog;

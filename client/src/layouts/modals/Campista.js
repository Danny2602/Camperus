import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import SoftBox from "components/SoftBox";
import SoftInput from "components/SoftInput";
import SoftTypography from "components/SoftTypography";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomModal from "components/modal/FormDialog";
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import SoftSelect from "components/softSelect";
import { useDropzone } from "react-dropzone";
import CircularProgress from '@mui/material/CircularProgress'; // Importar CircularProgress

const FormDialog = ({ open, onClose, onSave, campistaData, isAdmin, padres }) => {
    const estadoOptions = [
        { value: "Aprobado", label: "Aprobado" },
        { value: "Suspendido", label: "Suspendido" },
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

    const [previewImage, setPreviewImage] = useState(null);
    const [loading, setLoading] = useState(false); // Estado de carga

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
            setPreviewImage(campistaData.imagen_url || null);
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
            setPreviewImage(null);
        }
    }, [campistaData, isAdmin, padreId]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'imagen') {
            const file = files[0];
            setFormData({
                ...formData,
                imagen: file
            });
            setPreviewImage(URL.createObjectURL(file));
        } else if (name === 'fecha_nacimiento') {
            const age = calculateAge(value);
            setFormData({
                ...formData,
                fecha_nacimiento: value,
                edad: age
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };

    const calculateAge = (birthDate) => {
        const today = new Date();
        const birthDateObj = new Date(birthDate);
        let age = today.getFullYear() - birthDateObj.getFullYear();
        const monthDifference = today.getMonth() - birthDateObj.getMonth();
        if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDateObj.getDate())) {
            age--;
        }
        return age;
    };

    const handleDrop = (acceptedFiles) => {
        const file = acceptedFiles[0];
        setFormData({
            ...formData,
            imagen: file
        });
        setPreviewImage(URL.createObjectURL(file));
    };

    const { getRootProps, getInputProps } = useDropzone({
        onDrop: handleDrop,
        accept: 'image/*',
        multiple: false
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // Iniciar el estado de carga
        try {
            // Validar la edad
            if (formData.edad < 8 || formData.edad > 15) {
                toast.error("La edad debe estar entre 8 y 15 años.");
                setLoading(false); // Finalizar el estado de carga
                return;
            }

            // Crear un objeto FormData para enviar todos los datos del formulario, incluyendo la imagen
            const data = new FormData();
            for (const key in formData) {
                data.append(key, formData[key]);
            }

            // Llamar a onSave con el objeto FormData para manejar la subida de la imagen
            await onSave(data);

            // Restablecer el formulario
            setFormData({
                nombre: "",
                fecha_nacimiento: "",
                edad: "",
                direccion: "",
                estado: isAdmin ? "" : "En espera",
                padre_id: isAdmin ? null : padreId, // Mantén el padre_id en el estado
                imagen: null
            });
            setPreviewImage(null);
            onClose();
        } catch (error) {
            console.error("Error al guardar el campista:", error);
            toast.error("Error al agregar el campista. Intenta de nuevo.");
        } finally {
            setLoading(false); // Finalizar el estado de carga
        }
    };

    const handlePadreChange = (event, value) => {
        setFormData({
            ...formData,
            padre_id: value ? value.id : null
        });
    };

    return (
        <CustomModal open={open} onClose={onClose} title={campistaData ? "Actualizar Hijo" : "Agregar Hijo"} onSave={handleSubmit} >
            {loading ? (
                <SoftBox display="flex" justifyContent="center" alignItems="center" height="100%">
                    <CircularProgress color="success" />
                    <SoftTypography variant="h6" color="success" ml={2}>Espere...</SoftTypography>
                </SoftBox>
            ) : (
                <>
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
                            readOnly // Hacer que el campo de edad sea de solo lectura
                        />
                    </SoftBox>
                    <SoftBox mb={2}>
                        <SoftTypography component="label" variant="caption" fontWeight="bold">
                            Imagen
                        </SoftTypography>
                        {previewImage && (
                            <div>
                                <img src={previewImage} alt="Vista previa" style={{ width: '100%', marginBottom: '10px', maxHeight: '200px', objectFit: 'cover' }} />
                            </div>
                        )}
                        <div {...getRootProps()} style={{ border: '2px dashed #ccc', padding: '20px', textAlign: 'center', cursor: 'pointer' }}>
                            <input {...getInputProps()} accept="image/*" required />
                            <SoftTypography component="label" variant="caption" fontWeight="bold">
                                Arrastra y suelta una imagen aquí, o haz clic para seleccionar una imagen
                            </SoftTypography>
                        </div>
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
                    {isAdmin && (
                        <SoftBox mb={2}>
                            <SoftTypography component="label" variant="caption" fontWeight="bold">
                                Padre
                            </SoftTypography>
                            <Autocomplete
                                options={padres}
                                getOptionLabel={(option) => `${option.nombre} ${option.apellido}`}
                                value={padres.find(padre => padre.id === formData.padre_id) || null}
                                onChange={handlePadreChange}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        placeholder="Selecciona un padre"
                                        variant="outlined"
                                        fullWidth
                                        required
                                        InputProps={{
                                            ...params.InputProps,
                                            style: {
                                                borderRadius: '8px',
                                                padding: '10px',
                                                border: '1px solid #ccc',
                                                fontSize: '14px',
                                            },
                                        }}
                                        InputLabelProps={{
                                            style: {
                                                fontSize: '14px',
                                                fontWeight: 'bold',
                                            },
                                        }}
                                    />
                                )}
                            />
                            {!formData.padre_id && (
                                <SoftTypography variant="caption" color="error">
                                    No tiene ningún padre asignado
                                </SoftTypography>
                            )}
                        </SoftBox>
                    )}
                    {isAdmin && (
                        <SoftBox mb={2}>
                            <SoftTypography component="label" variant="caption" fontWeight="bold">
                                Selecciona el estado
                            </SoftTypography>
                            <SoftBox></SoftBox>
                            <SoftSelect
                                name="estado"
                                value={formData.estado}
                                onChange={handleChange}
                                options={estadoOptions}
                                placeholder="Selecciona un estado"
                                required
                            />
                        </SoftBox>
                    )}
                    <ToastContainer />
                </>
            )}
        </CustomModal>
    );
};

FormDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired,
    campistaData: PropTypes.object, // Propiedad opcional para los datos del campista
    isAdmin: PropTypes.bool, //  validación para isAdmin
    padres: PropTypes.array.isRequired, // Lista de padres
};

FormDialog.defaultProps = {
    campistaData: null, // Valor por defecto para campistaData
    isAdmin: false, // Valor por defecto para isAdmin
};

export default FormDialog;
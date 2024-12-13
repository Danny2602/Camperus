import React from 'react';
import PropTypes from 'prop-types';
import SoftInput from 'components/SoftInput';// Asegúrate de que la ruta sea correcta

const SoftSelect = ({ name, value, onChange, options, placeholder }) => {
    return (
        <SoftInput
            as="select"
            name={name}
            value={value}
            onChange={onChange}
            sx={{
                backgroundColor: 'white',
                border: '1px solid rgb(210, 210, 210)',
                borderRadius: '0.9vh',
                padding: '1.3vh',
                width: '100%', // Asegúrate de que ocupe todo el ancho disponible
            }}
        >
            <option value="">{placeholder}</option>
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </SoftInput>
    );
};

// Validación de las props
SoftSelect.propTypes = {
    name: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    options: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
        })
    ).isRequired,
    placeholder: PropTypes.string,
};

SoftSelect.defaultProps = {
    placeholder: "Selecciona una opción",
};

export default SoftSelect;
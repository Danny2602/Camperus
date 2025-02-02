import React from 'react';
import PropTypes from 'prop-types';
import SoftInput from 'components/SoftInput'; 
import { styled } from '@mui/system';
import SoftTypography from 'components/SoftTypography';
const StyledSelect = styled(SoftTypography)(({ theme }) => ({
  backgroundColor: 'white',
  border: '1px solid rgb(210, 210, 210)',
  borderRadius: '0.9vh',
  padding: '1.3vh',
  width: '100%',
  '& option': {
    fontWeight: 500,
    fontSize: '0.875rem',
    color: 'rgba(20, 21, 23, 0.87)',
  },
  '& option:hover': {
    backgroundColor: '#255632', // Verde oscuro
    color: 'white', // Opcional: cambiar el color del texto al pasar el cursor
  },
}));

const SoftSelect = ({ name, value, onChange, options, placeholder = "Selecciona una opción" }) => {
  return (
    <StyledSelect
      as="select"
      name={name}
      value={value}
      onChange={onChange}
    >
      <option value="" disabled style={{color:'grey'}}>{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </StyledSelect>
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

export default SoftSelect;
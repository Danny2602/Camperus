import React from 'react';
import PropTypes from 'prop-types';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

const CustomAutocomplete = ({ options, value, onChange, getOptionLabel, placeholder, disabled }) => {
  return (
    <Autocomplete
      options={options}
      getOptionLabel={getOptionLabel}
      value={value}
      onChange={(event, newValue) => onChange(event, newValue)}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          variant="outlined"
          fullWidth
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
      disabled={disabled}
    />
  );
};

CustomAutocomplete.propTypes = {
  options: PropTypes.array.isRequired,
  value: PropTypes.object, // Ahora es objeto completo
  onChange: PropTypes.func.isRequired,
  getOptionLabel: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
  disabled: PropTypes.bool, // Añadido para manejar deshabilitado
};

export default CustomAutocomplete;
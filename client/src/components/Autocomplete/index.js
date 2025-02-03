import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';

const CustomAutocomplete = ({ options, value, onChange, getOptionLabel, placeholder, disabled, loading, onLoadMore, onInputChange }) => {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (inputValue && onLoadMore) {
      onLoadMore(inputValue);
    }
  }, [inputValue, onLoadMore]);

  return (
    <Autocomplete
      options={options}
      value={value}
      onChange={onChange}
      getOptionLabel={getOptionLabel}
      inputValue={inputValue}
      onInputChange={(event, newInputValue) => {
        setInputValue(newInputValue);
        if (onInputChange) {
          onInputChange(event, newInputValue);
        }
      }}
      loading={loading}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          disabled={disabled}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
      ListboxProps={{
        onScroll: (event) => {
          const listboxNode = event.currentTarget;
          if (listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight) {
            onLoadMore(inputValue);
          }
        },
      }}
    />
  );
};

CustomAutocomplete.propTypes = {
  options: PropTypes.array.isRequired,
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  getOptionLabel: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  onLoadMore: PropTypes.func,
  onInputChange: PropTypes.func,
};

export default CustomAutocomplete;
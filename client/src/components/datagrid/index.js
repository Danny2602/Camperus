import React from "react";
import PropTypes from "prop-types";
import { DataGrid, GridToolbar, GRID_DEFAULT_LOCALE_TEXT } from "@mui/x-data-grid";
import { styled } from "@mui/material/styles";

const localeText = {
    ...GRID_DEFAULT_LOCALE_TEXT,
    columnMenuSortAsc: 'Ordenar ascendente',
    columnMenuSortDesc: 'Ordenar descendente',
    columnMenuFilter: 'Filtrar',
    columnMenuHideColumn: 'Ocultar columna',
    columnMenuShowColumns: 'Mostrar columnas',
    // Agrega más traducciones según sea necesario
};

const StyledDataGrid = styled(DataGrid)(({ theme }) => ({
    '& .MuiDataGrid-columnHeaders': {
        backgroundColor: theme.palette.background.paper,
    },
    '& .MuiDataGrid-columnHeaderTitle': {
        color: 'grey',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        fontSize: '1.5vh',
        textAlign: 'center',
        padding: theme.spacing(1),
    },
    '& .MuiDataGrid-cell': {
        color: theme.palette.secondary.main,
        textTransform: 'uppercase',
        padding: theme.spacing(1),
        display: 'flex',
        alignItems: 'center',
        // justifyContent: 'center', // Centrar el contenido de las celdas
        // textAlign: 'center', // Centrar el texto de las celdas
    },
    '& .MuiDataGrid-cell:hover': {
        backgroundColor: '#c6ecce',
    },
    '& .MuiDataGrid-cell:focus': {
        backgroundColor: '#c6ecce',
    },
    '& .MuiDataGrid-row.Mui-selected': {
        backgroundColor: '#c6ecce',
    },
    '& .MuiDataGrid-row.Mui-selected:hover': {
        backgroundColor: '#c6ecce',

    },

}));

const CustomDataGrid = ({ rows, columns }) => {
    return (
        <StyledDataGrid
            rows={rows}
            columns={columns}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: 7,
                    },
                },
            }}
            pageSizeOptions={[7]}
            components={{ Toolbar: GridToolbar }}
            disableSelectionOnClick
            localeText={localeText}
            autoHeight
        />
    );
};
CustomDataGrid.propTypes = {
    rows: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
};
export { CustomDataGrid };
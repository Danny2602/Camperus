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

const CustomDataGrid = ({ rows, columns, checkboxSelection, onSelectionModelChange, autoHeight = true, pageSize = 7 }) => {
    const [rowSelectionModel, setRowSelectionModel] = React.useState([]);

    return (
        <StyledDataGrid
            rows={rows}
            columns={columns}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: pageSize,
                    },
                },
            }}
            pageSizeOptions={[pageSize]}
            components={{ Toolbar: GridToolbar }}
            disableSelectionOnClick
            localeText={localeText}
            autoHeight={autoHeight}
            checkboxSelection={checkboxSelection}
            onRowSelectionModelChange={(newRowSelectionModel) => {
                setRowSelectionModel(newRowSelectionModel);
                console.log("Selection Changed:", newRowSelectionModel); // Verifica qué datos se están enviando
                if (onSelectionModelChange) {
                    onSelectionModelChange(newRowSelectionModel);
                }
            }}
            rowSelectionModel={rowSelectionModel}
        />
    );
};

CustomDataGrid.propTypes = {
    rows: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
    checkboxSelection: PropTypes.bool,
    onSelectionModelChange: PropTypes.func,
    autoHeight: PropTypes.bool,
    pageSize: PropTypes.number,
};

export { CustomDataGrid };
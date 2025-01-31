import React from "react";
import PropTypes from "prop-types";
import { DataGrid, GridToolbar, GRID_DEFAULT_LOCALE_TEXT } from "@mui/x-data-grid";
import { styled } from "@mui/material/styles";
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';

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

const PaginatedDataGrid = ({ rows, columns, checkboxSelection, onSelectionModelChange, autoHeight = true, pageSize, page, setPage, setPageSize, total, totalPages, fetchPadres }) => {
    const [rowSelectionModel, setRowSelectionModel] = React.useState([]);

    const handlePageChange = (event, newPage) => {
        setPage(newPage); // DataGrid uses 0-based index, API uses 1-based index
        fetchPadres(newPage, pageSize); // Llama a la función para obtener los datos de la nueva página
    };

    const handlePageSizeChange = (newPageSize) => {
        setPageSize(newPageSize);
        setPage(1); // Reset to first page
        fetchPadres(1, newPageSize); // Llama a la función para obtener los datos con el nuevo tamaño de página
    };

    return (
        <div>
            <StyledDataGrid
                rows={rows}
                columns={columns}
                pagination
                paginationMode="server"
                rowCount={total}
                pageSize={pageSize}
                page={page - 1} // DataGrid uses 0-based index
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                pageSizeOptions={[5, 10, 20, 50]}
                components={{ Toolbar: GridToolbar,Pagination: () => null, }}
                disableSelectionOnClick
                localeText={localeText}
                autoHeight={autoHeight}
                checkboxSelection={checkboxSelection}
                onRowSelectionModelChange={(newRowSelectionModel) => {
                    setRowSelectionModel(newRowSelectionModel);
                    if (onSelectionModelChange) {
                        onSelectionModelChange(newRowSelectionModel);
                    }
                }}
                rowSelectionModel={rowSelectionModel}
            />
            <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                renderItem={(item) => (
                    <PaginationItem
                        {...item}
                        page={item.page}
                    />
                )}
            />
        </div>
    );
};

PaginatedDataGrid.propTypes = {
    rows: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
    checkboxSelection: PropTypes.bool,
    onSelectionModelChange: PropTypes.func,
    autoHeight: PropTypes.bool,
    pageSize: PropTypes.number.isRequired,
    page: PropTypes.number.isRequired,
    setPage: PropTypes.func.isRequired,
    setPageSize: PropTypes.func.isRequired,
    total: PropTypes.number.isRequired,
    totalPages: PropTypes.number.isRequired,
    fetchPadres: PropTypes.func.isRequired,
};

export { CustomDataGrid, PaginatedDataGrid };
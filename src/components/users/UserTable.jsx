import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import { getUsers, deleteUsersBulk, updateUser } from "../../api/userApi";
import PropTypes from "prop-types";
import { alpha, styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Tooltip from "@mui/material/Tooltip";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import DeleteIcon from "@mui/icons-material/Delete";
import FilterListIcon from "@mui/icons-material/FilterList";
import UserFormDialog from "./UserFormDialog";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";

const RootDiv = styled("div")(({ theme }) => ({
  width: "100%",
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  width: "100%",
  marginBottom: theme.spacing(2),
}));

const StyledTable = styled(Table)({
  minWidth: 750,
});

const VisuallyHiddenSpan = styled("span")({
  border: 0,
  clip: "rect(0 0 0 0)",
  height: 1,
  margin: -1,
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  top: 20,
  width: 1,
});

function descendingComparator(a, b, orderBy) {
  const valA = a[orderBy];
  const valB = b[orderBy];

  if (valA == null && valB == null) return 0;
  if (valA == null) return 1;
  if (valB == null) return -1;

  const isNumeric = (v) =>
    typeof v === "number" || /^-?\d+(?:\.\d+)?$/.test(String(v));

  if (isNumeric(valA) && isNumeric(valB)) {
    const numA = Number(valA);
    const numB = Number(valB);
    if (numB < numA) return -1;
    if (numB > numA) return 1;
    return 0;
  }

  const normalizedA = String(valA).toLowerCase();
  const normalizedB = String(valB).toLowerCase();

  if (normalizedB < normalizedA) {
    return -1;
  }
  if (normalizedB > normalizedA) {
    return 1;
  }
  return 0;
}

function getComparator(order, orderBy) {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort(array, comparator) {
  const stabilizedThis = array.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilizedThis.map((el) => el[0]);
}

const headCells = [
  { id: "id", numeric: false, disablePadding: true, label: "User ID" },
  { id: "name", numeric: false, disablePadding: false, label: "Name" },
  {
    id: "email",
    numeric: false,
    disablePadding: false,
    label: "Email Address",
  },
  {
    id: "role",
    numeric: false,
    disablePadding: false,
    label: "Role",
  },
  {
    id: "status",
    numeric: false,
    disablePadding: false,
    label: "Status",
  },
  {
    id: "edit",
    numeric: false,
    disablePadding: false,
    label: "edit",
  },
  {
    id: "delete",
    numeric: false,
    disablePadding: false,
    label: "delete",
  },
];

function EnhancedTableHead(props) {
  const {
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
  } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            aria-label="select all users"
          />
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align="left"
            padding={headCell.disablePadding ? "none" : "normal"}
            sortDirection={orderBy === headCell.id ? order : false}>
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : "asc"}
              onClick={createSortHandler(headCell.id)}>
              {headCell.label}
              {orderBy === headCell.id ? (
                <VisuallyHiddenSpan>
                  {order === "desc" ? "sorted descending" : "sorted ascending"}
                </VisuallyHiddenSpan>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(["asc", "desc"]).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};

const EnhancedTableToolbar = (props) => {
  const { numSelected, onDelete } = props;
  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(
              theme.palette.primary.main,
              theme.palette.action.activatedOpacity,
            ),
        }),
      }}>
      {numSelected > 0 ? (
        <Typography
          sx={{ flex: "1 1 100%" }}
          color="inherit"
          variant="subtitle1"
          component="div">
          {numSelected} selected
          {numSelected >= 1 ? (
            <Tooltip title="Delete selected">
              <IconButton size="small" color="error" onClick={onDelete}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          ) : (
            ""
          )}
        </Typography>
      ) : (
        <Typography
          sx={{ flex: "1 1 100%" }}
          variant="h6"
          id="tableTitle"
          component="div">
          Users List
        </Typography>
      )}
    </Toolbar>
  );
};

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onDelete: PropTypes.func,
};

const EnhancedTable = forwardRef(function EnhancedTable(
  { searchQuery = "", filterRole = "", filterStatus = "" },
  ref,
) {
  const [rows, setRows] = useState([]);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(0);
  const [dense, setDense] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [loading, setLoading] = useState(true);

  const [editingRow, setEditingRow] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // Sil-təsdiq dialoqu üçün state-lər
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      try {
        const users = await getUsers();
        setRows(Array.isArray(users) ? users : []);
      } catch (error) {
        console.error("Error fetching users:", error);
        setRows([]);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = filteredRows.map((n, idx) =>
        n.id !== undefined ? n.id : idx,
      );
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, id) => {
    const selectedIndex = selected.indexOf(id);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1),
      );
    }

    setSelected(newSelected);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleChangeDense = (event) => {
    setDense(event.target.checked);
  };

  const isSelected = (id) => selected.indexOf(id) !== -1;

  // Sil düyməsinə basanda MUI Dialog açılır (window.confirm əvəzinə)
  const handleDeleteRow = (event, id) => {
    event.preventDefault();
    event.stopPropagation();
    setRowToDelete(id);
    setConfirmOpen(true);
  };

  // Dialoqda "Sil" düyməsinə basanda əsl silmə əməliyyatı işə düşür
  const confirmDelete = async () => {
    const id = rowToDelete;
    setConfirmOpen(false);
    if (!id) return;

    console.log("Silinecek id:", id);
    try {
      setLoading(true);
      setRows((prev) => {
        const filtered = prev.filter((r) => r.id !== id);
        return filtered;
      });
      setSelected((prev) => prev.filter((sid) => sid !== id));
    } catch (e) {
      console.error("Silinmə xətası:", e);
    } finally {
      setLoading(false);
      setRowToDelete(null);
    }
  };

  const handleDeleteSelected = async () => {
    if (!selected || selected.length === 0) return;

    const isConfirmed = window.confirm(
      `${selected.length} istifadəçini silmək istədiyinizə əminsiniz?`,
    );
    if (!isConfirmed) return;

    try {
      setLoading(true);
      await deleteUsersBulk(selected);
      setRows((prev) => prev.filter((r) => !selected.includes(r.id)));
      setSelected([]);
    } catch (e) {
      console.error("Bulk delete xətası:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleEditRow = (event, id) => {
    event.preventDefault();
    event.stopPropagation();
    const rowToEdit = rows.find((r) => r.id === id);
    if (!rowToEdit) return;
    setEditingRow(rowToEdit);
    setIsEditOpen(true);
  };

  const handleEditSave = async (payload) => {
    try {
      setLoading(true);
      const updated = await updateUser(editingRow.id, payload);
      setRows((prev) =>
        prev.map((r) =>
          r.id === editingRow.id ? { ...r, ...payload, id: r.id } : r,
        ),
      );
    } catch (e) {
      console.error("Failed to update user:", e);
    } finally {
      setLoading(false);
      setIsEditOpen(false);
      setEditingRow(null);
    }
  };

  const handleEditClose = () => {
    setIsEditOpen(false);
    setEditingRow(null);
  };

  const filteredRows = Array.isArray(rows)
    ? rows.filter((row) => {
        const nameMatch = searchQuery
          ? String(row.name).toLowerCase().includes(searchQuery.toLowerCase())
          : true;
        const roleMatch =
          filterRole && filterRole !== "All"
            ? String(row.role).toLowerCase() === filterRole.toLowerCase()
            : true;
        const statusMatch =
          filterStatus && filterStatus !== "All"
            ? String(row.status).toLowerCase() === filterStatus.toLowerCase()
            : true;
        return nameMatch && roleMatch && statusMatch;
      })
    : [];

  const emptyRows =
    rowsPerPage -
    Math.min(rowsPerPage, filteredRows.length - page * rowsPerPage);

  useEffect(() => {
    setPage(0);
  }, [searchQuery, filterRole, filterStatus]);

  useEffect(() => {
    const maxPage = Math.max(
      0,
      Math.ceil(filteredRows.length / rowsPerPage) - 1,
    );
    if (page > maxPage) setPage(maxPage);
  }, [filteredRows.length, rowsPerPage]);

  const getNextUserId = () => {
    return (
      rows.reduce((max, row) => {
        const id = typeof row.id === "number" ? row.id : Number(row.id);
        return Number.isFinite(id) ? Math.max(max, id) : max;
      }, 0) + 1
    );
  };

  useImperativeHandle(ref, () => ({
    getNextUserId,
    deleteSelected: async () => {
      if (!selected || selected.length === 0) return;
      try {
        setLoading(true);
        await deleteUsersBulk(selected);
        setRows((prev) => prev.filter((r) => !selected.includes(r.id)));
        setSelected([]);
      } catch (e) {
        console.error("Failed to delete users:", e);
      } finally {
        setLoading(false);
      }
    },
    addUser: (user) => {
      const normalizedUser = {
        ...user,
        id:
          typeof user.id === "string" && /^\d+$/.test(user.id)
            ? Number(user.id)
            : user.id,
      };
      setRows((prev) => [normalizedUser, ...prev]);
    },
  }));

  if (loading) {
    return (
      <Typography variant="h6" align="center" style={{ marginTop: "20px" }}>
        Loading users...
      </Typography>
    );
  }

  return (
    <RootDiv style={{ userSelect: "none" }}>
      <StyledPaper>
        <EnhancedTableToolbar
          numSelected={selected.length}
          onDelete={handleDeleteSelected}
        />
        <TableContainer>
          <StyledTable
            aria-labelledby="tableTitle"
            size={dense ? "small" : "medium"}
            aria-label="enhanced table">
            <EnhancedTableHead
              numSelected={selected.length}
              order={order}
              orderBy={orderBy}
              onSelectAllClick={handleSelectAllClick}
              onRequestSort={handleRequestSort}
              rowCount={filteredRows.length}
            />
            <TableBody>
              {stableSort(filteredRows, getComparator(order, orderBy))
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row, index) => {
                  const isItemSelected = isSelected(row.id);
                  const labelId = `enhanced-table-checkbox-${index}`;
                  const rowKey =
                    row.id !== undefined ? `${row.id}-${index}` : index;
                  return (
                    <TableRow
                      hover
                      onClick={(event) => handleClick(event, row.id)}
                      role="checkbox"
                      aria-checked={isItemSelected}
                      tabIndex={-1}
                      key={rowKey}
                      selected={isItemSelected}>
                      <TableCell padding="checkbox">
                        <Checkbox
                          checked={isItemSelected}
                          aria-labelledby={labelId}
                        />
                      </TableCell>
                      <TableCell
                        component="th"
                        id={labelId}
                        scope="row"
                        padding="none">
                        {row.id}
                      </TableCell>
                      <TableCell align="left">{row.name}</TableCell>
                      <TableCell align="left">{row.email}</TableCell>
                      <TableCell align="left">{row.role}</TableCell>
                      <TableCell align="left">{row.status}</TableCell>
                      <TableCell align="left">
                        <Tooltip title="edit">
                          <span
                            onClick={(event) => event.stopPropagation()}
                            onMouseDown={(event) => event.stopPropagation()}>
                            <IconButton
                              color="primary"
                              aria-label="edit"
                              onClick={(event) => handleEditRow(event, row.id)}>
                              <EditOutlinedIcon />
                            </IconButton>
                          </span>
                        </Tooltip>
                      </TableCell>
                      <TableCell align="left">
                        <Tooltip title="Delete">
                          <span
                            onClick={(event) => event.stopPropagation()}
                            onMouseDown={(event) => event.stopPropagation()}>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={(event) =>
                                handleDeleteRow(event, row.id)
                              }>
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </span>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })}
              {emptyRows > 0 && (
                <TableRow style={{ height: (dense ? 33 : 53) * emptyRows }}>
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </StyledTable>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[
            5,
            10,
          ]}
          component="div"
          count={filteredRows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </StyledPaper>
      <FormControlLabel
        control={<Switch checked={dense} onChange={handleChangeDense} />}
        label="Dense padding"
      />

      {isEditOpen && (
        <UserFormDialog
          open={isEditOpen}
          onClose={handleEditClose}
          onSave={handleEditSave}
          initialValues={editingRow}
        />
      )}

      {/* Tək sətir silmək üçün təsdiq dialoqu */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Are you sure you want to delete the user?</DialogTitle>
        <DialogContent>This operation cannot be reversed.</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button
            onClick={confirmDelete}
            color="error"
            variant="contained"
            autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </RootDiv>
  );
});

export default EnhancedTable;

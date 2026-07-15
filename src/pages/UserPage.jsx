import React from "react";
import { styled } from "@mui/material/styles";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import NativeSelect from "@mui/material/NativeSelect";
import InputBase from "@mui/material/InputBase";
import Button from "@mui/material/Button";
import UserTable from "../components/users/UserTable";
import UserFormDialog from "../components/users/UserFormDialog";
import { createUser } from "../api/userApi";
import { createContext, useState, useRef } from "react";
import { Height } from "@mui/icons-material";

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  "label + &": {
    marginTop: theme.spacing(1),
  },
  "& .MuiInputBase-input": {
    borderRadius: 4,
    position: "relative",
    backgroundColor: theme.palette.background.paper,
    border: "1px solid #ced4da",
    fontSize: 16,
    padding: "10px 26px 10px 12px",
    transition: theme.transitions.create(["border-color", "box-shadow"]),
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(","),
    "&:focus": {
      borderRadius: 4,
      borderColor: "#80bdff",
      boxShadow: "0 0 0 0.2rem rgba(0,123,255,.25)",
    },
  },
}));

function UserPage() {
  const tableRef = useRef(null);
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleRoleChange = (event) => {
    setRoleFilter(event.target.value);
  };

  const handleStatusChange = (event) => {
    setStatusFilter(event.target.value);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const [isAddOpen, setIsAddOpen] = useState(false);

  const openAdd = () => setIsAddOpen(true);
  const closeAdd = () => setIsAddOpen(false);

  const handleAddSave = async (payload) => {
    try {
      const nextId = tableRef.current?.getNextUserId?.();
      const payloadWithId = nextId ? { ...payload, id: nextId } : payload;
      const created = await createUser(payloadWithId);
      if (!created) {
        throw new Error("Invalid response from server");
      }

      const normalizedId =
        nextId ??
        (typeof created.id === "string" && /^\d+$/.test(created.id)
          ? Number(created.id)
          : created.id);

      const normalizedCreated = {
        ...created,
        ...payload,
        id: normalizedId,
      };

      tableRef.current?.addUser(normalizedCreated);
    } catch (e) {
      console.error("Failed to create user", e);
    }
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          backgroundColor: "#a6d4fa",
          width: "76.5%",
          borderRadius: "8px",
        }}>
        <FormControl sx={{ alignItems: "center", margin: 1, minWidth: 200 }}>
          <InputLabel htmlFor="demo-customized-textbox">Search</InputLabel>
          <BootstrapInput
            id="demo-customized-textbox"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </FormControl>
        <FormControl sx={{ margin: 1, minWidth: 150 }}>
          <InputLabel id="demo-customized-select-label">Role</InputLabel>
          <Select
            labelId="demo-customized-select-label"
            id="demo-customized-select"
            value={roleFilter}
            onChange={handleRoleChange}
            input={<BootstrapInput />}>
            <MenuItem sx={{ display: "none" }} value=""></MenuItem>
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="Manager">Manager</MenuItem>
            <MenuItem value="User">User</MenuItem>
          </Select>
        </FormControl>
        <FormControl sx={{ margin: 1, minWidth: 150 }}>
          <InputLabel id="demo-customized-select-label">
            Status
          </InputLabel>
          <Select
          labelId="demo-customized-select-label"
            id="demo-customized-select"
            value={statusFilter}
            onChange={handleStatusChange}
            input={<BootstrapInput />}
            aria-labelledby="demo-customized-select-native-label">
            <MenuItem sx={{ display: "none" }} value="" />
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </Select>
        </FormControl>
        <Button
          variant="outlined"
          color="primary"
          disableElevation
          sx={{ margin: 1, width: 180, height: 44 }}
          onClick={() => tableRef.current?.deleteSelected()}>
          Delete selection
        </Button>
        <Button
          variant="contained"
          color="primary"
          disableElevation
          sx={{ margin: 1, width: 150, height: 44 }}
          onClick={openAdd}>
          Add User
        </Button>
      </div>
      <div style={{ marginTop: "12px" }}>
        <UserTable
          ref={tableRef}
          searchQuery={searchQuery}
          filterRole={roleFilter}
          filterStatus={statusFilter}
        />
      </div>
      <UserFormDialog open={isAddOpen} onClose={closeAdd} onSave={handleAddSave} />
    </div>
  );
}
export default UserPage;

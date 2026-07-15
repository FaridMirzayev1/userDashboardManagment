import { create } from "zustand";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  deleteUsersBulk,
} from "../api/userApi";

const useUsersStore = create((set, get) => ({
  users: [],
  loading: false,
  error: null,

  search: "",
  sortBy: "name",
  sortOrder: "asc",
  filterRole: "",
  filterStatus: "",
  page: 0,
  rowsPerPage: 5,

  selectedIds: [],

  isFormOpen: false,
  editingUser: null,
  isDeleteDialogOpen: false,
  deletingUserIds: [],

// TODO: implement fetchUser ,addUser, editUser, removeUser, removeUsersBulk
  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const users = await getUsers();
      set({ users, loading: false });
    } catch (error) {
      console.error(error);
      set({ error: "Failed to fetch users", loading: false });
    }
  },

  addUser: async (userData) => {
    set({ loading: true, error: null });
    try {
      const newUser = await createUser(userData);
      set((state) => ({ users: [newUser, ...state.users], loading: false }));
      return true;
    } catch (error) {
      console.error(error);
      set({ error: "Failed to add user", loading: false });
      return false;
    }
  },
  editUser: async (id, userData) => {
    set({ loading: true, error: null });
    try {
      const updated = await updateUser(id, userData);
      set((state) => ({
        users: state.users.map((i) => (i.id === id ? updated : i)),
        loading: false,
      }));
      return true;
    } catch (error) {
      console.error(error);
      set({ error: "Failed to edit user", loading: false });
      return false;
    }
  },
  removeUser: async (id) => {
    set({ loading: true, error: null });
    try {
      await deleteUser(id);
      set((state) => ({
        users: state.users.filter((i) => i.id !== id),
        selectedIds: state.selectedIds.filter((sid) => sid !== id),
      }));
      return true;
    } catch (error) {
      console.error(error);
      set({ error: "Failed to delete user", loading: false });
      return false;
    }
  },
  removeUsersBulk: async(ids) =>{
    set({loading:true , error:null})
    try{
      await deleteUsersBulk(ids);
      set((state)=>({
        users: state.users.filter((i) => !ids.includes(i.id)),
        selectedIds: [],
      }));
      return true;
    }catch(error){
        console.error(error);
        set({error:"Failed to delete users" , loading:false})
        return false;
      }
  },
  setSearch: (value) => set({search : value , page:0 }),
  setSort: (field) =>
    set((state) => ({
      sortBy: field,
      sortOrder: state.sortBy === field && state.sortOrder === "asc" ? "desc" : "asc",
    })),
  setFilterRole: (role) => set({filterRole : role , page:0}),
  setFilterStatus: (status) => set({filterStatus:status , page: 0}),
  setPage : (page) => set({page}), 
  setRowsPerPage : (rows) => set({rowsPerPage:rows , page:0}),

  //action selection
    toggleSelected: (id) => {
      set((state) => ({
        selectedIds: state.selectedIds.includes(id)
          ? state.selectedIds.filter((sid) => sid !== id)
          : [...state.selectedIds, id],
      }));
    },
     setSelectedIds: (ids) => set({selectedIds: ids}),
     clearSelected: () => set({selectedIds:[]}),

    openAddForm: () => set({isFormOpen: true, editingUser: null}),
    openEditForm: (user) => set({isFormOpen: true, editingUser: user}),
      closeForm: () => set({isFormOpen: false, editingUser: null}),

      openDeleteDialog: (ids) => set({isDeleteDialogOpen: true, deletingUserIds: ids}),
      closeDeleteDialog: () => set({isDeleteDialogOpen: false, deletingUserIds: []}),
    clearError: () => set({error:null}),


//filter and sort list
getFilteredList : () =>{
  const {users, search, sortBy , sortOrder, filterRole, filterStatus} = get();
  let result = [...users];
  if(search) {
    const q = search.toLowerCase();
    result = result.filter((i) =>
      i.name.toLowerCase().includes(q) || i.email.toLowerCase().includes(q),
    );
  }
  if(filterRole){
    result=result.filter((i)=>i.role === filterRole)
  }
  if(filterStatus){
    result = result.filter((i)=> i.status === filterStatus)
  }
    result.sort((a, b) => {
      const valA = a[sortBy].toLowerCase();
      const valB = b[sortBy].toLowerCase();
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
    return result;
}

}));
export default useUsersStore;


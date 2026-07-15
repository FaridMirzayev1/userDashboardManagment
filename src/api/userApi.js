import api from "./axios";

export const getUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

export const getUsersById = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

export const createUser = async (user) => {
  const res = await api.post(`/users`, user);
  return res.data;
};

export const updateUser = async (id, user) => {
  const res = await api.put(`/users/${id}`, user);
  return res.data;
};

export const deleteUser = async (id) => {
  const res = await api.delete(`/users/${id}`);
  return res.data;
};

export const deleteUsersBulk = async (ids) => {
  try {
    await Promise.all(ids.map((id) => api.delete(`/users/${id}`)));
    return ids;
  } catch (err) {
    throw err;
  }
};

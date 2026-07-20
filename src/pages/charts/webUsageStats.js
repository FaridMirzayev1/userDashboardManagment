import { getUsers } from "../../api/userApi";

export const getUserRoleStats = async () => {
  const users = await getUsers();

  let adminCount = 0;
  let managerCount = 0;
  let userCount = 0;

  for (let i = 0; i < users.length; i++) {
    const currentUser = users[i];

    if (currentUser.role === "Admin") {
      adminCount += 1;
    } else if (currentUser.role === "Manager") {
      managerCount += 1;
    } else if (currentUser.role === "User") {
      userCount += 1;
    }
  }

  const UserRole = [
    { label: "Admin", value: adminCount },
    { label: "Manager", value: managerCount },
    { label: "User", value: userCount },
  ];

  const values = [
    { admin: adminCount, manager: managerCount, user: userCount },
  ];

  return { UserRole, values };
};

export const valueFormatter = (item) => `${item.value}%`;
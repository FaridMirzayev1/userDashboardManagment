import usersData from "../../../users.json";

let adminCount = 0;
let managerCount = 0;
let userCount = 0;

  for (let i = 0; i < usersData.users.length; i++) {
    const currentUser = usersData.users[i];

  if (currentUser.role === "Admin") {
    adminCount += 1;
  } else if (currentUser.role === "Manager") {
    managerCount += 1;
  } else if (currentUser.role === "User") {
    userCount += 1;
  }
}

export const UserRole = [
  {
    label: "Admin",
    value: adminCount,
  },
  {
    label: "Manager",
    value: managerCount,
  },
  {
    label: "User",
    value: userCount,
  },
];
export const values = [{
  admin: adminCount,
  manager: managerCount,
  user:userCount

}]
export const valueFormatter = (item) => `${item.value}%`;

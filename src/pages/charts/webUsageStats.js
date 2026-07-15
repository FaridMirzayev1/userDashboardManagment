export const UserRole = [
  {
    label: 'Admin',
    value: 72.72,
  },
  {
    label: 'Manager',
    value: 16.38,
  },
  {
    label: 'User',
    value: 3.83,
  },
  
];

export const platforms = [
  {
    label: 'Desktop',
    value: 40.88,
  },
];

const normalize = (v, v2) => Number.parseFloat(((v * v2) / 100).toFixed(2));

export const Role = [
  
  ...UserRole.map((v) => ({
    ...v,
    label: v.label === 'Other' ? 'Other (Desktop)' : v.label,
    value: normalize(v.value, platforms[0].value),
  })),
];

export const valueFormatter = (item) => `${item.value}%`;
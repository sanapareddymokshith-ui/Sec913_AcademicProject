const LOCAL_USERS_KEY = 'local_auth_users';

const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '[]');
  } catch {
    return [];
  }
};

const writeUsers = (users) => {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
};

const normalizeProfile = (data) => ({
  user_name: data.username.trim(),
  full_name: data.fullName.trim(),
  email: data.email.trim(),
  role: data.role,
  department: data.department,
  access_level: data.accessLevel,
});

export const createLocalAccount = (data) => {
  const users = readUsers();
  const username = data.username.trim();
  const existingIndex = users.findIndex((user) => user.username.toLowerCase() === username.toLowerCase());
  const account = {
    username,
    password: data.password,
    profile: normalizeProfile(data),
  };

  if (existingIndex >= 0) {
    users[existingIndex] = account;
  } else {
    users.push(account);
  }

  writeUsers(users);

  return {
    access_token: `local-token-${Date.now()}`,
    ...account.profile,
  };
};

export const findLocalAccount = (username, password) => {
  const account = readUsers().find((user) => user.username.toLowerCase() === username.trim().toLowerCase() && user.password === password);

  if (!account) return null;

  return {
    access_token: `local-token-${Date.now()}`,
    ...account.profile,
  };
};

import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem('user_name') || null);
  const [token, setToken] = useState(localStorage.getItem('access_token') || null);
  const [role, setRole] = useState(localStorage.getItem('user_role') || null);
  const [profile, setProfile] = useState(() => {
    const stored = localStorage.getItem('user_profile');
    try {
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = (username, accessToken, userRole, userProfile = {}) => {
    const nextProfile = {
      username,
      fullName: userProfile.fullName || userProfile.full_name || username,
      email: userProfile.email || 'Not provided',
      role: userRole,
      department: userProfile.department || 'REPORTING',
      accessLevel: userProfile.accessLevel || userProfile.access_level || 'STANDARD',
    };

    setUser(username);
    setToken(accessToken);
    setRole(userRole);
    setProfile(nextProfile);
    localStorage.setItem('user_name', username);
    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('user_role', userRole);
    localStorage.setItem('user_profile', JSON.stringify(nextProfile));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setRole(null);
    setProfile(null);
    localStorage.removeItem('user_name');
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_profile');
  };

  return (
    <AuthContext.Provider value={{ user, token, role, profile, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

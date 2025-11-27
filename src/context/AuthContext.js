import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(localStorage.getItem('token') || null);
  const [isAuthenticated, setIsAuthenticated] = useState(!!userToken);

  // 登录（存储token）
  const login = (token) => {
    localStorage.setItem('token', token);
    setUserToken(token);
    setIsAuthenticated(true);
  };

  // 登出（清除token）
  const logout = () => {
    localStorage.removeItem('token');
    setUserToken(null);
    setIsAuthenticated(false);
  };

  // 注册（复用登录逻辑）
  const register = (token) => {
    login(token);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userToken, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
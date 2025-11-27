import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// 包裹需要权限的页面（如管理员面板）
export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AuthContext);

  // 未登录则跳转到登录页，已登录则显示页面内容
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return children;
}
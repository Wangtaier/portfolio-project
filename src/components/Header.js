import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // 后续会创建AuthContext

export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header style={{ 
      backgroundColor: '#333', 
      color: 'white', 
      padding: '1rem', 
      display: 'flex', 
      justifyContent: 'space-between' 
    }}>
      <div>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.2rem' }}>
          我的作品集
        </Link>
      </div>
      <nav>
        {/* 公开链接 */}
        <Link to="/projects" style={{ color: 'white', margin: '0 0.5rem' }}>项目</Link>
        <Link to="/blog" style={{ color: 'white', margin: '0 0.5rem' }}>博客</Link>
        <Link to="/contact" style={{ color: 'white', margin: '0 0.5rem' }}>联系我</Link>
        
        {/* 登录/登出状态切换 */}
        {isAuthenticated ? (
          <>
            <Link to="/admin" style={{ color: 'white', margin: '0 0.5rem' }}>管理员</Link>
            <button onClick={handleLogout} style={{ 
              background: 'transparent', 
              color: 'white', 
              border: 'none', 
              cursor: 'pointer' 
            }}>
              退出
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', margin: '0 0.5rem' }}>登录</Link>
            <Link to="/register" style={{ color: 'white', margin: '0 0.5rem' }}>注册</Link>
          </>
        )}
      </nav>
    </header>
  );
}
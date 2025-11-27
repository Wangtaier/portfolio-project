import { useState } from 'react';
import axios from 'axios'; // 确保导入axios
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  // 状态定义（确保所有变量都已声明）
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { register } = useAuth(); // 从AuthContext获取register方法
  const navigate = useNavigate(); // 路由导航

  // 输入变化处理
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 提交注册（直接使用axios，完整地址，无封装）
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 后端完整接口地址（确保后端启动在5000端口）
      const res = await axios.post(
        'http://localhost:5000/api/users/register',
        formData,
        { timeout: 10000 } // 延长超时时间，避免连接超时误判
      );
      register(res.data.token); // 存储token
      navigate('/'); // 跳转到首页
    } catch (err) {
      console.log('后端连接失败详情：', err.message);
      setError('注册失败：' + (err.message === 'Network Error' ? '后端未启动或端口错误' : err.message));
    }
  };

  // UI渲染（完整无缺失）
  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>用户注册</h1>
      {error && <p style={{ color: 'red' }}>{error}</p >}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <label>用户名</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '0.7rem', marginTop: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label>邮箱</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '0.7rem', marginTop: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label>密码</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '0.7rem', marginTop: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        <button
          type="submit"
          style={{ padding: '0.7rem', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          注册
        </button>
      </form>
    </div>
  );
}
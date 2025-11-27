import { useState, useEffect } from 'react';
import request from '../utils/request'; // 替换axios为封装的request
import { Link } from 'react-router-dom';

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        // 简化为接口后缀
        const res = await request.get('/blogs');
        setBlogs(res.data);
      } catch (err) {
        setError('博客加载失败：' + (err.response?.data?.message || err.message));
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>加载中...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red', textAlign: 'center' }}>{error}</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>我的博客</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {blogs.length === 0 ? (
          <p style={{ textAlign: 'center' }}>暂无博客数据</p >
        ) : (
          blogs.map(blog => (
            <div key={blog.id} style={{ border: '1px solid #eee', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h2 style={{ margin: '0 0 0.5rem 0' }}>
                <Link to={`/blog/${blog.id}`} style={{ color: '#333', textDecoration: 'none' }}>{blog.title}</Link>
              </h2>
              <p style={{ color: '#999', fontSize: '0.9rem', margin: '0 0 1rem 0' }}>发布时间：{blog.createdAt}</p >
              <p style={{ color: '#666', margin: '0 0 1rem 0' }}>{blog.description}</p >
              <Link to={`/blog/${blog.id}`} style={{ color: '#007bff', textDecoration: 'none' }}>阅读全文 →</Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import request from '../utils/request'; // 替换axios为封装的request

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // 简化为接口后缀
        const res = await request.get('/projects');
        setProjects(res.data);
      } catch (err) {
        setError('项目加载失败：' + (err.response?.data?.message || err.message));
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>加载中...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red', textAlign: 'center' }}>{error}</div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>我的项目</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {projects.length === 0 ? (
          <p style={{ gridColumn: '1/-1', textAlign: 'center' }}>暂无项目数据</p >
        ) : (
          projects.map(project => (
            <div key={project.id} style={{ border: '1px solid #eee', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <h3 style={{ margin: '0 0 1rem 0' }}>{project.title}</h3>
              <p style={{ color: '#666', margin: '0 0 1rem 0' }}>{project.description}</p >
              {project.content && <p style={{ fontSize: '0.9rem' }}>{project.content}</p >}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
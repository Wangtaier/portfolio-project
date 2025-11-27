import { useState, useEffect } from 'react';
import request from '../utils/request';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [isBlogFormOpen, setIsBlogFormOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);
  const [currentBlog, setCurrentBlog] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', content: '', createdAt: '' });
  const [error, setError] = useState('');

  const { isAuthenticated, userToken } = useAuth();
  const navigate = useNavigate();
  const authHeader = userToken ? { headers: { Authorization: `Bearer ${userToken}` } } : {};

  useEffect(() => {
    if (!isAuthenticated || !userToken) {
      navigate('/login');
      return;
    }
    fetchAllData();
  }, [isAuthenticated, userToken, navigate]);

  const fetchAllData = async () => {
    try {
      const projectsRes = await request.get('/projects', authHeader);
      const blogsRes = await request.get('/blogs', authHeader);
      setProjects(projectsRes.data);
      setBlogs(blogsRes.data);
    } catch (err) {
      setError('数据加载失败：' + (err.response?.data?.message || err.message));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openProjectForm = (project = null) => {
    setCurrentProject(project);
    setFormData({
      title: project?.title || '',
      description: project?.description || '',
      content: project?.content || '',
      createdAt: project?.createdAt || new Date().toISOString().split('T')[0]
    });
    setIsProjectFormOpen(true);
    setIsBlogFormOpen(false);
  };

  const openBlogForm = (blog = null) => {
    setCurrentBlog(blog);
    const formattedDate = blog?.createdAt 
      ? blog.createdAt.includes('-') ? blog.createdAt : blog.createdAt.split('/').reverse().join('-')
      : new Date().toISOString().split('T')[0];
    setFormData({
      title: blog?.title || '',
      description: blog?.description || '',
      content: blog?.content || '',
      createdAt: formattedDate
    });
    setIsBlogFormOpen(true);
    setIsProjectFormOpen(false);
  };

  const submitProject = async (e) => {
    e.preventDefault();
    try {
      if (currentProject) {
        await request.put(`/projects/${currentProject.id}`, formData, authHeader);
      } else {
        await request.post('/projects', formData, authHeader);
      }
      setIsProjectFormOpen(false);
      fetchAllData();
      setError('');
    } catch (err) {
      setError('操作失败：' + (err.response?.data?.message || err.message));
    }
  };

  const submitBlog = async (e) => {
    e.preventDefault();
    try {
      if (currentBlog) {
        await request.put(`/blogs/${currentBlog.id}`, formData, authHeader);
      } else {
        await request.post('/blogs', formData, authHeader);
      }
      setIsBlogFormOpen(false);
      fetchAllData();
      setError('');
    } catch (err) {
      setError('操作失败：' + (err.response?.data?.message || err.message));
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm('确定删除？')) return;
    try {
      await request.delete(`/projects/${id}`, authHeader);
      fetchAllData();
    } catch (err) {
      setError('删除失败：' + (err.response?.data?.message || err.message));
    }
  };

  const deleteBlog = async (id) => {
    if (!window.confirm('确定删除？')) return;
    try {
      await request.delete(`/blogs/${id}`, authHeader);
      fetchAllData();
    } catch (err) {
      setError('删除失败：' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>管理员面板</h1>
      {error && <p style={{ color: 'red' }}>{error}</p >}

      <div style={{ margin: '2rem 0', gap: '1rem', display: 'flex' }}>
        <button onClick={() => openProjectForm()} style={{ padding: '0.7rem 1.5rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
          新增项目
        </button>
        <button onClick={() => openBlogForm()} style={{ padding: '0.7rem 1.5rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
          新增博客
        </button>
      </div>

      {isProjectFormOpen && (
        <form onSubmit={submitProject} style={{ border: '1px solid #eee', padding: '2rem', marginBottom: '3rem' }}>
          <h2>{currentProject ? '编辑项目' : '新增项目'}</h2>
          <div style={{ margin: '1rem 0', gap: '1rem', display: 'flex', flexDirection: 'column' }}>
            <div>
              <label>标题</label>
              <input type="text" name="title" value={formData.title} onChange={handleInputChange} required style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div>
              <label>描述</label>
              <textarea name="description" value={formData.description} onChange={handleInputChange} required rows="3" style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div>
              <label>详情</label>
              <textarea name="content" value={formData.content} onChange={handleInputChange} rows="5" style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div style={{ gap: '1rem', display: 'flex' }}>
              <button type="submit" style={{ padding: '0.7rem 1.5rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>提交</button>
              <button type="button" onClick={() => setIsProjectFormOpen(false)} style={{ padding: '0.7rem 1.5rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}>取消</button>
            </div>
          </div>
        </form>
      )}

      {isBlogFormOpen && (
        <form onSubmit={submitBlog} style={{ border: '1px solid #eee', padding: '2rem', marginBottom: '3rem' }}>
          <h2>{currentBlog ? '编辑博客' : '新增博客'}</h2>
          <div style={{ margin: '1rem 0', gap: '1rem', display: 'flex', flexDirection: 'column' }}>
            <div>
              <label>标题</label>
              <input type="text" name="title" value={formData.title} onChange={handleInputChange} required style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div>
              <label>简介</label>
              <textarea name="description" value={formData.description} onChange={handleInputChange} required rows="3" style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div>
              <label>内容</label>
              <textarea name="content" value={formData.content} onChange={handleInputChange} required rows="8" style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div>
              <label>发布日期</label>
              <input type="date" name="createdAt" value={formData.createdAt} onChange={handleInputChange} style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }} />
            </div>
            <div style={{ gap: '1rem', display: 'flex' }}>
              <button type="submit" style={{ padding: '0.7rem 1.5rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>提交</button>
              <button type="button" onClick={() => setIsBlogFormOpen(false)} style={{ padding: '0.7rem 1.5rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}>取消</button>
            </div>
          </div>
        </form>
      )}

      <div style={{ marginBottom: '4rem' }}>
        <h2>项目管理</h2>
        {projects.length === 0 ? (
          <p>暂无项目</p >
        ) : (
          <div style={{ gap: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {projects.map(project => (
              <div key={project.id} style={{ border: '1px solid #eee', padding: '1rem', position: 'relative' }}>
                <button onClick={() => deleteProject(project.id)} style={{ position: 'absolute', top: '10px', right: '10px', background: 'none', border: 'none', color: 'red' }}>×</button>
                <h3>{project.title}</h3>
                <p>{project.description}</p >
                <button onClick={() => openProjectForm(project)} style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', marginTop: '1rem' }}>编辑</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2>博客管理</h2>
        {blogs.length === 0 ? (
          <p>暂无博客</p >
        ) : (
          <div style={{ gap: '1rem', display: 'flex', flexDirection: 'column' }}>
            {blogs.map(blog => (
              <div key={blog.id} style={{ border: '1px solid #eee', padding: '1rem', position: 'relative' }}>
                <button onClick={() => deleteBlog(blog.id)} style={{ position: 'absolute', top: '10px', right: '10px', background: 'none', border: 'none', color: 'red' }}>×</button>
                <h3>{blog.title}</h3>
                <p>发布时间：{blog.createdAt}</p >
                <p>{blog.description}</p >
                <button onClick={() => openBlogForm(blog)} style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', marginTop: '1rem' }}>编辑</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
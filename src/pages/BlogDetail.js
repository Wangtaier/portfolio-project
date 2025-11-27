import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function BlogDetail() {
  const { id } = useParams(); // 获取URL中的博客ID
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [comment, setComment] = useState('');
  const { isAuthenticated } = useAuth();

  // 获取博客详情
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`http://你的后端API地址/api/blog/${id}`);
        setBlog(res.data);
      } catch (err) {
        setError('博客加载失败');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  // 提交评论（仅登录用户可用）
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    try {
      await axios.post(`http://你的后端API地址/api/blog/${id}/comments`, {
        content: comment
      });
      setComment('');
      // 重新加载博客数据（更新评论）
      const res = await axios.get(`http://你的后端API地址/api/blog/${id}`);
      setBlog(res.data);
    } catch (err) {
      alert('评论提交失败');
    }
  };

  if (loading) return <div style={{ padding: '1rem' }}>加载博客详情中...</div>;
  if (error || !blog) return <div style={{ color: 'red', padding: '1rem' }}>{error || '博客不存在'}</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>{blog.title}</h1>
      <p style={{ color: '#666', margin: '0 0 2rem 0' }}>
        发布时间：{new Date(blog.createdAt).toLocaleString()}
      </p >
      <div style={{ lineHeight: '1.8' }}>
        {blog.content}
      </div>

      {/* 评论区 */}
      <div style={{ marginTop: '3rem' }}>
        <h3>评论 ({blog.comments?.length || 0})</h3>
        {isAuthenticated ? (
          <form onSubmit={handleCommentSubmit} style={{ margin: '1rem 0' }}>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="写下你的评论..."
              style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }}
              rows="3"
            ></textarea>
            <button 
              type="submit" 
              style={{ 
                backgroundColor: '#007bff', 
                color: 'white', 
                border: 'none', 
                padding: '0.5rem 1rem',
                cursor: 'pointer'
              }}
            >
              提交评论
            </button>
          </form>
        ) : (
          <p style={{ color: '#666' }}>
            <a href=" " style={{ color: '#007bff' }}>登录</a > 后可发表评论
          </p >
        )}

        {/* 评论列表 */}
        <div style={{ marginTop: '1rem' }}>
          {blog.comments?.length > 0 ? (
            blog.comments.map(comment => (
              <div 
                key={comment._id} 
                style={{ 
                  borderTop: '1px solid #eee', 
                  padding: '1rem 0',
                  margin: '0.5rem 0'
                }}
              >
                <p style={{ margin: '0 0 0.2rem 0' }}>
                  <strong>{comment.user?.username || '匿名用户'}</strong>
                </p >
                <p style={{ margin: '0', color: '#444' }}>{comment.content}</p >
                <p style={{ margin: '0.2rem 0 0 0', color: '#999', fontSize: '0.9rem' }}>
                  {new Date(comment.createdAt).toLocaleString()}
                </p >
              </div>
            ))
          ) : (
            <p style={{ color: '#666' }}>暂无评论</p >
          )}
        </div>
      </div>
    </div>
  );
}
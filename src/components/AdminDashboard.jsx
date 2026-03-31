import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../data/data';
import AdminBlogForm from './AdminBlogForm';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  
  // Initialize blogs from localStorage or use default BLOG_POSTS
  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem('blogPosts');
    return saved ? JSON.parse(saved) : BLOG_POSTS;
  });
  
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');

  // Check authentication
  useEffect(() => {
    if (!localStorage.getItem('adminAuthenticated')) {
      navigate('/admin');
    }
  }, [navigate]);

  // Save blogs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('blogPosts', JSON.stringify(blogs));
  }, [blogs]);

  // Filter blogs
  const filteredBlogs = filter === 'all' 
    ? blogs 
    : blogs.filter(b => b.status === filter);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    navigate('/admin');
  };

  // Handle add new blog
  const handleAddBlog = () => {
    setEditingId(null);
    setShowForm(true);
  };

  // Handle edit blog
  const handleEditBlog = (id) => {
    setEditingId(id);
    setShowForm(true);
  };

  // Handle save blog
  const handleSaveBlog = (blogData) => {
    if (editingId) {
      // Update existing blog
      setBlogs(blogs.map(b => b.id === editingId ? { ...blogData, id: editingId } : b));
    } else {
      // Add new blog
      const newId = Math.max(...blogs.map(b => b.id), 0) + 1;
      setBlogs([...blogs, { ...blogData, id: newId }]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  // Handle delete blog
  const handleDeleteBlog = (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      setBlogs(blogs.filter(b => b.id !== id));
    }
  };

  // Handle publish/unpublish
  const handleToggleStatus = (id) => {
    setBlogs(blogs.map(b => 
      b.id === id 
        ? { ...b, status: b.status === 'published' ? 'draft' : 'published' }
        : b
    ));
  };

  const editingBlog = editingId ? blogs.find(b => b.id === editingId) : null;

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-header-content">
          <h1>Blog Management</h1>
          <div className="admin-header-buttons">
            <button onClick={() => navigate('/')} className="view-blog-btn">View Blog</button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <div className="admin-container">
        {/* Stats */}
        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-number">{blogs.length}</div>
            <div className="stat-label">Total Posts</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{blogs.filter(b => b.status === 'published').length}</div>
            <div className="stat-label">Published</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{blogs.filter(b => b.status === 'draft').length}</div>
            <div className="stat-label">Drafts</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="admin-content">
          {showForm ? (
            <AdminBlogForm
              blog={editingBlog}
              onSave={handleSaveBlog}
              onCancel={() => {
                setShowForm(false);
                setEditingId(null);
              }}
            />
          ) : (
            <>
              {/* Toolbar */}
              <div className="admin-toolbar">
                <button onClick={handleAddBlog} className="btn-primary">
                  + New Post
                </button>
                <div className="filter-tabs">
                  <button
                    className={`tab ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                  >
                    All ({blogs.length})
                  </button>
                  <button
                    className={`tab ${filter === 'published' ? 'active' : ''}`}
                    onClick={() => setFilter('published')}
                  >
                    Published ({blogs.filter(b => b.status === 'published').length})
                  </button>
                  <button
                    className={`tab ${filter === 'draft' ? 'active' : ''}`}
                    onClick={() => setFilter('draft')}
                  >
                    Drafts ({blogs.filter(b => b.status === 'draft').length})
                  </button>
                </div>
              </div>

              {/* Blog List */}
              <div className="blogs-table">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBlogs.length > 0 ? (
                      filteredBlogs.map(blog => (
                        <tr key={blog.id}>
                          <td className="title-cell">{blog.title}</td>
                          <td>{blog.category}</td>
                          <td>
                            <span className={`status-badge ${blog.status}`}>
                              {blog.status}
                            </span>
                          </td>
                          <td>
                            {new Date(blog.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </td>
                          <td className="actions">
                            <button
                              onClick={() => handleToggleStatus(blog.id)}
                              className="btn-status"
                              title={blog.status === 'published' ? 'Move to Draft' : 'Publish'}
                            >
                              {blog.status === 'published' ? '🔓 Unpublish' : '🔒 Publish'}
                            </button>
                            <button
                              onClick={() => handleEditBlog(blog.id)}
                              className="btn-edit"
                              title="Edit"
                            >
                              ✎ Edit
                            </button>
                            <button
                              onClick={() => handleDeleteBlog(blog.id)}
                              className="btn-delete"
                              title="Delete"
                            >
                              🗑 Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="no-data">
                          No posts found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import './AdminBlogForm.css';

export default function AdminBlogForm({ blog, onSave, onCancel }) {
  const [formData, setFormData] = useState(() => {
    if (blog) {
      return {
        ...blog,
        tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : (blog.tags || ''),
      };
    }
    return {
      title: '',
      excerpt: '',
      content: '',
      category: '',
      tags: '',
      author: 'Anil Jiragyale',
      date: new Date().toISOString().split('T')[0],
      status: 'draft',
    };
  });

  const [errors, setErrors] = useState({});

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.excerpt.trim()) newErrors.excerpt = 'Excerpt is required';
    if (!formData.content.trim()) newErrors.content = 'Content is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Format tags - handle both string and array inputs
    const tagsArray = typeof formData.tags === 'string'
      ? formData.tags
          .split(',')
          .map(tag => tag.trim())
          .filter(tag => tag)
      : Array.isArray(formData.tags)
      ? formData.tags
      : [];

    onSave({
      ...formData,
      tags: tagsArray,
    });
  };

  return (
    <div className="blog-form-container">
      <div className="form-header">
        <h2>{blog ? 'Edit Blog Post' : 'Create New Blog Post'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="blog-form">
        {/* Title */}
        <div className="form-group">
          <label htmlFor="title">
            Title <span className="required">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter blog post title"
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
        </div>

        {/* Excerpt */}
        <div className="form-group">
          <label htmlFor="excerpt">
            Excerpt <span className="required">*</span>
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            placeholder="Brief summary of the post (shown in listings)"
            rows="3"
            className={errors.excerpt ? 'error' : ''}
          />
          {errors.excerpt && <span className="error-msg">{errors.excerpt}</span>}
        </div>

        {/* Content */}
        <div className="form-group">
          <label htmlFor="content">
            Content <span className="required">*</span>
          </label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your blog post content here. Separate paragraphs with empty lines."
            rows="12"
            className={errors.content ? 'error' : ''}
          />
          {errors.content && <span className="error-msg">{errors.content}</span>}
          <small>Tip: Separate paragraphs with blank lines for better formatting</small>
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="category">
            Category <span className="required">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={errors.category ? 'error' : ''}
          >
            <option value="">Select a category</option>
            <option value="AI/ML">AI/ML</option>
            <option value="Web Development">Web Development</option>
            <option value="Data Engineering">Data Engineering</option>
            <option value="DevOps">DevOps</option>
            <option value="Personal">Personal</option>
            <option value="Other">Other</option>
          </select>
          {errors.category && <span className="error-msg">{errors.category}</span>}
        </div>

        {/* Tags */}
        <div className="form-group">
          <label htmlFor="tags">Tags</label>
          <input
            type="text"
            id="tags"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="Enter tags separated by commas (e.g., React, Python, FastAPI)"
          />
          <small>Tags help readers find your posts</small>
        </div>

        <div className="form-row">
          {/* Author */}
          <div className="form-group">
            <label htmlFor="author">Author</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Author name"
            />
          </div>

          {/* Date */}
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Status */}
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="draft">Draft (Not visible to public)</option>
            <option value="published">Published (Visible to public)</option>
          </select>
          <small>
            {formData.status === 'draft'
              ? '📝 This post is saved as a draft and not visible to the public.'
              : '✓ This post is published and visible to readers.'}
          </small>
        </div>

        {/* Buttons */}
        <div className="form-actions">
          <button type="submit" className="btn-submit">
            {blog ? 'Update Post' : 'Create Post'}
          </button>
          <button type="button" onClick={onCancel} className="btn-cancel">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

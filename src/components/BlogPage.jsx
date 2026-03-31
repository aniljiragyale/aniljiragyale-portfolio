import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../data/data';
import './BlogPage.css';

export default function BlogPage() {
  // Read from localStorage if available, otherwise use default BLOG_POSTS
  const [blogs, setBlogData] = useState(() => {
    const saved = localStorage.getItem('blogPosts');
    return saved ? JSON.parse(saved) : BLOG_POSTS;
  });
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  // Get unique categories
  const categories = ['All', ...new Set(blogs.map(b => b.category))];
  
  // Filter posts by category and status
  const filteredBlogs = selectedCategory === 'All'
    ? blogs.filter(b => b.status === 'published')
    : blogs.filter(b => b.category === selectedCategory && b.status === 'published');

  return (
    <section id="blog" className="blog-section">
      <div className="container">
        <div className="section-header">
          <h2>Blog</h2>
          <p>Insights on AI, Full Stack Development & Technology</p>
        </div>

        {/* Category Filter */}
        <div className="blog-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="blog-grid">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map(post => (
              <article key={post.id} className="blog-card">
                <div className="blog-card-content">
                  <div className="blog-meta">
                    <span className="blog-category">{post.category}</span>
                    <span className="blog-date">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  
                  <div className="blog-tags">
                    {post.tags && post.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>

                  <button
                    className="read-more-btn"
                    onClick={() => navigate(`/blog/${post.id}`)}
                  >
                    Read More →
                  </button>
                </div>
              </article>
            ))
          ) : (
            <p className="no-posts">No posts found in this category.</p>
          )}
        </div>
      </div>
    </section>
  );
}

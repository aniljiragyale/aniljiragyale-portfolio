import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../data/data';
import './BlogPost.css';

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find(p => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="blog-post-container">
        <div className="container">
          <div className="post-not-found">
            <h2>Post Not Found</h2>
            <p>The blog post you're looking for doesn't exist.</p>
            <button onClick={() => navigate('/blog')} className="back-btn">
              ← Back to Blog
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-container">
      <div className="container">
        <button onClick={() => navigate('/blog')} className="back-btn">
          ← Back to Blog
        </button>

        <article className="blog-post">
          {/* Header */}
          <header className="post-header">
            <div className="post-meta-header">
              <span className="post-category">{post.category}</span>
              <span className="post-date-header">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-author">By {post.author}</p>
          </header>

          {/* Content */}
          <div className="post-content">
            {post.content.split('\n\n').map((paragraph, i) => (
              <p key={i} className="post-paragraph">
                {paragraph.split('\n').map((line, j) => (
                  <React.Fragment key={j}>
                    {line}
                    {j < paragraph.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            ))}
          </div>

          {/* Footer */}
          <footer className="post-footer">
            <div className="post-tags">
              <strong>Tags:</strong>
              {post.tags && post.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </footer>
        </article>

        {/* Navigation */}
        <nav className="post-nav">
          <button onClick={() => navigate('/blog')} className="nav-btn">
            ← All Posts
          </button>
        </nav>
      </div>
    </div>
  );
}

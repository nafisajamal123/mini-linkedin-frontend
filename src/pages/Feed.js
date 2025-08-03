import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');

  const authorId = localStorage.getItem('userId');

  const fetchPosts = async () => {
    const res = await axios.get('http://localhost:8000/api/v1/posts');
    setPosts(res.data);
  };

  const handlePost = async (e) => {
    e.preventDefault();
    if (content.trim() === '') return;
    await axios.post('http://localhost:8000/api/v1/posts', { content, authorId });
    setContent('');
    fetchPosts();
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="feed-container">
      <Navbar />
      <h2>Public Feed</h2>
      <form onSubmit={handlePost}>
        <textarea placeholder="Write something..." value={content} onChange={e => setContent(e.target.value)} />
        <button type="submit">Post</button>
      </form>
      <div className="posts">
        {posts.map(post => (
          <div key={post._id} className="post">
            <p><strong>{post.author?.name || "Unknown"}</strong></p>
            <p>{post.content}</p>
            <p className="timestamp">{new Date(post.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

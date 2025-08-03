import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) setUser(storedUser);
  }, []);

  useEffect(() => {
    const fetchUserPosts = async () => {
      if (!userId) return;
      const res = await axios.get(`http://localhost:8000/api/v1/posts?authorId=${userId}`);
      setUserPosts(res.data);
    };
    fetchUserPosts();
  }, [userId]);

  if (!user) return <p>Please log in to view your profile.</p>;

  return (
    <div className="profile-container">
      <Navbar />
      <h2>My Profile</h2>
      <div className="profile-box">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Bio:</strong> {user.bio}</p>
      </div>

      <h3>My Posts</h3>
      <div className="posts">
        {userPosts.map(post => (
          <div key={post._id} className="post">
            <p>{post.content}</p>
            <p className="timestamp">{new Date(post.createdAt).toLocaleString()}</p>
          </div>
        ))}
        {userPosts.length === 0 && <p>You haven’t posted anything yet.</p>}
      </div>
    </div>
  );
}

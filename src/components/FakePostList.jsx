
import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [userId, setUserId] = useState("all");

  const fetchPosts = async () => {
    const res = await axios.get("https://dummyjson.com/posts");
    setPosts(res.data.posts);
    setFiltered(res.data.posts);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilter = (id) => {
    setUserId(id);
    if (id === "all") {
      setFiltered(posts);
    } else {
      setFiltered(posts.filter(p => p.userId === Number(id)));
    }
  };

  return (
    <div>
      <h2>Fake API Posts</h2>

      <button onClick={fetchPosts}>Refresh</button>

      <div style={{margin:"10px 0"}}>
        <label>Filter by UserId: </label>
        <select value={userId} onChange={(e)=>handleFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
        </select>
      </div>

      {filtered.map((p) => (
        <div key={p.id} className="card">
          <p><b>Title:</b> {p.title}</p>
          <p>{p.body}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;

import { use, useState } from "react";

const styles = {
  border: "2px solid gray",
};

export default function Posts({ postPromise }) {
  const [search, setSearch] = useState("");
  const posts = use(postPromise);
  const firstTenPosts = posts.slice(0, 10);
  const filteredPosts = firstTenPosts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <input
        type="text"
        placeholder="Search posts"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredPosts.length === 0 ? (
        <p>No posts found</p>
      ) : (
        filteredPosts.map(({ id, title, body }) => (
          <div key={id} style={styles}>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))
      )}
    </div>
  );
}

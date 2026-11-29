import { use } from "react";

const styles = {
  border: "2px solid gray",
  listStyleType: "none",
};

export default function Posts({ postPromise }) {
  const posts = use(postPromise);
  const firstTenPosts = posts.slice(0, 10);
  return (
    <div>
      {firstTenPosts.map((post) => (
        <ul key={post.id} style={styles}>
          <li>{post.title}</li>
          <li>{post.body}</li>
        </ul>
      ))}
    </div>
  );
}

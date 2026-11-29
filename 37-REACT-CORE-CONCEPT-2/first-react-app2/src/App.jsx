import { Suspense } from "react";
import Users from "./components/Users";
import Posts from "./components/Posts";
import "./App.css";

// const usersPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
//   (res) => res.json(),
// );

const fetchPosts = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    return data;
  } catch (err) {
    console.log(err);
  }
};

const postPromise = fetchPosts();

export default function App() {
  return (
    <div>
      {/* <Suspense fallback={<p>Users are loading...</p>}>
        <Users usersPromise={usersPromise} />
      </Suspense> */}

      <Suspense fallback={<p>Posts are loading...</p>}>
        <Posts postPromise={postPromise} />
      </Suspense>
    </div>
  );
}

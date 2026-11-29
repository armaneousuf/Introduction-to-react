import { Suspense } from "react";
import Users from "./components/Users";
import "./App.css";

const usersPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json(),
);

export default function App() {
  return (
    <div>
      <Suspense fallback={<p>Users are loading...</p>}>
        <Users usersPromise={usersPromise} />
      </Suspense>
    </div>
  );
}

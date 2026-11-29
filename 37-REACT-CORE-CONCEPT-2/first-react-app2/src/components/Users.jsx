import { use } from "react";

export default function Users({ usersPromise }) {
  const styles = {
    border: "2px solid gray",
  };
  const users = use(usersPromise);
  return (
    <ul style={{listStyleType: 'none'}}>
      {users.map(({ id, name, email, company }) => (
        <li key={id}>
          <div style={styles}>
            <p>{name}</p>
            <p>{email}</p>
            <p style={{textDecoration: 'underline wavy #007700 2px'}}>{company.name}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

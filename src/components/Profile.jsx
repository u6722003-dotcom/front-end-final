import { useUser } from "../contexts/UserProvider";

export default function Profile() {

  const { user } = useUser();

  return (
    <div>
      <h2>User Profile</h2>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}
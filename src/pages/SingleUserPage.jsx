import { useParams } from "react-router-dom";

export default function SingleUserPage() {
  const { id } = useParams();
  return (
    <div>
      <h1>User Details</h1>
      <p>User ID: {id}</p>
    </div>
  );
}

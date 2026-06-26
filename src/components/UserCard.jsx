import { FaEnvelope, FaPhone, FaGlobe, FaBuilding } from "react-icons/fa";

const UserCard = ({ user }) => {
  return (
    <div className="card">
      <h2>{user.name}</h2>
      <h4>@{user.username}</h4>

      <p>
        <FaEnvelope /> {user.email}
      </p>

      <p>
        <FaPhone /> {user.phone}
      </p>

      <p>
        <FaGlobe /> {user.website}
      </p>

      <p>
        <FaBuilding /> {user.company.name}
      </p>
    </div>
  );
};

export default UserCard;
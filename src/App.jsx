import { useState, useMemo } from "react";
import useFetch from "./hooks/useFetch";
import Loader from "./components/Loader";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
  const {
    data: users,
    loading,
    error,
    refetch,
  } = useFetch("https://jsonplaceholder.typicode.com/users");

  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>{error}</h2>

        <button onClick={refetch}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container">

      <h1>React Custom Hook Demo</h1>

      <p className="subtitle">
        Fetching Users using a Custom Hook
      </p>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <button
        className="refresh-btn"
        onClick={refetch}
      >
        Refresh Users
      </button>

      <div className="grid">

        {filteredUsers.length > 0 ? (

          filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
            />
          ))

        ) : (

          <h2>No users found.</h2>

        )}

      </div>

    </div>
  );
}

export default App;
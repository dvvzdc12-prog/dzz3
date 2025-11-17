
import React from "react";

const User = ({ user }) => {
  return (
    <div className="border p-4 mb-2 rounded shadow">
      <h2 className="text-xl font-semibold">{user.name}</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
    </div>
  );
};

export default User;


import React from "react";
import User from "./components/User";

function App() {
  const users = [
    {
      id: 1,
      name: "Leanne Graham",
      username: "Bret",
      phone: "1-770-736-8031 x56442",
    },
    {
      id: 2,
      name: "Ervin Howell",
      username: "Antonette",
      phone: "010-692-6593 x09125",
    },
  ];

  return (
    <div className="App p-4">
      <h1 className="text-2xl font-bold mb-4">Список пользователей</h1>
      {users.map((user) => (
        <User key={user.id} user={user} />
      ))}
    </div>
  );
}

export default App;

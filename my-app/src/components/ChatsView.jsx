import axios from "axios";
import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import ChatBox from "./ChatBox";

export default function ChatsView() {
  const { user } = useUser();
  const [allUsers, setAllUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [currentChatUser, setCurrentChatUser] = useState(null);

  useEffect(() => {
    async function getAllUsersData() {
      try {
        const response = await axios.get("http://localhost:8000/allUsers");

        console.log(response.data.allUsers);

        const filteredUsers = response.data.allUsers.filter((userData) => {
          const sameId = Number(userData.id) === Number(user.id);
          const sameRole =
            userData.role?.toLowerCase() === user.role?.toLowerCase();

          // exclude same user with same role
          return !(sameId && sameRole);
        });

        setAllUsers(filteredUsers);
      } catch (err) {
        console.error(err);
      }
    }

    getAllUsersData();
  }, [user]);

  //handleChange defined properly
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setFilteredUsers([]);
    } else {
      const results = allUsers.filter((user) => {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        return fullName.includes(value.toLowerCase());
      });
      setFilteredUsers(results);
    }
  };

  //handleSelect moved *outside* handleChange
  const handleSelect = (user) => {
    setQuery(`${user.firstName} ${user.lastName}`);
    setFilteredUsers([]);
    setCurrentChatUser(user);
  };

  console.log(allUsers);

  return (
    <div className="channels-main-div">
      <div className="channels-selection-view relative w-80">
        <div>
          <input
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search user..."
            className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {filteredUsers.length > 0 && (
            <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {filteredUsers.map((user, index) => (
                <li
                  key={index}
                  onClick={() => handleSelect(user)}
                  className="p-2 cursor-pointer hover:bg-blue-100"
                >
                  {user.firstName} {user.lastName}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <p>Chats</p>
        </div>
      </div>
      {currentChatUser !== null && (
        <ChatBox sender={user} receiver={currentChatUser} />
      )}
    </div>
  );
}

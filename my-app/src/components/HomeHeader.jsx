import { useState } from "react";
import { useUser } from "../context/UserContext";
import "../styles/homeHeaderStyle.css";
import Menu from "./Menu";

export default function HomeHeader() {
  const { user, logOut } = useUser();
  const [menu, setMenu] = useState(false);

  return (
    <div className="main-home-header-div" onClick={() => setMenu(false)}>
      <div></div>
      <input type="text" />

      <div
        className="name-image"
        onClick={(e) => {
          e.stopPropagation();
          if (!menu) {
            setMenu(true);
          }
        }}
      >
        <img src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png" />
        <p>
          {user.firstName} {user.lastName}
        </p>
        {menu && (
          <Menu
            userRole={user.role}
            hideMenu={() => setMenu(false)}
            logOut={logOut}
          />
        )}
      </div>
    </div>
  );
}

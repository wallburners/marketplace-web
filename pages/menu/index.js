import { Header, Icon, Menu } from "app/components";
import { useState, useEffect } from "react";

function MenuInIcon() {
  const  [showMenu, setShowMenu] = useState(false);

  const getPageForLn =
    (typeof window !== "undefined" && typeof window.pnft_getPageForLn === "function")
    ? window.pnft_getPageForLn
    : undefined;

  return (
    <div style={{ backgroundColor: "#121212" }}>
      {showMenu &&
        <Menu
          getPageForLn={getPageForLn}
          onClose={() => setShowMenu(false)}
        />
      }
      <Icon name="menu" pointer onClick={() => setShowMenu(true)} />
    </div>
  );
}

export default function menu() {
  return <MenuInIcon />
}

menu.getInitialProps = async () => {
  return {};
};

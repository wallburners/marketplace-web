import { Header, Icon, Menu } from "app/components";
import { useState, useEffect } from "react";

export default function menu() {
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

import React from "react";
import { Icon } from "app/components";
import { Dropdown } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Utils } from "app/utils";

function ButtonWithDropdown({ icon, children }) {
  const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
    <Icon
      ref={ref}
      name={icon}
      pointer
      onClick={e => {
        e.preventDefault();
        onClick(e);
      }}
    />
  ));

  return (
    <Dropdown align="start">
      <Dropdown.Toggle as={CustomToggle} id={Utils.random(8)} />
      {children}
    </Dropdown>
  );
}

ButtonWithDropdown.Menu = React.forwardRef(({ children }, ref) => <Dropdown.Menu>{children}</Dropdown.Menu>);
ButtonWithDropdown.Item = React.forwardRef(({ onClick, children }, ref) => (
  <Dropdown.Item onClick={onClick}>{children}</Dropdown.Item>
));

export default ButtonWithDropdown;

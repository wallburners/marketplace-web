import React from "react";
import { Button, Icon } from "app/components";
import { Dropdown } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Utils } from "app/utils";
import style from "./ButtonWithDropdown.module.scss";

function ButtonWithDropdown({ icon, label, children }) {
  const CustomToggle = React.forwardRef(({ children, onClick }, ref) => {
    if (icon) {
      return (
        <Icon
          ref={ref}
          name={icon}
          pointer
          onClick={e => {
            e.preventDefault();
            onClick(e);
          }}
        />
      );
    }
    return (
      <Button
        ref={ref}
        onClick={e => {
          e.preventDefault();
          onClick(e);
        }}
      >
        <span className={style.label}> {label}</span> <Icon name="chevron-down" size={16} />
      </Button>
    );
  });

  return (
    <Dropdown drop="start" >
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

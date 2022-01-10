import style from "./ButtonWithIcon.module.scss";
import PropTypes from "prop-types";
import { Button, Icon } from "app/components";

export default function ButtonWithIcon({ type, icon, iconSize = 24, responsive, onClick, children }) {
  return (
    <Button type={type} onClick={onClick}>
      <Icon size={iconSize} name={icon} />

      <span className={`${style.text} ${responsive ? style.responsive : ""}`}>{children}</span>
    </Button>
  );
}

ButtonWithIcon.propTypes = {
  icon: PropTypes.oneOf(["share", "heart_inactive", "user"]),
};

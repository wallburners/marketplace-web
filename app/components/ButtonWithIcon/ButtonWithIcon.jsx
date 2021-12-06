import style from "./ButtonWithIcon.module.scss";
import PropTypes from "prop-types";
import { Button, Icon } from "app/components";

export default function ButtonWithIcon({ icon, children }) {
  return (
    <Button>
      <Icon name={icon} />
      <span className={style.text}>{children}</span>
    </Button>
  );
}

ButtonWithIcon.propTypes = {
  icon: PropTypes.oneOf(["share", "heart_inactive", "user"]),
};

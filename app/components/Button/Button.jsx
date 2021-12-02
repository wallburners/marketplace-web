import style from "./Button.module.scss";
import PropTypes from "prop-types";

export default function Button({ type = "small-outlined", stretch = false, children }) {
  return <div className={`${style.button} ${stretch && style.stretch} ${type && style[type]}`}>{children}</div>;
}

Button.propTypes = {
  type: PropTypes.oneOf(["small-outlined", "large-outlined"]),
};

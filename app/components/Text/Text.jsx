import style from "./Text.module.scss";
import PropTypes from "prop-types";

export default function Text({ type = "normal", color, children }) {
  return <span className={`${style[type]} ${color ? style[color] : ""}`}>{children}</span>;
}

Text.propTypes = {
  type: PropTypes.oneOf(["h1", "h2", "h3", "h4", "h5", "small", "normal", "bold", "mute"]),
  color: PropTypes.string,
};

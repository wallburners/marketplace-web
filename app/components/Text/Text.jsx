import style from "./Text.module.scss";
import PropTypes from "prop-types";

export default function Text({ type = "normal", color, children }) {
  return (
    <div className={style[type]} style={color ? { color } : {}}>
      {children}
    </div>
  );
}

Text.propTypes = {
  type: PropTypes.oneOf(["h1", "h2", "h3", "normal", "bold"]),
  color: PropTypes.string,
};

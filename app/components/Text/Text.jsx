import style from "./Text.module.scss";
import PropTypes from "prop-types";
import Link from "next/link";

export default function Text({ type = "normal", color, children, linkTo, locale, targetBlank }) {
  const Element = () => <span className={`${style.text} ${style[type]} ${color && style[color]}`}>{children}</span>;

  function wrap() {
    if (linkTo) {
      return (
        <Link href={linkTo} {...(locale ? { locale: locale } : "")}>
          <a {...(targetBlank ? { target: "_blank" } : "")} className={style.link}>
            <Element />
          </a>
        </Link>
      );
    }
    return <Element />;
  }

  return wrap();
}

Text.propTypes = {
  type: PropTypes.oneOf(["h1", "h2", "h3", "h4", "h5", "small", "normal", "bold", "mute"]),
  color: PropTypes.string,
};

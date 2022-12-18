import style from "./Text.module.scss";
import PropTypes from "prop-types";
import Link from "next/link";
import { useContext } from "react";
import { SkinContext } from "app/context";

export default function Text({
  type = "normal",
  color,
  children,
  linkTo,
  locale,
  targetBlank,
  onClick
}) {
  const skin = useContext(SkinContext);
  const Element = () => <span className={`${style[type]} ${color && style[color]} ${(onClick || linkTo) && style.link} ${style[skin]}`} onClick={onClick}>{children}</span>;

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

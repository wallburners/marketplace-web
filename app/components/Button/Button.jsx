import style from "./Button.module.scss";
import PropTypes from "prop-types";
import Link from "next/link";
import { Loader } from "app/components";

export default function Button({
  type = "small-outlined",
  stretch = false,
  onClick,
  linkTo,
  disabled,
  loading = false,
  children,
}) {
  if (loading) {
    disabled = loading;
  }

  if (linkTo) {
    return (
      <Link href={linkTo}>
        <a className={`${style.button} ${stretch && style.stretch} ${type && style[type]}`}>{children}</a>
      </Link>
    );
  }
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`${style.button} ${stretch && style.stretch} ${disabled && style.disabled} ${type && style[type]}`}
    >
      {loading ? <Loader /> : children}
    </button>
  );
}

Button.propTypes = {
  type: PropTypes.oneOf([
    "small-outlined",
    "small-outlined-muted",
    "small-outlined-orange",
    "large-outlined",
    "large-outlined-orange",
    "large",
    "small",
  ]),
};

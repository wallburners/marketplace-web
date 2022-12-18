import style from "./Button.module.scss";
import Link from "next/link";
import { Loader } from "app/components";
import React from "react";
import { useSkin } from "app/context";

export default React.forwardRef(
  (
    {
      type = "small-outlined",
      stretch = false,
      onClick,
      linkTo,
      targetBlank,
      disabled,
      loading = false,
      children,
      submit = false,
    },
    ref
  ) => {
    const skin = useSkin();

    if (loading) {
      disabled = loading;
    }

    const classes = [
      style.button,
      stretch && style.stretch,
      disabled && style.disabled,
      type && style[type],
      style[skin],
    ].join(" ");
    if (linkTo) {
      return (
        <Link ref={ref} href={linkTo}>
          <a
            {...(targetBlank ? { target: "_blank" } : "")}
            className={classes}
          >
            {children}
          </a>
        </Link>
      );
    }
    return (
      <button
        ref={ref}
        disabled={disabled}
        onClick={onClick}
        type={submit !== false ? 'submit' : 'button'}
        className={classes}
      >
        {loading ? <Loader /> : children}
      </button>
    );
  }
);

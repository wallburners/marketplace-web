import style from "./Button.module.scss";
import Link from "next/link";
import { Loader } from "app/components";
import React from "react";

export default React.forwardRef(
  (
    { type = "small-outlined", stretch = false, onClick, linkTo, targetBlank, disabled, loading = false, children, submit = false },
    ref
  ) => {
    if (loading) {
      disabled = loading;
    }

    if (linkTo) {
      return (
        <Link ref={ref} href={linkTo}>
          <a
            {...(targetBlank ? { target: "_blank" } : "")}
            className={`${style.button} ${stretch && style.stretch} ${type && style[type]}`}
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
        className={`${style.button} ${stretch && style.stretch} ${disabled && style.disabled} ${type && style[type]}`}
      >
        {loading ? <Loader /> : children}
      </button>
    );
  }
);

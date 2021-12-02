import style from "./ButtonWithIcon.module.scss";
import PropTypes from "prop-types";
import Image from "next/image";
import { Button } from "app/components";

export default function ButtonWithIcon({ icon, children }) {
  return (
    <Button>
      <Image src={require("app/assets/img/icon/" + icon + ".svg")} />
      <span className={style.text}>{children}</span>
    </Button>
  );
}

ButtonWithIcon.propTypes = {
  icon: PropTypes.oneOf(["share", "heart_inactive", "user"]),
};

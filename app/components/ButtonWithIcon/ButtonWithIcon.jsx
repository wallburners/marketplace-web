import style from "./ButtonWithIcon.module.scss";
import PropTypes from "prop-types";
import { Button, Icon } from "app/components";

export default function ButtonWithIcon({
  type,
  icon,
  iconSize = 24,
  responsive,
  onClick,
  linkTo,
  targetBlank,
  children,
}) {
  return (
    <Button type={type} linkTo={linkTo} targetBlank={targetBlank} onClick={onClick}>
      <Icon size={iconSize} name={icon} />
      {children && <span className={`${style.text} ${responsive ? style.responsive : ""}`}>{children}</span>}
    </Button>
  );
}

ButtonWithIcon.propTypes = {
  icon: PropTypes.oneOf([
    "share", "heart_inactive", "user", "facebook", "instagram", "twitter",
    "linkedin", "discord", "website", "pencil",
  ]),
};

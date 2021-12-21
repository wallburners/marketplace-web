import style from "./MineLabel.module.scss";
import useTranslation from "i18n";
import { Icon, Text } from "app/components";

export default function MineLabel() {
  const translation = useTranslation();

  return (
    <div className={style.container}>
      <Icon size={18} name="burn-black" />
      <span>{translation.mine}</span>
    </div>
  );
}

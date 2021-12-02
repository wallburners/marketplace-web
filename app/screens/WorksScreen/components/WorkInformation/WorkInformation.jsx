import style from "./WorkInformation.module.scss";
import { Text } from "../../../../components";

export default function WorkInformation({ contentLeft, contentRight }) {
  return (
    <div className={style.informationContainer}>
      <Text type="bold">{contentLeft}</Text>
      <Text>{contentRight}</Text>
    </div>
  );
}

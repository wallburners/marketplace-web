import loader from "app/assets/lottie/loader.json";
import Lottie from "react-lottie-player";
import style from "./Loader.module.scss";

export default function Loader({ size = 24 }) {
  return <Lottie className={style.loader} loop animationData={loader} play style={{ width: size, height: size }} />;
}

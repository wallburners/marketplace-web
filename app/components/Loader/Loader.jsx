import style from "./Loader.module.scss";

export default function Loader({ size = "24px" }) {
  return <div className={style.loader} style={{ width: size, height: size }} />
}

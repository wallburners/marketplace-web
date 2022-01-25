import style from "./Error.module.scss";

export default function Error({ children }) {
  return <div className={style.error}>{children}</div>;
}

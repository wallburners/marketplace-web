import style from "./Tag.module.scss";

export default function Tag({ children }) {
  return <span className={style.tag}>#{children}</span>;
}

import style from "./Tag.module.scss";
import Link from "next/link";

export default function Tag({ name }) {
  return (
    <span className={style.tag}>
      <Link href={`/tag/${name.toLowerCase()}`}>
        <a>#{name}</a>
      </Link>
    </span>
  );
}

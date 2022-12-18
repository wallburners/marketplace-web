import style from "./Tag.module.scss";
import Link from "next/link";
import { useSkin } from "app/context";

export default function Tag({ name }) {
  const skin = useSkin();

  return (
    <span className={[style.tag, style[skin]].join(" ")}>
      <Link href={`/tag/${name.toLowerCase()}`}>
        <a>#{name}</a>
      </Link>
    </span>
  );
}

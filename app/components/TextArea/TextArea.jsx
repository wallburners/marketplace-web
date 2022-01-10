import style from "./TextArea.module.scss";

export default function TextArea({ readOnly, children }) {
  return <textarea readOnly={readOnly} className={style.textarea} value={children || ""} />;
}

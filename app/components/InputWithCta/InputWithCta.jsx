import style from "./InputWithCta.module.scss";

export default function InputWithCta({
  readOnly = false,
  inputType = "text",
  inputPlaceHolder = "",
  buttonLabel,
  value,
  onClick,
}) {
  return (
    <div className={style.inputContainer}>
      <input readOnly={readOnly} type={inputType} placeholder={inputPlaceHolder} value={value} />
      <button onClick={onClick}>{buttonLabel}</button>
    </div>
  );
}

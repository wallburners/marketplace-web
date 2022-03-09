import style from "./InputWithCta.module.scss";
import { useState } from 'react';

export default function InputWithCta({
  readOnly = false,
  inputType = "text",
  inputPlaceHolder = "",
  buttonLabel,
  value = "",
  onClick,
}) {
  const [input, setInput] = useState(value);

  return (
    <div className={style.inputContainer}>
      <input readOnly={readOnly} type={inputType} placeholder={inputPlaceHolder} value={input} onInput={e => setInput(e.target.value)}/>
      <button onClick={(e) => onClick(e, input)}>{buttonLabel}</button>
    </div>
  );
}

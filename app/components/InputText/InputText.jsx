import style from "./InputText.module.scss";

export default function InputText({ label, name, onChange, ...rest }) {
  return (
    <div className={style.container}>
      <label>{label}</label>
      <input type="text" onChange={({ target }) => onChange(name, target.value)} {...rest} />
    </div>
  );
}

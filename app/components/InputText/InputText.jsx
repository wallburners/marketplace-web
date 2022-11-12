import style from "./InputText.module.scss";
import { Icon, Text } from "app/components";
import { useEffect, useState } from "react";

export default function InputText({
  label,
  required,
  icon,
  name,
  onChange,
  onError = () => {},
  type = "input",
  regexp,
  error,
  children,
  ...rest
}) {
  const [isOnError, setIsOnError] = useState(false);

  useEffect(() => {
    onError(isOnError);
  }, [isOnError]);

  function handleOnChange(value) {
    setIsOnError(false);
    if (regexp) {
      if (!value.match(regexp) && value !== "") {
        setIsOnError(true);
      }
    }
    return onChange(name, value);
  }

  return (
    <div className={style.container}>
      {label && <label className={`${required && style.required} `}>{label}</label>}
      {isOnError && (
        <Text type="small" color="red">
          {error}
        </Text>
      )}
      { (type === "input" || type === "password") && (
        <div className={style.inputContainer}>
          {icon && (
            <div className={style.iconContainer}>
              <Icon name={icon} />
            </div>
          )}
          <input
            required={required}
            className={`${icon && style.icon} ${isOnError && style.error}`}
            type={type === 'input' ? 'text' : type}
            onChange={({ target }) => handleOnChange(target.value)}
            {...rest}
          />
        </div>
      )}
      {type === "textarea" && (
        <textarea required={required} onChange={({ target }) => onChange(name, target.value)} {...rest} />
      )}
    </div>
  );
}

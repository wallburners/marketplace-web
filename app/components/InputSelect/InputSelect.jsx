import style from "./InputSelect.module.scss";
import { Text } from "app/components";
import { useEffect, useState } from "react";

export default function InputSelect({
  label,
  name,
  required,
  onChange = () => {},
  onError = () => {},
  error,
  children,
}) {
  const [isOnError, setIsOnError] = useState(false);

  useEffect(() => {
    onError(isOnError);
  }, [isOnError]);

  function handleOnChange(value) {
    setIsOnError(false);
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
      <select className={style.select} onChange={({ target }) => handleOnChange(target.value)}>
        {children}
      </select>
    </div>
  );
}

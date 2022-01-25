import { useState } from "react";
import { Utils } from "app/utils";

export default function useForm(initialState = {}) {
  const [data, setData] = useState(initialState);

  function handleOnInputChange(name, value) {
    Utils.setObjectValue(data, name, value);
    setData({ ...data });
  }

  function getInputProps(name) {
    let value = data[name];
    if (name.includes(".")) {
      try {
        value = name.split(".").reduce((o, i) => o[i], data);
      } catch (error) {
        console.warn("can't reduce input name value. Value does not exists, set undefined.");
      }
    }

    return {
      name,
      onChange: (_name, value) => handleOnInputChange(name, value),
      value,
    };
  }

  return { data, setData, getInputProps };
}

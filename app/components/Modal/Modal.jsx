import style from "./Modal.module.scss";
import { useEffect } from "react";
import { Icon, Text } from "app/components";

export default function Modal({ title, closable = true, onClose, children }) {
  useEffect(() => {
    if (!document.body.classList.contains("modalOpened")) {
      document.body.classList.add("modalOpened");
    }
    return () => document.body.classList.remove("modalOpened");
  }, []);

  return (
    <div className={style.overlay}>
      <div className={style.container}>
        <div className={style.header}>
          {closable ? <Icon name="close" pointer onClick={onClose} /> : <div>&nbsp;</div>}

          <Text type="h4">{title}</Text>
          <div>&nbsp;</div>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

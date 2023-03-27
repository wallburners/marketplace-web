import React from "react";
import { Button, Icon, Text } from "app/components";
import { Menu } from "@headlessui/react";
import { Utils } from "app/utils";
import style from "./ButtonWithDropdown.module.scss";

function ButtonWithDropdown({ icon, label, items }) {

  return (
    <div className={style.menuContainer}>
      <Menu>
        <Menu.Button className={!icon ? style.label : undefined}>
          { icon
            ? <Icon name={icon} pointer />
            : <>
                <span className={style.label}>{label}</span>
                <Icon name="chevron-down" size={16} />
              </>
          }
        </Menu.Button>
        <Menu.Items>
          {items.map((item) => (
            <Menu.Item key={item.label}>
              <div onClick={item.onClick}><Text>{item.label}</Text></div>
            </Menu.Item>
          ))}
        </Menu.Items>
      </Menu>
    </div>
  );
}

export default ButtonWithDropdown;

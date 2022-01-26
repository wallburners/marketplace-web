import { ButtonWithDropdown } from "app/components";
import useTranslation from "i18n";
import { useState } from "react";

export default function Filter({ onChange = () => {} }) {
  const translation = useTranslation();
  const filterArray = [
    /*    {
      label: translation.explorer.selectByArtistNameAsc,
      value: 0,
    },
    {
      label: translation.explorer.selectByArtistNameDesc,
      value: 1,
    },*/
    {
      label: translation.explorer.selectByNew,
      value: "id",
      order: -1,
    },
    {
      label: translation.explorer.selectByPriceAsc,
      value: "minprice",
      order: -1,
    },
    {
      label: translation.explorer.selectByPriceDesc,
      value: "maxprice",
      order: 1,
    },
    {
      label: translation.explorer.selectByDateAsc,
      value: "timestamp",
      order: 1,
    },
    {
      label: translation.explorer.selectByDateDesc,
      value: "timestamp",
      order: -1,
    },
  ];
  const [label, setLabel] = useState(filterArray[0].label);

  function handleOnSelect(filter) {
    setLabel(filter.label);
    onChange(filter);
  }

  return (
    <ButtonWithDropdown label={label}>
      <ButtonWithDropdown.Menu>
        {filterArray.map(filter => {
          return (
            <ButtonWithDropdown.Item onClick={() => handleOnSelect(filter)}>{filter.label}</ButtonWithDropdown.Item>
          );
        })}
      </ButtonWithDropdown.Menu>
    </ButtonWithDropdown>
  );
}

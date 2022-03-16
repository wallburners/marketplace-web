import style from "./InputImage.module.scss";
import { useEffect, useState } from "react";
import { Icon, Loader, Text } from "app/components";
import useTranslation from "i18n";

export default function InputImage({ initialImage, label, onLoad }) {
  const translation = useTranslation();
  const [image, setImage] = useState(initialImage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  function handleOnImageChange({ target }) {
    setError();
    let file = target.files[0];

    if (!file.type.match("image.*")) {
      return setError(translation.fileIsNotAnImage);
    }
    setLoading(true);
    let reader = new FileReader();
    reader.onload = ({ target }) => {
      setImage(target.result);
      onLoad(target.result.split(",")[1]);
      setLoading(false);
    };
    reader.readAsDataURL(file);
  }

  function handleOnRemoveImage() {
    setImage();
    onLoad();
  }

  function renderImage() {
    if (image) {
      return (
        <div className={style.imageContainer}>
          <div className={style.closeIcon}>
            <Icon name="close" size={18} pointer onClick={handleOnRemoveImage} />
          </div>
          <img src={image} />
        </div>
      );
    }
  }
  function renderInput() {
    if (!image && !loading) {
      return <input type="file" onChange={handleOnImageChange} />;
    }
  }
  function renderLoading() {
    if (loading) {
      return <Loader />;
    }
  }
  function renderError() {
    if (error) {
      return (
        <div>
          <Text color="red">{error}</Text>
        </div>
      );
    }
  }
  return (
    <div className={style.container}>
      <label>{label}</label>
      {renderImage()}
      {renderInput()}
      {renderLoading()}
      {renderError()}
    </div>
  );
}

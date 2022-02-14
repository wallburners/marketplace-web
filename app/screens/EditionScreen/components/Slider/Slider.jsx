import style from "./Slider.module.scss";
import { ImageWithVisualizer, Text } from "app/components";
import { useRef } from "react";

export default function Slider({ exclusivePreviews }) {
  const sliderRef = useRef();

  function buttonLeftAction() {
    sliderRef.current.style["scroll-behavior"] = "smooth";
    sliderRef.current.scrollLeft = sliderRef.current.scrollLeft - 200;
  }

  function buttonRightAction() {
    sliderRef.current.style["scroll-behavior"] = "smooth";
    sliderRef.current.scrollLeft = sliderRef.current.scrollLeft + 200;
  }

  let startX;
  let scrollLeft;
  let isDown = false;

  // Slider move actions (swipe / grab to scroll)
  function sliderMouseDown(e) {
    e.preventDefault();
    sliderRef.current.style.cursor = "grabbing";
    sliderRef.current.style["scroll-behavior"] = "initial";
    isDown = true;
    startX = e.pageX - sliderRef.current.offsetLeft;
    scrollLeft = sliderRef.current.scrollLeft;
  }

  function sliderMouseMove(e) {
    if (isDown) {
      let x = e.pageX - sliderRef.current.offsetLeft;
      let walk = (x - startX) * 1.2;
      sliderRef.current.scrollLeft = scrollLeft - walk;
    }
  }

  function sliderMouseUpOrLeave(e) {
    isDown = false;
    sliderRef.current.style.cursor = "initial";
  }
  return (
    <div className={style.container}>
      <div className={style.leftHandler} onClick={buttonLeftAction}>
        <Text type="bold">{"<"}</Text>
      </div>
      <div
        ref={sliderRef}
        className={style.wrapper}
        onMouseDown={sliderMouseDown}
        onMouseMove={sliderMouseMove}
        onMouseLeave={sliderMouseUpOrLeave}
        onMouseUp={sliderMouseUpOrLeave}
      >
        {exclusivePreviews?.map((preview, index) => {
          return (
            <div key={"preview-" + index} className={style.element}>
              <ImageWithVisualizer
                src={preview.type === "video" ? preview.trailerurl : preview.thumburl}
                type={preview.type}
              >
                <img src={preview.thumburl} className={style.elementImage} />
              </ImageWithVisualizer>
            </div>
          );
        })}
      </div>
      <div className={style.rightHandler} onClick={buttonRightAction}>
        <Text type="bold">{">"}</Text>
      </div>
    </div>
  );
}

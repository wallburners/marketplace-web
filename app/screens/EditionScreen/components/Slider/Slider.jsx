import style from "./Slider.module.scss";
import Image from "next/image";
import { ImageWithVisualizer, Text } from "app/components";
import { useRef } from "react";

const previews = [
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
  {
    thumburl: "http://int.wallburners.art/img/edition/2-ladyk-peint.jpg",
    trailerurl: "http://int.wallburners.art/img/edition/2-ladyk-peint-trailer.mp4",
    type: "video",
  },
];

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
        {previews.map(preview => {
          return (
            <div className={style.element}>
              <ImageWithVisualizer src={preview.trailerurl} type="video">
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

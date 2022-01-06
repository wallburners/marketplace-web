import style from "./EditionScreen.module.scss";
import { Header, Icon, ImageWithVisualizer, Text } from "app/components";
import { BurnBloc, ModalBuyBurn, Slider } from "./components";
import { useEffect, useRef, useState } from "react";
import { burnService, userService } from "app/services";
import { useAuth } from "app/context";
import useTranslation from "i18n";
const BREAKPOINT_LG = 900;

export default function EditionScreen({ work, edition }) {
  const translation = useTranslation();
  const containerLeftRef = useRef();
  const containerRightRef = useRef();
  const imageRef = useRef();
  const bottomRef = useRef();

  const [modalBuyBurnData, setModalBuyBurnData] = useState();
  const [wrapperCenterWidth, setWrapperCenterWidth] = useState("50vh");

  const { user, setUser } = useAuth();
  const [burnsList, setBurnsList] = useState(edition.burns);

  async function handleOnClickBuy(burn) {
    if (user?.id) {
      setModalBuyBurnData({ burn });
    } else {
      try {
        userService.isMetaMaskInstalled();
        let login = await userService.login();
        setModalBuyBurnData({ burn });
        setUser(login);
      } catch (error) {
        if (error.message === userService.NO_COLLECTOR) {
          setModalBuyBurnData({ burn, displayCollectorForm: true });
        } else if (error.message === userService.NO_METAMASK) {
          alert(translation.message.noMetaMask);
        }
      }
    }
  }

  function onBurnBought(burn) {
    setBurnsList(
      burnsList.map(b => {
        if (b.id === burn.id) {
          b.status = "not-for-sale";
          b.collector = user;
        }
        return b;
      })
    );
    setModalBuyBurnData();
  }

  function onBurnPutOnSale(burn, priceTag, price) {
    setBurnsList(
      burnsList.map(b => {
        if (b.id === burn.id) {
          b.status = "for-sale";
          b.price = price;
          b.pricetag = priceTag;
        }
        return b;
      })
    );
  }

  async function handleOnClickPutOnSale(burn) {
    let newPrice = prompt("Price ?");
    try {
      let price = await burnService.putOnSale(edition.id, burn.rank, newPrice);
      onBurnPutOnSale(burn, newPrice + " ETH", price);
    } catch (error) {
      console.log(error.response);
    }
  }

  function onWindowResize() {
    if (window.innerWidth > BREAKPOINT_LG) {
      let containerLeftHeight = containerLeftRef.current.clientHeight;
      let containerLeftWidth = containerLeftRef.current.clientWidth;
      let bottomHeight = bottomRef.current.clientHeight;
      let padding = 60;

      if (imageRef.current && imageRef.current.complete) {
        let imageWidth = imageRef.current.clientWidth;
        let imageHeight = imageRef.current.clientHeight;
        let residualHeight = containerLeftHeight - (imageHeight + bottomHeight) - padding * 2;
        let residualWidth = containerLeftWidth - imageWidth - padding * 2;

        setWrapperCenterWidth(((imageHeight + residualHeight) * imageWidth) / imageHeight + "px");
      }
    } else {
      setWrapperCenterWidth("100%");
    }
  }
  useEffect(() => {
    window.addEventListener("resize", onWindowResize);
    onWindowResize();
    return () => window.removeEventListener("resize", onWindowResize);
  }, []);

  return (
    <>
      {modalBuyBurnData && (
        <ModalBuyBurn
          work={work}
          edition={edition}
          burn={modalBuyBurnData.burn}
          displayCollectorForm={modalBuyBurnData.displayCollectorForm}
          onClose={() => setModalBuyBurnData()}
          onSuccess={onBurnBought}
        />
      )}

      <Header />

      <div className={style.container}>
        <div ref={containerLeftRef} className={style.containerLeft}>
          <div className={style.containerInformations}>
            <Text type="h1">{work.name}</Text>
            <div className={style.containerTextDescription}>
              <Text>{edition.techdetails}</Text>
            </div>
          </div>
          <div className={style.wrapperCenter} style={{ width: wrapperCenterWidth }}>
            <ImageWithVisualizer src={edition.img}>
              <img ref={imageRef} alt={work.name} src={edition.img} onLoad={onWindowResize} />
            </ImageWithVisualizer>
            <div ref={bottomRef}>
              <div className={style.containerExclusiveContentTitle}>
                <Icon size={20} name="lock" />
                <Text type="h4">
                  {translation.exclusiveContent}{" "}
                  <Text type="h4" color="grey">
                    ({edition.exclusivepreviews?.length})
                  </Text>
                </Text>
              </div>
              <Slider exclusivePreviews={edition.exclusivepreviews} />
            </div>
          </div>
        </div>
        <div ref={containerRightRef} className={style.containerRight}>
          <div className={style.wrapperRight}>
            <div className={style.containerInformations}>
              <Text type="h2">{work.name}</Text>
              <div className={style.containerTextDescription}>
                <Text>{edition.techdetails}</Text>
              </div>
            </div>
            <div className={style.containerTitleBurnList}>
              <Text type="h3">
                {translation.burnsList}{" "}
                <Text type="h3" color="grey">
                  ({burnsList.length})
                </Text>
              </Text>
            </div>

            <div className={style.containerBurnsList}>
              {burnsList.map(burn => {
                return <BurnBloc burn={burn} onClickBuy={handleOnClickBuy} onClickPutOnSale={handleOnClickPutOnSale} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

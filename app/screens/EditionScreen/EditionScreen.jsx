import style from "./EditionScreen.module.scss";
import { Header, Icon, ImageWithVisualizer, Text } from "app/components";
import { BurnBloc, ModalBuyBurn, Slider } from "./components";
import { useEffect, useRef, useState } from "react";
import { burnService, userService } from "app/services";
import { useAuth } from "app/context";
import useTranslation from "i18n";
import Link from "next/link";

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
      burnsList?.map(b => {
        if (b.id === burn.id) {
          b.status = burnService.BURN_STATUS.notForSale;
          b.collector = user;
        }
        return b;
      })
    );
    setModalBuyBurnData();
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
            <Link href={`/work/${work.id}`}>
              <a>
                <Text type="h1">{work.name}</Text>
              </a>
            </Link>
            <div className={style.containerTextDescription}>
              <Text>
                <div dangerouslySetInnerHTML={{ __html: edition.techdetails }} />
              </Text>
            </div>
          </div>
          <div className={style.wrapperCenter} style={{ width: wrapperCenterWidth }}>
            <ImageWithVisualizer src={edition.img}>
              <img className={style.image} ref={imageRef} alt={work.name} src={edition.img} onLoad={onWindowResize} />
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
              <Link href={`/work/${work.id}`}>
                <a>
                  <Text type="h2">{work.name}</Text>
                </a>
              </Link>
              <div className={style.containerTextDescription}>
                <Text>
                  <div dangerouslySetInnerHTML={{ __html: edition.techdetails }} />
                </Text>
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
                return <BurnBloc burn={burn} onClickBuy={handleOnClickBuy} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

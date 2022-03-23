import style from "./EditionScreen.module.scss";
import { Description, EditionFlag, Header, Icon, ImageWithVisualizer, Text } from "app/components";
import { BurnBloc, ModalBuyBurn, Slider } from "./components";
import { useEffect, useRef, useState } from "react";
import { burnService, userService } from "app/services";
import { useAuth } from "app/context";
import useTranslation from "i18n";
import { useMetaMask } from "app/hooks";

const BREAKPOINT_LG = 900;

export default function EditionScreen({ work, edition }) {
  const translation = useTranslation();
  const containerLeftRef = useRef();
  const containerRightRef = useRef();
  const imageRef = useRef();
  const bottomRef = useRef();
  const { isMetaMaskInstalled } = useMetaMask();

  const [modalBuyBurnData, setModalBuyBurnData] = useState();
  const [wrapperCenterWidth, setWrapperCenterWidth] = useState("50vh");

  const { user, setUser } = useAuth();
  const [burnsList, setBurnsList] = useState(edition.burns);

  async function handleOnClickBuy(burn) {
    if (user?.id) {
      setModalBuyBurnData({ burn });
    } else {
      try {
        await isMetaMaskInstalled();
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
        if (b.rank === burn.rank) {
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

  console.log(work.droptimestamp);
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
            <div className={style.rarenessContainer}>
              <EditionFlag type={edition.rarenesscode} />
            </div>
            <Text linkTo={`/work/${work.id}`} type="h1">
              {work.name}
            </Text>

            <div className={style.containerTextDescription}>
              <Description truncHeight={200}>{edition.techdetails}</Description>
            </div>
          </div>
          <div className={style.wrapperCenter} style={{ width: wrapperCenterWidth }}>
            <ImageWithVisualizer src={edition.img} border="true">
              <img className={style.image} ref={imageRef} alt={work.name} src={edition.img} onLoad={onWindowResize} />
            </ImageWithVisualizer>
            <div ref={bottomRef}>
              {edition.exclusivepreviews?.length && (
                <>
                  <div className={style.containerExclusiveContentTitle}>
                    <Icon size={20} name="lock" />
                    <Text type="h4">
                      {edition.exclusivepreviews?.length} {translation.exclusiveContent}
                    </Text>
                  </div>
                  <Slider exclusivePreviews={edition.exclusivepreviews} />
                </>
              )}
            </div>
          </div>
        </div>
        <div ref={containerRightRef} className={style.containerRight}>
          <div className={style.wrapperRight}>
            <div className={style.containerInformations}>
              <div className={style.rarenessContainer}>
                <EditionFlag type={edition.rarenesscode} />
              </div>
              <Text linkTo={`/work/${work.id}`} type="h2">
                {work.name}
              </Text>

              <div className={style.containerTextDescription}>
                <Description truncHeight={200}>{edition.techdetails}</Description>
              </div>
            </div>
            { work.droptimestamp === undefined && burnsList.length > 0 && (<>
              <div className={style.containerTitleBurnList}>
                <Text type="h3">
                  {burnsList.length} {translation.burnsList}
                </Text>
              </div>
              <div className={style.containerBurnsList}>
                {burnsList.map((burn, index) => {
                  return <BurnBloc key={"burnbloc-" + burn.id + "-" + index} burn={burn} onClickBuy={handleOnClickBuy} />;
                })}
              </div>
            </>)}
          </div>
        </div>
      </div>
    </>
  );
}

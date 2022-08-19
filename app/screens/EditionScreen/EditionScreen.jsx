import style from "./EditionScreen.module.scss";
import {
  Button,
  BurningIn,
  Description,
  EditionFlag,
  Header,
  Icon,
  ImageWithVisualizer,
  ModalBuyBurn,
  Text
} from "app/components";
import { BurnBloc, Slider } from "./components";
import { useEffect, useRef, useState } from "react";
import { burnService, userService } from "app/services";
import { useAuth } from "app/context";
import useTranslation from "i18n";
import { useMetaMask } from "app/hooks";
import { Web3 } from "app/utils";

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

  function mine(b) {
    if (user && b.collector) {
      return user.id === b.collector.id;
    }
    return false;
  }

  function renderPurchaseSummary() {
    const onSaleBurns = burnsList.filter(
      (b) => b.status === burnService.BURN_STATUS.forSale && ! mine(b),
    );
    const [sellBurn] = onSaleBurns.sort(
      (a, b) => Web3.utils.toBN(a.price).sub(Web3.utils.toBN(b.price)),
    );
    if (edition.left > 0 && sellBurn) {
      return (<div className={style.purchaseSummary}>
        <div className={style.available}>
          <Text>
            {edition.left} {translation.burnCount(edition.left)}
          </Text>
          <Text>
            {translation.burnAvailable(edition.left)}
          </Text>
        </div>
        <div>
          <Button stretch type="small"
                  onClick={() => handleOnClickBuy(sellBurn)}>
            {translation.buy} - {sellBurn.pricetag}
          </Button>
        </div>
      </div>);
    } else {
      return <></>;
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
      <Header mode="greyOnComputer" />
      <div className={style.container}>
        <div ref={containerLeftRef} className={style.containerLeft}>
          <div className={style.containerTitle}>
            <div className={style.rarenessContainer}>
              <EditionFlag type={edition.rarenesscode} />
            </div>
            <Text linkTo={`/work/${work.id}`} type="h1">
              {work.name}
            </Text>
          </div>
          <div className={style.containerTextDescription}>
            <Description truncHeight={200}>{edition.techdetails}</Description>
            { renderPurchaseSummary() }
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
            <div className={style.containerTitle}>
              <div className={style.rarenessContainer}>
                <EditionFlag type={edition.rarenesscode} />
              </div>
              <Text linkTo={`/work/${work.id}`} type="h2">
                {work.name}
              </Text>
              <div>
                <Text linkTo={`/work/${work.id}`}>
                  {translation.backToWork}
                </Text>
              </div>
            </div>
            <div className={style.scrollable}>
              <div className={style.containerTextDescription}>
                <Description truncHeight={200}>
                  {edition.techdetails}
                </Description>
              </div>
              { renderPurchaseSummary() }
              { work.droptimestamp === undefined && burnsList.length > 0 && (<>
                <div className={style.containerTitleBurnList}>
                  <Text type="h3">
                    {burnsList.length} {translation.burnsList}
                  </Text>
                </div>
                <div className={style.containerBurnsList}>
                  {burnsList.map((burn, index) => {
                    return <BurnBloc key={"burnbloc-" + burn.id + "-" + index}
                                     burn={burn}
                                     onClickBuy={handleOnClickBuy} />;
                  })}
                </div>
              </>)}
              { work.droptimestamp && <BurningIn type="work" id={work.id} timestamp={work.droptimestamp} /> }
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

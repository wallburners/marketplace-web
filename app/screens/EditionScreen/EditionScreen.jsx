import { useRouter } from "next/router";
import style from "./EditionScreen.module.scss";
import {
  Button,
  BuyButton,
  BurningIn,
  Description,
  EditionFlag,
  Header,
  Icon,
  ImageWithVisualizer,
  Login,
  Text
} from "app/components";
import { BurnBloc, Slider } from "./components";
import { useEffect, useRef, useState } from "react";
import { burnService, userService } from "app/services";
import { useAuth } from "app/context";
import { Redirect } from "app/utils";
import useTranslation from "i18n";

const BREAKPOINT_LG = 900;

export default function EditionScreen({ work, edition }) {
  const translation = useTranslation();
  const containerLeftRef = useRef();
  const containerRightRef = useRef();
  const imageRef = useRef();
  const bottomRef = useRef();
  const router = useRouter();

  const [wrapperCenterWidth, setWrapperCenterWidth] = useState("50vh");

  const { user, setUser } = useAuth();
  // There are two buttons (mobile and desktop) but only one is visible
  // and therefore able to trigger a login process.
  //  0=no login, 1=signin 1 pressed, 2=signin 2 pressed.
  const [loginInProgress, setLoginInProgress] = useState(0);
  const burnsList = edition.burns;

  function workUrl(work) {
    return Redirect.canonical(`/work/${work.id}`, work.name);
  }

  function onBurnBought(burn) {
    // Forces data refresh
    router.replace(router.asPath);
  }

  function mine(b) {
    if (user && b.collector) {
      return user.id === b.collector.id;
    }
    return false;
  }

  function hasWhitelist(edition) {
    return edition.haswhitelist;
  }

  function renderPurchaseSummary(loginProgressId) {
    if (work.revealtimestamp) {
      return <></>;
    }
    const onSaleBurns = burnsList.filter(
      (b) => b.status === burnService.BURN_STATUS.forSale && ! mine(b),
    );
    const [sellBurn] = onSaleBurns.sort((a, b) => {
      const diff = BigInt(a.price) - BigInt(b.price);
      return diff === 0n ? 0 : ( diff > 0n ? 1 : -1 );
    });
    if (edition.left > 0 && sellBurn) {
      const buyText = sellBurn.id ? translation.buy : translation.firstBuy;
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
          <BuyButton work={work} edition={edition} burn={sellBurn}
            onBought={onBurnBought} />
        </div>
      </div>);
    } else if (user?.id === undefined && hasWhitelist(edition)) {
      return (<>
        { loginInProgress === loginProgressId
          ? <Login onDone={() => setLoginInProgress(0)} />
          :
          <div className={style.whitelistContainer}>
            <div className={style.whitelistText}>
              <Text>
                {translation.edition.areYouInWL}
              </Text>
              <Text>
                {translation.edition.pleaseSignin}
              </Text>
            </div>
            <div>
                <Button type="small"
                        onClick={() => setLoginInProgress(loginProgressId)}>
                  {translation.login}
                </Button>
            </div>
          </div>
        }
      </>);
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

  useEffect(() => {
    router.replace(router.asPath);
  }, [user]);

  function renderRareness() {
    return (edition.infinitesupplyprice !== undefined
      ? <></>
      : <div className={style.rarenessContainer}>
          <EditionFlag total={edition.total} />
        </div>
    );
  }

  function renderProfile() {
    return (edition.profileimg
      ? <div>
        <img className={style.image} src={edition.img} width="100%" />
      </div>
      : <></>);
  }

  let mainImg;
  let previews;
  if (edition.exclusivepreviews?.length > 0) {
    ([{ thumburl: mainImg }] = edition.exclusivepreviews);
    previews = edition.exclusivepreviews.slice(1);
  } else {
    mainImg = edition.img;
    previews = edition.exclusivepreviews;
  }

  return (
    <>
      <Header mode="greyOnComputer" />
      <div className={style.container}>
        <div ref={containerLeftRef} className={style.containerLeft}>
          <div className={style.containerTitle}>
            <Text linkTo={workUrl(work)} type="h1">
              {work.name}
            </Text>
            <div>
              <Text linkTo={workUrl(work)}>
                {translation.backToWork}
              </Text>
            </div>
            { renderRareness() }
            { renderPurchaseSummary(1) }
            { renderProfile() }
          </div>
          <div className={style.containerTextDescription}>
            <Description truncHeight={200}
                         overlayColor="var(--pnft-background)">
              {edition.techdetails}
            </Description>
          </div>
          <div className={style.wrapperCenter} style={{ width: wrapperCenterWidth }}>
            <ImageWithVisualizer src={mainImg} border="true">
              <img className={style.image} ref={imageRef} alt={work.name} src={mainImg} onLoad={onWindowResize} />
            </ImageWithVisualizer>
            <div ref={bottomRef}>
              {previews.length > 0 && (
                <>
                  <div className={style.containerExclusiveContentTitle}>
                    <Icon size={20} name="lock" />
                    <Text type="h4">
                      {edition.exclusivepreviews?.length} {translation.exclusiveContent}
                    </Text>
                  </div>
                  <Slider exclusivePreviews={previews} />
                </>
              )}
            </div>
          </div>
        </div>
        <div ref={containerRightRef} className={style.containerRight}>
          <div className={style.wrapperRight}>
            <div className={style.containerTitle}>
              <Text linkTo={workUrl(work)} type="h2">
                {work.name}
              </Text>
              <div>
                <Text linkTo={workUrl(work)}>
                  {translation.backToWork}
                </Text>
              </div>
              { renderRareness() }
              { renderPurchaseSummary(2) }
            </div>
            <div className={style.scrollable}>
              <div className={style.profileContainer}>
                { renderProfile() }
              </div>
              <div className={style.containerTextDescription}>
                <Description truncHeight={200} >
                  {edition.techdetails}
                </Description>
              </div>
              { work.droptimestamp === undefined && burnsList.length > 0 && (<>
                <div className={style.containerTitleBurnList}>
                  <Text type="h3">
                    {burnsList.length} {translation.burnsList}
                  </Text>
                </div>
                <div className={style.containerBurnsList}>
                  {burnsList.map((burn, index) => {
                    return <BurnBloc key={"burnbloc-" + burn.id + "-" + index}
                                     work={work}
                                     edition={edition}
                                     burn={burn}
                                     onBought={onBurnBought} />;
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

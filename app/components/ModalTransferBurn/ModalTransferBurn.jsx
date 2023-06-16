import { Loader, Modal, Text, Button } from "app/components/index";
import style from "./ModalTransferBurn.module.scss";
import { useEffect, useState } from "react";
import { burnService } from "app/services";
import { Routes, Domains } from "app/utils";
import useTranslation from "i18n";

export default function ModalTransferBurn({ myburn, transferPage = false, payload, onClose }) {
  const [qrCodeData, setQrCodeData] = useState(payload);
  const [error, setError] = useState();
  const translation = useTranslation();
  const [isMobile, setMobile] = useState(false);
  const [isAndroidMetamask, setAndroidMetamask] = useState(false);
  const [notInstalled, setNotInstalled] = useState(transferPage);

  useEffect(() => {
    setMobile(
      !window.MSStream && (
        /iPad|iPhone|iPod|Android/.test(navigator.userAgent)
        || (navigator.userAgent.includes("Mac") && "ontouchend" in document)
      )
    );
    setAndroidMetamask(
      /Android.*MetaMaskMobile/.test(navigator.userAgent)
    );
    if (!qrCodeData) {
      (async function () {
        try {
          let qrCode = await burnService.transfer(
            myburn.editionid,
            myburn.rank,
            myburn.nftid,
          );
          console.debug(qrCode);
          return setQrCodeData(qrCode);
        } catch (error) {
          console.error("Can't transfer burn", error);
          setError(translation.modalTransferBurn.error);
        }
      })();
    }
  }, []);

  function handleOnClose() {
    console.log(`${location.origin.replace('xfer.', '')}/me`);
    if (transferPage) {
      return (window.location = `${location.origin.replace('xfer.', '')}/me`);
    }
    return onClose();
  }

  function universalLink(qrCodeData) {
    return isAndroidMetamask
      ? `${Domains.getConstant("APP_SCHEME")}://${encodeURIComponent(qrCodeData)}`
      : `${location.protocol}//xfer.${location.host.replace('xfer', '')}/transfer/${encodeURIComponent(qrCodeData)}`;
  }

  function handleTransferButton() {
    const link = universalLink(qrCodeData);
    window.setTimeout(() => {
      //  If we are still here it means the transfer link worked and we should
      // close the modal. Just closing the modal leaves Metamask in an unstable
      // state, so we actually reload the page. See #104 for a reproduction
      // scenario.
      window.location.reload();
    }, 500);
    return (window.location = link);
  }
  const title = isMobile && qrCodeData
    ? translation.modalTransferBurn.transferToThisDevice
    : translation.modalTransferBurn.transferToAnyDevice;

  return (<>
    { notInstalled
      ? (<Modal closable={false}>
        <div>
          <Text>{translation.modalTransferBurn.appNotInstalled}</Text>
          <Text color="highlight" linkTo={translation.iOSAppURL}>
            {translation.modalTransferBurn.appleStore}
          </Text>
          <Text>{translation.modalTransferBurn.or}</Text>
          <Text color="highlight" linkTo={translation.androidAppURL}>
            {translation.modalTransferBurn.playStore}
          </Text>
          <Text>.</Text>
          <div>
            <Button type="small" onClick={() => setNotInstalled(false)}>
              {translation.button.close}
            </Button>
          </div>
        </div>
      </Modal>)
      : (<Modal onClose={handleOnClose} title={title}>
        <div className={style.container}>
          { isMobile && qrCodeData && (
            <div className={style.transferToThisDevice}>
              <Text>{translation.modalTransferBurn.ifAppInstalled}</Text>
              <div>
                <Button onClick={handleTransferButton} >
                  <Text>
                    {translation.modalTransferBurn.transferToThisDevice}
                  </Text>
                </Button>
              </div>
            </div>
          )}
          <div className={style.containerLeft}>
            { isMobile && qrCodeData && (
              <div className={style.centerContainer}>
                <Text>{translation.modalTransferBurn.ifAppNotInstalled}</Text>
                <Text type="h4">{translation.modalTransferBurn.transferToAnotherDevice}</Text>
              </div>
            )}
            <div>
              <Text type="h5">{translation.modalTransferBurn.step} 1</Text>
              <div>
                <Text>{translation.modalTransferBurn.step1}</Text>
                <Text color="highlight" linkTo={translation.iOSAppURL}>
                  {translation.modalTransferBurn.appleStore}
                </Text>
                <Text>{translation.modalTransferBurn.or}</Text>
                <Text color="highlight" linkTo={translation.androidAppURL}>
                  {translation.modalTransferBurn.playStore}
                </Text>
                <Text>.</Text>
              </div>
            </div>
            <div>
              <Text type="h5">{translation.modalTransferBurn.step} 2</Text>
              <div>
                <Text>{translation.modalTransferBurn.step2}</Text>
              </div>
            </div>
            <div>
              <Text type="h5">{translation.modalTransferBurn.step} 3</Text>
              <div>
                <Text>{translation.modalTransferBurn.step3}</Text>
              </div>
            </div>
          </div>
          <div className={style.containerRight}>
            {!error && !qrCodeData && <Loader size={48} />}
            {error && <Text type="small">{error}</Text>}
            {qrCodeData && (
              <img
                className={style.image}
                src={`${Routes.API_URL()}/qr?d=${encodeURIComponent(qrCodeData)}&s=256`}
              />
            )}
          </div>
        </div>
      </Modal>)
    }
  </>);
}

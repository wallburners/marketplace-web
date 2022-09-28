import { Button, Loader, Modal, Text } from "app/components";
import style from "./ModalBuyBurn.module.scss";
import { burnService, userService } from "app/services";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Constants } from "app/utils";
import { CreateCollectorForm } from "app/forms";
import { useMetaMask } from "app/hooks";
import { useAuth } from "app/context";
import useTranslation from "i18n";

export default function ModalBuyBurn({ work, edition, burn, onClose, onSuccess }) {
  const { user, setUser } = useAuth();
  const [transactionStatus, setTransactionStatus] = useState("IDLE");
  const [confirmationNumber, setConfirmationNumber] = useState(0);
  const [collectorData, setCollectorData] = useState();
  const [showCollectorForm, setShowCollectorForm] = useState(false);
  const [closable, setClosable] = useState(true);
  const [receipt, setReceipt] = useState();
  const [message, setMessage] = useState();
  const translation = useTranslation();
  const { isMetaMaskInstalled } = useMetaMask();
  const [buyPrep, setBuyPrep] = useState();
  //  Depending whether we are buying a specific burn (burn and edition exist)
  // or an unrevealed one (only work defined)
  const img = edition ? edition.img : work.img;
  const [pricetag, setPricetag] = useState(burn ? burn.pricetag : work.pricetag);

  async function load() {
    if (user?.id === undefined) {
      try {
        await isMetaMaskInstalled();
        let login = await userService.login();
        setUser(login);
      } catch (error) {
        if (error.message === userService.NO_COLLECTOR) {
          setShowCollectorForm(true);
        } else if (error.message === userService.NO_METAMASK) {
          alert(translation.message.noMetaMask);
        }
      }
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleOnCreateCollector(event) {
    event.preventDefault();
    try {
      let collector = await userService.createCollector(collectorData);
      localStorage.setItem(Constants.WB_USER, JSON.stringify(collector));
      setUser(collector);
      return handleBuyBurn();
    } catch (error) {
      console.error(error);
    }
  }

  function runBlockchainBuy(prepare) {
    prepare.buyCall
      .send(prepare.payload)
      .on("transactionHash", function (hash) {
        setTransactionStatus("RUNNING");
      })
      .on("confirmation", function (confirmationNumber) {
        if (transactionStatus !== "SUCCESS") {
          setTransactionStatus("CONFIRMATION");
          setConfirmationNumber(confirmationNumber);
        }
      })
      .on("receipt", function (receipt) {
        setReceipt(receipt);
      })
      .on("error", function (error, receipt) {
        handleError(error);
      });
  }

  async function handleBuyBurn() {
    setClosable(false);
    try {
      setTransactionStatus("PENDING");
      if (buyPrep) {
        runBlockchainBuy(buyPrep);
        setBuyPrep();
      } else {
        let prepare;
        if (burn) {
          // Normal burn purchase
          prepare = await burnService.prepareBuy(
            edition.id,
            burn.rank,
          );
        } else {
          prepare = await burnService.prepareUnrevealedBuy(
            work.id,
            work.prerevealprice,
          );
        }
        if (prepare.pricetag === pricetag) {
          runBlockchainBuy(prepare);
          setBuyPrep();
        } else {
          // Price changed
          setTransactionStatus("IDLE");
          setClosable(true);
          setPricetag(prepare.pricetag);
          setBuyPrep(prepare);
        }
      }
    } catch (error) {
      handleError(error);
    }
  }

  function handleError(error) {
    setClosable(true);
    setTransactionStatus("ERROR");
    let err = translation.modalBuyBurn.errors[error.code];
    setMessage(err || error.message);
  }

  function renderIdle() {
    if (transactionStatus === "IDLE") {
      return (
        <>
          <div className={style.containerBurn}>
            <div className={style.containerImage}>
              <Image src={img} layout="responsive" width={200} height={200} objectFit={"contain"} />
            </div>
            <div className={style.containerText}>
              <Text type="h3">
                {work.name}
                {work.artists[0]?.name ? ` - ${work.artists[0]?.name}` : ''}
              </Text>
              { burn && <Text>N°{burn.rank}</Text> }
              { buyPrep && <Text>{translation.modalBuyBurn.priceChange}</Text> }
            </div>
          </div>
          <hr />
          <div className={style.containerPrice}>
            <Text>TOTAL</Text>
            <div>
              <Text type="h3">{pricetag}</Text>
            </div>
          </div>
          <hr />
          {renderIdleFooter()}
        </>
      );
    }
  }

  function renderIdleFooter() {
    if (showCollectorForm) {
      return (
        <form onSubmit={handleOnCreateCollector}>
          <div className={style.containerCreateCollectorForm}>
            <CreateCollectorForm onChange={data => setCollectorData(data)} />
          </div>
          <div className={style.containerButton}>
            <Button type="large">
              {translation.modalBuyBurn.createAccountAndConfirm}
            </Button>
          </div>
        </form>
      );
    }
    return (
      <div className={style.containerButton}>
        <Button onClick={handleBuyBurn} type="small">
          {translation.modalBuyBurn.confirm}
        </Button>
      </div>
    );
  }

  function renderStatus() {
    switch (transactionStatus) {
      case "PENDING":
        return renderPending();
      case "RUNNING":
        return renderRunning();
      case "CONFIRMATION":
        return renderConfirmation();
      case "ERROR":
        return renderError();
    }
  }

  function renderPending() {
    return (
      <div className={style.containerTextAndLoader}>
        <Loader size={24} />
        <Text>{translation.transactionStatus.pending}</Text>
      </div>
    );
  }
  function renderRunning() {
    return (
      <div className={style.containerTextAndLoader}>
        <Loader size={24} />
        <Text>{translation.transactionStatus.running}</Text>
      </div>
    );
  }

  function renderConfirmation() {
    if (confirmationNumber >= Constants.MIN_CONFIRMATION_NODES) {
      return renderSuccess();
    }
    return (
      <div>
        <div className={style.containerTextAndLoader}>
          <Loader size={24} />
          <Text>
            {translation.transactionStatus.confirm(`${confirmationNumber}/${Constants.MIN_CONFIRMATION_NODES}`)}
          </Text>
        </div>
        {receipt && (
          <div>
            <Text>{translation.transactionStatus.receipt}</Text>
          </div>
        )}
      </div>
    );
  }

  function renderSuccess() {
    return (
      <div>
        <Text>{translation.modalBuyBurn.success}</Text>
        <div className={style.containerButtonSuccess}>
          <Button type="small" onClick={() => onSuccess(burn)}>
            {translation.button.close}
          </Button>
        </div>
      </div>
    );
  }

  function renderError() {
    return (
      <Text>
        {translation.modalBuyBurn.error} {message}
      </Text>
    );
  }

  const showModal = user?.id || showCollectorForm;
  return (<>{ showModal &&
    <Modal closable={closable} onClose={onClose} title={translation.modalBuyBurn.title}>
      {renderIdle()}
      {transactionStatus !== "IDLE" && (
        <div className={style.containerStatus}>
          <div className={style.containerImage}>
            <Image src={img} layout="responsive" width={200} height={200} objectFit="contain" />
          </div>
          {renderStatus()}
        </div>
      )}
    </Modal>
  }</>);
}

import { Modal, Button, Text } from "app/components";
import style from "./ModalBuyBurn.module.scss";
import { burnService, userService } from "app/services";
import Image from "next/image";
import { useState } from "react";
import { Constants } from "app/utils";
import { CreateCollectorForm } from "app/forms";
import { useAuth } from "app/context";

export default function ModalBuyBurn({ work, edition, burn, displayCollectorForm, onClose, onSuccess }) {
  const { setUser } = useAuth();

  const [transactionStatus, setTransactionStatus] = useState("IDLE");
  const [confirmationNumber, setConfirmationNumber] = useState(0);
  const [collectorData, setCollectorData] = useState();
  const [closable, setClosable] = useState(true);
  const [receipt, setReceipt] = useState();
  const [message, setMessage] = useState();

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

  console.debug("render", transactionStatus, displayCollectorForm);

  async function handleBuyBurn() {
    setClosable(false);
    try {
      setTransactionStatus("PENDING");
      let prepare = await burnService.prepareBuy(edition.id, burn.rank, burn.price.toString());
      console.debug("ok");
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
          console.log("RECEIPT", receipt);
          setReceipt(receipt);
        })
        .on("error", function (error, receipt) {
          setClosable(true);
          setTransactionStatus("ERROR");
          setMessage(error.message);
        });
    } catch (error) {
      setClosable(true);
      setTransactionStatus("ERROR");
      setMessage(error.message);
    }
  }

  function renderIdle() {
    if (transactionStatus === "IDLE") {
      return (
        <>
          <div className={style.containerBurn}>
            <div className={style.containerImage}>
              <Image src={edition.img} layout="responsive" width={200} height={200} />
            </div>
            <div className={style.containerText}>
              <Text type="h3">{work.name}</Text>
              <Text>N°{burn.rank}</Text>
            </div>
          </div>
          <hr />
          <div className={style.containerPrice}>
            <Text>TOTAL</Text>
            <div>
              <Text type="h3">{burn.pricetag}</Text>
            </div>
          </div>
          <hr />
          {renderIdleFooter()}
        </>
      );
    }
  }

  function renderIdleFooter() {
    if (displayCollectorForm) {
      return (
        <form onSubmit={handleOnCreateCollector}>
          <div className={style.containerCreateCollectorForm}>
            <CreateCollectorForm onChange={data => setCollectorData(data)} />
          </div>
          <div className={style.containerButton}>
            <Button type="large">Créer un compte & confirmer l'achat</Button>
          </div>
        </form>
      );
    }
    return (
      <div className={style.containerButton}>
        <Button onClick={handleBuyBurn} type="small">
          Confirmer l'achat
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
    return <Text>En attente de MetaMask</Text>;
  }
  function renderRunning() {
    return <Text>En attente de validation par la blockchain, veuillez ne pas fermer la fenêtre ...</Text>;
  }

  function renderConfirmation() {
    if (confirmationNumber === Constants.MIN_CONFIRMATION_NODES) {
      return renderSuccess();
    }
    return (
      <div>
        <Text>
          Confirmation de la transaction : {confirmationNumber}/{Constants.MIN_CONFIRMATION_NODES} noeuds.
        </Text>
        {receipt && (
          <div>
            <Text>Le reçu a bien été généré.</Text>
          </div>
        )}
      </div>
    );
  }

  function renderSuccess() {
    return (
      <div>
        <Text>Succès ! Burn acheté.</Text>
        <div className={style.containerButtonSuccess}>
          <Button type="small" onClick={() => onSuccess(burn)}>
            Fermer
          </Button>
        </div>
      </div>
    );
  }

  function renderError() {
    return <Text>Une erreur est survenue : {message} </Text>;
  }

  return (
    <Modal closable={closable} onClose={onClose} title="Compléter l'achat">
      {renderIdle()}
      {transactionStatus !== "IDLE" && (
        <div className={style.containerStatus}>
          <div className={style.containerImage}>
            <Image src={edition.img} layout="responsive" width={200} height={200} />
          </div>
          {renderStatus()}
        </div>
      )}
    </Modal>
  );
}

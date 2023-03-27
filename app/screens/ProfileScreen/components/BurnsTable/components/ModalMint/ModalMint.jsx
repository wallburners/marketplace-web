import { Button, Etherscan, Loader, Modal, Text } from "app/components";
import style from "./ModalMint.module.scss";
import { burnService } from "app/services";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Constants } from "app/utils";
import useTranslation from "i18n";

export default function ModalMint({ myburn, onClose, onSuccess }) {
  const [transactionStatus, setTransactionStatus] = useState("IDLE");
  const [confirmationNumber, setConfirmationNumber] = useState(0);
  const [closable, setClosable] = useState(false);
  const [receipt, setReceipt] = useState();
  const [message, setMessage] = useState();
  const translation = useTranslation();

  async function load() {
    const prep = await burnService.prepareMint(myburn.editionid, myburn.rank);
    setTransactionStatus("PENDING");
    prep.call.send(prep.payload)
      .on("transactionHash", function (hash) {
        setTransactionStatus("RUNNING");
      })
      .on("confirmation", function (confirmationNumber) {
        if (transactionStatus !== "SUCCESS") {
          setConfirmationNumber(confirmationNumber);
          if (confirmationNumber >= Constants.MIN_CONFIRMATION_NODES) {
            setTransactionStatus("SUCCESS");
          } else {
            setTransactionStatus("CONFIRMATION");
          }
        }
      })
      .on("receipt", function (receipt) {
        setReceipt(receipt);
      })
      .on("error", function (error, receipt) {
        handleError(error);
      });
  }

  useEffect(() => { load(); }, []);

  function handleError(error) {
    setClosable(true);
    setTransactionStatus("ERROR");
    let err = translation.modalMint.errors[error.code];
    setMessage(err || error.message);
  }

  function renderInfo() {
    return (
      <>
        <div className={style.containerBurn}>
          <div className={style.containerImage}>
            <Image src={myburn.img}
                   layout="responsive"
                   width={200}
                   height={200}
                   objectFit={"contain"}
            />
          </div>
          <div className={style.containerText}>
            <Text type="h3">
              {myburn.name}
              {myburn.artists[0]?.name ? ` - ${myburn.artists[0]?.name}` : ''}
            </Text>
            <Text>N°{myburn.rank}</Text>
          </div>
        </div>
      </>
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
      case "SUCCESS":
        return renderSuccess();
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
    return (
      <div>
        <div className={style.containerTextAndLoader}>
          <Loader size={24} />
          <Text>
            {translation.transactionStatus.confirm(`${confirmationNumber}/${Constants.MIN_CONFIRMATION_NODES}`)}
          </Text>
        </div>
        {receipt && (
          <div className={style.containerTextAndLoader}>
            <Text>{translation.transactionStatus.receipt}</Text>
          </div>
        )}
      </div>
    );
  }

  function renderSuccess() {
    return (
      <div>
        <div className={style.containerTextAndLoader}>
          <Text>{translation.modalMint.success}</Text>
        </div>
        { receipt?.events?.Transfer?.returnValues?.tokenId &&
          <div className={style.containerTextAndLoader}>
            <Text>{translation.seeItOnEtherscan}</Text>
            <Etherscan burn={{
              contractaddr: receipt.events.Transfer.address,
              id: receipt.events.Transfer.returnValues.tokenId,
            }} />
          </div>
        }
        <div className={style.containerButtonSuccess}>
          <Button type="small" onClick={() => onSuccess(myburn)}>
            {translation.button.close}
          </Button>
        </div>
      </div>
    );
  }

  function renderError() {
    return (
      <div className={style.containerTextAndLoader}>
        <Text>
          {translation.modalMint.error} {message}
        </Text>
      </div>
    );
  }

  return (
    <Modal
      closable={closable}
      onClose={onClose}
      title={translation.modalMint.title}
    >
      {renderInfo()}
      <hr />
      {renderStatus()}
    </Modal>
  );
}


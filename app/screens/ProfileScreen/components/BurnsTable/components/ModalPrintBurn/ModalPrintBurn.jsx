import { Button, Description, InputSelect, InputText, Loader, Modal, Text } from "app/components";
import { useEffect, useState } from "react";
import useTranslation from "i18n";
import style from "./ModalPrintBurn.module.scss";
import Image from "next/image";
import { burnService } from "app/services";
import { Constants, Web3 } from "app/utils";
import { AddressForm } from "app/forms";
import { useAuth } from "app/context";

const MODES = {
  FORM: "FORM",
  SUMMARY: "SUMMARY",
};

export default function ModalPrintBurn({ myburn, work, onClose }) {
  const { user } = useAuth();
  const [transactionStatus, setTransactionStatus] = useState("IDLE");
  const [confirmationNumber, setConfirmationNumber] = useState(0);
  const [closable, setClosable] = useState(true);
  const [receipt, setReceipt] = useState();
  const [message, setMessage] = useState();
  const [data, setData] = useState({});
  const [formats, setFormats] = useState([]);
  const [mode, setMode] = useState(MODES.FORM);
  const translation = useTranslation();

  useEffect(() => {
    load();
  }, []);

  async function handleOnSwitchToSummary(event) {
    event.preventDefault();
    setMode(MODES.SUMMARY);
  }

  async function handleOnPrintOrder(event) {
    event.preventDefault();
    setClosable(false);
    try {
      setTransactionStatus("PENDING");
      Web3.eth
        .sendTransaction({
          from: user.ethAddr,
          to: Constants.WB_WALLET_ADDRESS_PRINT_ORDERS,
          value: data.format.price,
        })
        .on("transactionHash", function (hash) {
          setTransactionStatus("RUNNING");
          onTransactionHashReady(hash);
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
    } catch (error) {
      handleError(error);
    }
  }

  async function onTransactionHashReady(hash) {
    let formattedData = {
      contract: myburn.contractaddr,
      burnid: myburn.nftid,
      address: {
        fullname: data.firstname + " " + data.lastname,
        street1: data.street1,
        street2: data.street2 || "",
        postalcode: data.postalcode,
        city: data.city,
        country: data.country,
      },
      width: parseInt(data.format.width),
      height: parseInt(data.format.height),
      comment: data.comment || "",
    };
    await burnService.orderSignedCopy(formattedData, hash);
  }

  function handleError(error) {
    setClosable(true);
    setTransactionStatus("ERROR");
    let err = translation.modalBuyBurn.errors[error.code];
    setMessage(err || error.message);
  }

  async function load() {
    let formats = await burnService.getPrintFormats(
      myburn.contractaddr,
      myburn.nftid,
    );
    if (formats?.length) {
      setData({ ...data, format: formats[0] });
    }
    setFormats(
      formats.map((format, index) => {
        format.id = index;
        return format;
      })
    );
    if (myburn.signedcopytxhash) {
      let orderStatus = await burnService.getOrderStatus(myburn.signedcopytxhash);
      if (orderStatus) {
        setMode(MODES.SUMMARY);
        setData({ ...data, orderStatus });
      }
    }
  }

  function computeFormatText(format) {
    return `${format.width}x${format.height} : ${Web3.utils.fromWei(format.price?.toString() || "", "ether")} ETH`;
  }

  function handleOnChangeFormat(name, formatId) {
    setData({ ...data, format: formats.find(format => format.id === parseInt(formatId)) });
  }

  function renderForm() {
    if (mode === MODES.FORM) {
      return (
        <form onSubmit={handleOnSwitchToSummary}>
          <div className={style.containerFormat}>
            <Text type="h4">{translation.modalPrintBurn.formatTitle}</Text>
            <InputSelect name="format" onChange={handleOnChangeFormat}>
              {formats.map(format => (
                <option value={format.id}>{computeFormatText(format)}</option>
              ))}
            </InputSelect>
            <Description>Lorem ipsum ./..</Description>
          </div>
          <div className={style.containerAddress}>
            <Text type="h4">{translation.modalPrintBurn.addressTitle}</Text>
            <AddressForm initialState={data} onChange={newData => setData({ ...data, ...newData })} />
          </div>
          <div className={style.containerComment}>
            <Text type="h4">{translation.modalPrintBurn.commentTitle}</Text>
            <InputText
              type="textarea"
              placeholder={translation.modalPrintBurn.commentPlaceholder}
              onChange={(name, value) => setData({ ...data, comment: value })}
            />
          </div>
          <div className={style.buttonContainer}>
            <Button type="small">{translation.modalPrintBurn.buttonOrder}</Button>
          </div>
        </form>
      );
    }
  }

  function renderSummary({ format, address, comment }) {
    if (mode === MODES.SUMMARY) {
      return (
        <div>
          <Text type="h4">{translation.modalPrintBurn.summary}</Text>
          <div className={style.summaryTextBloc}>
            <Text type="small">{translation.modalPrintBurn.formatTitle} : </Text>
            <Text type="bold">{`${format.width} cm x ${format.height} cm`}</Text>
          </div>
          <div className={style.summaryTextBloc}>
            <Text type="small">{translation.modalPrintBurn.addressTitle} : </Text>
            <Text type="bold">{`${address.firstname} ${address.lastname || ""}, ${address.street1} ${
              address.street2 || ""
            }, ${address.postalcode} ${address.city} - ${address.country}`}</Text>
          </div>
          {comment && (
            <div className={style.summaryTextBloc}>
              <Text type="small">{translation.modalPrintBurn.commentTitle} : </Text>
              <Text type="bold">{comment}</Text>
            </div>
          )}
          {renderBottomSummary()}
        </div>
      );
    }
  }

  function renderBottomSummary() {
    if (data?.orderStatus) {
      return (
        <div className={style.buttonContainer}>
          <Button type="small-outlined" onClick={onClose}>
            {translation.button.close}
          </Button>
        </div>
      );
    }
    return (
      <div className={style.buttonContainer}>
        <Button type="small-outlined" onClick={() => setMode(MODES.FORM)}>
          {translation.modalPrintBurn.buttonCancel}
        </Button>
        <Button type="small" onClick={handleOnPrintOrder}>
          {translation.modalPrintBurn.buttonConfirm}
        </Button>
      </div>
    );
  }

  function renderPrintInProgress() {
    if (data?.orderStatus) {
      return (
        <>
          <div className={style.orderStatusHeader}>
            <Text type="h4">{translation.modalPrintBurn.orderStatus}</Text>
            <div className={style.summaryTextBloc}>
              <Text type="small">{data?.orderStatus.status}</Text>
            </div>
          </div>
          {renderSummary({
            format: {
              width: data?.orderStatus.width,
              height: data?.orderStatus.height,
            },
            comment: data?.orderStatus.comment,
            address: {
              ...data?.orderStatus.address,
              firstname: data?.orderStatus.address.fullname,
            },
          })}
        </>
      );
    }
    return (
      <div className={style.buttonContainer}>
        <Loader />
      </div>
    );
  }

  function renderIdle() {
    if (transactionStatus === "IDLE") {
      if (myburn.signedcopytxhash) {
        return renderPrintInProgress();
      }
      return (
        <>
          <div className={style.containerBurn}>
            <div className={style.containerImage}>
              <Image src={myburn.img} layout="responsive" width={200} height={200} objectFit={"contain"} />
            </div>
            <div className={style.containerText}>
              <Text type="h3">{work.name}</Text>
              <Text>N°{myburn.rank}</Text>
            </div>
            {mode === MODES.SUMMARY && (
              <Text type="h2">{Web3.utils.fromWei(data.format.price?.toString() || "", "ether")} ETH</Text>
            )}
          </div>
          {renderForm()}
          {renderSummary({ format: data.format, address: data, comment: data.comment })}
        </>
      );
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

  //TODO factorize code with modalBuyBurn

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
        <Text>{translation.modalPrintBurn.success}</Text>
        <div className={style.buttonContainer}>
          <Button type="small" onClick={onClose}>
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

  return (
    <Modal closable={closable} onClose={onClose} title={translation.modalPrintBurn.title}>
      {renderIdle()}
      {transactionStatus !== "IDLE" && (
        <div className={style.containerStatus}>
          {/*<Lottie loop animationData={lottieJson} play className={style.lottie} />*/}
          <div className={style.containerImage}>
            <Image src={myburn.img} layout="responsive" width={200} height={200} objectFit="contain" />
          </div>
          {renderStatus()}
        </div>
      )}
    </Modal>
  );
}

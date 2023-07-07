import { Button, Etherscan, Loader, Modal, Text } from "app/components";
import style from "./ModalBuyBurn.module.scss";
import creditCardStyle from "./CreditCardStyle.js";
import { burnService, userService } from "app/services";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Constants, Domains } from "app/utils";
import { LoginForm, CreateCollectorForm } from "app/forms";
import { useMetaMask } from "app/hooks";
import { useAuth } from "app/context";
import useTranslation from "i18n";

const CollectorFormMode = Object.freeze({
    OFF: Symbol("off"),
    PASSWORD: Symbol("password"),
    WALLET: Symbol("wallet"),
});

export default function ModalBuyBurn({ work, edition, burn, onClose, onSuccess }) {
  const router = useRouter();
  const { user, setUser } = useAuth();
  const [transactionStatus, setTransactionStatus] = useState("IDLE");
  const [confirmationNumber, setConfirmationNumber] = useState(0);
  const [loginData, setLoginData] = useState();
  const [collectorFormMode, setCollectorFormMode] =
    useState(CollectorFormMode.OFF);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [creditCardData, setCreditCardData] = useState(undefined);
  const [confirmButtonDisabled, setConfirmButtonDisabled] = useState(false);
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
  const [whitelisted, setWhitelisted] = useState(false);
  const [confirmWLCancel, setConfirmWLCancel] = useState(false);

  useEffect(() => {
    (async () => {
      console.debug(user);
      if (user && Object.keys(user).length !== 0) {
        if (!userService.isWalletAuthentified()) {
          if (burn.id) {
            setClosable(true);
            setTransactionStatus("ERROR");
            setMessage(translation.modalBuyBurn.secondarySaleNotFiat);
          } else {
            setCreditCardData('init');
            setConfirmButtonDisabled(true);
          }
        }
      } else {
        try {
          const _user = await userService.login();
          setUser(_user);
        } catch (error) {
          console.log("Buy - login MM failed", error);
          if (error.message === userService.NO_COLLECTOR) {
            setCollectorFormMode(CollectorFormMode.WALLET);
          } else {
            setShowLoginForm(true);
          }
        }
      }
    })();
  }, []);

  function runBlockchainBuy(prepare) {
    console.debug(prepare);
    prepare.buyCall
      .send(prepare.payload)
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
        handleError(error, prepare.whitelisted);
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

  function handleError(error, _whitelist) {
    setClosable(true);
    setTransactionStatus("ERROR");
    const err = translation.modalBuyBurn.errors[error.code];
    let msg;
    if (error?.response?.status === 409 && error?.response?.data[0]?.max) {
      const { max } = error.response.data[0];
      msg = translation.modalBuyBurn.maxMintError(max);
    } else {
      msg = (err ? err : error.message)
        + (_whitelist ? `. ${translation.modalBuyBurn.banFromWL.error}` : "");
    }
    if (_whitelist) {
      // No need to ask user for confirmation, he does not have any other option
      setWhitelisted(false);
    }
    setMessage(msg);
  }

  function handleClose() {
    if (whitelisted) {
      setConfirmWLCancel(true);
    } else {
      onClose();
    }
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
          <hr className="hr" />
          <div className={style.containerPrice}>
            <Text>{translation.total}</Text>
            <div>
              <Text type="h3">{pricetag}</Text>
            </div>
          </div>
          {renderIdleFooter()}
        </>
      );
    }
  }

  async function onCreated() {
    if (collectorFormMode === CollectorFormMode.WALLET) {
      return handleBuyBurn();
    } else {
      if (burn.id) {
        setClosable(true);
        setTransactionStatus("ERROR");
        setMessage(translation.modalBuyBurn.secondarySaleNotFiat);
      } else {
        setCreditCardData('init');
        setConfirmButtonDisabled(true);
        setCollectorFormMode(CollectorFormMode.OFF);
      }
    }
  }

  function renderCollectorForm() {
    const confirmText = collectorFormMode === CollectorFormMode.WALLET
      ? translation.modalBuyBurn.createAccountAndConfirm
      : translation.modalBuyBurn.createAccount;
    return (
      <CreateCollectorForm onCreated={onCreated} buttonText={confirmText} />
    );
  }

  async function handleLogin(event) {
    event.preventDefault();
    const user = await userService.loginWithPassword(
      loginData.email,
      loginData.password,
    );
    setUser(user);
    setShowLoginForm(false);
    setLoginData(undefined);
    setCreditCardData('init');
    setConfirmButtonDisabled(true);
  }

  async function handleSignup(event) {
    event.preventDefault();
    // Just in case there would be someone already connected
    userService.logout();
    setUser(undefined);
    setShowLoginForm(false);
    setCollectorFormMode(CollectorFormMode.PASSWORD);
  }

  function renderLoginForm() {
    return (<>
      <Text type="h4">{translation.modalBuyBurn.titleLogin}</Text>
      <ul>
        <li>
          <Text>{translation.modalBuyBurn.connect1}</Text>
          <Text linkTo={Domains.getConstant("MMASK_DAPP_URL") + router.asPath}
                color='highlight'>
            {translation.modalBuyBurn.installmmask}
          </Text>
          <Text>{translation.modalBuyBurn.connect2}</Text>
          <hr />
        </li>
        <li>
          <Text>{translation.modalBuyBurn.hasAccount}</Text>
          <form onSubmit={handleLogin}>
            <div className={style.containerLoginForm}>
              <LoginForm onChange={data => setLoginData(data)} />
              <Button type='large' submit >
                {translation.modalBuyBurn.signin}
              </Button>
            </div>
          </form>
        </li>
      </ul>
      <hr className="hr" />
      <Text>{translation.modalBuyBurn.noWallet}</Text>
      <Text onClick={handleSignup} color="highlight">
        {translation.modalBuyBurn.signup}
      </Text>
      <hr />
      <Text type="h4">{translation.modalBuyBurn.importantNote}</Text>
      <ul>
        <li>
          <Text>{translation.modalBuyBurn.note1}</Text>
        </li>
        <li>
          <Text>{translation.modalBuyBurn.note2}</Text>
        </li>
      </ul>
   </>);
  }

  async function handleCreditCardBuy(event) {
    event.preventDefault();
    try {
      setTransactionStatus("RUNNING");
      const { eurocentprice } = creditCardData.creditCardBuyPrep;
      const purchaseAndCardInfo = {
        eurocentprice,
        purchasetoken: creditCardData.creditCardBuyPrep.purchasetoken,
      };
      if (creditCardData.squareCard) {
        //  A true purchase where the user entered his/her credit card.
        const tokenResult = await creditCardData.squareCard.tokenize();
        if (tokenResult.status !== 'OK') {
          let msg = `Tokenization failed-status: ${tokenResult.status}`;
          if (tokenResult.errors) {
            msg += ` and errors: ${JSON.stringify(tokenResult.errors)}`;
          }
          console.error(msg);
          handleError(new Error(translation.modalBuyBurn.squareTokenizeError));
        } else {
          const verificationDetails = {
            amount: (eurocentprice / 100).toString(),
            billingContact: {},
            currencyCode: 'EUR',
            intent: 'CHARGE',
          };
          const verif = await creditCardData.paymentsApi.verifyBuyer(
            tokenResult.token,
            verificationDetails,
          );
          purchaseAndCardInfo.sourceid = tokenResult.token;
          purchaseAndCardInfo.verificationtoken = verif.token;
        }
      }
      await burnService.completeCreditCardBuy(purchaseAndCardInfo);
      setTransactionStatus("SUCCESS");
    } catch (error) {
      handleError(error);
    }
  }

  function renderCreditCard() {
    const sqHTML = `
      <form id="payment-form">
        <div id="card-container"></div>
      </form>`;
    return (
      <div>
        <div dangerouslySetInnerHTML={{ __html: sqHTML }} />
        <div className={style.containerButton}>
          <Button onClick={handleCreditCardBuy} type="small"
                  disabled={confirmButtonDisabled} >
            {translation.modalBuyBurn.confirm}
          </Button>
        </div>
      </div>
    );
  }

  useEffect(() => {
    if (creditCardData === 'init') {
      (async () => {
        try {
          const ccBuy = burn
            ? await burnService.prepareCreditCardBuy(edition.id, burn.rank)
            : await burnService.prepareCreditCardUnrevealedBuy(work.id);
          try {
            if (ccBuy.pricetageuro) {
              setPricetag(`${ccBuy.pricetag} / ${ccBuy.pricetageuro}`);
            } else {
              setPricetag(ccBuy.pricetag);
            }
            setWhitelisted(ccBuy.whitelisted);
            if (ccBuy.eurocentprice === 0) {
              setConfirmButtonDisabled(false);
              setCreditCardData({ creditCardBuyPrep: ccBuy });
              return;
            }
            const paymentsApi = window.Square.payments(
              ccBuy.applicationid,
              ccBuy.locationid,
            );
            const card = await paymentsApi.card({
              style: creditCardStyle,
            });
            card.addEventListener("errorClassAdded", () => {
              setConfirmButtonDisabled(true);
            });
            card.addEventListener("errorClassRemoved", () => {
              setConfirmButtonDisabled(false);
            });
            setConfirmButtonDisabled(true);
            await card.attach('#card-container'); 
            setConfirmButtonDisabled(false);
            setCreditCardData({
              creditCardBuyPrep: ccBuy,
              squareCard: card,
              paymentsApi,
            });
          } catch (err) {
            handleError(err, ccBuy.whitelisted);
          }
        } catch (e) {
          handleError(e);
        }
      })();
    }
  }, [creditCardData]);

  function renderIdleFooter() {
    if (collectorFormMode !== CollectorFormMode.OFF) {
      return renderCollectorForm();
    }
    if (showLoginForm) {
      return renderLoginForm();
    }
    if (creditCardData !== undefined) {
      return renderCreditCard();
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
    const runningText = creditCardData !== undefined
      ? translation.transactionStatus.runningCC
      : translation.transactionStatus.running;
    return (
      <div className={style.containerTextAndLoader}>
        <Loader size={24} />
        <Text>{runningText}</Text>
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
        { receipt?.events?.Transfer?.returnValues?.tokenId && (
          <div>
            <Text>{translation.seeItOnEtherscan} </Text>
            <Etherscan burn={{
              contractaddr: receipt.events.Transfer.address,
              id: receipt.events.Transfer.returnValues.tokenId,
            }} />
          </div>
        )}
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

  function renderConfirmWLCancel() {
    if (!confirmWLCancel) {
      return <></>;
    }
    return <Modal closable={false}>
      <div className={style.modalContainerText}>
        <Text>{translation.modalBuyBurn.banFromWL.text}</Text>
      </div>
      <div className={style.containerMultipleButton}>
        <Button onClick={onClose} type="small">
          {translation.modalBuyBurn.banFromWL.banMe}
        </Button>
        <Button onClick={() => setConfirmWLCancel(false)} type="small">
          {translation.modalBuyBurn.banFromWL.continuePurchase}
        </Button>
      </div>
    </Modal>;
  }

  const showModal = user?.id || collectorFormMode !== CollectorFormMode.OFF
    || showLoginForm || creditCardData !== undefined;
  return (<>{ showModal &&
    <Modal closable={closable} onClose={handleClose}
           title={translation.modalBuyBurn.title}>
      {renderIdle()}
      {transactionStatus !== "IDLE" && (
        <div className={style.containerStatus}>
          <div className={style.containerImage}>
            <Image src={img} layout="responsive" width={200} height={200} objectFit="contain" />
          </div>
          {renderStatus()}
        </div>
      )}
      {renderConfirmWLCancel()}
    </Modal>
  }</>);
}

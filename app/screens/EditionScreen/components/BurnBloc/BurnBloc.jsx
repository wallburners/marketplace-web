import style from "./BurnBloc.module.scss";
import { Button, MineLabel, Modal, Text, UserWithIcon } from "app/components";
import { useAuth } from "app/context";
import { useState } from "react";
import { Api, Routes, Web3 } from "app/utils";
import useTranslation from "i18n";

const BURN_STATUS = {
  notForSale: "not-for-sale",
  forSale: "for-sale",
};

export default function BurnBloc({ burn, onClickBuy, onClickPutOnSale }) {
  const { user } = useAuth();
  const translation = useTranslation();
  //TODO REMOVE
  const [showModal, setShowModal] = useState(false);
  const [qrCodeData, setQrCodeData] = useState();

  function isBurnOwner() {
    return burn.collector?.id === user?.id;
  }

  function renderBurnAction() {
    if (isBurnOwner()) {
      return (
        <Button stretch type="small-outlined-orange" onClick={() => setShowModal(true)}>
          {translation.see}
        </Button>
      );
    }
    if (burn.status === BURN_STATUS.forSale) {
      return (
        <Button stretch type="small" onClick={() => onClickBuy(burn)}>
          {translation.buy}
        </Button>
      );
    }
    return <UserWithIcon name={burn.collector?.name} />;
  }

  function renderBurnPrice() {
    if (isBurnOwner()) {
      return <MineLabel />;
    }
    if (burn.price) {
      return <Text type="bold">{burn.pricetag}</Text>;
    }
  }

  function renderBurnNumber() {
    if (isBurnOwner()) {
      return <Text color="orange">N°{burn.rank}</Text>;
    }
    return <Text>N°{burn.rank}</Text>;
  }

  return (
    <>
      {showModal && (
        <Modal title="Fenêtre temporaire" onClose={() => setShowModal(false)}>
          <div>
            <div style={{ margin: "30px 0" }}>
              <Text>Options</Text>
            </div>
            <Button onClick={() => onClickPutOnSale(burn)}>Vendre</Button>
            <Button
              onClick={async () => {
                let response = await Api().put(Routes.URL_TRANSFER_BURN(burn.id));

                await Web3.eth.requestAccounts();
                let accounts = await Web3.eth.getAccounts();
                let signed = await Web3.eth.personal.sign(response.data.hostnonce, accounts[0], "");
                setQrCodeData(response.data.hostnonce + "-" + signed + "-" + burn.id);
              }}
            >
              Transférer
            </Button>
          </div>
          {qrCodeData && (
            <>
              <img
                style={{ marginTop: 30, width: "400px", display: "block" }}
                src={`https://qrickit.com/api/qr.php?d=${qrCodeData}&qrsize=1000`}
              />
              <textarea style={{ marginTop: 30, width: "220px" }}>{qrCodeData}</textarea>
            </>
          )}
        </Modal>
      )}
      <div className={`${style.container} ${burn.collector?.id === user?.id && style.mine}`}>
        <div>{renderBurnNumber()}</div>
        <div>{renderBurnPrice()}</div>
        <div className={style.burnAction}>{renderBurnAction()}</div>
      </div>
    </>
  );
}

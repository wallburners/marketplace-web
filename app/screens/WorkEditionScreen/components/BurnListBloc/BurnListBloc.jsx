import style from "./BurnListBloc.module.scss";
import { Button, Modal, Text, UserWithIcon } from "app/components";
import { useAuth } from "app/context";
import { useState } from "react";
import { Api, Routes, Web3 } from "app/utils";

const BURN_STATUS = {
  notForSale: "not-for-sale",
  forSale: "for-sale",
};

export default function BurnListBloc({ burn, onClickBuy, onClickPutOnSale }) {
  const { user } = useAuth();
  //TODO REMOVE
  const [showModal, setShowModal] = useState(false);
  const [qrCodeData, setQrCodeData] = useState();

  function renderBurnAction() {
    if (burn.collector.id === user?.id) {
      if (burn.status === BURN_STATUS.forSale) {
        return <Text color="orange">Mis en vente ({burn.pricetag})</Text>;
      }
      return (
        <Button stretch type="small-outlined" onClick={() => setShowModal(true)}>
          Voir
        </Button>
      );
    }
    if (burn.status === BURN_STATUS.forSale) {
      return (
        <Button stretch type="small" onClick={() => onClickBuy(burn)}>
          ACHETER
        </Button>
      );
    }
    return <UserWithIcon name={burn.collector.name} />;
  }

  function renderBurnPrice() {
    if (burn.collector.id === user?.id) {
      return "Acheté";
    }
    if (burn.price) {
      return burn.pricetag;
    }
    return <Text>-</Text>;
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
                setQrCodeData(response.data.hostnonce + "-" + signed);
              }}
            >
              Transférer
            </Button>
          </div>
          {qrCodeData && (
            <>
              <img
                style={{ marginTop: 30, width: "220px", display: "block" }}
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeData}`}
              />
              <textarea style={{ marginTop: 30, width: "220px" }}>{qrCodeData}</textarea>
            </>
          )}
        </Modal>
      )}
      <div className={style.container}>
        <div>
          <Text>N°{burn.rank}</Text>
        </div>
        <div>
          <Text type="bold">{renderBurnPrice()}</Text>
        </div>
        <div className={style.burnAction}>{renderBurnAction()}</div>
      </div>
    </>
  );
}

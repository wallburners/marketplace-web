import { Button, ButtonWithDropdown, Container, Icon, Loader, Text, ModalTransferBurn } from "app/components";
import { useEffect, useState } from "react";
import { burnService, userService } from "app/services";
import style from "./BurnsTable.module.scss";
import Image from "next/image";
import { Utils, Web3 } from "app/utils";
import { BurnShowowner, ModalPrintBurn, ModalSellBurn, ModalStopSellBurn } from "./components";
import useTranslation from "i18n";

const MODE = {
  ALL: 1,
  ON_SALE: 2,
};

export default function BurnsTable() {
  const translation = useTranslation();
  const [worksList, setWorksList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [numberOfWorksOnSale, setNumberOfWorksOnSale] = useState();
  const [mode, setMode] = useState(MODE.ALL);
  const [modalTransferBurnData, setModalTransferBurnData] = useState();
  const [modalSellBurnData, setModalSellBurnData] = useState();
  const [modalPrintBurnData, setModalPrintBurnData] = useState();
  const [modalStopSellBurnData, setModalStopSellBurnData] = useState();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      let works = await userService.getMeBurns();
      let nbOnSale = 0;
      works.map(work =>
        work.editions?.map(edition =>
          edition.burns?.map(burn => burn.status === burnService.BURN_STATUS.forSale && nbOnSale++)
        )
      );
      if (!nbOnSale && mode === MODE.ON_SALE) {
        setMode(MODE.ALL);
      }
      setNumberOfWorksOnSale(nbOnSale);
      setWorksList(works);
    } catch (error) {
      console.error("Can't fetch current collector burn list", error);
    }
    setLoading(false);
  }

  async function handleOnBurnPutOnSale() {
    setModalSellBurnData();
    setMode(MODE.ON_SALE);
    await load();
  }

  async function handleOnBurnStopSell() {
    setModalStopSellBurnData();
    setMode(MODE.ALL);
    await load();
  }

  async function handleOnRemoveAssociatedDevice(burn) {
    try {
      await burnService.removeAssociatedDevice(burn.id);
      await load();
    } catch (error) {
      console.error("Can't remove associated device", error);
    }
  }

  function renderLoading() {
    if (loading) {
      return (
        <div className={style.emptyContainer}>
          <Loader size={72} />
        </div>
      );
    }
  }

  function renderEmpty() {
    if (!worksList?.length && !loading) {
      return (
        <div className={style.emptyContainer}>
          <Text type="h4">{translation.profileBurnTable.noBurns}</Text>
          <div className={style.buttonContainer}>
            <Button onClick={() => (window.location = "/")}>{translation.profileBurnTable.noBurnsButton}</Button>
          </div>
        </div>
      );
    }
  }

  function renderActions({ work, edition, burn }) {
    if (burn.status === burnService.BURN_STATUS.forSale) {
      return renderOnSaleActionsDropdown({ work, edition, burn });
    }
    return renderAllActionsDropdown({ work, edition, burn });
  }

  function renderHeader() {
    if (worksList?.length) {
      return (
        <div className={style.titleContainer}>
          <div className={`${style.title} ${mode === MODE.ALL && style.active}`} onClick={() => setMode(MODE.ALL)}>
            <Text type="h4" color={mode === MODE.ALL ? "orange" : ""}>
              {translation.profileBurnTable.myBurns} ({worksList.length})
            </Text>
          </div>
          {numberOfWorksOnSale !== 0 && (
            <div
              className={`${style.title} ${mode === MODE.ON_SALE && style.active}`}
              onClick={() => setMode(MODE.ON_SALE)}
            >
              <Text type="h4" color={mode === MODE.ON_SALE ? "orange" : ""}>
                {translation.profileBurnTable.myBurnsOnSale} ({numberOfWorksOnSale})
              </Text>
            </div>
          )}
        </div>
      );
    }
  }

  function renderAssociatedDevice(burn) {
    if (!burn.devicename) {
      return <Text> - </Text>;
    }
    return (
      <div className={style.associatedDeviceContainer}>
        <Text>{burn.devicename}</Text>
        <Icon pointer name="redclose" onClick={() => handleOnRemoveAssociatedDevice(burn)} />
      </div>
    );
  }

  function renderFirstTdDescription({ work, burn }) {
    if (mode === MODE.ALL) {
      return (
        <>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.artist}
            </Text>
            <Text linkTo={`/artist/${work.artists[0].id}`}>{work.artists[0].name}</Text>
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.purchasePrice}
            </Text>
            <Text>{computePrice(burn.purchasePrice)}</Text>
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.device}
            </Text>
            {renderAssociatedDevice(burn)}
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.visibility}
            </Text>
            <BurnShowowner burn={burn} />
          </div>
        </>
      );
    }
    if (mode === MODE.ON_SALE) {
      return (
        <>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.artist}
            </Text>
            <Text linkTo={`/artist/${work.artists[0].id}`}>{work.artists[0].name}</Text>
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.purchasePrice}
            </Text>
            <Text>{computePrice(burn.purchasePrice)}</Text>
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.salePrice}
            </Text>
            <Text>{computePrice(burn.price)}</Text>
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.dateSale}
            </Text>
            <Text>{Utils.toFancyDate(burn.putonsaletimestamp)}</Text>
          </div>
        </>
      );
    }
  }

  function computePrice(price) {
    return Web3.utils.fromWei(price?.toString() || "", "ether") + " ETH";
  }

  function renderCommonColumns({ work, edition, burn }) {
    return (
      <>
        <td className={style.firstTd}>
          <div className={style.firstTdHeader}>
            <BurnArtworkAndName work={work} edition={edition} burn={burn} />
            <div className={style.firstTdActions}>{renderActions({ work, edition, burn })}</div>
          </div>
          <div className={style.firstTdDescription}>{renderFirstTdDescription({ work, edition, burn })}</div>
        </td>
        <td className={style.td}>
          <Text linkTo={`/artist/${work.artists[0].id}`}>{work.artists[0].name}</Text>
        </td>
        <td className={style.td}>
          <Text type="bold">{computePrice(burn.purchaseprice)}</Text>
        </td>
      </>
    );
  }

  const BurnArtworkAndName = ({ work, edition, burn }) => {
    return (
      <div className={style.artworkContainer}>
        <div className={style.imageContainer}>
          {burn.status === burnService.BURN_STATUS.forSale && mode === MODE.ALL && (
            <div className={style.onSaleBadge}>
              <Text type="h5" color="black">
                {translation.onSale}
              </Text>
            </div>
          )}
          <Image layout="fill" objectFit="cover" src={edition.img} />
        </div>
        <div className={style.infoContainer}>
          <Text linkTo={`/edition/${edition.id}`}>{work.name}</Text>
          <Text type="mute">N° {burn.rank}</Text>
        </div>
      </div>
    );
  };

  function renderAllActionsDropdown({ work, edition, burn }) {
    return (
      <ButtonWithDropdown icon="more-vertical">
        <ButtonWithDropdown.Menu>
          <ButtonWithDropdown.Item onClick={() => setModalTransferBurnData(burn)}>
            {translation.transfer}
          </ButtonWithDropdown.Item>
          <ButtonWithDropdown.Item onClick={() => setModalSellBurnData({ work, edition, burn })}>
            {translation.sell}
          </ButtonWithDropdown.Item>
          <ButtonWithDropdown.Item onClick={() => setModalPrintBurnData({ work, edition, burn })}>
            {burn.signedcopytxhash ? translation.printStatus : translation.print}
          </ButtonWithDropdown.Item>
        </ButtonWithDropdown.Menu>
      </ButtonWithDropdown>
    );
  }

  function renderOnSaleActionsDropdown({ work, edition, burn }) {
    return (
      <ButtonWithDropdown icon="more-vertical">
        <ButtonWithDropdown.Menu>
          <ButtonWithDropdown.Item onClick={() => setModalTransferBurnData(burn)}>
            {translation.transfer}
          </ButtonWithDropdown.Item>
          <ButtonWithDropdown.Item onClick={() => setModalSellBurnData({ work, edition, burn })}>
            {translation.profileBurnTable.modifyPrice}
          </ButtonWithDropdown.Item>
          <ButtonWithDropdown.Item onClick={() => setModalStopSellBurnData({ work, edition, burn })}>
            {translation.profileBurnTable.stopSale}
          </ButtonWithDropdown.Item>
        </ButtonWithDropdown.Menu>
      </ButtonWithDropdown>
    );
  }

  function renderAllTable() {
    if (worksList?.length && mode === MODE.ALL) {
      return (
        <table className={style.table}>
          <thead>
            <th>{translation.profileBurnTable.artwork}</th>
            <th>{translation.profileBurnTable.artist}</th>
            <th>{translation.profileBurnTable.purchasePrice}</th>
            <th>{translation.profileBurnTable.device}</th>
            <th className={style.center}>{translation.profileBurnTable.visibility}</th>
            <th className={style.center}>{translation.actions}</th>
          </thead>
          <tbody>
            {worksList.map((work, index) => {
              return work.editions?.map(edition => {
                return edition.burns?.map(burn => {
                  return (
                    <tr key={`w-${work.id}-e-${edition.id}-b-${burn.rank}`}>
                      {renderCommonColumns({ work, edition, burn })}
                      <td className={style.td}>{renderAssociatedDevice(burn)}</td>
                      <td className={style.td}>
                        <div className={style.center}>
                          <BurnShowowner burn={burn} />
                        </div>
                      </td>
                      <td className={style.td}>
                        <div className={style.center}>{renderActions({ work, edition, burn })}</div>
                      </td>
                    </tr>
                  );
                });
              });
            })}
          </tbody>
        </table>
      );
    }
  }

  function renderOnSaleTable() {
    if (worksList?.length && mode === MODE.ON_SALE) {
      return (
        <table className={style.table}>
          <thead>
            <th>{translation.profileBurnTable.artwork}</th>
            <th>{translation.profileBurnTable.artist}</th>
            <th>{translation.profileBurnTable.purchasePrice}</th>
            <th>{translation.profileBurnTable.salePrice}</th>
            <th>{translation.profileBurnTable.dateSale}</th>
            <th className={style.center}>Actions</th>
          </thead>
          <tbody>
            {worksList.map((work, index) => {
              return work.editions?.map(edition => {
                return edition.burns?.map(burn => {
                  if (burn.status === burnService.BURN_STATUS.forSale) {
                    return (
                      <tr key={`w${work.id}e${edition.id}b${burn.rank}`}>
                        {renderCommonColumns({ work, edition, burn })}
                        <td className={style.td}>
                          <Text type="bold">{computePrice(burn.price)}</Text>
                        </td>
                        <td className={style.td}>
                          <Text>{Utils.toFancyDate(burn.putonsaletimestamp)}</Text>
                        </td>
                        <td className={style.td}>
                          <div className={style.center}>{renderActions({ work, edition, burn })}</div>
                        </td>
                      </tr>
                    );
                  }
                });
              });
            })}
          </tbody>
        </table>
      );
    }
  }

  return (
    <>
      {modalTransferBurnData && (
        <ModalTransferBurn burn={modalTransferBurnData} onClose={() => setModalTransferBurnData()} />
      )}
      {modalPrintBurnData && <ModalPrintBurn {...modalPrintBurnData} onClose={() => setModalPrintBurnData()} />}
      {modalSellBurnData && (
        <ModalSellBurn
          {...modalSellBurnData}
          onClose={() => setModalSellBurnData()}
          onSuccess={handleOnBurnPutOnSale}
        />
      )}
      {modalStopSellBurnData && (
        <ModalStopSellBurn
          {...modalStopSellBurnData}
          onClose={() => setModalStopSellBurnData()}
          onSuccess={handleOnBurnStopSell}
        />
      )}
      {renderLoading()}
      {renderEmpty()}
      <Container>
        {renderHeader()}
        {renderAllTable()}
        {renderOnSaleTable()}
      </Container>
    </>
  );
}

import { ButtonWithDropdown, Icon, Text } from "app/components";
import { useEffect, useState } from "react";
import { burnService, userService } from "app/services";
import style from "./BurnsTable.module.scss";
import Image from "next/image";
import { Utils, Web3 } from "app/utils";
import { ModalSellBurn, ModalStopSellBurn, ModalTransferBurn } from "./components";
import useTranslation from "i18n";

const MODE = {
  ALL: 1,
  ON_SALE: 2,
};

export default function BurnsTable() {
  const translation = useTranslation();
  const [worksList, setWorksList] = useState([]);
  const [numberOfworksOnSale, setNumberOfworksOnSale] = useState();
  const [mode, setMode] = useState(MODE.ALL);
  const [modalTransferBurnData, setModalTransferBurnData] = useState();
  const [modalSellBurnData, setModalSellBurnData] = useState();
  const [modalStopSellBurnData, setModalStopSellBurnData] = useState();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    let works = await userService.getMeBurns();
    let nbOnSale = 0;
    works.map(work =>
      work.editions?.map(edition =>
        edition.burns?.map(burn => burn.status === burnService.BURN_STATUS.forSale && nbOnSale++)
      )
    );
    setNumberOfworksOnSale(nbOnSale);
    setWorksList(works);
  }

  function renderActions({ work, edition, burn }) {
    if (burn.status === burnService.BURN_STATUS.forSale) {
      return renderOnSaleActionsDropdown({ work, edition, burn });
    }
    return renderAllActionsDropdown({ work, edition, burn });
  }

  function renderAllTable() {
    if (mode === MODE.ALL) {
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
                    <tr key={`w${work.id}e${edition.id}b${burn.rank}`}>
                      <td className={style.firstTd}>
                        <BurnArtworkAndName work={work} edition={edition} burn={burn} />
                        <div className={style.firstTdActions}>{renderActions({ work, edition, burn })}</div>
                      </td>
                      <td className={style.td}>
                        <Text>{work.artists[0].name}</Text>
                      </td>
                      <td className={style.td}>
                        <Text type="bold">{Web3.utils.fromWei(burn.purchaseprice?.toString() || "", "ether")} ETH</Text>
                      </td>
                      <td className={style.td}>
                        <Text>{burn.devicename || "-"}</Text>
                      </td>
                      <td className={style.td}>
                        <div className={style.center}>
                          <Icon name="eye" />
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
          <Image layout="fill" objectFit="cover" src={edition.img} width={100} height={80} />
        </div>
        <div className={style.infoContainer}>
          <Text>{work.name}</Text>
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
        </ButtonWithDropdown.Menu>
      </ButtonWithDropdown>
    );
  }

  function renderOnSaleActionsDropdown({ work, edition, burn }) {
    return (
      <ButtonWithDropdown icon="more-vertical">
        <ButtonWithDropdown.Menu>
          <ButtonWithDropdown.Item>{translation.profileBurnTable.modifyPrice}</ButtonWithDropdown.Item>
          <ButtonWithDropdown.Item onClick={() => setModalStopSellBurnData({ work, edition, burn })}>
            {translation.profileBurnTable.stopSale}
          </ButtonWithDropdown.Item>
        </ButtonWithDropdown.Menu>
      </ButtonWithDropdown>
    );
  }

  function renderOnSaleTable() {
    if (mode === MODE.ON_SALE) {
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
                        <td>
                          <BurnArtworkAndName work={work} edition={edition} burn={burn} />
                        </td>
                        <td>
                          <Text>{work.artists[0].name}</Text>
                        </td>
                        <td>
                          <Text type="bold">
                            {Web3.utils.fromWei(burn.purchaseprice?.toString() || "", "ether")} ETH
                          </Text>
                        </td>
                        <td>
                          <Text type="bold">{Web3.utils.fromWei(burn.price.toString(), "ether")} ETH</Text>
                        </td>
                        <td>
                          <Text>{Utils.toFancyDate(burn.putonsaletimestamp)}</Text>
                        </td>
                        <td>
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
      {modalSellBurnData && (
        <ModalSellBurn {...modalSellBurnData} onClose={() => setModalSellBurnData()} reload={load} />
      )}
      {modalStopSellBurnData && (
        <ModalStopSellBurn {...modalStopSellBurnData} onClose={() => setModalStopSellBurnData()} reload={load} />
      )}
      <div className={style.titleContainer}>
        <div className={`${style.title} ${mode === MODE.ALL && style.active}`} onClick={() => setMode(MODE.ALL)}>
          <Text type="h4" color={mode === MODE.ALL ? "orange" : ""}>
            {translation.profileBurnTable.myBurns} ({worksList.length})
          </Text>
        </div>
        <div
          className={`${style.title} ${mode === MODE.ON_SALE && style.active}`}
          onClick={() => setMode(MODE.ON_SALE)}
        >
          <Text type="h4" color={mode === MODE.ON_SALE ? "orange" : ""}>
            {translation.profileBurnTable.myBurnsOnSale} ({numberOfworksOnSale})
          </Text>
        </div>
      </div>
      {renderAllTable()}
      {renderOnSaleTable()}
    </>
  );
}

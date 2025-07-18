import {
  Button,
  ButtonWithDropdown,
  Container,
  Description,
  Etherscan,
  Icon,
  Loader,
  Text,
  ModalTransferBurn,
} from "app/components";
import { useEffect, useState } from "react";
import { burnService, userService } from "app/services";
import style from "./BurnsTable.module.scss";
import Image from "next/image";
import { Utils, Domains, Redirect } from "app/utils";
import { useAuth } from "app/context";
import {
  BurnShowowner,
  ModalMint,
  ModalPrintBurn,
  ModalSellBurn,
  ModalStopSellBurn,
} from "./components";
import useTranslation from "i18n";

const MODE = {
  ALL: 1,
  ON_SALE: 2,
};

export default function BurnsTable() {
  const translation = useTranslation();
  const [myBurnsList, setMyBurnsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [numberOfWorksOnSale, setNumberOfWorksOnSale] = useState();
  const [mode, setMode] = useState(MODE.ALL);
  const [modalTransferBurnData, setModalTransferBurnData] = useState();
  const [modalSellBurnData, setModalSellBurnData] = useState();
  const [modalPrintBurnData, setModalPrintBurnData] = useState();
  const [modalStopSellBurnData, setModalStopSellBurnData] = useState();
  const [modalMintData, setModalMintData] = useState();
  const { user } = useAuth();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      let myburns = await userService.getMeBurns();
      let nbOnSale = 0;
      myburns.map(
        b => (b.status === burnService.BURN_STATUS.forSale && nbOnSale++)
      );
      if (!nbOnSale && mode === MODE.ON_SALE) {
        setMode(MODE.ALL);
      }
      setNumberOfWorksOnSale(nbOnSale);
      setMyBurnsList(myburns);
    } catch (error) {
      console.error("Can't fetch current collector burn list", error);
    }
    setLoading(false);
  }

  function artistUrl(artist) {
    return Redirect.canonical(`/artist/${artist.id}`, artist.name);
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

  async function handleOnRemoveAssociatedDevice(myburn) {
    try {
      await burnService.removeAssociatedDevice(myburn.editionid, myburn.rank);
      await load();
    } catch (error) {
      console.error("Can't remove associated device", error);
    }
  }

  async function handleMinted() {
    setModalMintData();
    await load();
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
    if (!myBurnsList?.length && !loading) {
      return (
        <div className={style.emptyContainer}>
          <Text type="h4">{translation.profileBurnTable.noBurns}</Text>
          <div className={style.buttonContainer}>
            <Button onClick={() =>
              (window.location = translation.profileBurnTable.noBurnsURL)
            }>
              {translation.profileBurnTable.noBurnsButton}
            </Button>
          </div>
        </div>
      );
    }
  }

  function renderHeader() {
    if (myBurnsList?.length) {
      return (<>
        <div className={style.titleContainer}>
          <div className={`${style.title} ${mode === MODE.ALL && style.active}`} onClick={() => setMode(MODE.ALL)}>
            <Text type="h4" color={mode === MODE.ALL ? "highlight" : ""}>
              {translation.profileBurnTable.myBurns} ({myBurnsList.length})
            </Text>
          </div>
          {numberOfWorksOnSale !== 0 && (
            <div
              className={`${style.title} ${mode === MODE.ON_SALE && style.active}`}
              onClick={() => setMode(MODE.ON_SALE)}
            >
              <Text type="h4" color={mode === MODE.ON_SALE ? "highlight" : ""}>
                {translation.profileBurnTable.myBurnsOnSale} ({numberOfWorksOnSale})
              </Text>
            </div>
          )}
        </div>
        <Text type="small">
          {translation.profileBurnTable.preamble.beforeIcon}
        </Text>
        <Icon name="more-vertical" size="16" />
        <Text type="small">
          {translation.profileBurnTable.preamble.afterIcon}
        </Text>
        <Text type="small" color="highlight" linkTo={translation.iOSAppURL}>
          {translation.profileBurnTable.preamble.iOSAppText}
        </Text>
        <Text type="small">
          {translation.profileBurnTable.preamble.betweenPlatforms}
        </Text>
        <Text type="small" color="highlight" linkTo={translation.androidAppURL}>
          {translation.profileBurnTable.preamble.androidAppText}
        </Text>
        <Text type="small">.</Text>
      </>);
    }
  }

  function renderAssociatedDevice(myburn) {
    if (!myburn.devicename) {
      return <Text> - </Text>;
    }
    return (
      <div className={style.associatedDeviceContainer}>
        <Text>{myburn.devicename}</Text>
        <Icon pointer name="redclose" onClick={() => handleOnRemoveAssociatedDevice(myburn)} />
      </div>
    );
  }

  function renderFirstTdDescription({ myburn }) {
    if (mode === MODE.ALL) {
      const priceTag = computePrice(
        myburn.purchaseprice,
        myburn.purchasecurrency,
        myburn.purchasecurrencymultiplier,
      );
      return (
        <>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.artist}
            </Text>
            { myburn.artists[0] && (
              <Text linkTo={artistUrl(myburn.artists[0])}>
                {myburn.artists[0].name}
              </Text>
            )}
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.purchasePrice}
            </Text>
            <Text>{priceTag}</Text>
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.device}
            </Text>
            {renderAssociatedDevice(myburn)}
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.visibility}
            </Text>
            <BurnShowowner myburn={myburn} />
          </div>
        </>
      );
    }
    if (mode === MODE.ON_SALE) {
      const priceTag = computePrice(
        myburn.purchaseprice,
        myburn.purchasecurrency,
        myburn.purchasecurrencymultiplier,
      );
      return (
        <>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.artist}
            </Text>
            { myburn.artists[0] && (
              <Text linkTo={artistUrl(myburn.artists[0])}>
                {myburn.artists[0].name}
              </Text>
            )}
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.purchasePrice}
            </Text>
            <Text>{priceTag}</Text>
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.salePrice}
            </Text>
            <Text>{computePrice(myburn.price)}</Text>
          </div>
          <div>
            <Text type="h5" color="grey">
              {translation.profileBurnTable.dateSale}
            </Text>
            <Text>{Utils.toFancyDate(myburn.putonsaletimestamp)}</Text>
          </div>
        </>
      );
    }
  }

  function computePrice(price, currency = 'ETH', currencyMultiplier = 18) {
    if (price) {
      const p = price.padStart(currencyMultiplier + 1, '0');
      const i = p.slice(0, -currencyMultiplier).replace(/^0*(.)$/, '$1');
      const f = p.slice(-currencyMultiplier).replace(/0*$/, '');
      if (f !== '') {
        return `${i}.${f} ${currency}`;
      } else {
        return `${i} ${currency}`;
      }
    } else {
      return '';
    }
  }

  function renderCommonColumns({ myburn }) {
    const priceTag = computePrice(
      myburn.purchaseprice,
      myburn.purchasecurrency,
      myburn.purchasecurrencymultiplier,
    );
    return (
      <>
        <td className={style.firstTd}>
          <div className={style.firstTdHeader}>
            <BurnArtworkAndName myburn={myburn} />
            <div className={style.firstTdActions}>{renderActions({ myburn })}</div>
          </div>
          <div className={style.firstTdDescription}>{renderFirstTdDescription({ myburn })}</div>
        </td>
        <td className={style.td}>
          { myburn.artists[0] && (
            <Text linkTo={artistUrl(myburn.artists[0])}>
              {myburn.artists[0].name}
            </Text>
          )}
        </td>
        <td className={style.td}>
          <Text type="bold">{priceTag}</Text>
        </td>
      </>
    );
  }

  const BurnArtworkAndName = ({ myburn }) => {
    const link = myburn.editionid
      ? Redirect.canonical(`/edition/${myburn.editionid}`, myburn.name)
      : Redirect.canonical(`/work/${myburn.id}`, myburn.name);
    return (
      <div className={style.artworkContainer}>
        <div className={style.imageContainer}>
          {myburn.status === burnService.BURN_STATUS.forSale && mode === MODE.ALL && (
            <div className={style.onSaleBadge}>
              <Text type="h5" color="black">
                {translation.onSale}
              </Text>
            </div>
          )}
          <Image layout="fill" objectFit="contain" src={myburn.img} />
        </div>
        <div className={style.infoContainer}>
          <Text linkTo={link}>{myburn.name}</Text>
          {myburn.rank && (<>
            <div style={{display:"flex", gap:"10px"}}>
              <Text type="mute">N° {myburn.rank}</Text>
              <Etherscan
                burn={{id:myburn.nftid, contractaddr: myburn.contractaddr}}
              />
            </div>
          </>)}
        </div>
      </div>
    );
  };

  function renderActions({ myburn }) {
    const items = [];
    if (myburn.editionid !== undefined) {
      // No transfers on 99cams
      if (Domains.getSkin() !== 'cameras-club') {
        items.push({
          label: translation.transfer,
          onClick: () => setModalTransferBurnData(myburn),
        });
      }
      if (myburn.status === burnService.BURN_STATUS.forSale) {
        // On sale: change price and stop selling
        items.push({
          label: translation.profileBurnTable.modifyPrice,
          onClick: () => setModalSellBurnData({ myburn }),
        });
        items.push({
          label: translation.profileBurnTable.stopSale,
          onClick: () => setModalStopSellBurnData({ myburn }),
        });
      }
      if (!myburn.nftid && userService.isWalletAuthentified()) {
        // Offer to mint if wallet authentified and not minted yet
        items.push({
          label: translation.mint,
          onClick: () => setModalMintData(myburn),
        });
      }
    }
    if (false) {
      // Printing is disabled...
      items.push({
        label: "Test print modal",
        onClick: () => setModalPrintBurnData({myburn}),
      });
    }
    return (items.length === 0
      ? <Text> - </Text>
      : <ButtonWithDropdown icon="more-vertical" items={items} />
    );
  }

  function renderAllTable() {
    if (myBurnsList?.length && mode === MODE.ALL) {
      return (
        <table className={style.table}>
          <thead>
            <tr>
              <th>{translation.profileBurnTable.artwork}</th>
              <th>{translation.profileBurnTable.artist}</th>
              <th>{translation.profileBurnTable.purchasePrice}</th>
              <th>{translation.profileBurnTable.device}</th>
              <th className={style.center}>
                {translation.profileBurnTable.visibility}
              </th>
              <th className={style.center}>{translation.actions}</th>
            </tr>
          </thead>
          <tbody>
            {myBurnsList.map((myburn, index) => (
              <tr key={`mb-${index}`}>
                {renderCommonColumns({ myburn })}
                <td className={style.td}>{renderAssociatedDevice(myburn)}</td>
                <td className={style.td}>
                  <div className={style.center}>
                    <BurnShowowner myburn={myburn} />
                  </div>
                </td>
                <td className={style.td}>
                  <div className={style.center}>{renderActions({ myburn })}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
  }

  function renderOnSaleTable() {
    if (myBurnsList?.length && mode === MODE.ON_SALE) {
      return (
        <table className={style.table}>
          <thead>
            <tr>
              <th>{translation.profileBurnTable.artwork}</th>
              <th>{translation.profileBurnTable.artist}</th>
              <th>{translation.profileBurnTable.purchasePrice}</th>
              <th>{translation.profileBurnTable.salePrice}</th>
              <th>{translation.profileBurnTable.dateSale}</th>
              <th className={style.center}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {myBurnsList.map((myburn, index) => {
              if (myburn.status === burnService.BURN_STATUS.forSale) {
                return (
                  <tr key={`mb-${index}`}>
                    {renderCommonColumns({ myburn })}
                    <td className={style.td}>
                      <Text type="bold">{computePrice(myburn.price)}</Text>
                    </td>
                    <td className={style.td}>
                      <Text>{Utils.toFancyDate(myburn.putonsaletimestamp)}</Text>
                    </td>
                    <td className={style.td}>
                      <div className={style.center}>{renderActions({ myburn })}</div>
                    </td>
                  </tr>
                );
              }
            })}
          </tbody>
        </table>
      );
    }
  }

  return (
    <>
      {modalMintData && (
        <ModalMint
          myburn={modalMintData}
          onClose={() => setModalMintData()}
          onSuccess={handleMinted}
        />
      )}
      {modalTransferBurnData && (
        <ModalTransferBurn
          myburn={modalTransferBurnData}
          onClose={() => setModalTransferBurnData()}
        />
      )}
      {modalPrintBurnData && (
        <ModalPrintBurn {...modalPrintBurnData}
           onClose={() => setModalPrintBurnData()}
        />
      )}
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

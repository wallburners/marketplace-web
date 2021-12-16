import style from "./WorkEditionScreen.module.scss";
import { Container, Header, Icon, Text } from "app/components";
import Image from "next/image";
import Link from "next/link";
import { BurnListBloc, ModalBuyBurn } from "./components";
import { useState } from "react";
import { burnService, userService } from "app/services";
import { useAuth } from "../../context";

export default function WorkEditionScreen({ work, edition }) {
  const [modalBuyBurnData, setModalBuyBurnData] = useState();
  const { user, setUser } = useAuth();
  const [burnsList, setBurnsList] = useState(edition.burns);

  async function handleOnClickBuy(burn) {
    if (user?.id) {
      setModalBuyBurnData({ burn });
    } else {
      try {
        userService.isMetaMaskInstalled();
        let login = await userService.login();
        setModalBuyBurnData({ burn });
        setUser(login);
      } catch (error) {
        if (error.message === userService.NO_COLLECTOR) {
          setModalBuyBurnData({ burn, displayCollectorForm: true });
        } else if (error.message === userService.NO_METAMASK) {
          alert("Vous devez installer Metamask pour utiliser Wallburners");
        }
      }
    }
  }

  function onBurnBought(burn) {
    setBurnsList(
      burnsList.map(b => {
        if (b.id === burn.id) {
          b.status = "not-for-sale";
          b.collector = user;
        }
        return b;
      })
    );
    setModalBuyBurnData();
  }

  function onBurnPutOnSale(burn, priceTag, price) {
    setBurnsList(
      burnsList.map(b => {
        if (b.id === burn.id) {
          b.status = "for-sale";
          b.price = price;
          b.pricetag = priceTag;
        }
        return b;
      })
    );
  }

  async function handleOnClickPutOnSale(burn) {
    let newPrice = prompt("Price ?");
    try {
      let price = await burnService.putOnSale(edition.id, burn.rank, newPrice);
      onBurnPutOnSale(burn, newPrice + " ETH", price);
    } catch (error) {
      console.log(error.response);
    }
  }

  return (
    <>
      {modalBuyBurnData && (
        <ModalBuyBurn
          work={work}
          edition={edition}
          burn={modalBuyBurnData.burn}
          displayCollectorForm={modalBuyBurnData.displayCollectorForm}
          onClose={() => setModalBuyBurnData()}
          onSuccess={onBurnBought}
        />
      )}
      <div className={style.headerContainer}>
        <Header />
      </div>
      <div className={style.container}>
        <Container>
          <div className={style.containerLeft}>
            <Link href={`/work/${work.id}`}>
              <a className={style.containerBack}>
                <Icon name="back" />
                <Text type={"h4"}>L'édition</Text>
              </a>
            </Link>
            <div className={style.containerImage}>
              <Image src={edition.img} layout="fill" objectFit={"contain"} />
            </div>
          </div>
        </Container>
        <div className={style.containerRight}>
          <Text type="h2">{work.name}</Text>
          <div className={style.containerTextDescription}>
            <Text>{edition.techdetails}</Text>
          </div>
          <Text type="h3">LISTE DES BURNS</Text>
          <hr />
          {burnsList.map(burn => {
            return (
              <>
                <BurnListBloc burn={burn} onClickBuy={handleOnClickBuy} onClickPutOnSale={handleOnClickPutOnSale} />
                <hr />
              </>
            );
          })}
        </div>
      </div>
    </>
  );
}

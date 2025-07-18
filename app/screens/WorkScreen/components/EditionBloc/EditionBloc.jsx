import style from "./EditionBloc.module.scss";
import {
  Availability,
  Button,
  BuyButton,
  EditionFlag,
  ImageWithVisualizer,
  Text,
} from "app/components";
import useTranslation from "i18n";
import { Utils, Redirect } from "app/utils";
import { burnService } from "app/services";
import { useAuth } from "app/context";
import Link from "next/link";
import { useRouter } from "next/router";

export default function EditionBloc({ right = false, work, edition }) {
  const translation = useTranslation();
  const { user } = useAuth();
  const router = useRouter();

  function onBurnBought(burn) {
    // Forces data refresh
    router.replace(router.asPath);
  }

  function mine(b) {
    if (user && b.collector) {
      return user.id === b.collector.id;
    }
    return false;
  }

  function renderFlag() {
    return (edition.infinitesupplyprice !== undefined
      ? <></>
      : <EditionFlag total={edition.total} />
    );
  }


  function renderAvailability() {
    if (work.revealtimestamp || edition.infinitesupplyprice !== undefined) {
      return <></>;
    }
    return <Availability left={edition.left} total={edition.total} />
  }

  function renderCTA() {
    if (work.revealtimestamp || work.droptimestamp || edition.left === 0) {
      return (
        <Button linkTo={Redirect.canonical(`/edition/${edition.id}`, work.name)}
                type="large-outlined" stretch>
          {translation.seeBurnsList}
        </Button>
      );
    }

    const onSaleBurns = edition.burns.filter(
      (b) => b.status === burnService.BURN_STATUS.forSale && ! mine(b),
    );
    const [sellBurn] = onSaleBurns.sort((a, b) => {
      const diff = BigInt(a.price) - BigInt(b.price);
      return diff === 0n ? 0 : ( diff > 0n ? 1 : -1 );
    });

    return (<>
      <Button linkTo={Redirect.canonical(`/edition/${edition.id}`, work.name)}
              type="large-outlined" stretch>
        {translation.editionBuy}
      </Button>
      <BuyButton work={work} edition={edition} burn={sellBurn}
                 onBought={onBurnBought} />
    </>);
  }
  
  function renderPrice() {
    const priceString = edition.pricetag
      ? [edition.pricetag, edition.pricetageuro].join(" / ")
      : "";
    if (work.revealtimestamp) {
      return <></>;
    }
    if (edition.burns.some((b) => b.whitelisted)) {
      return (<>
        <Text type="h3" color="whitelist">{priceString} </Text>
        <Text type="h4" color="whitelist">{translation.whitelistPrice}</Text>
      </>);
    }
    return <Text type="h3">{priceString}</Text>;
  }
  function renderInfo() {
    if (work.droptimestamp) {
      return (
        <div className={style.infoContainer}>
          <div className={style.button}>{renderCTA()}</div>
        </div>);
    }
    return (
      <div className={style.infoContainer}>
        <Link href={Redirect.canonical(`/edition/${edition.id}`, work.name)}>
          <a>
            {renderPrice()}
            <div className={style.info}>
              {renderFlag()}
              {renderAvailability()}
            </div>
          </a>
        </Link>
        <div className={style.button}>{renderCTA()}</div>
      </div>);
  }

  return (
    <div className={`${right && style.containerRight}`}>
      <div className={style.imageContainer}>
        <div className={style.imgWithBorder}>
          <img src={edition.img} />
        </div>
      </div>
      {renderInfo()}
    </div>
  );
}

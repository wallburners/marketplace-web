import style from "./BurnListBloc.module.scss";
import { Button, Text } from "app/components";

export default function BurnListBloc({ index, price, buyer }) {
  return (
    <div className={style.container}>
      <div>
        <Text>N°{index}</Text>
      </div>
      <div>
        <Text type="bold">{price} ETH</Text>
      </div>
      <div>
        <Button stretch type="small">
          ACHETER
        </Button>
      </div>
    </div>
  );
}

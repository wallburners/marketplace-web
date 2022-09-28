import { Text } from "app/components";
import { Utils } from "app/utils";
import useTranslation from 'i18n';

export default function Availability({ left, total }) {
  const translation = useTranslation();

  if (!left) {
    return <Text>{translation.burnNotAvailable}</Text>;
  }
  const available = Utils.pad2(left);
  const _total = Utils.pad2(total);

  return (
    <div>
      <Text type="bold">{available}</Text>
      <Text>/{_total} </Text>
      <Text>{translation.burnAvailable(available)}</Text>
    </div>
  );
}

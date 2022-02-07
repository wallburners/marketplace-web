import { Text } from "app/components";

export default function Description({ children }) {
  return (
    <Text>
      <div dangerouslySetInnerHTML={{ __html: children }} />
    </Text>
  );
}

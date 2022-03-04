import { Container, Description, Text } from "app/components";

export default function TagHeaderBloc({ tag }) {
  return (
    <Container>
      <Text type="h1">{tag.name}</Text>
      <div>
        <Description truncHeight={150}>{tag.description}</Description>
      </div>
      {/* //TODO Burning in*/}
    </Container>
  );
}

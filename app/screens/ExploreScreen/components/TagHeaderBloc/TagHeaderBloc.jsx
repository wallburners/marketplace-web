import { BurningIn, Container, Description, Text } from "app/components";
import style from './TagHeaderBloc.module.scss';

export default function TagHeaderBloc({ tag }) {
  return (
    <Container className={style.container}>
      <div className={style.informationsContainer}>
        <Text type="h1">{tag.name}</Text>
        <Description truncHeight={150}>{tag.description}</Description>
      </div>
      {( tag.droptimestamp &&
        <div className={style.burningContainer}>
          <BurningIn type="tag" id={tag.tag} timestamp={tag.droptimestamp} />
        </div>
      )}
    </Container>
  );
}

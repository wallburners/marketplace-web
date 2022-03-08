import { Header } from "pagesComponents";
import { ProfileScreen } from "app/screens";

export default function me() {
  return (
    <>
      <Header>
        <title>Wallburners</title>
        <link rel="icon" href="/favicon.ico" />
      </Header>
      <ProfileScreen />
    </>
  );
}

me.getInitialProps = async () => { return {}; }

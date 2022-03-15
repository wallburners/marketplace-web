import { Header } from "pagesComponents";
import { ProfileScreen } from "app/screens";

export default function me() {
  return (
    <>
      <Header title="Profile page" />
      <ProfileScreen />
    </>
  );
}

me.getInitialProps = async () => {
  return {};
};

import { LostPasswordScreen } from "app/screens";
import { Header } from "pagesComponents";

export async function getServerSideProps({ params: { token } }) {
  const [firstToken] = token;
  return { props: { token: firstToken } };
}

export default function LostPassword({ token }) {
  return (<>
    <Header title="lost password" />
    <LostPasswordScreen token={token} />
  </>);
}

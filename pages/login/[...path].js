import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Header } from "pagesComponents";
import { Loader, Login, Modal } from "app/components";
import { useMetaMask } from "app/hooks";
import { useAuth } from "app/context";
import { userService } from "app/services";

export async function getServerSideProps({ params: { path } }) {
  const finalPath = ['', ...path].join('/');
  return { props: { finalPath } };
}

export default function Signup({ finalPath }) {
  const router = useRouter();
  const { user, setUser } = useAuth();
  const { isMetaMaskInstalled } = useMetaMask();
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (user?.id === undefined) {
      userService.login().then((_user) => {
        if (_user?.id) {
          setUser(_user);
          router.push(finalPath);
        } else {
          setLoading(false);
        }
      }).catch((err) => {
        if (err.message === userService.NO_COLLECTOR) {
          setLoading(false);
        } else {
          console.log(err);
          setLoading(false);
        }
      });
    }
  }, [user, setUser, router, finalPath]);

  return (<>
    <Header title="signup" />
    <Modal closable={false}>
      { loading
        ? <Loader size="100px"/>
        : <Login onDone={() => router.push(finalPath)} />
      }
    </Modal>
  </>);
}

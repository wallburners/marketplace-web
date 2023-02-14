import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { Header } from "pagesComponents";
import { Loader } from "app/components";
import ModalCreateCollector from "app/components/Menu/components/ModalCreateCollector/ModalCreateCollector";
import { useMetaMask } from "app/hooks";
import { useAuth } from "app/context";
import { userService } from "app/services";

export async function getServerSideProps({ params: { path } }) {
  const finalPath = ['', ...path].join('/');
  return { props: { finalPath } };
}

export default function Signup({ finalPath }) {
  const router = useRouter();
  const { setUser } = useAuth();
  const { isMetaMaskInstalled } = useMetaMask();
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    userService.login().then((user) => {
      if (user?.id) {
        setUser(user);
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
  }, []);

  return (<>
    <Header title="signup" />
    { loading
      ? <Loader size="100%"/>
      : <ModalCreateCollector onClose={() => router.push(finalPath)} />
    }
  </>);
}

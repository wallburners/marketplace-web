import Head from "next/head";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.location.href = "/work/2";
  }, []);

  return (
    <div className="container">
      <Head>
        <title>Wallburners</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
    </div>
  );
}

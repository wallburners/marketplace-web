import Head from "next/head";

export default function Header({ title, description, imageUrl, pageUrl }) {
  return (
    <Head>
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="Wallburners" />
    </Head>
  );
}

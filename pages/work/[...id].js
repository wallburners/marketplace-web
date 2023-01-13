import { workService } from "app/services";
import { WorkScreen } from "app/screens";
import { Header } from "pagesComponents";
import useTranslation from "../../i18n";
import { Constants, Domains, Utils } from "../../app/utils";

export async function getServerSideProps(context) {
  let work = {};
  let { id } = context.params;
  try {
    let language = context.locale;
    work = await workService.getWork(
      id,
      language,
      context?.req?.cookies?.Authorization,
    );
  } catch (error) {
    if (error.response?.status === 404) {
      return {notFound: true};
    }
    console.error(error);
    throw error;
  }
  const { host } = context.req.headers;
  const newDNS = Domains.redirectToDomain(work.dns, host);
  if (newDNS) {
    return { redirect: {
      permanent: true,
      destination: `${Constants.PROTOCOL}://${newDNS}/work/${id}`,
    } };
  }
  return { props: { work } };
}

export default function Work({ work }) {
  const translation = useTranslation();

  return (
    <>
      <Header
        title={translation.seo.artwork.title(
          work.name,
          work.artists?.[0]?.name ?? ''
        )}
        description={translation.seo.artwork.description(
          work.name,
          work.artists?.[0]?.name ?? '',
          Utils.toFancyDate(work.timestamp),
          work.lat + ", " + work.long
        )}
        imageUrl={work.img}
      />
      <WorkScreen work={work} />
    </>
  );
}

import { workService } from "app/services";
import { WorkScreen } from "app/screens";
import { Header } from "pagesComponents";
import useTranslation from "../../i18n";
import { Utils } from "../../app/utils";

export async function getServerSideProps(context) {
  let work = {};
  try {
    let { id } = context.params;
    let language = context.locale;
    work = await workService.getWork(id, language, context?.req?.cookies?.Authorization);
  } catch (error) {
    if (error.response.status === 404) {
      return {notFound: true};
    }
    console.error(error.response);
    throw error;
  }

  return {
    props: { work },
  };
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

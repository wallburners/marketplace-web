import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { tagService } from "app/services";
import useTranslation from "../../i18n";

export async function getServerSideProps(context) {
  let { tagname } = context.params;
  let language = context.locale;
  let headless = !!context.query?.headless;
  let works = {};
  let tag = null;

  try {
    tag = await tagService.getTag(tagname, language);
  } catch (error) {
    if (error.response?.status !== 404) {
      console.error("Can't fetch tag's informations", error);
    }
  }

  try {
    works = await tagService.getWorks(tagname, language, context?.req?.cookies?.Authorization);
  } catch (error) {
    console.error("Can't fetch tag's works", error);
    throw error;
  }

  return {
    props: { tag, tagname, works, headless },
  };
}

export default function Tag({ tag, tagname, works, headless }) {
  const translation = useTranslation();

  return (
    <>
      <Header
        title={translation.seo.tag.title(tagname)}
        description={translation.seo.tag.description(tagname)}
        imageUrl={tag?.img || "/app/img/logo_wallburner.png"}
      />
      <ExploreScreen tag={tag} tagName={tagname} _works={works} headless={headless} />
    </>
  );
}

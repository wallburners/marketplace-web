import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { tagService } from "app/services";

export async function getServerSideProps(context) {
  let { tagname } = context.params;
  let language = context.locale;
  let headless = !!context.query?.headless;
  let works = {};
  let tag = null;

  try {
    tag = await tagService.getTag(tagname, language);
  } catch (error) {
    console.error("Can't fetch tag's informations", error.response);
  }

  try {
    works = await tagService.getWorks(tagname, language);
  } catch (error) {
    console.error("Can't fetch tag's works", error.response);
    return {
      notFound: true,
    };
  }

  return {
    props: { tag, tagname, works, headless },
  };
}

export default function Tag({ tag, tagname, works, headless }) {
  return (
    <>
      <Header>
        <title>Tag page</title>
      </Header>
      <ExploreScreen tag={tag} tagName={tagname} _works={works} headless={headless} />
    </>
  );
}

import { Header } from "pagesComponents";
import { ExploreScreen } from "app/screens";
import { artistService, tagService } from "app/services";
import { Utils } from "../../app/utils";

export async function getServerSideProps(context) {
  let { tagname } = context.params;
  let headless = !!context.query?.headless;
  let works = {};

  try {
    works = await tagService.getWorks(tagname);
  } catch (error) {
    console.error(error.response);
    return {
      notFound: true,
    };
  }

  return {
    props: { tagname, works, headless },
  };
}

export default function Tag({ tagname, works, headless }) {
  return (
    <>
      <Header>
        <title>Tag page</title>
      </Header>
      <ExploreScreen tagName={tagname} _works={works} headless={headless} />
    </>
  );
}

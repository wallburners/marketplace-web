import { ButtonWithIcon } from "../index";

export default function SocialButtons({ socials }) {
  function computeSocialProps(social, data) {
    let linkTo = data;
    if (social === "facebook") {
      linkTo = "https://www.facebook.com/" + data;
    } else if (social === "instagram") {
      linkTo = "https://www.instagram.com/" + data;
    } else if (social === "twitter") {
      linkTo = "https://www.twitter.com/" + data;
    } else if (social === "linkedin") {
      linkTo = "https://www.linkedin.com/in/" + data;
    } else if (social === "discord") {
      linkTo = "https://www.discorg.gg/" + data;
    }
    return {
      icon: social,
      linkTo,
    };
  }

  return Object.keys(socials ?? {}).map((key, index) => {
    return (
      <ButtonWithIcon
        targetBlank
        {...computeSocialProps(key, socials[key])}
        type="small-outlined-muted"
        iconSize={16}
        key={key}
      />
    );
  });
}

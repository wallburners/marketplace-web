import style from "./ModalShare.module.scss";
import { Icon, InputWithCta, Modal, Text } from "app/components";
import useTranslation from "i18n";
import { useState } from "react";
import Link from "next/link";

const FACEBOOK_SHARE_URL = "https://www.facebook.com/sharer/sharer.php?u=";
const TWITTER_SHARE_URL = "https://twitter.com/intent/tweet?url=";

export default function ModalShare({ work, onClose }) {
  const translation = useTranslation();
  const [copied, setCopied] = useState(false);
  const pageLink = window.location;

  async function handleOnClickCopy() {
    await navigator.clipboard.writeText(pageLink);
    setCopied(true);
    /*setTimeout(() => {
      setCopied(false);
    }, 2000);*/
  }

  function handleOnShareOnFacebook() {
    window.open(FACEBOOK_SHARE_URL + encodeURI(pageLink), "ModalPopUp", "width=400," + "height=300");
  }

  function handleOnShareOnTwitter() {
    window.open(TWITTER_SHARE_URL + encodeURI(pageLink), "ModalPopUp", "width=400," + "height=300");
  }

  return (
    <Modal onClose={onClose} title={translation.modalShare.title}>
      <div className={style.shareContainer}>
        <div className={style.share}>
          <div className={style.shareButton} onClick={handleOnShareOnTwitter}>
            <Icon name="twitter" size={32} />
          </div>
          <Text type="small">Twitter</Text>
        </div>
        <div className={style.share}>
          <div className={style.shareButton} onClick={handleOnShareOnFacebook}>
            <Icon name="facebook" size={32} />
          </div>
          <Text type="small">Facebook</Text>
        </div>
        <div className={style.share}>
          <div className={style.shareButton}>
            <Link
              href={`mailto:?subject=${encodeURIComponent(
                translation.modalShare.emailSubject(work)
              )}&body=${encodeURIComponent(
                translation.modalShare.emailBody(work)
              )}`}
            >
              <a target="_blank">
                <Icon name="email" size={32} />
              </a>
            </Link>
          </div>
          <Text type="small">Email</Text>
        </div>
      </div>
      <div className={style.copyContainer}>
        <div className={style.toastCopied}>{copied && <Text type="small">{translation.copied} !</Text>}</div>
        <InputWithCta readOnly onClick={handleOnClickCopy} buttonLabel={translation.copy} value={pageLink} />
      </div>
    </Modal>
  );
}

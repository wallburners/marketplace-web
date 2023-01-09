import { Icon, Modal, Text } from "app/components";
import { useEffect, useState } from "react";
import { workService } from "app/services";
import { useAuth, useSkin } from "app/context";
import useTranslation from "i18n";
import style from "./ButtonLike.module.scss";

export default function ButtonLike({ likecount, workId, userliked=false }) {
  const initialState = {
    likecount,
    userliked,
  };
  const { user } = useAuth();
  const [like, setLike] = useState(initialState);
  const [message, setMessage] = useState();
  const skin = useSkin();
  const translation = useTranslation();

  useEffect(() => {
  }, [user]);

  async function handleOnLike(event) {
    event.preventDefault();
    if (user?.id) {
      try {
        if (like.userliked) {
          setLike(await workService.unlikeWork(workId));
        } else {
          setLike(await workService.likeWork(workId));
        }
      } catch (error) {
        console.error("Can't toogle like artwork", error);
      }
    } else {
      setMessage(translation.message.likeRequiresAccount);
    }
  }

  const classes = [style.likeButton, style[skin]].join(" ");
  return (<>
    <div onClick={handleOnLike} className={classes}>
      <Icon name={like.userliked ? "heart_active" : "heart_inactive"} />
      <Text>{like.likecount || 0}</Text>
    </div>
    { message && (
      <Modal title={message} onClose={ () => setMessage(null) } />
    )}
  </>);
}

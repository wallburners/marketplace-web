import { Icon, Text } from "app/components";
import { useEffect, useState } from "react";
import { workService } from "app/services";
import { useAuth } from "app/context";
import style from "./ButtonLike.module.scss";

export default function ButtonLike({ likecount, workId, userliked=false }) {
  const initialState = {
    likecount,
    userliked,
  };
  const { user } = useAuth();
  const [like, setLike] = useState(initialState);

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
    }
  }

  return (
    <div onClick={handleOnLike} className={style.likeButton}>
      <Icon name={like.userliked ? "heart_active" : "heart_inactive"} />
      <Text>{like.likecount || 0}</Text>
    </div>
  );
}

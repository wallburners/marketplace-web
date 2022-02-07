import { ButtonWithIcon } from "app/components";
import { useEffect, useState } from "react";
import { workService } from "../../../../services";

export default function ButtonLike({ likecount, workId }) {
  const [like, setLike] = useState({
    likecount,
    userliked: false,
  });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    let liked = await workService.getLike(workId);
    setLike(liked);
  }

  async function handleOnLike() {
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

  return (
    <ButtonWithIcon onClick={handleOnLike} responsive icon={like.userliked ? "heart_active" : "heart_inactive"}>
      {like.likecount || 0}
    </ButtonWithIcon>
  );
}

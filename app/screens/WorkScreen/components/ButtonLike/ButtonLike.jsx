import { ButtonWithIcon } from "app/components";
import { useEffect, useState } from "react";
import { workService } from "app/services";
import { useAuth } from "app/context";

export default function ButtonLike({ likecount, workId }) {
  const initialState = {
    likecount,
    userliked: false,
  };
  const { user } = useAuth();
  const [like, setLike] = useState(initialState);

  useEffect(() => {
    load();
  }, [user]);

  async function load() {
    if (user?.id) {
      try {
        let liked = await workService.getLike(workId);
        setLike(liked);
      } catch (error) {
        console.error("Can't fetch like information", error);
      }
    } else {
      setLike(initialState);
    }
  }

  async function handleOnLike() {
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
    <ButtonWithIcon onClick={handleOnLike} responsive icon={like.userliked ? "heart_active" : "heart_inactive"}>
      {like.likecount || 0}
    </ButtonWithIcon>
  );
}

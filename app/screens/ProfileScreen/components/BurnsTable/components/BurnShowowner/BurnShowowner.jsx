import { Icon, Text } from "app/components";
import { burnService } from "app/services";
import { useState } from "react";

export default function BurnShowowner({ myburn }) {
  const [showOwner, setShowOwner] = useState(myburn.showowner);

  async function handleToggleShowOwner() {
    try {
      const newValue = await burnService.toggleShowOwner(
        myburn.editionid,
        myburn.rank,
        !showOwner,
      );
      setShowOwner(newValue);
    } catch (error) {
      console.error("Can't toggle show owner", error);
    }
  }

  if (myburn.editionid) {
    return (
      <Icon pointer onClick={handleToggleShowOwner}
            name={showOwner ? "eye" : "eyeoff"}
      />
    );
  } else {
    return <Text> - </Text>;
  }
}

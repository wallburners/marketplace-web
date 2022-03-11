import { Icon } from "app/components";
import { burnService } from "app/services";
import { useState } from "react";

export default function BurnShowowner({ burn }) {
  const [showOwner, setShowOwner] = useState(burn.showowner);

  async function handleToggleShowOwner() {
    try {
      const newValue = await burnService.toggleShowOwner(burn.id, !showOwner);
      setShowOwner(newValue);
    } catch (error) {
      console.error("Can't toggle show owner", error);
    }
  }

  return <Icon pointer onClick={handleToggleShowOwner} name={showOwner ? "eye" : "eyeoff"} />;
}

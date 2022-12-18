import { createContext, useContext } from "react";

const SkinContext = createContext();

export default SkinContext;

export function useSkin() {
  return useContext(SkinContext);
}

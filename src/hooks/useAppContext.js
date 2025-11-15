import { Context } from "../context";
import { useContext } from "react";

const useAppContext = () => {
  const context = useContext(Context);
  return context;
};

export default useAppContext;

import { useEffect } from "react";

export const useAutoScroll = (ref: any, dep: any) => {
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [dep]);
};
import { lazy, type ComponentType } from "react";

export const lazyComponent = (
  loader?: () => Promise<{ default: ComponentType<any> }>
) => {
  return loader ? lazy(loader) : null;
};

import { FC, PropsWithChildren } from "hono/jsx";

export const Main: FC<PropsWithChildren> = ({ children }) => (
  <main aria-label="主要内容">{children}</main>
);

import { PropsWithChildren } from "react";

export interface LinkProps {
  href: string;
  className?: string;
  prefetch?: boolean;
  key?: string | number;
}

function Link(props: PropsWithChildren<LinkProps>) {
  return (
    <a className={props.className} href={props.href}>
      {props.children}
    </a>
  );
}

export default Link;

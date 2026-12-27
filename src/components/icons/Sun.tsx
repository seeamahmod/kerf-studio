import { Icon, type IconProps } from "./Icon";

export const SunIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="9" y1="1.25" x2="9" y2="2.25" />
    <line x1="14.48" y1="3.52" x2="13.773" y2="4.227" />
    <line x1="16.75" y1="9" x2="15.75" y2="9" />
    <line x1="14.48" y1="14.48" x2="13.773" y2="13.773" />
    <line x1="9" y1="16.75" x2="9" y2="15.75" />
    <line x1="3.52" y1="14.48" x2="4.227" y2="13.773" />
    <line x1="1.25" y1="9" x2="2.25" y2="9" />
    <line x1="3.52" y1="3.52" x2="4.227" y2="4.227" />
    <circle cx="9" cy="9" r="4.25" />
  </Icon>
);

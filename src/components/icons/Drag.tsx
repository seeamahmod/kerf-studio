import { Icon, type IconProps } from "./Icon";

export const DragIcon = (props: IconProps) => (
  <Icon {...props}>
    <polyline points="11.75 12.5 15.25 9 11.75 5.5" />
    <polyline points="6.25 12.5 2.75 9 6.25 5.5" />
  </Icon>
);

import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const NotificationCircleIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" d="M12 1.75c.766 0 1.512.087 2.23.246a5.5 5.5 0 1 0 7.772 7.772c.16.72.248 1.465.248 2.232 0 5.66-4.59 10.25-10.25 10.25S1.75 17.66 1.75 12 6.34 1.75 12 1.75M8 15a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2zm0-4a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2zm10-9.25a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5" /></Svg>;
export default NotificationCircleIcon;
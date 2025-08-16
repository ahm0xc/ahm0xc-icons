import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const RippleIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M12 1.25C6.063 1.25 1.25 6.063 1.25 12S6.063 22.75 12 22.75 22.75 17.937 22.75 12 17.937 1.25 12 1.25m0 4.5a3.75 3.75 0 0 0-3.723 4.204A3.751 3.751 0 1 0 12 16.295a3.75 3.75 0 1 0 3.723-6.341q.027-.223.027-.454A3.75 3.75 0 0 0 12 5.75" clipRule="evenodd" /></Svg>;
export default RippleIcon;
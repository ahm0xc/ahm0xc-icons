import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const UserIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" d="M6.75 8a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0" /><Path fill="#141b34" d="M4.25 20.5a7.75 7.75 0 0 1 15.5 0 .75.75 0 0 1-.75.75H5a.75.75 0 0 1-.75-.75" /></Svg>;
export default UserIcon;
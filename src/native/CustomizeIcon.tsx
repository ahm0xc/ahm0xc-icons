import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const CustomizeIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M6.5 2.25a4.25 4.25 0 0 0 0 8.5h11a4.25 4.25 0 0 0 0-8.5zM6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5m0 4.25a4.25 4.25 0 0 0 0 8.5h11a4.25 4.25 0 0 0 0-8.5zm11 6.75a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" clipRule="evenodd" /></Svg>;
export default CustomizeIcon;
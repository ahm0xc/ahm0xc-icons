import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const HeadingIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M6 3a1 1 0 0 1 1 1v16a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1m12 0a1 1 0 0 1 1 1v16a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1" clipRule="evenodd" /><Path fill="#141b34" fillRule="evenodd" d="M5 12a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1" clipRule="evenodd" /></Svg>;
export default HeadingIcon;
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const DivideSignIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M1.75 12c0-.69.56-1.25 1.25-1.25h18a1.25 1.25 0 1 1 0 2.5H3c-.69 0-1.25-.56-1.25-1.25" clipRule="evenodd" /><Path fill="#141b34" d="M8.75 5.5a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0m0 13a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0" /></Svg>;
export default DivideSignIcon;
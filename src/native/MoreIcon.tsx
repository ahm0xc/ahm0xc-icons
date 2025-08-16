import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const MoreIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M12 4.139a2.361 2.361 0 1 0 0 4.722 2.361 2.361 0 0 0 0-4.722M7.75 6.5a4.25 4.25 0 1 1 8.5 0 4.25 4.25 0 0 1-8.5 0" clipRule="evenodd" /><Path fill="#141b34" d="M14.25 17.5a4.25 4.25 0 1 1 8.5 0 4.25 4.25 0 0 1-8.5 0m-13 0a4.25 4.25 0 1 1 8.5 0 4.25 4.25 0 0 1-8.5 0" /></Svg>;
export default MoreIcon;
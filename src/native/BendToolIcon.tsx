import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const BendToolIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" d="M16.25 4a2.75 2.75 0 1 1 5.5 0 2.75 2.75 0 0 1-5.5 0m-14 16a2.75 2.75 0 1 1 5.5 0 2.75 2.75 0 0 1-5.5 0" /><Path fill="#141b34" fillRule="evenodd" d="M17 5C10.698 5 6 10.394 6 18a1 1 0 1 1-2 0C4 9.606 9.302 3 17 3a1 1 0 1 1 0 2" clipRule="evenodd" /></Svg>;
export default BendToolIcon;
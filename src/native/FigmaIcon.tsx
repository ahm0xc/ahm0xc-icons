import Svg, { Circle, Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const FigmaIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Circle cx={15.5} cy={12.164} r={3.5} fill="#141b34" /><Path fill="#141b34" d="M8.333 2h7.334a3.333 3.333 0 1 1 0 6.667H12v9.667a3.667 3.667 0 0 1-3.667 3.667 3.333 3.333 0 0 1 0-6.667 3.333 3.333 0 0 1 0-6.667 3.333 3.333 0 0 1 0-6.667" /></Svg>;
export default FigmaIcon;
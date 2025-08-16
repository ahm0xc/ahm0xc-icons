import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const TiltifyIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" d="M16 5.5a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0M3.852 3.59a2.67 2.67 0 0 1 3.688-.96l10.002 5.984a1.967 1.967 0 0 1 .75 2.57 1.936 1.936 0 0 1-2.515.9l-3.18-1.41-1.166 9.33a1.994 1.994 0 0 1-3.958-.485L8.74 8.962 5.086 7.345A2.66 2.66 0 0 1 3.852 3.59" /></Svg>;
export default TiltifyIcon;
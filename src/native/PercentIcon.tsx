import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const PercentIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M20.884 3.116a1.25 1.25 0 0 1 0 1.768l-16 16a1.25 1.25 0 0 1-1.768-1.768l16-16a1.25 1.25 0 0 1 1.768 0" clipRule="evenodd" /><Path fill="#141b34" d="M4.202 4.202a3.25 3.25 0 1 1 4.596 4.596 3.25 3.25 0 0 1-4.596-4.596m11 11a3.25 3.25 0 1 1 4.596 4.596 3.25 3.25 0 0 1-4.596-4.596" /></Svg>;
export default PercentIcon;
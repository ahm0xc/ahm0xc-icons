import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const WaveIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M7 7a3 3 0 0 1 6 0v10a1 1 0 1 0 2 0v-3a3 3 0 0 1 3-3h3a1 1 0 1 1 0 2h-3a1 1 0 0 0-1 1v3a3 3 0 1 1-6 0V7a1 1 0 1 0-2 0v3a3 3 0 0 1-3 3H3a1 1 0 1 1 0-2h3a1 1 0 0 0 1-1z" clipRule="evenodd" /></Svg>;
export default WaveIcon;
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const WaveSquareIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M7 6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v12h2v-5a2 2 0 0 1 2-2h4a1 1 0 1 1 0 2h-4v5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V6H9v5a2 2 0 0 1-2 2H3a1 1 0 1 1 0-2h4z" clipRule="evenodd" /></Svg>;
export default WaveSquareIcon;
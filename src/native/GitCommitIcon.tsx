import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const GitCommitIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M12 2a1 1 0 0 1 1 1v5.5a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1m0 12a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1" clipRule="evenodd" /><Path fill="#141b34" fillRule="evenodd" d="M8.25 12a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0" clipRule="evenodd" /></Svg>;
export default GitCommitIcon;
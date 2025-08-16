import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const LockIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M12 1.25C6.063 1.25 1.25 6.063 1.25 12S6.063 22.75 12 22.75 22.75 17.937 22.75 12 17.937 1.25 12 1.25m-2.5 9.5a2.5 2.5 0 1 1 3.5 2.292v2.708a1 1 0 1 1-2 0v-2.708a2.5 2.5 0 0 1-1.5-2.292" clipRule="evenodd" /></Svg>;
export default LockIcon;
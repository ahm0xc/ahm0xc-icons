import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const MehIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M12 1.25C6.063 1.25 1.25 6.063 1.25 12S6.063 22.75 12 22.75 22.75 17.937 22.75 12 17.937 1.25 12 1.25m-3 14a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5zM6.25 9A.75.75 0 0 1 7 8.25h2a.75.75 0 0 1 0 1.5H7A.75.75 0 0 1 6.25 9M15 8.25a.75.75 0 0 0 0 1.5h2a.75.75 0 0 0 0-1.5z" clipRule="evenodd" /></Svg>;
export default MehIcon;
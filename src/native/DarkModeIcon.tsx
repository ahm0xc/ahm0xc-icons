import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const DarkModeIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" d="M12 17a5 5 0 0 0 0-10z" /><Path fill="#141b34" fillRule="evenodd" d="M1.25 12C1.25 6.063 6.063 1.25 12 1.25S22.75 6.063 22.75 12 17.937 22.75 12 22.75 1.25 17.937 1.25 12M12 20.796a8.796 8.796 0 0 0 0-17.59V7a5 5 0 1 0 0 10z" clipRule="evenodd" /></Svg>;
export default DarkModeIcon;
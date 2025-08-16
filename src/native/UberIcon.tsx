import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const UberIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M11.977 22.75c5.95 0 10.773-4.813 10.773-10.75S17.927 1.25 11.977 1.25C6.365 1.25 1.755 5.532 1.25 11h6.969v-.5c0-1.243 1.01-2.25 2.255-2.25h3.006a2.25 2.25 0 0 1 2.255 2.25v3c0 1.243-1.01 2.25-2.255 2.25h-3.006a2.25 2.25 0 0 1-2.255-2.25V13H1.25c.505 5.468 5.115 9.75 10.727 9.75" clipRule="evenodd" /></Svg>;
export default UberIcon;
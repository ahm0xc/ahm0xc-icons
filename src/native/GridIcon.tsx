import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const GridIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" d="M17 2a1 1 0 0 1 1 1v3h3a1 1 0 1 1 0 2h-3v8h3a1 1 0 1 1 0 2h-3v3a1 1 0 1 1-2 0v-3H8v3a1 1 0 1 1-2 0v-3H3a1 1 0 1 1 0-2h3V8H3a1 1 0 0 1 0-2h3V3a1 1 0 0 1 2 0v3h8V3a1 1 0 0 1 1-1M8 16h8V8H8z" /></Svg>;
export default GridIcon;
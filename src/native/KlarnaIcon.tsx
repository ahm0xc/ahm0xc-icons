import Svg, { Circle, Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const KlarnaIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Circle cx={20} cy={18.5} r={2} fill="#141b34" /><Path fill="#141b34" d="M2 3.5h4v17H2zm13.5 0h-3.802c0 6.346-5.198 9-5.198 9l5.893 8H17L11.5 13s4-3 4-9.5" /></Svg>;
export default KlarnaIcon;
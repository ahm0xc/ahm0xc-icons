import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const RefreshIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" d="M12 3.205A8.795 8.795 0 1 0 20.796 12a.977.977 0 1 1 1.954 0c0 5.937-4.813 10.75-10.75 10.75S1.25 17.937 1.25 12 6.063 1.25 12 1.25c2.125 0 4.107.617 5.775 1.682L19 1.707a.976.976 0 0 1 1.805.52v3.061c0 1.194-1.484 1.738-2.257.84A8.77 8.77 0 0 0 12 3.205" /></Svg>;
export default RefreshIcon;
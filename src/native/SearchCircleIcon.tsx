import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const SearchCircleIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M12 1.25C6.063 1.25 1.25 6.063 1.25 12S6.063 22.75 12 22.75 22.75 17.937 22.75 12 17.937 1.25 12 1.25M12 7a5 5 0 1 0 2.757 9.172l1.536 1.535a1 1 0 0 0 1.414-1.414l-1.535-1.536A5 5 0 0 0 12 7m-3 5a3 3 0 1 1 6 0 3 3 0 0 1-6 0" clipRule="evenodd" /></Svg>;
export default SearchCircleIcon;
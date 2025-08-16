import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
const DropletIcon = (props: SvgProps) => <Svg fill="none" viewBox="0 0 24 24" width={24} height={24} {...props}><Path fill="#141b34" fillRule="evenodd" d="M14.922 2.428a4.213 4.213 0 0 0-5.844 0C7.798 3.644 6.229 5.32 4.976 7.242 3.73 9.155 2.75 11.38 2.75 13.678c0 4.468 3.507 9.072 9.25 9.072s9.25-4.604 9.25-9.072c0-2.298-.979-4.523-2.226-6.436-1.253-1.922-2.822-3.598-4.102-4.814M15 14a3 3 0 0 1-3 3 1 1 0 0 0 0 2 5 5 0 0 0 5-5 1 1 0 0 0-2 0" clipRule="evenodd" /></Svg>;
export default DropletIcon;
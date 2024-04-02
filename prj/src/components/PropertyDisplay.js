import { FaRegCalendarAlt, FaTags, FaFolder } from "react-icons/fa"
import { IoTime } from "react-icons/io5"
import { FaArrowsRotate, FaArrowRightFromBracket } from "react-icons/fa6"

const ICONS = {
    'IoTime': <IoTime color="var(--orange)"/>,
    'FaTags': <FaTags color="var(--orange)"/>,
    'FaRegCalendarAlt': <FaRegCalendarAlt color="var(--orange)"/>,
    'FaFolder': <FaFolder color="var(--orange)"/>,
    'FaArrowsRotate': <FaArrowsRotate color="var(--orange)"/>,
    'FaArrowRightFromBracket': <FaArrowRightFromBracket color="var(--orange)"/>,
}

export default function PropertyDisplay({children, icon, className}) {
    return <div className={`horizontal-container ${className}`}>
        <div className="icon-box padding-right">
            {ICONS[icon]}
        </div> 
        <span>{children}</span>
    </div>
}
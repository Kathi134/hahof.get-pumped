import { IoMdAddCircle } from "react-icons/io";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { RiEditCircleFill } from "react-icons/ri";
import { Link } from "react-router-dom";

const OPTION_ICONS = {
    'add': <IoMdAddCircle color="var(--orange)" size="1.7rem"/>,
    'save': <IoIosCheckmarkCircle color="var(--orange)" size="1.7rem"/>,
    'edit': <RiEditCircleFill color="var(--orange)" size="1.7rem"/>,
}

export default function CircleButton({to, icon, effect}) {
    return (<>
        <Link to={to} className='icon-box' onClick={effect}>
            {OPTION_ICONS[icon]}
        </Link>
    </>);
}
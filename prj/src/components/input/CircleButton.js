import { IoMdAddCircle } from "react-icons/io";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { RiEditCircleFill } from "react-icons/ri";
import { HiPlus } from "react-icons/hi";
import { Link } from "react-router-dom";


export default function CircleButton({to, icon, effect, color, size, className, useIconBox}) {
    useIconBox = useIconBox ?? true;

    const OPTION_ICONS = {
        'add': <IoMdAddCircle color={color ?? 'var(--orange)'} size={size ?? "1.7rem"}/>,
        'save': <IoIosCheckmarkCircle color={color ?? 'var(--orange)'} size={size ?? "1.7rem"}/>,
        'edit': <RiEditCircleFill color={color ?? 'var(--orange)'} size={size ?? "1.7rem"}/>,
        'tiny-add': <HiPlus color={color ?? 'var(--orange)'} size={size ?? "1.7rem"}/>,
    }

    return (<>
        <Link to={to} className={`${className} ${useIconBox ? 'icon-box' : ''}`} onClick={effect} relative='path'>
            {OPTION_ICONS[icon]}
        </Link>
    </>);
}
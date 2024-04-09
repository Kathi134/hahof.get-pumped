import { IoMdAddCircle } from "react-icons/io";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { RiEditCircleFill } from "react-icons/ri";
import { HiPlus } from "react-icons/hi";
import { Link } from "react-router-dom";

function CircleButtonIcon({icon, color, size}) {
    const OPTION_ICONS = {
        'add': <IoMdAddCircle color={color ?? 'var(--orange)'} size={size ?? "1.7rem"}/>,
        'save': <IoIosCheckmarkCircle color={color ?? 'var(--orange)'} size={size ?? "1.7rem"}/>,
        'edit': <RiEditCircleFill color={color ?? 'var(--orange)'} size={size ?? "1.7rem"}/>,
        'tiny-add': <HiPlus color={color ?? 'var(--orange)'} size={size ?? "1.7rem"}/>,
    }
    return OPTION_ICONS[icon];
}

export function SubmitCircleButton({icon, color, size, className, useIconBox}) {
    useIconBox = useIconBox ?? true;
    const classList = `circle-btn-container ${className} ${useIconBox ? 'icon-box' : ''}`
    return (
        <button className={classList} type='submit'>
            <CircleButtonIcon icon={icon} color={color} size={size} />
        </button>
    );
}

export function LinkCircleButton({icon, color, size, className, useIconBox, to}) {
    useIconBox = useIconBox ?? true;
    const classList = `${className} ${useIconBox ? 'icon-box' : ''}`
    return (
        <Link to={to} relative="path" className={classList}>
            <CircleButtonIcon icon={icon} color={color} size={size} />
        </Link>
    );
}

export function SimpleCircleButton({icon, color, size, className, useIconBox, onClick}) {
    useIconBox = useIconBox ?? true;
    const classList = `circle-btn-container ${className} ${useIconBox ? 'icon-box' : ''}`
    return (
        <button className={classList} onClick={onClick}>
            <CircleButtonIcon icon={icon} color={color} size={size} />
        </button>
    );
}
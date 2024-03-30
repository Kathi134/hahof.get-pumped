import { Link } from "react-router-dom";
import { IoChevronBackOutline } from "react-icons/io5";

export default function Back({to, onClick}) {
    return (
        <Link to={to} className='icon-box' onClick={onClick}>
            <IoChevronBackOutline color="var(--mediumgrey)" size="1.7rem"/>
        </Link>
    )
}
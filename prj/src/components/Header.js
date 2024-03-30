import { GiBiceps } from "react-icons/gi";
import { MdAccountCircle } from "react-icons/md";
import '../styles/menu.css'
import { IconContext } from 'react-icons';
import { useUser } from "../context/UserContext";

export default function Header() {
    const iconStyle = {color: 'var(--black)', size: '2rem',}
    const logoStyle = {size: '2rem', className: 'logo'}

    const { user } = useUser();
    
    return (
        <header>
            <IconContext.Provider value={logoStyle}>
                <GiBiceps/>
            </IconContext.Provider>
            <span>{user.id}</span>
            <IconContext.Provider value={iconStyle}>
                <MdAccountCircle/>
            </IconContext.Provider>
        </header>
    );
}
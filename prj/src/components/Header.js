import { GiBiceps } from "react-icons/gi";
import { MdAccountCircle } from "react-icons/md";
import '../styles/menu.css'
import { IconContext } from 'react-icons';
import { Link } from "react-router-dom";

export default function Header() {
    const iconStyle = {color: 'var(--black)', size: '2rem',}
    const logoStyle = {size: '2rem', className: 'logo'}
    
    return (
        <header>
            <IconContext.Provider value={logoStyle}>
                <GiBiceps/>
            </IconContext.Provider>
            <Link to="/user">
                <IconContext.Provider value={iconStyle}>
                    <MdAccountCircle/>
                </IconContext.Provider>
            </Link>
        </header>
    );
}
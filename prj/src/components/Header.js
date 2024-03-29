import { GiBiceps } from "react-icons/gi";
import { MdAccountCircle } from "react-icons/md";
import '../styles/menu.css'
import { IconContext } from 'react-icons';


export default function Header() {
    const iconStyle = {size: '2rem',}
    const logoStyle = {...iconStyle, className: 'logo'}

    return (
        <header>
            <IconContext.Provider value={logoStyle}>
                <GiBiceps/>
            </IconContext.Provider>
            <IconContext.Provider value={iconStyle}>
                <MdAccountCircle/>
            </IconContext.Provider>
        </header>
    );
}
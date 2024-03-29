import '../styles/index.css'
import '../styles/menu.css'
import Header from './Header';
import MenuItem from "./MenuItem";
// import RandomQuote from './RandomQuote';

export default function GetPumpedLayout({children}) {
    return (<div id="box">
        <Header/>

        <main>{children}</main>

        {/* <RandomQuote /> */}
        <footer>
            <nav className='horizontal-spread-container'>
                <MenuItem destination="" displayName="Home"/>
                <MenuItem destination="schedules" displayName="Pläne"/>
                <MenuItem destination="exercises" displayName="Übungen"/>
            </nav>
        </footer>
    </div>);
}
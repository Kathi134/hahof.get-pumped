import '../styles/index.css'
import Header from './Header';
import MenuItem from "./MenuItem";
import '../styles/menu.css'
// import RandomQuote from './RandomQuote';

export default function GetPumpedLayout({children}) {
    return (<>
        <Header/>

        <main>
        <div id="children-container">{children}</div>
        <div></div>
        </main>

        <footer>
            <nav className='horizontal-container evenly'>
                <MenuItem destination="" displayName="Home"/>
                <MenuItem destination="schedules" displayName="Pläne"/>
                <MenuItem destination="exercises" displayName="Übungen"/>
            </nav>
        </footer>
    </>);
}
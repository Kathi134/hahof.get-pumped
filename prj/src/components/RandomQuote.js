import { randomQuote } from "../model/Quote";
import '../styles/home.css'

export default function RandomQuote() {
    const quote = randomQuote()
    return (<>
    <div className="vertical-container center bottom">
        <div className="quote"><em>{quote.content}</em></div>
        <div className="quote"><em>~ {quote.author}</em></div>
    </div>
    </>);
}
import RandomQuote from "../components/RandomQuote";
import NextWorkouts from "../components/NextWorkouts";

export default function Home() {

    return (<>
        <div className="horizontal-container"><h1>Geplante Workouts</h1></div>
        <NextWorkouts className='bottom-margin' />
        <RandomQuote />
    </>);
}
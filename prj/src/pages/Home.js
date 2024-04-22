import RandomQuote from "../components/RandomQuote";
import NextWorkouts from "../components/NextWorkouts";

export default function Home() {

    return (<>
        <h1>Get Pumped!</h1>
        <h2 className="first">Geplante Workouts</h2>
        <NextWorkouts className='bottom-margin' />
        <RandomQuote />
    </>);
}
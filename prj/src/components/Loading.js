import BeatLoader from "react-spinners/BeatLoader";

export function Loading({ className }) {
    return (
        <div className={`${className} loading-panel`} >
            <BeatLoader color="var(--orange)" loading={true}/>
        </div>
    );
}

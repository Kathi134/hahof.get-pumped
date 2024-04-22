export function Loading({ className }) {
    return (
        <div className={`${className} glimmer-panel`}>
            {Array.from({ length: 11 }, (_, index) => (
                <div key={index} className="glimmer-line" />
            ))}
        </div>
    );
}

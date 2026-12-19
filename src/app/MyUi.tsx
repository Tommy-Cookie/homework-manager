interface ButtonProp {
    iconText: string;
    labelText: string;
}

export function Button({ iconText, labelText }: ButtonProp) {
    return (
        <button className="my-button">
            <span className="icon-label">{iconText}</span>
            <span className="label-wrapper">
                <span className="wrap-label">{labelText}</span>
            </span>
        </button>
    );
}

export function BlueButton({ iconText, labelText }: ButtonProp) {
    return (
        <button className="my-button my-blue-button">
            <span className="icon-label">{iconText}</span>
            <span className="label-wrapper">
                <span className="wrap-label">{labelText}</span>
            </span>
        </button>
    );
}

export function SingleInputExtend() {
    return <input className="my-input extend"></input>;
}

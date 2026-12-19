import { ReactNode } from "react";

export default function App() {
    return (
        <>
            <ToolBar />
        </>
    );
}

interface ButtonProp {
    iconText: string;
    labelText: string;
}

function Button({ iconText, labelText }: ButtonProp) {
    return (
        <button className="my-button">
            <span className="icon-label">{iconText}</span>
            <span className="label-wrapper">
                <span className="wrap-label">{labelText}</span>
            </span>
        </button>
    );
}

function BlueButton({ iconText, labelText }: ButtonProp) {
    return (
        <button className="my-button my-blue-button">
            <span className="icon-label">{iconText}</span>
            <span className="label-wrapper">
                <span className="wrap-label">{labelText}</span>
            </span>
        </button>
    );
}

function SingleInputExtend() {
    return <input className="my-input extend"></input>;
}

function ToolBar() {
    return (
        <div className="flex-container">
            <SingleInputExtend />
            <BlueButton iconText="+" labelText="New" />
        </div>
    );
}

import { MouseEventHandler, ReactNode } from "react";

interface ButtonProps {
    children?: ReactNode;
    label: string;
    onClick?: MouseEventHandler<HTMLButtonElement>;
}

export function Button({ children, label, onClick }: ButtonProps) {
    return (
        <button className="my-button" onClick={onClick}>
            {children}
            <span className="label-wrapper">
                <span className="wrap-label">{label}</span>
            </span>
        </button>
    );
}

export function BlueButton({ children, label, onClick }: ButtonProps) {
    return (
        <button className="my-button my-blue-button" onClick={onClick}>
            {children}
            <span className="label-wrapper">
                <span className="wrap-label">{label}</span>
            </span>
        </button>
    );
}

export function PaddingExtend() {
    return <div className="extend"></div>;
}

interface ContentProps {
    children: ReactNode;
}

export function AppContent({ children }: ContentProps) {
    return (
        <div className="app">
            <div className="content">{children}</div>
        </div>
    );
}

export function AppToolbar({ children }: ContentProps) {
    return <div className="toolbar">{children}</div>;
}

export function FlexContainer({ children }: ContentProps) {
    return <div className="flex-container">{children}</div>;
}

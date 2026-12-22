import { MouseEventHandler, ReactNode, useState } from "react";
import ErrorIcon from "./icons/error.svg?react";
import ArrowIcon from "./icons/arrow.svg?react";

interface ButtonProps {
    children?: ReactNode;
    label: string;
    onClick?: MouseEventHandler<HTMLButtonElement>;
}

export function Button({ children, label, onClick }: ButtonProps) {
    return (
        <button
            className="my-button"
            onClick={(e) => {
                e.stopPropagation();
                if (onClick) {
                    onClick(e);
                }
            }}>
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

interface ErrorBoxProps {
    children: ReactNode;
}

export function ErrorBox({ children }: ErrorBoxProps) {
    return (
        <div className="error">
            <ErrorIcon className="error-icon" />
            {children}
        </div>
    );
}

interface CategoryProps {
    title: ReactNode;
    children: ReactNode;
    initialState?: boolean;
}

export function Category({ title, children, initialState }: CategoryProps) {
    const [open, setOpen] = useState(initialState ?? false);

    return (
        <div className={`my-cate ${open ? "is-open" : ""}`}>
            <button
                className="my-cate-header"
                onClick={() => {
                    setOpen((v) => !v);
                }}
                aria-expanded={open}>
                <ArrowIcon className="my-cate-arrow" />
                <div className="my-cate-title">{title}</div>
            </button>
            <div className="my-cate-body">
                <div className="my-cate-body-inner">{children}</div>
            </div>
        </div>
    );
}

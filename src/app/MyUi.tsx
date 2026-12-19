import { ComponentType, ReactNode, SVGProps } from "react";

interface ButtonProp {
    children?: ReactNode;
    label: string;
}

export function Button({ children, label }: ButtonProp) {
    return (
        <button className="my-button">
            {children}
            <span className="label-wrapper">
                <span className="wrap-label">{label}</span>
            </span>
        </button>
    );
}

export function BlueButton({ children, label }: ButtonProp) {
    return (
        <button className="my-button my-blue-button">
            {children}
            <span className="label-wrapper">
                <span className="wrap-label">{label}</span>
            </span>
        </button>
    );
}

interface SvgProp extends SVGProps<SVGSVGElement> {
    svg: ComponentType<SVGProps<SVGSVGElement>>;
}

export function ColoredSvg({ svg: Icon, className, ...rest }: SvgProp) {
    const merged = ["color-svg", className].filter(Boolean).join(" ");
    return <Icon className={merged} {...rest} />;
}

interface SingleInputProp {
    placeholder?: string;
}

export function SingleInputExtend({ placeholder }: SingleInputProp) {
    return (
        <input className="my-input extend" placeholder={placeholder}></input>
    );
}

export function PaddingExtend() {
    return <div className="extend"></div>;
}

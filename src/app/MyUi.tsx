import { ComponentType, ReactNode, SVGProps } from "react";

interface ButtonProps {
    children?: ReactNode;
    label: string;
    onClick?: () => void;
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

interface SvgProps extends SVGProps<SVGSVGElement> {
    svg: ComponentType<SVGProps<SVGSVGElement>>;
}

export function ColoredSvg({ svg: Icon, className, ...rest }: SvgProps) {
    const merged = ["color-svg", className].filter(Boolean).join(" ");
    return <Icon className={merged} {...rest} />;
}

export function PaddingExtend() {
    return <div className="extend"></div>;
}

import "./open.css";
import { AppContent, AppToolbar, BlueButton, Button } from "../MyUi";
import List from "./List";
import { useState } from "react";
import useT from "../locale/context";
import EditIcon from "../icons/edit.svg?react";
import ZoomInIcon from "../icons/zoom-in.svg?react";
import ZoomOutIcon from "../icons/zoom-out.svg?react";
import ZoomResetIcon from "../icons/zoom-reset.svg?react";

interface OpenProps {
    serial: string;
}

const zoomStep = 10;

export default function Open({ serial }: OpenProps) {
    const t = useT();
    const [date, setDate] = useState(t("open.dateLoading"));
    const [count, setCount] = useState(0);
    const [zoom, setZoom] = useState(100);

    const zoomIn = () => setZoom(zoom + zoomStep);
    const zoomOut = () => setZoom(zoom - zoomStep);
    const zoomReset = () => setZoom(100);

    return (
        <AppContent>
            <AppToolbar>
                <ToolBar
                    date={date}
                    numItems={count}
                    onZoomIn={zoomIn}
                    onZoomOut={zoomOut}
                    onZoomReset={zoomReset}
                    serial={serial}
                />
            </AppToolbar>
            <div className="margin-left-container">
                <div style={{ zoom: zoom / 100 }}>
                    <List
                        serial={serial}
                        setDate={setDate}
                        setCount={setCount}
                    />
                </div>
            </div>
        </AppContent>
    );
}

interface ToolBarProps {
    date: string;
    numItems: number;
    onZoomIn: () => void;
    onZoomOut: () => void;
    onZoomReset: () => void;
    serial: string;
}

function ToolBar({
    date,
    numItems,
    onZoomIn,
    onZoomOut,
    onZoomReset,
    serial
}: ToolBarProps) {
    const t = useT();

    return (
        <div className="margin-left-container">
            <span className="open-heading">{date}</span>
            <div className="open-flex">
                <span className="open-count">
                    {t("open.items", { c: numItems })}
                </span>
                <div className="extend" />
                <BlueButton
                    label={t("open.edit")}
                    onClick={() => window.api.openWindow("edit", { serial })}>
                    <EditIcon />
                </BlueButton>
                <Button label={t("open.zoomIn")} onClick={onZoomIn}>
                    <ZoomInIcon />
                </Button>
                <Button label={t("open.zoomOut")} onClick={onZoomOut}>
                    <ZoomOutIcon />
                </Button>
                <Button label={t("open.zoomReset")} onClick={onZoomReset}>
                    <ZoomResetIcon />
                </Button>
            </div>
        </div>
    );
}

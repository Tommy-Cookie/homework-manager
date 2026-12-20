import { useEffect, useState } from "react";
import { AppContent, AppToolbar, BlueButton } from "../MyUi";
import "./new.css";
import useT from "../locale/context";
import ConfirmIcon from "../icons/confirm.svg?react";

function formatLocalDate(d: Date): string {
    const year = d.getFullYear();
    const month = `${d.getMonth() + 1}`.padStart(2, "0");
    const day = `${d.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export default function New() {
    const [date, _] = useState(() => formatLocalDate(new Date()));
    const [serial, setSerial] = useState("");
    const [content, setContent] = useState({});

    useEffect(() => {
        (async () => {
            setSerial(await window.api.newSerial());
        })();
    }, []);

    return (
        <AppContent>
            <AppToolbar>
                <Toolbar date={date} content={content} />
            </AppToolbar>
            <p>{serial}</p>
        </AppContent>
    );
}

interface ToolbarProps {
    date: string;
    content: Record<string, string[]>;
}

function Toolbar({ date, content }: ToolbarProps) {
    const t = useT();

    return (
        <>
            <span className="new-heading">{date}</span>
            <div className="new-flex">
                <span className="new-count">
                    {t("new.items", { c: count(content) })}
                </span>
                <div className="extend" />
                <BlueButton label={t("new.confirm")}>
                    <ConfirmIcon />
                </BlueButton>
            </div>
        </>
    );
}

function count(content: Record<string, string[]>) {
    return Object.values(content).reduce((acc, curr) => acc + curr.length, 0);
}

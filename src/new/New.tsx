import { useEffect, useState } from "react";
import { AppContent, AppToolbar, BlueButton, Button } from "../MyUi";
import "./new.css";
import useT from "../locale/context";
import ConfirmIcon from "../icons/confirm.svg?react";
import Content from "./Content";
import { EditDataContent } from "../shared/data";
import AddIcon from "../icons/new.svg?react";

function formatLocalDate(d: Date): string {
    const year = d.getFullYear();
    const month = `${d.getMonth() + 1}`.padStart(2, "0");
    const day = `${d.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export default function New() {
    const t = useT();
    const [date, _] = useState(() => formatLocalDate(new Date()));
    const [serial, setSerial] = useState("");
    const [content, setContent] = useState<EditDataContent>({});
    const [numItems, setNumItems] = useState(0);
    const [id, setId] = useState(0);

    useEffect(() => {
        (async () => {
            setSerial(await window.api.newSerial());
        })();
    }, []);

    function add() {
        const newContent = Object.assign({}, content);
        newContent[""] = { id, text: "" };
        setId(id + 1);
        setContent(newContent);
    }

    return (
        <AppContent>
            <AppToolbar>
                <Toolbar date={date} content={content} numItems={numItems} />
            </AppToolbar>
            <div className="margin-left-container">
                <Content
                    content={content}
                    setContent={setContent}
                    setNumItems={setNumItems}
                />
                <Button label={t("new.add")} onClick={add}>
                    <AddIcon />
                </Button>
            </div>
        </AppContent>
    );
}

interface ToolbarProps {
    date: string;
    content: EditDataContent;
    numItems: number;
}

function Toolbar({ date, content, numItems }: ToolbarProps) {
    const t = useT();

    return (
        <div className="margin-left-container">
            <span className="new-heading">{date}</span>
            <div className="new-flex">
                <span className="new-count">
                    {t("new.items", { c: numItems })}
                </span>
                <div className="extend" />
                <BlueButton label={t("new.confirm")}>
                    <ConfirmIcon />
                </BlueButton>
            </div>
        </div>
    );
}

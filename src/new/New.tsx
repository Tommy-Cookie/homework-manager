import { useEffect, useRef, useState } from "react";
import { AppContent, AppToolbar, BlueButton, Button } from "../MyUi";
import "./new.css";
import useT from "../locale/context";
import ConfirmIcon from "../icons/confirm.svg?react";
import Content from "./Content";
import { DataContent, DataEntry, EditDataContent } from "../shared/data";
import AddIcon from "../icons/new.svg?react";

function formatLocalDate(d: Date): string {
    const year = d.getFullYear();
    const month = `${d.getMonth() + 1}`.padStart(2, "0");
    const day = `${d.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
}

interface NewProps {
    edit: boolean;
    serial?: string;
}

export default function New({ edit, serial: s }: NewProps) {
    const t = useT();
    const [date, setDate] = useState(formatLocalDate(new Date()));
    const [serial, setSerial] = useState("");
    const [content, setContent] = useState<EditDataContent>([]);
    const [numItems, setNumItems] = useState(0);
    const [id, setId] = useState(0);
    const [dupDate, setDupDate] = useState(false);

    useEffect(() => {
        if (!edit)
            (async () => {
                setSerial(await window.api.newSerial());
                setDupDate(await window.api.isDateExists(date));
            })();
        else
            (async () => {
                setSerial(s!);

                const content = await window.api.readData(s!);
                if (!content) return;
                setDate(content.date);

                const e: EditDataContent = [];
                let i = 0;
                for (const c of content.content) {
                    e.push({ name: c.name, id: i, text: c.list.join("\n") });
                    i++;
                }

                setContent(e);
                setId(i);
            })();
    }, []);

    function add() {
        const newContent = [...content];
        newContent.push({ name: "", id, text: "" });
        setId(id + 1);
        setContent(newContent);
    }

    async function confirm() {
        const con: DataContent = [];
        for (const e of content) {
            con.push({
                name: e.name,
                list: e.text.split(/\r?\n/).filter((s) => s.length > 0)
            });
        }
        const data: DataEntry = { date, serial, numItems, content: con };
        // console.dir(data, { depth: null });
        const result = await window.api.writeData(data, edit);
        console.log(result);

        if (result === 1)
            await window.api.messageBox({
                title: t("new.dupMessage.title"),
                message: t("new.dupMessage.message"),
                buttons: [t("new.dupMessage.okay")],
                defaultId: 0
            });

        if (result === 2)
            await window.api.messageBox({
                title: t("new.sensMessage.title"),
                message: t("new.sensMessage.message"),
                buttons: [t("new.sensMessage.okay")],
                defaultId: 0
            });

        if (result === 0) await window.api.destoryWindow();
    }

    return (
        <AppContent>
            <AppToolbar>
                <Toolbar
                    date={date}
                    numItems={numItems}
                    onConfirm={confirm}
                    dupDate={dupDate}
                />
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
    numItems: number;
    onConfirm: () => void;
    dupDate: boolean;
}

function Toolbar({ date, numItems, onConfirm, dupDate }: ToolbarProps) {
    const t = useT();

    return (
        <div className="margin-left-container">
            <span className="new-heading">{date}</span>
            <div className="new-flex">
                <span className="new-count">
                    {t("new.items", { c: numItems })}
                </span>
                {dupDate ? (
                    <span className="new-count new-red">
                        {t("new.dupDate")}
                    </span>
                ) : (
                    <></>
                )}
                <div className="extend" />
                <BlueButton label={t("new.confirm")} onClick={onConfirm}>
                    <ConfirmIcon />
                </BlueButton>
            </div>
        </div>
    );
}

import { useEffect, useMemo } from "react";
import { Button, Category } from "../MyUi";
import { EditDataContent } from "../shared/data";
import CrossIcon from "../icons/cross.svg?react";
import UpIcon from "../icons/up.svg?react";
import DownIcon from "../icons/down.svg?react";
import useT from "../locale/context";

interface ContentProps {
    content: EditDataContent;
    setContent: (v: (prev: EditDataContent) => EditDataContent) => void;
    setNumItems: (v: number) => void;
}

export default function Content({
    content,
    setContent,
    setNumItems
}: ContentProps) {
    const t = useT();

    useEffect(() => {
        window.api.attachCloseMessage(
            {
                type: "question",
                title: t("new.closeMessage.title"),
                message: t("new.closeMessage.message"),
                buttons: [
                    t("new.closeMessage.cancel"),
                    t("new.closeMessage.close")
                ],
                defaultId: 1,
                cancelId: 1
            },
            1
        );
    }, []);

    useMemo(() => {
        const lines = Object.values(content).reduce(
            (acc, curr) => acc + countLines(curr.text),
            0
        );
        setNumItems(lines);
    }, [content]);

    const setCon = (v: (prev: EditDataContent) => EditDataContent) => {
        setContent(v);
        window.api.setPop();
    };

    const remove = (id: number) =>
        setCon((prev) => prev.filter((c) => c.id !== id));

    const changeName = (id: number, name: string) =>
        setCon((prev) => prev.map((c) => (c.id === id ? { ...c, name } : c)));

    const changeText = (id: number, text: string) =>
        setCon((prev) => prev.map((c) => (c.id === id ? { ...c, text } : c)));

    const move = (id: number, direction: -1 | 1) =>
        setCon((prev) => {
            const index = prev.findIndex((c) => c.id === id);
            const target = index + direction;
            if (index < 0 || target < 0 || target >= prev.length) return prev;

            const next = [...prev];
            [next[index], next[target]] = [next[target], next[index]];
            return next;
        });

    return content.map((v) => (
        <Category
            initialState={true}
            title={
                <div className="flex-container">
                    <input
                        className="my-input"
                        value={v.name}
                        onChange={(e) => changeName(v.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}></input>
                    <div className="extend" />
                    <Button
                        label={t("new.up")}
                        onClick={(e) => {
                            e.stopPropagation();
                            move(v.id, -1);
                        }}>
                        <UpIcon />
                    </Button>
                    <Button
                        label={t("new.down")}
                        onClick={(e) => {
                            e.stopPropagation();
                            move(v.id, 1);
                        }}>
                        <DownIcon />
                    </Button>
                    <Button
                        label={t("new.remove")}
                        onClick={(e) => {
                            e.stopPropagation();
                            remove(v.id);
                        }}>
                        <CrossIcon />
                    </Button>
                </div>
            }
            key={v.id}>
            <div className="flex-container">
                <textarea
                    className="my-input"
                    style={{ resize: "vertical", flex: 1 }}
                    value={v.text}
                    onChange={(e) =>
                        changeText(v.id, e.target.value)
                    }></textarea>
            </div>
        </Category>
    ));
}

function countLines(text: string): number {
    const lines = text.split(/\r?\n/);
    return lines.filter((s) => s.length > 0).length;
}

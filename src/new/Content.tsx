import { useMemo } from "react";
import { Button, Category } from "../MyUi";
import { EditDataContent } from "../shared/data";
import CrossIcon from "../icons/cross.svg?react";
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

    useMemo(() => {
        const lines = Object.values(content).reduce(
            (acc, curr) => acc + countLines(curr.text),
            0
        );
        setNumItems(lines);
    }, [content]);

    const remove = (id: number) =>
        setContent((prev) => prev.filter((c) => c.id !== id));

    const changeName = (id: number, name: string) =>
        setContent((prev) =>
            prev.map((c) => (c.id === id ? { ...c, name } : c))
        );

    const changeText = (id: number, text: string) =>
        setContent((prev) =>
            prev.map((c) => (c.id === id ? { ...c, text } : c))
        );

    return content.map((v) => (
        <Category
            title={
                <div className="flex-container">
                    <input
                        className="my-input"
                        value={v.name}
                        onChange={(e) => changeName(v.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}></input>
                    <div className="extend" />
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

import { useMemo } from "react";
import { Button, Category } from "../MyUi";
import { EditDataContent } from "../shared/data";

interface ContentProps {
    content: EditDataContent;
    setContent: (v: EditDataContent) => void;
    setNumItems: (v: number) => void;
}

export default function Content({
    content,
    setContent,
    setNumItems
}: ContentProps) {
    useMemo(() => {
        const lines = Object.values(content).reduce(
            (acc, curr) => acc + countLines(curr.text),
            0
        );
        setNumItems(lines);
    }, [content]);

    return Object.entries(content).map(([k, v]) => (
        <Category
            title={
                <div className="flex-container">
                    <input
                        className="my-input"
                        value={k}
                        onClick={(e) => e.stopPropagation()}></input>
                    <div className="extend" />
                    <Button label="XXX">X</Button>
                </div>
            }
            key={v.id}>
            {v.text}
        </Category>
    ));
}

function countLines(text: string): number {
    const lines = text.split(/\r?\n/);
    return lines.filter((s) => s.length > 0).length;
}

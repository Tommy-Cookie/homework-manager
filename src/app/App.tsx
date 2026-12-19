import { BlueButton, Button, ColoredSvg, PaddingExtend } from "./MyUi";
import { useT } from "../locale/context";
import Cards from "./Cards";

import NewIcon from "../icons/new.svg?react";
import SearchIcon from "../icons/search.svg?react";
import { useState } from "react";

export default function App() {
    const [query, setQuery] = useState("");
    return (
        <div className="app">
            <div className="content">
                <div className="toolbar">
                    <ToolBar onSearch={setQuery} />
                </div>
                <Cards query={query} />
            </div>
        </div>
    );
}

interface ToolBarProps {
    onSearch: (s: string) => void;
}

function ToolBar({ onSearch }: ToolBarProps) {
    const t = useT();
    const [input, setInput] = useState("");

    const submit = () => onSearch(input.trim());

    return (
        <div className="flex-container">
            <PaddingExtend />
            <input
                className="my-input extend"
                placeholder={t("toolbar.placeholder")}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") submit();
                }}></input>
            <Button label={t("toolbar.search")} onClick={submit}>
                <ColoredSvg svg={SearchIcon} />
            </Button>
            <BlueButton label={t("toolbar.new")}>
                <ColoredSvg svg={NewIcon} />
            </BlueButton>
        </div>
    );
}

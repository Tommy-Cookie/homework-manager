import { AppContent, AppToolbar, BlueButton, Button } from "../MyUi";
import useT from "../locale/context";
import Cards from "./Cards";

import NewIcon from "../icons/new.svg?react";
import SearchIcon from "../icons/search.svg?react";
import SettingsIcon from "../icons/gear.svg?react";
import { useEffect, useState } from "react";

export default function App() {
    const [query, setQuery] = useState("");
    return (
        <AppContent>
            <AppToolbar>
                <ToolBar onSearch={setQuery} />
            </AppToolbar>
            <Cards query={query} />
        </AppContent>
    );
}

interface ToolBarProps {
    onSearch: (s: string) => void;
}

function ToolBar({ onSearch }: ToolBarProps) {
    const t = useT();
    const [input, setInput] = useState("");
    const [version, setVersion] = useState("");

    useEffect(() => {
        (async () => {
            setVersion(await window.api.getVersion());
        })();
    }, []);

    const submit = () => onSearch(input.trim());

    return (
        <div className="flex-container">
            <span className="card-version">v{version}</span>
            <div className="extend" />
            <input
                className="my-input extend"
                placeholder={t("toolbar.placeholder")}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") submit();
                }}></input>
            <Button label={t("toolbar.search")} onClick={submit}>
                <SearchIcon />
            </Button>
            <Button
                label={t("toolbar.settings")}
                onClick={() => window.api.openWindow("settings")}>
                <SettingsIcon />
            </Button>
            <BlueButton
                label={t("toolbar.new")}
                onClick={() => window.api.openWindow("new")}>
                <NewIcon />
            </BlueButton>
        </div>
    );
}

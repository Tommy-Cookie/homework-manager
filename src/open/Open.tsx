import "./open.css";
import { AppContent, AppToolbar, FlexContainer } from "../app/MyUi";
import List from "./List";
import { useState } from "react";

interface OpenProps {
    serial: string;
}

export default function Open({ serial }: OpenProps) {
    const [date, setDate] = useState("");

    return (
        <AppContent>
            <AppToolbar>
                <ToolBar date={date} />
            </AppToolbar>
            <List serial={serial} setDate={setDate} />
        </AppContent>
    );
}

interface ToolBarProps {
    date: string;
}

function ToolBar({ date }: ToolBarProps) {
    return (
        <FlexContainer>
            <span className="heading">{date}</span>
        </FlexContainer>
    );
}

import { SingleInputExtend, BlueButton, Button, ColoredSvg } from "./MyUi";
import { useT } from "../locale/context";
import Card from "./Card";

import NewIcon from "../icons/new.svg?react";
import SearchIcon from "../icons/search.svg?react";

export default function App() {
    return (
        <>
            <ToolBar />
            <Card date="2026-12-19" numItems={3} />
        </>
    );
}

function ToolBar() {
    const t = useT();
    return (
        <div className="flex-container">
            <SingleInputExtend placeholder={t("toolbar.placeholder")} />
            <Button label={t("toolbar.search")}>
                <ColoredSvg svg={SearchIcon} />
            </Button>
            <BlueButton label={t("toolbar.new")}>
                <ColoredSvg svg={NewIcon} />
            </BlueButton>
        </div>
    );
}

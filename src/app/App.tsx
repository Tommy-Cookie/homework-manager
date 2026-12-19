import { SingleInputExtend, BlueButton, Button, ColoredSvg } from "./MyUi";
import { useT } from "../locale/context";

import NewIcon from "../icons/new.svg?react";
import SearchIcon from "../icons/search.svg?react";

export default function App() {
    return (
        <>
            <ToolBar />
        </>
    );
}

function ToolBar() {
    const t = useT();
    return (
        <div className="flex-container">
            <SingleInputExtend />
            <Button label={t("toolbar.search")}>
                <ColoredSvg svg={SearchIcon} />
            </Button>
            <BlueButton label={t("toolbar.new")}>
                <ColoredSvg svg={NewIcon} />
            </BlueButton>
        </div>
    );
}

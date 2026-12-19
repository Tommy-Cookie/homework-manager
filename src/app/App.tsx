import { SingleInputExtend, BlueButton, Button, ColoredSvg } from "./MyUi";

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
    return (
        <div className="flex-container">
            <SingleInputExtend />
            <Button label="Search">
                <ColoredSvg svg={SearchIcon} />
            </Button>
            <BlueButton label="New">
                <ColoredSvg svg={NewIcon} />
            </BlueButton>
        </div>
    );
}

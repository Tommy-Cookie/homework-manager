import { SingleInputExtend, BlueButton } from "./MyUi";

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
            <BlueButton iconText="+" labelText="New" />
        </div>
    );
}

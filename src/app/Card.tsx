import "./card.css";
import { Button, ColoredSvg, PaddingExtend } from "./MyUi";
import EditIcon from "../icons/edit.svg?react";
import TrashIcon from "../icons/trash.svg?react";
import { useT } from "../locale/context";

interface CardProp {
    date: string;
    numItems: number;
}

export default function Card({ date, numItems }: CardProp) {
    const t = useT();
    return (
        <div className="card">
            <div className="flex-container">
                <h3 className="card-title">{date}</h3>
                <PaddingExtend />
                <Button label={t("card.edit")}>
                    <ColoredSvg svg={EditIcon} />
                </Button>
                <Button label={t("card.trash")}>
                    <ColoredSvg svg={TrashIcon} />
                </Button>
            </div>
            <p className="card-items">{t("card.items", { c: numItems })}</p>
        </div>
    );
}

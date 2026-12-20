import "./card.css";
import { Button, PaddingExtend } from "./MyUi";
import EditIcon from "../icons/edit.svg?react";
import TrashIcon from "../icons/trash.svg?react";
import { useT } from "../locale/context";
import { useEffect, useMemo, useState } from "react";
import { CardEntry } from "../shared/data";

interface CardsProps {
    query: string;
}

export default function Cards({ query }: CardsProps) {
    const t = useT();
    const [entries, setEntries] = useState<CardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        window.api.listEntries().then((list) => {
            if (!cancelled) {
                if (list === null) return; // TODO: handle error
                setEntries(list);
                setLoading(false);
            }
            return () => {
                cancelled = true;
            };
        });
    }, []);

    const filtered = useMemo(() => {
        const q = query.toLocaleLowerCase();
        if (!q) return entries;
        return entries.filter((e) => e.date.toLocaleLowerCase().includes(q));
    }, [query, entries]);

    if (loading) return <p className="loading">{t("card.loading")}</p>;

    if (filtered.length === 0)
        return <p className="loading">{t("card.noRecord")}</p>;

    return (
        <>
            {filtered.map((e) => (
                <Card
                    key={e.serial}
                    date={e.date}
                    numItems={e.numItems}
                    serial={e.serial}
                />
            ))}
        </>
    );
}

interface CardProps {
    date: string;
    numItems: number;
    serial: string;
}

function Card({ date, numItems, serial }: CardProps) {
    const t = useT();
    return (
        <div
            className="card"
            onClick={() => window.api.openWindow("open", { serial })}>
            <div className="flex-container">
                <h3 className="card-title">{date}</h3>
                <PaddingExtend />
                <Button
                    label={t("card.edit")}
                    onClick={(e) => {
                        e.stopPropagation();
                        window.api.openWindow("edit", { serial });
                    }}>
                    <EditIcon />
                </Button>
                <Button
                    label={t("card.trash")}
                    onClick={(e) => e.stopPropagation()}>
                    <TrashIcon />
                </Button>
            </div>
            <p className="card-items">{t("card.items", { c: numItems })}</p>
        </div>
    );
}

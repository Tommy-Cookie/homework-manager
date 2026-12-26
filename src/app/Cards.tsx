import "./card.css";
import { Button, ErrorBox } from "../MyUi";
import EditIcon from "../icons/edit.svg?react";
import TrashIcon from "../icons/trash.svg?react";
import useT from "../locale/context";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CardEntry } from "../shared/data";
import { prewarmMessageBox } from "../msgbox/msgbox";

interface CardsProps {
    query: string;
}

export default function Cards({ query }: CardsProps) {
    const t = useT();
    const [entries, setEntries] = useState<CardEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const load = useCallback(async () => {
        const list = await window.api.listEntries();
        setError(false);
        if (list === null) {
            setError(true);
            return;
        }
        setEntries(list);
        setLoading(false);
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    useEffect(() => {
        const unsubscribe = window.api.onDataChanged(load);
        return unsubscribe;
    }, []);

    useEffect(() => {
        window.api.prewarmMessageBox();
    }, []);

    const filtered = useMemo(() => {
        const q = query.toLocaleLowerCase();
        if (!q) return entries;
        return entries.filter((e) => e.date.toLocaleLowerCase().includes(q));
    }, [query, entries]);

    if (error)
        return (
            <ErrorBox>
                <span>{t("card.error")}</span>
            </ErrorBox>
        );
    if (loading) return <p className="card-loading">{t("card.loading")}</p>;

    if (filtered.length === 0)
        return <p className="card-loading">{t("card.noRecord")}</p>;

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

    async function askDelete() {
        const response = await window.api.messageBox({
            title: t("card.deleteMessage.title"),
            message: t("card.deleteMessage.message"),
            buttons: [
                t("card.deleteMessage.cancel"),
                t("card.deleteMessage.delete")
            ],
            defaultId: 0
        });
        if (response === 1) await window.api.deleteData(serial);
    }

    return (
        <div
            className="card"
            onClick={() => window.api.openWindow("open", { serial })}>
            <div className="flex-container">
                <h3 className="card-title">{date}</h3>
                <div className="extend" />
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
                    onClick={(e) => {
                        e.stopPropagation();
                        askDelete();
                    }}>
                    <TrashIcon />
                </Button>
            </div>
            <p className="card-items">{t("card.items", { c: numItems })}</p>
        </div>
    );
}

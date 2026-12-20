import { useState, useEffect, useCallback } from "react";
import { DataEntry } from "../shared/data";
import useT from "../locale/context";
import { ErrorBox, Category } from "../app/MyUi";

interface ListProps {
    serial: string;
    setDate: (date: string) => void;
    setCount: (count: number) => void;
}

export default function List({ serial, setDate, setCount }: ListProps) {
    const t = useT();
    const [data, setData] = useState<DataEntry>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const load = useCallback(async () => {
        setError(false);
        const d = await window.api.readData(serial);
        if (!d) {
            setError(true);
            return;
        }
        setData(d);
        setDate(d.date);
        setCount(d.numItems);
        setLoading(false);
    }, [serial]);

    useEffect(() => {
        load();
    }, []);

    useEffect(() => {
        const unsubscribe = window.api.onDataChanged((changedSerial) => {
            if (changedSerial === serial) load();
        });
        return unsubscribe;
    }, [serial]);

    if (error)
        return (
            <ErrorBox>
                <span>{t("open.error")}</span>
            </ErrorBox>
        );
    if (loading) return <p className="open-loading">{t("open.loading")}</p>;

    return Object.entries(data!.content).map(([k, v], i) => (
        <Item key={i} cate={k} items={v} />
    ));
}

interface ItemProps {
    cate: string;
    items: string[];
}

function Item({ cate, items }: ItemProps) {
    const t = useT();

    return (
        <Category
            title={<span className="item-heading">{cate}</span>}
            initialState={true}>
            {Object.entries(items).map(([_, v], i) => (
                <span className="item" key={i}>
                    {t("open.item", { i: i + 1, v })}
                    <br />
                </span>
            ))}
        </Category>
    );
}

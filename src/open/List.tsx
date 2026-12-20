import { useState, useEffect, useCallback } from "react";
import { DataEntry } from "../shared/data";
import { useT } from "../locale/context";
import { ErrorBox } from "../app/MyUi";

interface ListProps {
    serial: string;
    setDate: (date: string) => void;
}

export default function List({ serial, setDate }: ListProps) {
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
    if (loading) return <p className="loading">{t("open.loading")}</p>;

    return <p>{JSON.stringify(data)}</p>;
}

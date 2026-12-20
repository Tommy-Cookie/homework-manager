import { useState, useEffect, useCallback } from "react";
import { DataEntry } from "../shared/data";
import { useT } from "../locale/context";
import ErrorIcon from "../icons/error.svg?react";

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
    }, [load]);

    useEffect(() => {
        const unsubscribe = window.api.onDataChanged((changedSerial) => {
            if (changedSerial === serial) load();
        });
        return unsubscribe;
    }, [serial, load]);

    if (error)
        return (
            <div className="error">
                <ErrorIcon
                    style={{
                        color: "#b01",
                        transform: "scale(1.5, 1.5)",
                        marginRight: 8
                    }}
                />
                <span>{t("open.error")}</span>
            </div>
        );
    if (loading) return <p className="loading">{t("open.loading")}</p>;

    return <p>{JSON.stringify(data)}</p>;
}

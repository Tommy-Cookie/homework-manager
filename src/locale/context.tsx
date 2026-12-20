import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState
} from "react";
import { resources, type Key, type Locale } from "./resources";

const LocaleContext = createContext<{
    locale: Locale;
    setLocale: (l: Locale) => void;
}>({ locale: "en", setLocale: (_) => {} });

interface LocaleProviderProp {
    lang?: string;
    children?: ReactNode;
}

export function LocaleProvider({ lang, children }: LocaleProviderProp) {
    const [locale, setLocale] = useState<Locale>(
        () => (localStorage.getItem("locale") as Locale) || lang || "en"
    );

    useEffect(() => {
        document.title = resources[locale].window.title;
    }, [locale]);

    const update = (l: Locale) => {
        setLocale(l);
        localStorage.setItem("locale", l);
        document.documentElement.lang = l;
    };

    return (
        <LocaleContext.Provider value={{ locale, setLocale: update }}>
            {children}
        </LocaleContext.Provider>
    );
}

function lookup(obj: unknown, path: string) {
    return path.split(".").reduce<any>((acc, k) => acc?.[k], obj) ?? path;
}

export default function useT() {
    const { locale } = useContext(LocaleContext);
    return (key: Key, params?: FormatParams): string =>
        format(lookup(resources[locale], key), params);
}

export function useLocale() {
    return useContext(LocaleContext);
}

type FormatParams = Record<string, string | number>;

function format(template: string, params?: FormatParams) {
    if (params === undefined) return template;
    return template.replace(/\{(\w+)\}/g, (_, key: string) => {
        const value = params[key];
        return value !== undefined ? `${value}` : `{${key}}`;
    });
}

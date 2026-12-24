interface Entry {
    window: { title: string };
    toolbar: {
        new: string;
        search: string;
        placeholder: string;
        settings: string;
    };
    card: {
        edit: string;
        trash: string;
        items: string;
        loading: string;
        noRecord: string;
        error: string;
    };
    open: {
        loading: string;
        error: string;
        dateLoading: string;
        item: string;
        items: string;
        edit: string;
        zoomIn: string;
        zoomOut: string;
        zoomReset: string;
    };
    new: {
        items: string;
        confirm: string;
        add: string;
        remove: string;
        up: string;
        down: string;
        closeMessage: {
            title: string;
            message: string;
            close: string;
            cancel: string;
        };
        dupMessage: {
            title: string;
            message: string;
            okay: string;
        };
    };
}

export const resources = {
    en: {
        window: { title: "Homework" },
        toolbar: {
            new: "New",
            search: "Search",
            placeholder: "Search...",
            settings: "Settings"
        },
        card: {
            edit: "Edit",
            trash: "Delete",
            items: "{c} items(s)",
            loading: ". . .",
            noRecord: "No homeworks yet",
            error: "Oops! Something went wrong"
        },
        open: {
            loading: ". . .",
            error: "Oops! Something went wrong",
            dateLoading: "Loading",
            item: "{i}. {v}",
            items: "{c} item(s)",
            edit: "Edit",
            zoomIn: "Zoom In",
            zoomOut: "Zoom Out",
            zoomReset: "Zoom Reset"
        },
        new: {
            items: "{c} item(s)",
            confirm: "Confirm",
            add: "Add",
            remove: "Remove",
            up: "Move Up",
            down: "Move Down",
            closeMessage: {
                title: "Unsaved Work",
                message: "Unsaved work, close window?",
                close: "Close",
                cancel: "Cancel"
            },
            dupMessage: {
                title: "Duplicated Date",
                message: "Cannot create 2 homeworks with a duplicated date",
                okay: "Okay"
            }
        }
    },
    zh: {
        window: { title: "作业" },
        toolbar: {
            new: "新建",
            search: "搜索",
            placeholder: "搜索...",
            settings: "设置"
        },
        card: {
            edit: "编辑",
            trash: "删除",
            items: "{c} 项",
            loading: ". . .",
            noRecord: "没有作业",
            error: "出错啦！"
        },
        open: {
            loading: ". . .",
            error: "出错啦！",
            dateLoading: "加载中",
            item: "{i}. {v}",
            items: "{c} 项",
            edit: "编辑",
            zoomIn: "放大",
            zoomOut: "缩小",
            zoomReset: "重置"
        },
        new: {
            items: "{c} 项",
            confirm: "确定",
            add: "#",
            remove: "#",
            up: "Move Up",
            down: "Move Down",
            closeMessage: {
                title: "Unsaved work",
                message: "Unsaved work, close window?",
                close: "Close",
                cancel: "Cancel"
            },
            dupMessage: {
                title: "Duplicated Date",
                message: "Cannot create 2 homeworks with a duplicated date",
                okay: "Okay"
            }
        }
    }
} as const satisfies Record<string, Entry>;

export type Locale = keyof typeof resources;

type Path<T, Prefix extends string = ""> = T extends object
    ? {
          [K in keyof T & string]: T[K] extends object
              ? Path<T[K], `${Prefix}${K}.`>
              : `${Prefix}${K}`;
      }[keyof T & string]
    : never;

export type Key = Path<Entry>;

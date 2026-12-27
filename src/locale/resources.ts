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
        deleteMessage: {
            title: string;
            message: string;
            delete: string;
            cancel: string;
        };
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
        sensMessage: {
            title: string;
            message: string;
            okay: string;
        };
        dupDate: string;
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
            error: "Oops! Something went wrong",
            deleteMessage: {
                title: "Delete Homework",
                message:
                    "Do you really want to delete this homework?\nTHIS ACTION CAN'T BE UNDONE!",
                delete: "Delete",
                cancel: "Cancel"
            }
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
                message: "Unsaved work, discard content?",
                close: "Close",
                cancel: "Cancel"
            },
            dupMessage: {
                title: "Duplicated Date",
                message: "Cannot create 2 homeworks with a duplicated date",
                okay: "Okay"
            },
            sensMessage: {
                title: "Sensitive Word",
                message: "Sensitive word detected.\nPlease correct then retry",
                okay: "Okay"
            },
            dupDate: "Duplicated Date!"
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
            error: "出错啦！",
            deleteMessage: {
                title: "删除作业",
                message: "真的要删除这个作业吗?\n此操作不可逆!",
                delete: "删除",
                cancel: "取消"
            }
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
            add: "添加",
            remove: "移除",
            up: "上移",
            down: "下移",
            closeMessage: {
                title: "未保存的作业",
                message: "作业未保存，丢弃?",
                close: "丢弃",
                cancel: "取消"
            },
            dupMessage: {
                title: "重复的日期",
                message: "不能创建两个拥有相同日期的作业",
                okay: "好的"
            },
            sensMessage: {
                title: "敏感词汇",
                message: "检测到敏感词汇。\n请修正后重试。",
                okay: "好的"
            },
            dupDate: "重复的日期!"
        }
    }
} as const satisfies Record<string, Entry>;

export const sensitiveWords = [
    /自\s*然/g,
    /\bnature\b/gi,
    /\bnatural\b/gi
] as const;

export type Locale = keyof typeof resources;

type Path<T, Prefix extends string = ""> = T extends object
    ? {
          [K in keyof T & string]: T[K] extends object
              ? Path<T[K], `${Prefix}${K}.`>
              : `${Prefix}${K}`;
      }[keyof T & string]
    : never;

export type Key = Path<Entry>;

export function testSensitive(str: string): boolean {
    return sensitiveWords.reduce(
        (acc, curr) => (acc ? acc : curr.test(str)),
        false
    );
}

import { defineConfig } from "vite";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                message_box: "./src/msgbox/box.html"
            }
        }
    }
});

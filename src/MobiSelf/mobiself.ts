import { Chat } from "../Chat/Chat";
import { Profile } from "../Profile/Profile";
import { createSession, type PuppeterSession } from "../Puppeter";
import { User } from "../User/User";
import fs from "fs/promises";

export class MobiSelf {
    private section: PuppeterSession | null = null;
    public profile: Profile | null = null;
    public user: User | null = null;
    public chat: Chat | null = null;
    private cookieUrl: string;

    constructor(cookieUrl: string) {
        this.cookieUrl = cookieUrl;
    };

    async start() {
        this.section = await createSession();
        if (this.cookieUrl) {
            try {
                let cookieString = this.cookieUrl;

                try {
                    const fromFile = await fs.readFile(this.cookieUrl, "utf-8");
                    if (fromFile && fromFile.trim().length > 0) cookieString = fromFile;
                } catch (e) {
                }

                const pairs = cookieString
                    .split(";")
                    .map((p) => p.trim())
                    .filter(Boolean);

                const cookies = pairs.map((pair) => {
                    const idx = pair.indexOf("=");
                    const name = pair.substring(0, idx).trim();
                    const value = pair.substring(idx + 1).trim();

                    return {
                        name,
                        value,
                        domain: "mobi.wuaze.com",
                        path: "/",
                    } as any;
                });

                if (cookies.length > 0) {
                    await this.section.page.setCookie(...cookies);
                    await this.section.page.goto("https://mobi.wuaze.com/", {
                        waitUntil: "networkidle2",
                    });
                }
            } catch (e) {
                console.warn("Failed to load/apply cookies:", e);
            }
        }

        this.user = new User(this.section);
        this.profile = new Profile(this.section, this.cookieUrl);
        this.chat = new Chat(this.section, this.cookieUrl);
    };
}
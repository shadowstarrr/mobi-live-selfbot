import type { Error } from "../Chat/Chat";
import type { PuppeterSession } from "../Puppeter";

export class Profile {
  private section: PuppeterSession;
  private cookieUrl: string;

  constructor(section: PuppeterSession, cookieUrl: string) {
    this.cookieUrl = cookieUrl;
    this.section = section;
  };

  async changeProfile(name: string, bio: string, image_url: string): Promise<{ message: string, success: boolean } | Error> {
    const result = await this.section.page.evaluate(
      async (n, b, img) => {

        const response = await fetch("https://mobi.wuaze.com/setData.php", {
          method: "POST",
          body: JSON.stringify({
            name: n,
            bio: b,
            p_img: img,
          }),
          credentials: "include",
        });

        return response.json();
      },
      name,
      bio,
      image_url
    );

    return result as { message: string, success: boolean } | Error;
  };
}

import type { PuppeterSession } from "../Puppeter";

export enum UserFlags {
  name = "name",
  image = "image",
  banner = "banner",
  followers = "followers",
  followings = "followings",
  level = "level",
  badges = "badges",
  verify = "verify",
  bio = "bio",
}

export type GetUserType = {
  id: string;
  badges: [];
  banner: string | null;
  bio: string | null;
  followers: {
    followers: number;
    users: number[];
  };
  followings: {
    followings: number;
    users: number[];
  };
  level: number;
  name: string;
  verify: number;
};

export type Post = {
  id: number;
  media: string | null;
  description: string | null;
  title: string | null;
  tag: string | null;
};

export type GetUserPosts = {
  success: boolean;
  quantity: number;
  posts: Post[];
  next_last_id: number;
};


export class User {
  private section: PuppeterSession;
  constructor(section: PuppeterSession) {
    this.section = section;
  }

  public async getUser(
    id: string,
    fields: UserFlags[]
  ): Promise<GetUserType | { error: string }> {
    const result = await this.section.apiFetch(
      "https://mobi.wuaze.com/getUser.php",
      {
        method: "POST",
        body: JSON.stringify({
          id,
          fields: JSON.stringify(fields),
        }),
      }
    );

    return result as GetUserType | { error: string };
  }

  public async getPosts(id: string): Promise<GetUserPosts | { success: boolean, error: string }> {
    return await this.section.page.evaluate(async (userId: string) => {
      const form = new FormData();
      form.append("userid", userId);

      const res = await fetch("https://mobi.wuaze.com/getPosts.php", {
        method: "POST",
        body: form,
      });

      const json = await res.json() as GetUserPosts

      return json as GetUserPosts | { success: boolean, error: string };
    }, id);
  };
}

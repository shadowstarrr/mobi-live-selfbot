import type { PuppeterSession } from "../Puppeter";

export enum Categorys {
  recent = "recent",
}

export type Comment = {
  id: string;
  text: string;
  timestamp: number;
  user_id: number;
};

export type PostChat = {
  comments: {
    comments: Comment[];
    quantity: number;
  };
  created_at: string;
  description: string | null;
  id: number;
  likes: {
    likes: number[];
    quantity: number;
  };
  media: string | null;
  media_type: string;
  score: number;
  shares: string[];
  tag: string;
  title: string;
  update_at: string;
  user_avatar: string;
  user_followers: number;
  user_name: string;
  userid: number;
};

export type UsersPost = {
  followers: number;
  user_avatar: string;
  user_name: string;
};

export type GetPosts = {
  next_last_id: number;
  posts: PostChat[];
  success: boolean;
  users: UsersPost[];
};

export type Error = {
  success: boolean;
  error: string;
};

export enum Tags {
  IRL,
}

export class Chat {
  private section: PuppeterSession;
  private cookieUrl: string;

  constructor(section: PuppeterSession, cookieUrl: string) {
    this.cookieUrl = cookieUrl;
    this.section = section;
  }

  public async GetPosts(
    category: Categorys,
    last_id?: string
  ): Promise<GetPosts[] | Error> {
    const data = new FormData();
    data.append("category", category);
    last_id ? data.append("last_id", last_id) : null;

    const result = await this.section.apiFetch(
      "https://mobi.wuaze.com/posts.php",
      {
        method: "POST",
        body: data,
      }
    );

    return result as GetPosts[] | Error;
  }

  public async VerifyLike(
    post_id: string
  ): Promise<{ liked: boolean; success: boolean } | Error> {
    const data = new FormData();
    data.append("post_id", post_id);

    const result = await this.section.apiFetch(
      "https://mobi.wuaze.com/verifyLike.php",
      {
        method: "POST",
        body: data,
      }
    );

    return result as { liked: boolean; success: boolean } | Error;
  }

  public async VerifyFollow(
    target_id: string
  ): Promise<{ isFollowing: boolean; success: boolean } | Error> {
    const data = new FormData();
    data.append("target_id", target_id);

    const result = await this.section.apiFetch(
      "https://mobi.wuaze.com/verifyFollow.php",
      {
        method: "POST",
        body: data,
      }
    );

    return result as { isFollowing: boolean; success: boolean } | Error;
  };

  async AddFollow(user_id: string): Promise<{ action: 'follow'|'unfollow', followings: number, quantity: number, success: boolean } | Error> {
    const result = await this.section.page.evaluate(async () => {
      const params = new FormData();
      params.append("target_id", user_id);

      const response = await fetch("https://mobi.wuaze.com/mComments.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          Referer: "https://mobi.wuaze.com/",
        },
        credentials: "include",
        body: params.toString(),
      });

      return response.json();
    });

    return result as { action: 'follow'|'unfollow', followings: number, quantity: number, success: boolean } | Error;
  };

  public async RemovePost(
    post_id: string
  ): Promise<{ deleted_post_id: number; success: boolean } | Error> {
    const data = new URLSearchParams();
    data.append("post_id", post_id);

    const result = await this.section.apiFetch(
      "https://mobi.wuaze.com/removePost.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          Referer: "https://mobi.wuaze.com/",
        },
        credentials: "include",
        body: data.toString(),
      }
    );

    return result as { deleted_post_id: number; success: boolean } | Error;
  }

  public async AddPost(
    title: string,
    description: string,
    tag: string,
    image: string
  ): Promise<{ success: boolean, post_id: number } | Error> {
    if (image && image.length > 0) {
      const result = await this.section.page.evaluate(
        async (t, d, tg, img) => {
          const form = new FormData();
          form.append("title", t);
          form.append("description", d);
          form.append("tag", tg);
          form.append("image", img);

          const res = await fetch("https://mobi.wuaze.com/addPost.php", {
            method: "POST",
            credentials: "include",
            headers: {
              "X-Requested-With": "XMLHttpRequest",
              Referer: "https://mobi.wuaze.com/",
            },
            body: form,
          });

          const text = await res.text();
          try {
            return JSON.parse(text);
          } catch (e) {
            return text;
          }
        },
        title,
        description,
        tag,
        image
      );

      return result as { success: boolean, post_id: number } | Error;
    }

    const params = new URLSearchParams();
    params.append("title", title);
    params.append("description", description);
    params.append("tag", tag);

    const result = await this.section.apiFetch(
      "https://mobi.wuaze.com/addPost.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          Referer: "https://mobi.wuaze.com/",
        },
        credentials: "include",
        body: params.toString(),
      }
    );

    return result as { success: boolean, post_id: number } | Error;
  }

  async GetComments(
    post_id: string,
    offset?: number | 0,
    limit?: number | 10
  ): Promise<{ comments: Comment[]; quantity: number, success: boolean } | Error> {
    const result = await this.section.page.evaluate(async () => {
      const params = new FormData();
      params.append("post_id", post_id);
      params.append("mode", 'get');
      if (offset !== undefined) params.append("offset", offset.toString());
      if (limit !== undefined) params.append("limit", limit.toString());

      const response = await fetch("https://mobi.wuaze.com/mComments.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          Referer: "https://mobi.wuaze.com/",
        },
        credentials: "include",
        body: params.toString(),
      });

      return response.json();
    });

    return result as { comments: Comment[]; quantity: number, success: boolean } | Error;
  };

  async AddComment(
    post_id: string,
    text: string
  ): Promise<{ comments: Comment[]; quantity: number, success: boolean } | Error> {
    const result = await this.section.page.evaluate(async () => {
      const params = new FormData();
      params.append("post_id", post_id);
      params.append("mode", 'add');
      if (text !== undefined) params.append("offset", text);

      const response = await fetch("https://mobi.wuaze.com/mComments.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          Referer: "https://mobi.wuaze.com/",
        },
        credentials: "include",
        body: params.toString(),
      });

      return response.json();
    });

    return result as { comments: Comment[]; quantity: number, success: boolean } | Error;
  };

  async AddLike(post_id: string, author_id: string, tag: string): Promise<{ action: 'like' | 'unlike', likes: string[], quantity: number, success: boolean } | Error> {
    const result = await this.section.page.evaluate(async () => {
      const params = new FormData();
      params.append("post_id", post_id);
      params.append("author_id", author_id);
      params.append("tag", tag);

      const response = await fetch("https://mobi.wuaze.com/mComments.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Requested-With": "XMLHttpRequest",
          Referer: "https://mobi.wuaze.com/",
        },
        credentials: "include",
        body: params.toString(),
      });

      return response.json();
    });

    return result as { action: 'like' | 'unlike', likes: string[], quantity: number, success: boolean } | Error;
  };
}

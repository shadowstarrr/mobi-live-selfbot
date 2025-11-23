import { MobiSelf } from 'mobi-live-selfbot';

const bot = new MobiSelf('YOUR_COOKIE_HERE');
await bot.start(); // Start Bot.

bot.chat. // -> AddComment, AddLike (add and remove you can use just this function), AddPost, GetComments, GetPosts, RemovePost, Verify Follow, Verify Like
bot.profile // ChangeProfile
bot.user // -> Get Users Info
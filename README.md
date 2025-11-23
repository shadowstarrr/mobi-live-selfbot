# mobi-live-selfbot
A library permits you to create selfbot in mobilive.

# 1 - Requirements
```
bun or nodejs (npm too)
```

# 2 - Creating Your first bot.
```typescript
import { MobiSelf } from 'mobi-live-selfbot';

const bot = new MobiSelf('YOUR_COOKIE_HERE');
await bot.start(); // Start Bot, and YES need to be first action after creation

bot.chat. // -> AddComment, AddLike (add and remove you can use just this function), AddPost, GetComments, GetPosts, RemovePost, Verify Follow, Verify Like
bot.profile // ChangeProfile
bot.user // -> Get Users Info
```

# LEGAL NOTICE
If you use this library to break rules, violate Terms of Service, automate accounts, 
invade privacy, damage third parties, or commit any illegal activity, that is 100% 
on you. The author will not provide support, assume responsibility, or accept any 
legal or moral liability for what you do with this code. By using this software, you agree to these conditions.
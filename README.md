# Share on Disbigle for Flarum

Adds a **Share on Disbigle** button to your forum. Members click it and land on [Disbigle](https://disbigle.com) with the discussion's title and link ready to post. Disbigle is a free, ad-free social network that connects Mastodon, diaspora*, Hubzilla and Bluesky.

- A button in every discussion's sidebar.
- "Share on Disbigle" in each post's menu, linking to that post.
- No tracking and no external scripts: nothing reaches Disbigle until someone clicks.
- In English, Italian, Spanish, French, German and Chinese.

## Install

Requires Flarum 2.

```sh
composer require faghy/flarum-disbigle-share
php flarum cache:clear
```

Then enable **Share on Disbigle** in the admin panel. If you run your own Disbigle server, set its address in the extension's settings.

## Update

```sh
composer update faghy/flarum-disbigle-share
php flarum cache:clear
```

## Develop

```sh
cd js
npm install
npm run build
```

Commit `js/dist` with your changes: Flarum loads the built files.

## License

GPL-2.0-or-later.

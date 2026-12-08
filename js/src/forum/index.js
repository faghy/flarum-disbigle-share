import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import DiscussionPage from 'flarum/forum/components/DiscussionPage';
import PostControls from 'flarum/forum/utils/PostControls';
import Button from 'flarum/common/components/Button';

/** Opens Disbigle's composer with the given title and link, in a new tab. */
export function shareOnDisbigle(title, url) {
  const server = app.forum.attribute('disbigleShareServer') || 'https://app.disbigle.com';
  const text = title ? `${title}\n\n${url}` : url;
  window.open(`${server}/share?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
}

/** Full address of a forum path (app.route gives it relative to the site). */
function absolute(path) {
  return new URL(path, window.location.origin).href;
}

app.initializers.add('faghy-disbigle-share', () => {
  // A button in the discussion's sidebar, under the reply and follow buttons.
  extend(DiscussionPage.prototype, 'sidebarItems', function (items) {
    const discussion = this.discussion;
    if (!discussion) return;

    items.add(
      'disbigle-share',
      m(
        Button,
        {
          className: 'Button DisbigleShare-button',
          icon: 'DisbigleShare-logo',
          onclick: () => shareOnDisbigle(discussion.title(), absolute(app.route.discussion(discussion))),
        },
        app.translator.trans('faghy-disbigle-share.forum.share_button')
      ),
      -10
    );
  });

  // "Share on Disbigle" in each post's menu, with the link to that post.
  extend(PostControls, 'userControls', function (items, post) {
    if (post.contentType() !== 'comment' || post.isHidden()) return;
    const discussion = post.discussion();
    if (!discussion) return;

    items.add(
      'disbigle-share',
      m(
        Button,
        {
          icon: 'DisbigleShare-logo',
          onclick: () => shareOnDisbigle(discussion.title(), absolute(app.route.post(post))),
        },
        app.translator.trans('faghy-disbigle-share.forum.share_button')
      )
    );
  });
});

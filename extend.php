<?php

/*
 * Share on Disbigle for Flarum.
 *
 * Licensed under the GPL, version 2 or later. See the LICENSE file.
 */

use Flarum\Extend;

return [
    (new Extend\Frontend('forum'))
        ->js(__DIR__.'/js/dist/forum.js')
        ->css(__DIR__.'/resources/less/forum.less'),

    (new Extend\Frontend('admin'))
        ->js(__DIR__.'/js/dist/admin.js'),

    new Extend\Locales(__DIR__.'/resources/locale'),

    (new Extend\Settings())
        ->default('faghy-disbigle-share.server', 'https://app.disbigle.com')
        ->serializeToForum('disbigleShareServer', 'faghy-disbigle-share.server', function ($value) {
            $value = rtrim(trim((string) $value), '/');

            return preg_match('#^https://[^\s/]+\.[^\s/]+(/[^\s]*)?$#i', $value) ? $value : 'https://app.disbigle.com';
        }),
];

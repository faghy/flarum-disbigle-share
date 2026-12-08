import app from 'flarum/admin/app';
import Extend from 'flarum/common/extenders';

export const extend = [
  new Extend.Admin().setting(() => ({
    setting: 'faghy-disbigle-share.server',
    type: 'url',
    label: app.translator.trans('faghy-disbigle-share.admin.server_label'),
    help: app.translator.trans('faghy-disbigle-share.admin.server_help'),
    placeholder: 'https://app.disbigle.com',
  })),
];

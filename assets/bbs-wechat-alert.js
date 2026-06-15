window.LINWAN_BBS_WECHAT_ALERT = {
  sender: '宇',
  playerAvatar: '林',
  time: '6月02日 22:23',
  preview: '张明远。你已经看到了吧。',
  // side: 'other' 是宇，side: 'me' 是张明远本机身份，side: 'file' 是文件卡片。
  // 可选字段：avatar、delayBefore、delayAfter，用来微调头像文字和出现节奏。
  messages: [
    { side: 'other', avatar: '宇', text: '张明远。' },
    { side: 'other', avatar: '宇', text: '你已经看到她留下的东西了。' },
    { side: 'me', avatar: '林', text: '你是谁？' },
    { side: 'other', avatar: '宇', text: '她生前找我查过两件事。' },
    { side: 'other', avatar: '宇', text: '一件是你公司的账。' },
    { side: 'other', avatar: '宇', text: '另一件是那份意外险。' },
    { side: 'me', avatar: '林', text: '你什么意思？' },
    { side: 'file', files: [
      { name: '保单详情扫描件.pdf', meta: 'PDF · 1.9 MB', href: 'p08-zhang-insurance-policy.html' }
    ] }
  ]
};

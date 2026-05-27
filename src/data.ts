import { LostFoundItem, Chat, HonorUser, GratitudeLetter, FunStory } from './types';

export const INITIAL_ITEMS: LostFoundItem[] = [
  {
    id: 'item-macbook',
    type: 'lost',
    title: '银色 MacBook Air',
    time: '2小时前',
    location: '中心图书馆 · 三楼 A区',
    description: '在图书馆三楼 A区 靠窗座位遗失。电脑带有一个透明磨砂保护壳，背面贴有一张“Space X”的贴纸。内含重要的期末作业资料，非常着急，重金酬谢！',
    category: '电子产品',
    imageUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCznBSznQXNOzd3D-rh-oEWIia4gVlAgNlQlK_4N9zfRhWcIYurB7cEB-9AUVLkZetTEYHibRcIVrIRG7fOhUrd8_TBk1udUwgvDL6sTod7lHPidAD-3m-QAAli0wzVsznamWq5p0WDqxzTRwOj1YrdRbYOousjvnqXBbKsBeldYyQ6oNVkeTIHOKWVCVZ_9ulE08ELYIzfrjdK7eQJR17yMncz2MOP0JbgN70r8zH1Sje79Gzj0TVnqxbVUtgLIYU7aMwp7dtQP6PE',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAecujfLcHffConCPc2HufpG2eCAOUAXRZgV22c3YY2MrF3qly8sQt8dsG5iClfFVyPvqX5Ukxj9epbBTmWKpUPdrtCz0bxuU19E-3THrpRzTw8oDPR4ZZYldcCaqHLp6u6PcioHkLDC4AZoBbXFjxhyIOWVx8yKzF7hltHhx67yIflhptoVk07TNuc3WugfPlkV4zE3Wsr8K1qeHW2E9y_H_pAxFsMfr0FRqGFViEu1kBKyjk9MvRPFOAa6UYWt41OYCEkVK48-719',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB1TnYJCrmrFWdMk2qRo6dJIpM8ObnaVVNqZoVs6HyJyDpKabmiECo0MRZNKE2hR_8PlKRwzcLS7w5t90V6K8-k6r2R-zZU7O1yhqgU2ygfjSConRP3TDc-kBXCtSyl5Lrha3KwzQpcKO9TmmvnAPLzqYJy4FsySlubrp_iQR5WrFPAPTyeHONOcyFzTnmQXAGplLx50LK9IVyMHEw2ox_cGy67gFKsc8e4gBZVLAy3xnea6mn072flZdusJ2U8A1LJOd7Izy196MXR'
    ],
    contactName: '张同学',
    contactPhone: '138****0924',
    agreeDisplayContact: true,
    authorName: '张同学 (计算机学院)',
    authorUsername: 'xiaoming',
    authorMajor: '计算机科学与技术',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDelvZON3MVcXn0AHbc03BefHaNSvtYHfpgd4gwJQRPY6Ut03X2FxvK_zScYyf8QdDiOuUriLsqT8w37cDQ_MSSvWn8p5Pahpj4mL5zYqJNzLYVMFwFx3ldfDx18L06N56LCmbBDkQTM7tktCkAyPN6JFQs88Xw3giSjI5uqriPEwYuKRrdvuPWFuoJRfNmseic1sA63EKLor0b6vX4EviTNQsh24LOv_CjuE5r0ecZkTYQEXsP8nd1Db7djLNcdUKmEwDYbNRe_VLD',
    verified: true,
    points: 100
  },
  {
    id: 'item-backpack',
    type: 'found',
    title: '蓝色双肩背包',
    time: '10分钟前',
    location: '学生中心二楼咖啡厅沙发区',
    description: '在学生中心二楼咖啡厅沙发区拾获。包内有笔记本电脑和几本教科书。请失主联系确认细节。',
    category: '办公用品',
    imageUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCTTUv3tyTjf-uZVG4S-I_l4Zx7jyuFoLdiZat4TmZmZJosYUxc_RW8_gfNW_cMcSkrPbMTLQZ_4jhDvEnSQi6NtB5cmn92s7fgPUxURhsRaWVvBeNDL35veX5A8Wdgl45INb02MVtTwm-aGk_mZeLKY8nMDKTvMpBeuxbuC73dJX_QyvzdQ01neDxANAlsvqiARsSR30_oJ7k910En1QTFexF4bG6Vify0AHLnj3gzw5vIx6BUDhjfmAFMexPrjlexa6_BWRTOBSB2'
    ],
    contactName: '李学长',
    contactPhone: '159****8243',
    agreeDisplayContact: true,
    authorName: '李同学',
    authorUsername: 'li_muchen',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmq1Zq6pZADS6Z6baIwhNVZldOiWi5XIruSvz5o0rTW5zdxOjjBzS9oGj8bD1oaBr-u8JiMfumx0A9ucLhf4xWDSkITznKGjCcUG8cnQ8x1hsXQdYBCmpS9b6TcjeaN3RBuY4MoE1B8rNkhmhZByuAQaxMbKXyuAinub-8xhuTfjtPcnieOmurR7UPkUCNrfv2luOEucwOJTXc_0h5_1IWU9QuNeq087ZYRVqMYNHanqUeUcPBzsKQyLeJ2yLMkltXspwKUi77a5Zj',
    verified: true,
    extraAvatars: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBI0F0TwZ_K2k-jNln4mOokd80tt_zUO8Rvyfe_Ngzv1kJtbTQ5qrXQ0kFuCENvAYJuPo1SsN97np06TPH3fLuk2NbaV1nQ9Yfm1izNJcn3LyJsr93ZOShRe-qFnwWgcDT2Kw3IeXYLV6Qe12uwFBuawZiM1KpowIPyaTb69ZXV2nZgO1k1n23JQ5bwk2OoZJornxIf6XuGrjHRf9dJCbKcqKImM3psYTEUoWz7WuuDY85FEKzX5bTBJ_65zHE_102l33zvzFIfTOHC'
    ]
  },
  {
    id: 'item-iphone',
    type: 'lost',
    title: '白色 iPhone 14',
    time: '2小时前',
    location: '西区操场附近',
    description: '失主：林同学。可能遗失在西区操场附近，带有透明手机壳。',
    category: '电子产品',
    imageUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABUfb-qoUJ4JDDw4zZu3GQc4F1gmuFWMIpcuakThtlKwo6ZeYzos9r4q5uoMHLx3O5XgEUPxAP4IiVOjrZNZO61FBOKUql1LFj3HVx_0zEN8F77YktvZpRpRSbfqfwowY_zgDiPvzu3xt6-JXKNEad1mLlHlbbSEiBTL5HV4th0KvEFtVN_hu86_nt0e-sr8pr36VmbknZLyLgEpWFWoTYmPk-ZUVARqGyKAxjTiGWXMUYqxhHU7kX2hpgdRJGl3-KHz5WBDFBGUzb'
    ],
    contactName: '林同学',
    contactPhone: '177****5521',
    agreeDisplayContact: true,
    authorName: '林同学',
    authorUsername: 'xiaolu',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBI0F0TwZ_K2k-jNln4mOokd80tt_zUO8Rvyfe_Ngzv1kJtbTQ5qrXQ0kFuCENvAYJuPo1SsN97np06TPH3fLuk2NbaV1nQ9Yfm1izNJcn3LyJsr93ZOShRe-qFnwWgcDT2Kw3IeXYLV6Qe12uwFBuawZiM1KpowIPyaTb69ZXV2nZgO1k1n23JQ5bwk2OoZJornxIf6XuGrjHRf9dJCbKcqKImM3psYTEUoWz7WuuDY85FEKzX5bTBJ_65zHE_102l33zvzFIfTOHC'
  },
  {
    id: 'item-watch',
    type: 'found',
    title: '银色简约腕表',
    time: '3小时前',
    location: '教学楼 A204',
    description: '在教学楼公共自习区桌上拾获一块银色简约机械表，样式素雅，功能正常。',
    category: '生活用品',
    imageUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCykRYHu3bypmuxaimYR9xUbMOkTfVDGOCja3AgTRpSWO7A9_oNROvGSYww33wLTzVa16AtrAjeaCLPp4OB_yco9oVwo9OS7mNsQDqB1Jkq6nFfKhEOpa410PMm85xcWoaI6tN5hlQqaR9bYq8TqwX3AMAEhaKnc-3vp23clGk7dn5vGUchBh-YeLIQm2PB5tbinQBsoYlHYT9-Y1xp0jD50LJLnS8Zt-fy6Y5eJvKC_fEud5FFHNWSV3O0ja7by-nGOYedOwmRm-sv'
    ],
    authorName: '管理员小陈',
    authorUsername: 'chen_siyu',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA3_5khlvX-v9U_RUEunuQOPyhiZROpmcJZbXe2fjp1FoD6atUsxXpzt4dcd79lmMhYTbMpCDeTbTKmgCutXbNefh4ESF7DLIIPFWRPcSXFmY4uHBi_VJH9iAI80-k7YpkFqouw6r9m6WM6fGOzCc2AUCWWr4eKB4wh4yDEd3bhqrRsAxwYUI-NiKoPGLQA4DyNYhETDA9Vk1hgfl7oibhQ5rpfWReDAAp5AmOnIi5XEcRPCxIQWPF8XtBwtIRSF6NUxWcdOkG3OpT'
  },
  {
    id: 'item-headphones',
    type: 'found',
    title: '黑色头戴式耳机',
    time: '4小时前',
    location: '三号食堂',
    description: '中午吃饭时，在食堂二楼靠窗卡座上拾获一个高品质黑色头戴式耳机。',
    category: '电子产品',
    imageUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCevAP_-NKEJ1xveiWe5nukkSI1fdwKwZvbEuG6DHQccDM8V4dfjtL4R28Ld9qPXNkhFK-ao4as9iG8sfKGRdvx0vpg-355euePAL2fpq4e30qhlFQdgMjDsujBIpbugz9whyHA3kwV8dPRgcjUwkxox94xRXvAodVrXPaFfxqiAG_w_wBNf7I5IpQbJL8NhNIIb3M8c2JSyB21BVY7bC6ILxismEE3mmlu6rofc30aNESrRZoeQmIKcbL6lWPw10xWK_mR4QWMcgg6'
    ],
    authorName: '食堂阿姨',
    authorUsername: 'wang_xiaoyi',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA3_5khlvX-v9U_RUEunuQOPyhiZROpmcJZbXe2fjp1FoD6atUsxXpzt4dcd79lmMhYTbMpCDeTbTKmgCutXbNefh4ESF7DLIIPFWRPcSXFmY4uHBi_VJH9iAI80-k7YpkFqouw6r9m6WM6fGOzCc2AUCWWr4eKB4wh4yDEd3bhqrRsAxwYUI-NiKoPGLQA4DyNYhETDA9Vk1hgfl7oibhQ5rpfWReDAAp5AmOnIi5XEcRPCxIQWPF8XtBwtIRSF6NUxWcdOkG3OpT'
  },
  {
    id: 'item-keychain',
    type: 'lost',
    title: '宿舍钥匙 (挂小熊)',
    time: '5小时前',
    location: '北区羽毛球场',
    description: '在羽毛球场运动时丢失一串钥匙，上面带有可爱的泰迪熊小挂件。内含极其重要的宿舍房门与柜子钥匙，求好心人归还！',
    category: '钥匙',
    imageUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA-X97b85_Nn66Fa7jAWl1Lh1fXMtVspCD9vtoMBwNZdnF8P6d8gxXRNbR6lk-TZ9h9G1TTAPGfM1bBD2jldFBex2A-B0M4FreP7-tWdeebUuZyg6bpfhN78um0c8dA9J2qqtu-bWzKRMF6V0szJLKHkoltCBaxQ-kH7ObH2Ll0fYwwe71O58GDT_6MgxizO3ZvQtuR3IGXc-qquQWQylDOcgj_q9mlBtFQyE_69of38WAYcf_fPXDjBVonOXUVh49fcN_RJkVDKtA8'
    ],
    authorName: '张同学',
    authorUsername: 'xiaoming',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDelvZON3MVcXn0AHbc03BefHaNSvtYHfpgd4gwJQRPY6Ut03X2FxvK_zScYyf8QdDiOuUriLsqT8w37cDQ_MSSvWn8p5Pahpj4mL5zYqJNzLYVMFwFx3ldfDx18L06N56LCmbBDkQTM7tktCkAyPN6JFQs88Xw3giSjI5uqriPEwYuKRrdvuPWFuoJRfNmseic1sA63EKLor0b6vX4EviTNQsh24LOv_CjuE5r0ecZkTYQEXsP8nd1Db7djLNcdUKmEwDYbNRe_VLD'
  },
  {
    id: 'item-beats',
    type: 'lost',
    title: '红色 Beats 耳机',
    time: '30分钟前',
    location: '草坪运动场',
    description: '跑步时不慎在运动场草坪上遗失红色Beats挂脖式蓝牙耳机，求捡到的同学联系！',
    category: '电子产品',
    imageUrls: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBoR5XS7kLAeGpXJj9SNkH1_Z51pcbehHjJpUGjZ2eZdHWowqMXek8wE7OMqk6IyYyKHE5N1NFqIbBODZP4gQWxsQLcWpFTTFWLL-IroxsMrwUTOSQa4efBHu1iia5mtU8LGvcV8EAt4DxZ1Lzk-gjEEAc5tuhwxFOOgFHjKx9jEIVO5nEriIeIGzRyMcXckUu1wWWPYE9geY6eEEDPPPDHDRPNu72OMNH23rQkpy8YQ4BEKXEY7GutXS8P-phBKz8QUkAM0xl3A38'
    ],
    authorName: '陈同学',
    authorUsername: 'zhang_xiaochen',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCogH81gqDK5gWU2PBPJG2J9A50R6Ek3Lb4mcNzP7EN5hAVpCMiFeAiBf0bnt5y1IobtMTL6SsFLj4q7TDLxcK-Owacho5tG2ag_NYdtvhbGoHFsDlRzgPB3v78erT8SnxSqlxlAam-sEVzEBjw_DM1zSqo8V5HWlSJYQFpJTOqTlEfuiSo3xkVq2N3dYW8oZCOYRvoacZx0MzGX5C6tMc027xBsJ0diD_ApucSFUUCDcyImMc2M5kWv8HBlRn1MVYXFhSYE45Mqolu'
  }
];

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'chat-muchen',
    otherUsername: 'li_muchen',
    user: {
      name: '李沐辰',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB5ynIsbQBtg7jhfhIJ5RHLFhN7BwjrWzQX67VnEdrRqWDLBHnJZwTHji0PPNlC48VCt6JtKFQFlP1CiVmf_u8BMjzXFPQmIT0isB41IjkzUdkSVMmsjiU8zOXoLJMfdsww2Ve6HnbSdGrzIXRy0c0n6ALrurmJE2U5c8CqMetYT8DIqqA3mCOkgxS88LlqPHLqLIC3Uubd83f8hAlUU_DzOLv2tag8EV5wsib875V-m8tpICJUkM3RW_sUN5VbywY_-hd4DHvykh5',
      isOnline: true
    },
    unreadCount: 1,
    lastMessageTime: '14:20',
    lastMessageText: '我捡到了你的钥匙，在图书馆二楼的休息区靠窗位置。',
    messages: [
      {
        id: 'msg-muchen-1',
        sender: 'them',
        text: '你好！请问是你在寻找那把蓝色的钥匙吗？我在图书馆二楼的休息区靠窗位置捡到了一串钥匙带有一个小熊挂件。',
        timestamp: '14:20'
      }
    ]
  },
  {
    id: 'chat-xiaoyi',
    otherUsername: 'wang_xiaoyi',
    user: {
      name: '王小艺',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAv4HJlEXx-J5PE-BeL6ZuA-gdnxjELCLcXFQstRXTGeq-vWJ4soGv3yI3BE-_nWQLB6iV251v-pXyK0V5saDINIcdAwRdnZ4EpJ_AP8hsAs-pKkYwS-nfp-bvB9pc4mYkScJbYuIKv_daKdZI-uFMrpfVuQKOPwQU0m8_gywqe8dT_rf7n5_i_VT9xbxyFER_-1gDgMOKe6cVdN9IMsLh3xSRuL76Bn6RlchmTMFV6Eiu5sEY6-9q0PauASslRrs_03nxmLrug0Pl',
      isOnline: true
    },
    unreadCount: 1,
    lastMessageTime: '12:05',
    lastMessageText: '同学，你刚才掉了一张学生卡在食堂三窗口附近。',
    messages: [
      {
        id: 'msg-xiaoyi-1',
        sender: 'them',
        text: '同学，你刚才掉了一张学生卡在食堂三窗口附近。',
        timestamp: '12:05'
      }
    ]
  },
  {
    id: 'chat-xiaochen',
    otherUsername: 'zhang_xiaochen',
    user: {
      name: '张晓晨',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeRe-yqBv33BYz3OZht14krkaAsYlgawtIcawboOasrbd3h-rUgs39JrHczCXz6F367kJtui3bumeU4cw4ImMqyIX6eqdSEYKgiZpk-X32_4BzxUIN1YUIEaFa5ug5IJBHbcENwgNSpNWyfX1o8hKZotu9PIvsVIPB06lnAglicfhXW3V4vz1qOxAKmh-ynKv0pTB7NdPjeuJyxFlpUrGNz-qj7xDMqhqpKN_5u08RtxoCPv1bdli5MhVkC_wXrgfV5ykzXKredN2Y',
      isOnline: true
    },
    unreadCount: 0,
    lastMessageTime: '今天 14:20',
    lastMessageText: '对，就是这把！太感谢了。我现在在靠近北门的咖啡馆。',
    messages: [
      {
        id: 'msg-xc-1',
        sender: 'them',
        text: '你好！请问是你在寻找那把蓝色的雨伞吗？我在图书馆二楼的休息区捡到了一把。',
        timestamp: '14:15'
      },
      {
        id: 'msg-xc-2',
        sender: 'me',
        text: '是的！我刚才在找。伞柄是不是有一个小熊的挂件？',
        timestamp: '14:17'
      },
      {
        id: 'msg-xc-3',
        sender: 'them',
        text: '你看，是这一把吗？我在C区座位发现的。',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjjVJDNBWsBpsIFXpM39vekOY4Cte_yUyBN6bcxYCITjqXp-TrPrKZJtFtryxPYvk0FM4Ud71uOr2eSQQGkJUJ60gXs0JZsTCYefhnh5m8g9fQ2e4_FUD2Ke0Au0XSIinjNCftPgQ859JLgBINWZcDpjvcqYDyrCejiFLS4kRCvVVA7qt_JvybAbSZESop1CArdoeAlFFx5muw9sgXt83f-pN9KgGpRvCnb2RdQ6XzSeTZ_5m0yNdS6-4gPUt9GpxHlzsKv4WnGScs',
        timestamp: '14:19'
      },
      {
        id: 'msg-xc-4',
        sender: 'me',
        text: '对，就是这把！太感谢了。我现在在靠近北门的咖啡馆，请问你方便在这里见面吗？',
        locationText: '北门·晨曦咖啡馆',
        locationImageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArjeSlWsMz5NjtzmdEvApm4xf8T-vkDbcsglK5qctEUC5P66qwNp6KL5CmQlWGE6--rfyJHYIy83Es5IRAp4VeQmEDxelAHfYK13SMZP1Can3Nle7txGgRxhEeo7G03q2iQtC6fa0MEI54MuASuGonOlIqxCcp27f-ETuKCRtY7B54x9INiZmECjWsofdnKNH8BHOCA92wF4BRs_rVoLVLo0o8c34bs7O_l6GVv9Xfm4lCsuQAVNNDo73d5qJ5DbH91qUOCF7b1dGU',
        timestamp: '14:20'
      }
    ]
  },
  {
    id: 'chat-siyu',
    otherUsername: 'chen_siyu',
    user: {
      name: '陈思语',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn0ge-yMEViHFAkdFcyYi7ZbxeYHxaniBzWTnRbTGBO_OrIplFPSkqLyHTuBo1zi6Yd8E4lGLx2_Y5ea3bhNSu-HQZnA5XZFvSV_Uy579c8gA1PVha_-rCQFCgCipfXWUEIWsO5C8qcASovKJEMV0SLxepl5lk3gmJsJBQFol48Sk3VWkRjhemY3YjI3HTSTD-V4kG4lb9y56Clc0xRo1RX72icEBOqAznhHyMp5fkWWhHzXx2SYFksA42qzg5wZFPECeytNClfVq1',
      isOnline: false
    },
    unreadCount: 0,
    lastMessageTime: '昨天',
    lastMessageText: '谢谢你帮我找回耳机！太感谢了～',
    messages: [
      {
        id: 'msg-siyu-1',
        sender: 'them',
        text: '谢谢你帮我找回耳机！太感谢了～',
        timestamp: '昨天'
      }
    ]
  },
  {
    id: 'chat-jiahao',
    user: {
      name: '周嘉豪',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAO1l51JxyTElkLXhbBIPNIh4hfqvaccQSMbCmFUe17cNx1EUPPUlo5KQ3qswb7G4STjtk9Uc5V-H1dnJ8EjR14lA4-t6rxAowIAUDj8IIMq2LZK3-MreiM8N2Qb27HB_5Vju-GmDdVcQSgoCMgGq0SCQt3oPMQUfubOx4ObjrTAYV9NjlK53fO_cWDMt4xphwZfDTnVB5NXYOO-i7o7mQlMWlio9y6VcvynQ4ZG6zoVfhGdO3PN3mt6BVnr9NFUrrU5AMe-cLT947h',
      isOnline: false
    },
    unreadCount: 0,
    lastMessageTime: '昨天',
    lastMessageText: '好的，那下午4点在大礼堂门口见。',
    messages: [
      {
        id: 'msg-jiahao-1',
        sender: 'them',
        text: '好的，那下午4点在大礼堂门口见。',
        timestamp: '昨天'
      }
    ]
  },
  {
    id: 'chat-linyue',
    user: {
      name: '林悦',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4_dsI3hh0G4VrnHrel4LKx-1XljeTzoBKZ2O9hnJjUNk76NqDrj454-V9wBIGscuKnEjTAcE7KOm8iaCTuSwJv9PKcJl2nu0NqCCK9DTomovVL6nvkhh8LORAN9_Ko4i2-frgpI300KLZ-lgNl4OHB8PBxFsXNqVPRL3Gs9VmHUZEgIkAfgQtFQoT9j657xk5Icn6LHgXlcQMQJ6xrx9iFRMkmzUEOCXe_2XryPworsuLmSi0TY0pE6Htji2aGIRYERFEiGB7ITQp',
      isOnline: false
    },
    unreadCount: 0,
    lastMessageTime: '周一',
    lastMessageText: '你发的寻物启事我有看到类似的，在体育馆...',
    messages: [
      {
        id: 'msg-linyue-1',
        sender: 'them',
        text: '你发的寻物启事我有看到类似的，在体育馆...',
        timestamp: '周一'
      }
    ]
  }
];

export const INITIAL_LEADERBOARD: HonorUser[] = [
  {
    rank: 1,
    name: '林小鹿',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHuJAHPSuWxIXiKeQ7riqCxuBfr-Ua7Xx9lW_TV9H_p6m48NqK3vLL6TngUT05XYBRG3usmlTm1rGRKgtNszl-ijaEuRxpCUq7GhcB9Z0UAY3cAHXWbf1wIZFvUnx9iAH8NxY5sfJnoa0qpOzWFgVBFYIbzD3DIbeHZoUazQPg-ftEUyzmUf4aWFztTlIgigoBAmhegancrosQsVcreb8YlQQWW7YHJ_UXQ5ZaBYwzwvfOuDDrnF7L8x8AW7WtBKyNuBQn5bVPKIVu',
    returnCount: 42,
    points: 4250
  },
  {
    rank: 2,
    name: '张明泽',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3GaKq132CG-GP5XdlQ2_xxaL2mwOYjWRDA_OOgCWloyYJA9mzwlhYEj28aqTF-n6qfPtjpHifm56lw1FNznrt6ullJhzn3x7OIqSHcM49f0cQd9rNPjmcgQ4d2EpHNKTI4xaxkDSxtigg2Kc9Ej3MFafga8lUSq9URBPODud4-Q5J-XTnbYy_SxytyeftfcfttFtq-vck-eMHlmxWdNIvN8HLSwYKzr8oW4rlYwxS1SDRbPRju37IZ8BvwDN4W6lZMC899l1_2BT-',
    returnCount: 38,
    points: 3920
  },
  {
    rank: 3,
    name: '苏语彤',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzNeBQU9m6JrPpZmXNcJyU66siihSjNQuu9iVqET58r2MsdSlHhXYTjub1_GPNvE0xD42MfXxWeEETPODwyRqfzwIG3ADlLBbkEeR4YIwOM88tlS135oJl4ANLfgURoxd7t6Z7H-4rPWkr545LBdfHBpqdJoaLYNz_EWScDefDX8AeF_JqZ-VRztfdQfiqMGphxHk8fHQaWtvIdnWnjUJ9dYSphI5ySNYERkBcS9SOhKgNJeCjz45M16xTakYJACHSWoOg1G2nP7i2',
    returnCount: 35,
    points: 3680
  },
  {
    rank: 4,
    name: '陈子昂',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwoAXI7C87WC8Z7n8jQVQMoH-T4z3tgnR8wVAifUYvE57gNDNC3kf4FbM7Q16SmNfWbhXsJw402gEdJ_m4FVriwRtPuPaQQbAxNahmQvmL98e9ey7DB2iPBR5wXs67Jrle7crgXc7MCzMhg3tJIlaK-QS889Jw4YY9DkulbeKHyAXzM6IBSwT0mPrwV7hZjylXO4I49fS01kJALz3cjtAe78z_BNbocLzzYS7H7QY0sPfeH353vfUVMTcPnIgiFoCaikc-Zik2LP1w',
    returnCount: 29,
    points: 3100
  },
  {
    rank: 5,
    name: '何之洲',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy5oLk1mRK4CKAmeBRnRBiQ4ZwKOd7aPhymLeBYK1aDZ7usCXNZ6Y-YP5jOIoX74wg0N0cVUVIhdYNSHLWqBtbPayT7z1--G_rd8YmK6g1uTz-JHINc1vMF9oojE5yFuybFWmfG76Nnib5RD79Ags-t5vPdffVhvuSEo1hJA6WSRrlSdloyWnPDcThRhBIBy6p30pjTNXKGDZLhQG6hOBcGoA9HcqZSenc_SOgWC7jPJ9dj1bIcmmkGzul4cfMcsFnYBRb0UtgCY51',
    returnCount: 26,
    points: 2850
  },
  {
    rank: 6,
    name: '王若琳',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVtlqLYbxdPtuJLPUfM0BJzjWEemG7cHEVX7bUw1KdEMKsHo8lmAot9esVH8MkoyRE03njGpJWri17TcmvVWgqnU_avkxpQyUDiAw9-mwQm5k-tRu1x8r3gaHefsjPdFh1vHOdalkmaE_3E8NBtZ537PRbwMr2TFAkPJVOn4xYE9iHBEGwGJCdjk7hQz9NXT_ZxzFB-BSm0AyvroouV4or1fTtj0IYiunyfc6l-xNE0z7HgKdDCuy17RPjBKYNaJsF7JrxKt7x2l4N',
    returnCount: 21,
    points: 2400
  },
  {
    rank: 7,
    name: '李慕白',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCg7JngW2RHYA0sNVyTUjdBE7Giz4r69W43wy3JZUyoLYASNQQZCnxgWVp_6fqkaPxafqoeZc22qNwwmB-ztNQypJ3PR02P_bK7M92GqHN5Ada5AhD55Mi3UIGjyhL_nF-AC9D1PA_7fzVzrSJGOhUUbKV1fy_u376eR0PaBGn9jfLF5Lqi0ShlywmFHuzfeDJDoHWReQBZQPIUnvocLpl8ujQYkBkjDc4hh6U7b7NT5dWg5ouxbuNjiDTYMkCnV1xfPzTtNBpHYs16',
    returnCount: 18,
    points: 2150
  }
];

export const INITIAL_GRATITUDE_WALL: GratitudeLetter[] = [
  {
    id: 'grat-1',
    authorName: '小林同学',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBI0F0TwZ_K2k-jNln4mOokd80tt_zUO8Rvyfe_Ngzv1kJtbTQ5qrXQ0kFuCENvAYJuPo1SsN97np06TPH3fLuk2NbaV1nQ9Yfm1izNJcn3LyJsr93ZOShRe-qFnwWgcDT2Kw3IeXYLV6Qe12uwFBuawZiM1KpowIPyaTb69ZXV2nZgO1k1n23JQ5bwk2OoZJornxIf6XuGrjHRf9dJCbKcqKImM3psYTEUoWz7WuuDY85FEKzX5bTBJ_65zHE_102l33zvzFIfTOHC',
    time: '2小时前',
    content: '特别感谢在图书馆三楼拾到我平板电脑的那位学长！里面的笔记对我非常重要，真的非常感谢你的诚实与善良。祝你期末全过！✨',
    likes: 128,
    commentsCount: 12
  },
  {
    id: 'grat-2',
    authorName: '阿明',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAa6V-lrMINkyKHmP2DTIxFfZeQeyYPz6YB6SdEG36PXZH2ELZz9izGlll4eoLwu54ajTMLgsB3jaMg5hGKFgCloShbk2mxCIJgJQ9F15zKAoOLTp5W4NEDhAEt1NrmDec29lGMxt8aSjkZBhYJ1S2wLNfU4BloJncaUkwWsQEbjU3aaTK8C4QFjGVZfniJc4mpNgfcaDDmQ41Z7d_2qmXTCqAsQmuUqisRDKItlLR2vJCoBlnMdTICnQ_TpIr8D0mjDuIhF9lC3Ezm',
    time: '昨天 18:30',
    content: '钱包在食堂丢了，本以为找不回来了，结果被食堂阿姨捡到送到了保卫处。校园里处处有温暖，我也要把这份善良传递下去。❤️',
    likes: 56,
    commentsCount: 3
  }
];

export const INITIAL_FUN_STORIES: FunStory[] = [
  {
    id: 'story-1',
    type: 'large',
    title: '因为找耳机，意外救助了一只迷路的小柯基...',
    description: '点击查看全过程 📸',
    tag: '寻宠记',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAMM-raAC77BFqgIix-mQzh9xFI1BCG6Z1NPPDLYb6N5X_1w-xA-w5MP8LaVxmEPQJuaiyUOi6U4wJjYuCHSjSo60fxZ0_Y-1FZ3hokeLkJY_hm712l5BrimfR3IcPeg8sV4UJ4F0FaCiwpeQV6wwmzGvjTxK0y7ueTBj6fiO4JHsDMFNjZw4zWb4CbY0R3Cwg3hdZvIQxw7S_cz3HvngSKjGcmjSXjELFdz4qkTqy1gvp2ZZ6nKiDARgI2yEyVW4bmPh5MnW133bS',
    clickCount: 184
  },
  {
    id: 'story-2',
    type: 'psy',
    title: '这就是默契吗？',
    description: '和室友互相捡到了对方丢的校园卡，这概率...',
    clickCount: 42
  },
  {
    id: 'story-3',
    type: 'border-primary',
    title: '寻找消失的雨伞',
    description: '在全校垃圾桶找伞的一天，最后发现它在老师办公室。',
    clickCount: 79
  }
];

export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  await sleep(600);
  const mockData = {
    code: 200,
    msg: 'OK',
    data: {
      total: 6,
      list: [
        {
          id: 6,
          updated_at: '2025-12-23T06:19:48Z',
          created_at: '2025-12-23T06:19:48Z',
          username: 'jason.jin',
          nickname: '金亮',
          email: 'jason.jin@imotion.ai',
          avatar_url:
            'https://s3-imfile.feishucdn.com/static-resource/v1/v3_00i2_3c5c6aab-fe26-4fe2-bd98-be841579434g~?image_size=640x640\u0026cut_type=\u0026quality=\u0026format=image\u0026sticker_format=.webp',
          is_super: false,
          roles: [
            {
              id: 1000,
              updated_at: '2025-12-08T05:27:33Z',
              created_at: '2025-12-08T05:27:33Z',
              name: 'user',
              users: null,
              permissions: null,
            },
          ],
          permissions: null,
          state: 0,
          err_login_count: 0,
          err_login_at: 0,
        },
        {
          id: 5,
          updated_at: '2025-12-22T08:20:45Z',
          created_at: '2025-12-22T08:20:45Z',
          username: 'kuijun.sun',
          nickname: '孙奎军',
          email: 'kuijun.sun@imotion.ai',
          avatar_url:
            'https://s3-imfile.feishucdn.com/static-resource/v1/v3_00ri_fec7015b-e464-4f66-ba8b-6bbfb830e4dg~?image_size=640x640\u0026cut_type=\u0026quality=\u0026format=image\u0026sticker_format=.webp',
          is_super: false,
          roles: [
            {
              id: 1000,
              updated_at: '2025-12-08T05:27:33Z',
              created_at: '2025-12-08T05:27:33Z',
              name: 'user',
              users: null,
              permissions: null,
            },
          ],
          permissions: null,
          state: 0,
          err_login_count: 0,
          err_login_at: 0,
        },
        {
          id: 4,
          updated_at: '2025-12-22T06:40:11Z',
          created_at: '2025-12-22T06:40:11Z',
          username: 'james.zhang',
          nickname: '张耀词',
          email: 'james.zhang@imotion.ai',
          avatar_url:
            'https://s1-imfile.feishucdn.com/static-resource/v1/v3_00j8_c952c0a8-7152-4197-90ba-3a8b779315cg~?image_size=640x640\u0026cut_type=\u0026quality=\u0026format=image\u0026sticker_format=.webp',
          is_super: false,
          roles: [
            {
              id: 1000,
              updated_at: '2025-12-08T05:27:33Z',
              created_at: '2025-12-08T05:27:33Z',
              name: 'user',
              users: null,
              permissions: null,
            },
          ],
          permissions: null,
          state: 0,
          err_login_count: 0,
          err_login_at: 0,
        },
        {
          id: 3,
          updated_at: '2025-12-20T05:28:34Z',
          created_at: '2025-12-18T05:29:34Z',
          username: 'yao.fu',
          nickname: '付垚',
          email: 'yao.fu@imotion.ai',
          avatar_url:
            'https://s3-imfile.feishucdn.com/static-resource/v1/v3_00es_dfa73712-1cbd-4b35-b8e6-3443a43d5deg~?image_size=640x640\u0026cut_type=\u0026quality=\u0026format=image\u0026sticker_format=.webp',
          is_super: false,
          roles: [
            {
              id: 200,
              updated_at: '2025-12-08T05:27:33Z',
              created_at: '2025-12-08T05:27:33Z',
              name: 'sys_administrator',
              users: null,
              permissions: null,
            },
            {
              id: 1000,
              updated_at: '2025-12-08T05:27:33Z',
              created_at: '2025-12-08T05:27:33Z',
              name: 'user',
              users: null,
              permissions: null,
            },
          ],
          permissions: null,
          state: 0,
          err_login_count: 0,
          err_login_at: 0,
        },
        {
          id: 2,
          updated_at: '2025-12-23T05:00:46Z',
          created_at: '2025-12-18T03:40:22Z',
          username: 'ye.zhang',
          nickname: '张野',
          email: 'ye.zhang@imotion.ai',
          avatar_url:
            'https://s1-imfile.feishucdn.com/static-resource/v1/v3_00ia_f2d06e9c-7b68-462f-9272-72996d88446g~?image_size=640x640\u0026cut_type=\u0026quality=\u0026format=image\u0026sticker_format=.webp',
          is_super: false,
          roles: [
            {
              id: 1000,
              updated_at: '2025-12-08T05:27:33Z',
              created_at: '2025-12-08T05:27:33Z',
              name: 'user',
              users: null,
              permissions: null,
            },
          ],
          permissions: null,
          state: 0,
          err_login_count: 0,
          err_login_at: 0,
        },
        {
          id: 1,
          updated_at: '2025-12-23T04:49:40Z',
          created_at: '2025-12-08T05:27:33Z',
          username: 'admin',
          nickname: 'admin',
          email: 'xxx.imotion.ai',
          avatar_url: '',
          is_super: true,
          roles: [],
          permissions: null,
          state: 0,
          err_login_count: 0,
          err_login_at: 0,
        },
      ],
    },
  };
  return useResponseSuccess(mockData.data);
});

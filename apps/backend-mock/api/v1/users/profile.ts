export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  const data = {
    id: 2,
    updated_at: '2025-03-14T02:30:00Z',
    created_at: '2025-03-04T07:32:15Z',
    username: 'admin@imotion.ai',
    nickname: 'admin',
    email: 'admin@imotion.ai',
    avatar_url:
      'https://s3-imfile.feishucdn.com/static-resource/v1/v3_00ia_f2d06e9c-7b68-462f-9272-72996d88446g~?image_size=640x640\u0026cut_type=\u0026quality=\u0026format=image\u0026sticker_format=.webp',
    is_super: false,
    role_id: 0,
    role: null,
    roles: [
      { id: 1, name: 'user' },
      { id: 2, name: 'super_administrator' },
      { id: 3, name: 'system_administrator' },
    ],
    state: 0,
    err_login_count: 0,
    err_login_at: 0,
    permissions: {
      build_task: [
        'create',
        'create_by_template',
        'read',
        'update',
        'cancel',
        'read',
      ],
      build_task_group: ['read'],
      build_template: ['read', 'create', 'update'],
      build_template_group: ['read', 'create', 'update'],
      docker_image: ['read'],
      enum: ['read'],
      imobuilder: ['read'],
      user: ['read'],
      role: ['read', 'create', 'update'],
    },
  };
  return useResponseSuccess(data);
});

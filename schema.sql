-- Campus Curator (校园拾光) Supabase Database Schema & Seed Data Initialization

-- 1. Drop existing tables if they exist (Cascade deletes foreign key constraints)
DROP TABLE IF EXISTS gratitude_likes CASCADE;
DROP TABLE IF EXISTS gratitude_letters CASCADE;
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS chats CASCADE;
DROP TABLE IF EXISTS items CASCADE;
DROP TABLE IF EXISTS fun_stories CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 2. Create tables

-- Users Table
CREATE TABLE users (
    username text PRIMARY KEY,
    password text NOT NULL,
    display_name text NOT NULL,
    major text NOT NULL,
    avatar text NOT NULL,
    points integer DEFAULT 100,
    published_count integer DEFAULT 0,
    returned_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now()
);

-- Items (Lost & Found) Table
CREATE TABLE items (
    id text PRIMARY KEY,
    type text NOT NULL CHECK (type IN ('lost', 'found')),
    title text NOT NULL,
    time text NOT NULL,
    location text NOT NULL,
    description text NOT NULL,
    category text NOT NULL,
    image_urls text[] NOT NULL,
    contact_name text,
    contact_phone text,
    agree_display_contact boolean DEFAULT false,
    author_username text REFERENCES users(username) ON DELETE SET NULL,
    verified boolean DEFAULT true,
    points integer DEFAULT 20,
    created_at timestamp with time zone DEFAULT now()
);

-- Chats (Conversations) Table
CREATE TABLE chats (
    id text PRIMARY KEY,
    user1_username text REFERENCES users(username) ON DELETE CASCADE,
    user2_username text REFERENCES users(username) ON DELETE CASCADE,
    last_message_time text,
    last_message_text text,
    created_at timestamp with time zone DEFAULT now()
);

-- Messages Table
CREATE TABLE messages (
    id text PRIMARY KEY,
    chat_id text REFERENCES chats(id) ON DELETE CASCADE,
    sender_username text REFERENCES users(username) ON DELETE CASCADE,
    text text,
    image_url text,
    location_text text,
    location_image_url text,
    timestamp text NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);

-- Gratitude Letters Table
CREATE TABLE gratitude_letters (
    id text PRIMARY KEY,
    author_username text REFERENCES users(username) ON DELETE CASCADE,
    time text NOT NULL,
    content text NOT NULL,
    likes integer DEFAULT 0,
    comments_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now()
);

-- Gratitude Likes (Tracking which user liked which letter to support 'likedByMe')
CREATE TABLE gratitude_likes (
    letter_id text REFERENCES gratitude_letters(id) ON DELETE CASCADE,
    user_username text REFERENCES users(username) ON DELETE CASCADE,
    PRIMARY KEY (letter_id, user_username)
);

-- Fun Stories Table
CREATE TABLE fun_stories (
    id text PRIMARY KEY,
    type text NOT NULL CHECK (type IN ('large', 'psy', 'border-primary')),
    title text NOT NULL,
    description text NOT NULL,
    tag text,
    image_url text,
    click_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now()
);

-- 3. Insert Seed Data

-- Insert Seed Users
INSERT INTO users (username, password, display_name, major, avatar, points, published_count, returned_count) VALUES
('xiaoming', '123', '张小明', '数字媒体艺术 · 大三', 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_pighG3KG5b9GoPI-3Z3vpleeSRFNRFItgN94avCXu4iEwUsjliOZacxNckCjHVKG56OCMCN7yL8eSPj_8m4irM2rUMbS09QK3dj-g0ob_IYUl2fADoK8Wbh6AiTNK1kAfb2AqVRCNkjuqzjKP1JA1n0VXfNOWbUhF7mj-T5xrxttocB5tM3vu3j-K4XQ4l7-qt52j3cxujdEWCTrBNib97IKvl3ZiH5ZO7b1IhGxvS80-hB_tAsXM924tb-T4VDTfnBSaJJfwWWI', 1280, 12, 8),
('xiaolu', '123', '林小鹿', '软件工程 · 大二', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHuJAHPSuWxIXiKeQ7riqCxuBfr-Ua7Xx9lW_TV9H_p6m48NqK3vLL6TngUT05XYBRG3usmlTm1rGRKgtNszl-ijaEuRxpCUq7GhcB9Z0UAY3cAHXWbf1wIZFvUnx9iAH8NxY5sfJnoa0qpOzWFgVBFYIbzD3DIbeHZoUazQPg-ftEUyzmUf4aWFztTlIgigoBAmhegancrosQsVcreb8YlQQWW7YHJ_UXQ5ZaBYwzwvfOuDDrnF7L8x8AW7WtBKyNuBQn5bVPKIVu', 4250, 22, 15),
('zhang_tongxue', '123', '张同学 (计算机学院)', '计算机科学与技术', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDelvZON3MVcXn0AHbc03BefHaNSvtYHfpgd4gwJQRPY6Ut03X2FxvK_zScYyf8QdDiOuUriLsqT8w37cDQ_MSSvWn8p5Pahpj4mL5zYqJNzLYVMFwFx3ldfDx18L06N56LCmbBDkQTM7tktCkAyPN6JFQs88Xw3giSjI5uqriPEwYuKRrdvuPWFuoJRfNmseic1sA63EKLor0b6vX4EviTNQsh24LOv_CjuE5r0ecZkTYQEXsP8nd1Db7djLNcdUKmEwDYbNRe_VLD', 100, 1, 0),
('li_tongxue', '123', '李同学', '商学院 · 大四', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmq1Zq6pZADS6Z6baIwhNVZldOiWi5XIruSvz5o0rTW5zdxOjjBzS9oGj8bD1oaBr-u8JiMfumx0A9ucLhf4xWDSkITznKGjCcUG8cnQ8x1hsXQdYBCmpS9b6TcjeaN3RBuY4MoE1B8rNkhmhZByuAQaxMbKXyuAinub-8xhuTfjtPcnieOmurR7UPkUCNrfv2luOEucwOJTXc_0h5_1IWU9QuNeq087ZYRVqMYNHanqUeUcPBzsKQyLeJ2yLMkltXspwKUi77a5Zj', 150, 1, 1),
('lin_tongxue', '123', '林同学', '外国语学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBI0F0TwZ_K2k-jNln4mOokd80tt_zUO8Rvyfe_Ngzv1kJtbTQ5qrXQ0kFuCENvAYJuPo1SsN97np06TPH3fLuk2NbaV1nQ9Yfm1izNJcn3LyJsr93ZOShRe-qFnwWgcDT2Kw3IeXYLV6Qe12uwFBuawZiM1KpowIPyaTb69ZXV2nZgO1k1n23JQ5bwk2OoZJornxIf6XuGrjHRf9dJCbKcqKImM3psYTEUoWz7WuuDY85FEKzX5bTBJ_65zHE_102l33zvzFIfTOHC', 100, 1, 0),
('admin_xiaochen', '123', '管理员小陈', '后勤管理处', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA3_5khlvX-v9U_RUEunuQOPyhiZROpmcJZbXe2fjp1FoD6atUsxXpzt4dcd79lmMhYTbMpCDeTbTKmgCutXbNefh4ESF7DLIIPFWRPcSXFmY4uHBi_VJH9iAI80-k7YpkFqouw6r9m6WM6fGOzCc2AUCWWr4eKB4wh4yDEd3bhqrRsAxwYUI-NiKoPGLQA4DyNYhETDA9Vk1hgfl7oibhQ5rpfWReDAAp5AmOnIi5XEcRPCxIQWPF8XtBwtIRSF6NUxWcdOkG3OpT', 500, 5, 5),
('canteen_a_yi', '123', '食堂阿姨', '第三食堂', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA3_5khlvX-v9U_RUEunuQOPyhiZROpmcJZbXe2fjp1FoD6atUsxXpzt4dcd79lmMhYTbMpCDeTbTKmgCutXbNefh4ESF7DLIIPFWRPcSXFmY4uHBi_VJH9iAI80-k7YpkFqouw6r9m6WM6fGOzCc2AUCWWr4eKB4wh4yDEd3bhqrRsAxwYUI-NiKoPGLQA4DyNYhETDA9Vk1hgfl7oibhQ5rpfWReDAAp5AmOnIi5XEcRPCxIQWPF8XtBwtIRSF6NUxWcdOkG3OpT', 300, 3, 3),
('chen_tongxue', '123', '陈同学', '体育学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCogH81gqDK5gWU2PBPJG2J9A50R6Ek3Lb4mcNzP7EN5hAVpCMiFeAiBf0bnt5y1IobtMTL6SsFLj4q7TDLxcK-Owacho5tG2ag_NYdtvhbGoHFsDlRzgPB3v78erT8SnxSqlxlAam-sEVzEBjw_DM1zSqo8V5HWlSJYQFpJTOqTlEfuiSo3xkVq2N3dYW8oZCOYRvoacZx0MzGX5C6tMc027xBsJ0diD_ApucSFUUCDcyImMc2M5kWv8HBlRn1MVYXFhSYE45Mqolu', 100, 1, 0),
('li_muchen', '123', '李沐辰', '信息与工程学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB5ynIsbQBtg7jhfhIJ5RHLFhN7BwjrWzQX67VnEdrRqWDLBHnJZwTHji0PPNlC48VCt6JtKFQFlP1CiVmf_u8BMjzXFPQmIT0isB41IjkzUdkSVMmsjiU8zOXoLJMfdsww2Ve6HnbSdGrzIXRy0c0n6ALrurmJE2U5c8CqMetYT8DIqqA3mCOkgxS88LlqPHLqLIC3Uubd83f8hAlUU_DzOLv2tag8EV5wsib875V-m8tpICJUkM3RW_sUN5VbywY_-hd4DHvykh5', 200, 2, 2),
('wang_xiaoyi', '123', '王小艺', '美术学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAv4HJlEXx-J5PE-BeL6ZuA-gdnxjELCLcXFQstRXTGeq-vWJ4soGv3yI3BE-_nWQLB6iV251v-pXyK0V5saDINIcdAwRdnZ4EpJ_AP8hsAs-pKkYwS-nfp-bvB9pc4mYkScJbYuIKv_daKdZI-uFMrpfVuQKOPwQU0m8_gywqe8dT_rf7n5_i_VT9xbxyFER_-1gDgMOKe6cVdN9IMsLh3xSRuL76Bn6RlchmTMFV6Eiu5sEY6-9q0PauASslRrs_03nxmLrug0Pl', 150, 1, 1),
('zhang_xiaochen', '123', '张晓晨', '生命科学学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeRe-yqBv33BYz3OZht14krkaAsYlgawtIcawboOasrbd3h-rUgs39JrHczCXz6F367kJtui3bumeU4cw4ImMqyIX6eqdSEYKgiZpk-X32_4BzxUIN1YUIEaFa5ug5IJBHbcENwgNSpNWyfX1o8hKZotu9PIvsVIPB06lnAglicfhXW3V4vz1qOxAKmh-ynKv0pTB7NdPjeuJyxFlpUrGNz-qj7xDMqhqpKN_5u08RtxoCPv1bdli5MhVkC_wXrgfV5ykzXKredN2Y', 120, 1, 1),
('chen_siyu', '123', '陈思语', '法学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn0ge-yMEViHFAkdFcyYi7ZbxeYHxaniBzWTnRbTGBO_OrIplFPSkqLyHTuBo1zi6Yd8E4lGLx2_Y5ea3bhNSu-HQZnA5XZFvSV_Uy579c8gA1PVha_-rCQFCgCipfXWUEIWsO5C8qcASovKJEMV0SLxepl5lk3gmJsJBQFol48Sk3VWkRjhemY3YjI3HTSTD-V4kG4lb9y56Clc0xRo1RX72icEBOqAznhHyMp5fkWWhHzXx2SYFksA42qzg5wZFPECeytNClfVq1', 180, 2, 2),
('zhou_jiahao', '123', '周嘉豪', '建筑学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAO1l51JxyTElkLXhbBIPNIh4hfqvaccQSMbCmFUe17cNx1EUPPUlo5KQ3qswb7G4STjtk9Uc5V-H1dnJ8EjR14lA4-t6rxAowIAUDj8IIMq2LZK3-MreiM8N2Qb27HB_5Vju-GmDdVcQSgoCMgGq0SCQt3oPMQUfubOx4ObjrTAYV9NjlK53fO_cWDMt4xphwZfDTnVB5NXYOO-i7o7mQlMWlio9y6VcvynQ4ZG6zoVfhGdO3PN3mt6BVnr9NFUrrU5AMe-cLT947h', 210, 3, 2),
('lin_yue', '123', '林悦', '教育学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4_dsI3hh0G4VrnHrel4LKx-1XljeTzoBKZ2O9hnJjUNk76NqDrj454-V9wBIGscuKnEjTAcE7KOm8iaCTuSwJv9PKcJl2nu0NqCCK9DTomovVL6nvkhh8LORAN9_Ko4i2-frgpI300KLZ-lgNl4OHB8PBxFsXNqVPRL3Gs9VmHUZEgIkAfgQtFQoT9j657xk5Icn6LHgXlcQMQJ6xrx9iFRMkmzUEOCXe_2XryPworsuLmSi0TY0pE6Htji2aGIRYERFEiGB7ITQp', 160, 2, 1),
('zhangmingze', '123', '张明泽', '软件工程', 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3GaKq132CG-GP5XdlQ2_xxaL2mwOYjWRDA_OOgCWloyYJA9mzwlhYEj28aqTF-n6qfPtjpHifm56lw1FNznrt6ullJhzn3x7OIqSHcM49f0cQd9rNPjmcgQ4d2EpHNKTI4xaxkDSxtigg2Kc9Ej3MFafga8lUSq9URBPODud4-Q5J-XTnbYy_SxytyeftfcfttFtq-vck-eMHlmxWdNIvN8HLSwYKzr8oW4rlYwxS1SDRbPRju37IZ8BvwDN4W6lZMC899l1_2BT-', 3920, 38, 38),
('suyutong', '123', '苏语彤', '外国语学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzNeBQU9m6JrPpZmXNcJyU66siihSjNQuu9iVqET58r2MsdSlHhXYTjub1_GPNvE0xD42MfXxWeEETPODwyRqfzwIG3ADlLBbkEeR4YIwOM88tlS135oJl4ANLfgURoxd7t6Z7H-4rPWkr545LBdfHBpqdJoaLYNz_EWScDefDX8AeF_JqZ-VRztfdQfiqMGphxHk8fHQaWtvIdnWnjUJ9dYSphI5ySNYERkBcS9SOhKgNJeCjz45M16xTakYJACHSWoOg1G2nP7i2', 3680, 35, 35),
('chenziang', '123', '陈子昂', '机械工程学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwoAXI7C87WC8Z7n8jQVQMoH-T4z3tgnR8wVAifUYvE57gNDNC3kf4FbM7Q16SmNfWbhXsJw402gEdJ_m4FVriwRtPuPaQQbAxNahmQvmL98e9ey7DB2iPBR5wXs67Jrle7crgXc7MCzMhg3tJIlaK-QS889Jw4YY9DkulbeKHyAXzM6IBSwT0mPrwV7hZjylXO4I49fS01kJALz3cjtAe78z_BNbocLzzYS7H7QY0sPfeH353vfUVMTcPnIgiFoCaikc-Zik2LP1w', 3100, 29, 29),
('hezhizhou', '123', '何之洲', '物理学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy5oLk1mRK4CKAmeBRnRBiQ4ZwKOd7aPhymLeBYK1aDZ7usCXNZ6Y-YP5jOIoX74wg0N0cVUVIhdYNSHLWqBtbPayT7z1--G_rd8YmK6g1uTz-JHINc1vMF9oojE5yFuybFWmfG76Nnib5RD79Ags-t5vPdffVhvuSEo1hJA6WSRrlSdloyWnPDcThRhBIBy6p30pjTNXKGDZLhQG6hOBcGoA9HcqZSenc_SOgWC7jPJ9dj1bIcmmkGzul4cfMcsFnYBRb0UtgCY51', 2850, 26, 26),
('wangruolin', '123', '王若琳', '文学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVtlqLYbxdPtuJLPUfM0BJzjWEemG7cHEVX7bUw1KdEMKsHo8lmAot9esVH8MkoyRE03njGpJWri17TcmvVWgqnU_avkxpQyUDiAw9-mwQm5k-tRu1x8r3gaHefsjPdFh1vHOdalkmaE_3E8NBtZ537PRbwMr2TFAkPJVOn4xYE9iHBEGwGJCdjk7hQz9NXT_ZxzFB-BSm0AyvroouV4or1fTtj0IYiunyfc6l-xNE0z7HgKdDCuy17RPjBKYNaJsF7JrxKt7x2l4N', 2400, 21, 21),
('limubai', '123', '李慕白', '法学院', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCg7JngW2RHYA0sNVyTUjdBE7Giz4r69W43wy3JZUyoLYASNQQZCnxgWVp_6fqkaPxafqoeZc22qNwwmB-ztNQypJ3PR02P_bK7M92GqHN5Ada5AhD55Mi3UIGjyhL_nF-AC9D1PA_7fzVzrSJGOhUUbKV1fy_u376eR0PaBGn9jfLF5Lqi0ShlywmFHuzfeDJDoHWReQBZQPIUnvocLpl8ujQYkBkjDc4hh6U7b7NT5dWg5ouxbuNjiDTYMkCnV1xfPzTtNBpHYs16', 2150, 18, 18),
('shiquzhe', '123', '拾取者', '未知专业', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeRe-yqBv33BYz3OZht14krkaAsYlgawtIcawboOasrbd3h-rUgs39JrHczCXz6F367kJtui3bumeU4cw4ImMqyIX6eqdSEYKgiZpk-X32_4BzxUIN1YUIEaFa5ug5IJBHbcENwgNSpNWyfX1o8hKZotu9PIvsVIPB06lnAglicfhXW3V4vz1qOxAKmh-ynKv0pTB7NdPjeuJyxFlpUrGNz-qj7xDMqhqpKN_5u08RtxoCPv1bdli5MhVkC_wXrgfV5ykzXKredN2Y', 100, 0, 0);

-- Insert Seed Items (Lost/Found items)
INSERT INTO items (id, type, title, time, location, description, category, image_urls, contact_name, contact_phone, agree_display_contact, author_username, verified, points) VALUES
('item-macbook', 'lost', '银色 MacBook Air', '2小时前', '中心图书馆 · 三楼 A区', '在图书馆三楼 A区 靠窗座位遗失。电脑带有一个透明磨砂保护壳，背面贴有一张“Space X”的贴纸。内含重要的期末作业资料，非常着急，重金酬谢！', '电子产品', ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuCznBSznQXNOzd3D-rh-oEWIia4gVlAgNlQlK_4N9zfRhWcIYurB7cEB-9AUVLkZetTEYHibRcIVrIRG7fOhUrd8_TBk1udUwgvDL6sTod7lHPidAD-3m-QAAli0wzVsznamWq5p0WDqxzTRwOj1YrdRbYOousjvnqXBbKsBeldYyQ6oNVkeTIHOKWVCVZ_9ulE08ELYIzfrjdK7eQJR17yMncz2MOP0JbgN70r8zH1Sje79Gzj0TVnqxbVUtgLIYU7aMwp7dtQP6PE', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAecujfLcHffConCPc2HufpG2eCAOUAXRZgV22c3YY2MrF3qly8sQt8dsG5iClfFVyPvqX5Ukxj9epbBTmWKpUPdrtCz0bxuU19E-3THrpRzTw8oDPR4ZZYldcCaqHLp6u6PcioHkLDC4AZoBbXFjxhyIOWVx8yKzF7hltHhx67yIflhptoVk07TNuc3WugfPlkV4zE3Wsr8K1qeHW2E9y_H_pAxFsMfr0FRqGFViEu1kBKyjk9MvRPFOAa6UYWt41OYCEkVK48-719', 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1TnYJCrmrFWdMk2qRo6dJIpM8ObnaVVNqZoVs6HyJyDpKabmiECo0MRZNKE2hR_8PlKRwzcLS7w5t90V6K8-k6r2R-zZU7O1yhqgU2ygfjSConRP3TDc-kBXCtSyl5Lrha3KwzQpcKO9TmmvnAPLzqYJy4FsySlubrp_iQR5WrFPAPTyeHONOcyFzTnmQXAGplLx50LK9IVyMHEw2ox_cGy67gFKsc8e4gBZVLAy3xnea6mn072flZdusJ2U8A1LJOd7Izy196MXR'], '张同学', '138****0924', true, 'zhang_tongxue', true, 100),
('item-backpack', 'found', '蓝色双肩背包', '10分钟前', '学生中心二楼咖啡厅沙发区', '在学生中心二楼咖啡厅沙发区拾获。包内有笔记本电脑和几本教科书。请失主联系确认细节。', '办公用品', ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuCTTUv3tyTjf-uZVG4S-I_l4Zx7jyuFoLdiZat4TmZmZJosYUxc_RW8_gfNW_cMcSkrPbMTLQZ_4jhDvEnSQi6NtB5cmn92s7fgPUxURhsRaWVvBeNDL35veX5A8Wdgl45INb02MVtTwm-aGk_mZeLKY8nMDKTvMpBeuxbuC73dJX_QyvzdQ01neDxANAlsvqiARsSR30_oJ7k910En1QTFexF4bG6Vify0AHLnj3gzw5vIx6BUDhjfmAFMexPrjlexa6_BWRTOBSB2'], '李学长', '159****8243', true, 'li_tongxue', true, 20),
('item-iphone', 'lost', '白色 iPhone 14', '2小时前', '西区操场附近', '失主：林同学。可能遗失在西区操场附近，带有透明手机壳。', '电子产品', ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuABUfb-qoUJ4JDDw4zZu3GQc4F1gmuFWMIpcuakThtlKwo6ZeYzos9r4q5uoMHLx3O5XgEUPxAP4IiVOjrZNZO61FBOKUql1LFj3HVx_0zEN8F77YktvZpRpRSbfqfwowY_zgDiPvzu3xt6-JXKNEad1mLlHlbbSEiBTL5HV4th0KvEFtVN_hu86_nt0e-sr8pr36VmbknZLyLgEpWFWoTYmPk-ZUVARqGyKAxjTiGWXMUYqxhHU7kX2hpgdRJGl3-KHz5WBDFBGUzb'], '林同学', '177****5521', true, 'lin_tongxue', true, 20),
('item-watch', 'found', '银色简约腕表', '3小时前', '教学楼 A204', '在教学楼公共自习区桌上拾获一块银色简约机械表，样式素雅，功能正常。', '生活用品', ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuCykRYHu3bypmuxaimYR9xUbMOkTfVDGOCja3AgTRpSWO7A9_oNROvGSYww33wLTzVa16AtrAjeaCLPp4OB_yco9oVwo9OS7mNsQDqB1Jkq6nFfKhEOpa410PMm85xcWoaI6tN5hlQqaR9bYq8TqwX3AMAEhaKnc-3vp23clGk7dn5vGUchBh-YeLIQm2PB5tbinQBsoYlHYT9-Y1xp0jD50LJLnS8Zt-fy6Y5eJvKC_fEud5FFHNWSV3O0ja7by-nGOYedOwmRm-sv'], NULL, NULL, false, 'admin_xiaochen', true, 20),
('item-headphones', 'found', '黑色头戴式耳机', '4小时前', '三号食堂', '中午吃饭时，在食堂二楼靠窗卡座上拾获一个高品质黑色头戴式耳机。', '电子产品', ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuCevAP_-NKEJ1xveiWe5nukkSI1fdwKwZvbEuG6DHQccDM8V4dfjtL4R28Ld9qPXNkhFK-ao4as9iG8sfKGRdvx0vpg-355euePAL2fpq4e30qhlFQdgMjDsujBIpbugz9whyHA3kwV8dPRgcjUwkxox94xRXvAodVrXPaFfxqiAG_w_wBNf7I5IpQbJL8NhNIIb3M8c2JSyB21BVY7bC6ILxismEE3mmlu6rofc30aNESrRZoeQmIKcbL6lWPw10xWK_mR4QWMcgg6'], NULL, NULL, false, 'canteen_a_yi', true, 20),
('item-keychain', 'lost', '宿舍钥匙 (挂小熊)', '5小时前', '北区羽毛球场', '在羽毛球场运动时丢失一串钥匙，上面带有可爱的泰迪熊小挂件。内含极其重要的宿舍房门与柜子钥匙，求好心人归还！', '钥匙', ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuA-X97b85_Nn66Fa7jAWl1Lh1fXMtVspCD9vtoMBwNZdnF8P6d8gxXRNbR6lk-TZ9h9G1TTAPGfM1bBD2jldFBex2A-B0M4FreP7-tWdeebUuZyg6bpfhN78um0c8dA9J2qqtu-bWzKRMF6V0szJLKHkoltCBaxQ-kH7ObH2Ll0fYwwe71O58GDT_6MgxizO3ZvQtuR3IGXc-qquQWQylDOcgj_q9mlBtFQyE_69of38WAYcf_fPXDjBVonOXUVh49fcN_RJkVDKtA8'], '张同学', NULL, false, 'xiaoming', true, 20),
('item-beats', 'lost', '红色 Beats 耳机', '30分钟前', '草坪运动场', '跑步时不慎在运动场草坪上遗失红色Beats挂脖式蓝牙耳机，求捡到的同学联系！', '电子产品', ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuBBoR5XS7kLAeGpXJj9SNkH1_Z51pcbehHjJpUGjZ2eZdHWowqMXek8wE7OMqk6IyYyKHE5N1NFqIbBODZP4gQWxsQLcWpFTTFWLL-IroxsMrwUTOSQa4efBHu1iia5mtU8LGvcV8EAt4DxZ1Lzk-gjEEAc5tuhwxFOOgFHjKx9jEIVO5nEriIeIGzRyMcXckUu1wWWPYE9geY6eEEDPPPDHDRPNu72OMNH23rQkpy8YQ4BEKXEY7GutXS8P-phBKz8QUkAM0xl3A38'], NULL, NULL, false, 'chen_tongxue', true, 20);

-- Insert Seed Chats
INSERT INTO chats (id, user1_username, user2_username, last_message_time, last_message_text) VALUES
('chat-muchen', 'xiaoming', 'li_muchen', '14:20', '我捡到了你的钥匙，在图书馆二楼的休息区靠窗位置。'),
('chat-xiaoyi', 'xiaoming', 'wang_xiaoyi', '12:05', '同学，你刚才掉了一张学生卡在食堂三窗口附近。'),
('chat-xiaochen', 'xiaoming', 'zhang_xiaochen', '今天 14:20', '对，就是这把！太感谢了。我现在在靠近北门的咖啡馆。'),
('chat-siyu', 'xiaoming', 'chen_siyu', '昨天', '谢谢你帮我找回耳机！太感谢了～'),
('chat-jiahao', 'xiaoming', 'zhou_jiahao', '昨天', '好的，那下午4点在大礼堂门口见。'),
('chat-linyue', 'xiaoming', 'lin_yue', '周一', '你发的寻物启事我有看到类似的，在体育馆...');

-- Insert Seed Messages
INSERT INTO messages (id, chat_id, sender_username, text, image_url, location_text, location_image_url, timestamp) VALUES
('msg-muchen-1', 'chat-muchen', 'li_muchen', '你好！请问是你在寻找那把蓝色的钥匙吗？我在图书馆二楼的休息区靠窗位置捡到了一串钥匙带有一个小熊挂件。', NULL, NULL, NULL, '14:20'),
('msg-xiaoyi-1', 'chat-xiaoyi', 'wang_xiaoyi', '同学，你刚才掉了一张学生卡在食堂三窗口附近。', NULL, NULL, NULL, '12:05'),
('msg-xc-1', 'chat-xiaochen', 'zhang_xiaochen', '你好！请问是你在寻找那把蓝色的雨伞吗？我在图书馆二楼的休息区捡到了一把。', NULL, NULL, NULL, '14:15'),
('msg-xc-2', 'chat-xiaochen', 'xiaoming', '是的！我刚才在找。伞柄是不是有一个小熊的挂件？', NULL, NULL, NULL, '14:17'),
('msg-xc-3', 'chat-xiaochen', 'zhang_xiaochen', '你看，是这一把吗？我在C区座位发现的。', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjjVJDNBWsBpsIFXpM39vekOY4Cte_yUyBN6bcxYCITjqXp-TrPrKZJtFtryxPYvk0FM4Ud71uOr2eSQQGkJUJ60gXs0JZsTCYefhnh5m8g9fQ2e4_FUD2Ke0Au0XSIinjNCftPgQ859JLgBINWZcDpjvcqYDyrCejiFLS4kRCvVVA7qt_JvybAbSZESop1CArdoeAlFFx5muw9sgXt83f-pN9KgGpRvCnb2RdQ6XzSeTZ_5m0yNdS6-4gPUt9GpxHlzsKv4WnGScs', NULL, NULL, '14:19'),
('msg-xc-4', 'chat-xiaochen', 'xiaoming', '对，就是这把！太感谢了。我现在在靠近北门的咖啡馆，请问你方便在这里见面吗？', NULL, '北门·晨曦咖啡馆', 'https://lh3.googleusercontent.com/aida-public/AB6AXuArjeSlWsMz5NjtzmdEvApm4xf8T-vkDbcsglK5qctEUC5P66qwNp6KL5CmQlWGE6--rfyJHYIy83Es5IRAp4VeQmEDxelAHfYK13SMZP1Can3Nle7txGgRxhEeo7G03q2iQtC6fa0MEI54MuASuGonOlIqxCcp27f-ETuKCRtY7B54x9INiZmECjWsofdnKNH8BHOCA92wF4BRs_rVoLVLo0o8c34bs7O_l6GVv9Xfm4lCsuQAVNNDo73d5qJ5DbH91qUOCF7b1dGU', '14:20'),
('msg-siyu-1', 'chat-siyu', 'chen_siyu', '谢谢你帮我找回耳机！太感谢了～', NULL, NULL, NULL, '昨天'),
('msg-jiahao-1', 'chat-jiahao', 'zhou_jiahao', '好的，那下午4点在大礼堂门口见。', NULL, NULL, NULL, '昨天'),
('msg-linyue-1', 'chat-linyue', 'lin_yue', '你发的寻物启事我有看到类似的，在体育馆...', NULL, NULL, NULL, '周一');

-- Insert Seed Gratitude Letters
INSERT INTO gratitude_letters (id, author_username, time, content, likes, comments_count) VALUES
('grat-1', 'lin_tongxue', '2小时前', '特别感谢在图书馆三楼拾到我平板电脑的那位学长！里面的笔记对我非常重要，真的非常感谢你的诚实与善良。祝你期末全过！✨', 128, 12),
('grat-2', 'xiaoming', '昨天 18:30', '钱包在食堂丢了，本以为找不回来了，结果被食堂阿姨捡到送到了保卫处。校园里处处有温暖，我也要把这份善良传递下去。❤️', 56, 3);

-- Insert Seed Fun Stories
INSERT INTO fun_stories (id, type, title, description, tag, image_url, click_count) VALUES
('story-1', 'large', '因为找耳机，意外救助了一只迷路的小柯基...', '点击查看全过程 📸', '寻宠记', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAMM-raAC77BFqgIix-mQzh9xFI1BCG6Z1NPPDLYb6N5X_1w-xA-w5MP8LaVxmEPQJuaiyUOi6U4wJjYuCHSjSo60fxZ0_Y-1FZ3hokeLkJY_hm712l5BrimfR3IcPeg8sV4UJ4F0FaCiwpeQV6wwmzGvjTxK0y7ueTBj6fiO4JHsDMFNjZw4zWb4CbY0R3Cwg3hdZvIQxw7S_cz3HvngSKjGcmjSXjELFdz4qkTqy1gvp2ZZ6nKiDARgI2yEyVW4bmPh5MnW133bS', 184),
('story-2', 'psy', '这就是默契吗？', '和室友互相捡到了对方丢的校园卡，这概率...', NULL, NULL, 42),
('story-3', 'border-primary', '寻找消失的雨伞', '在全校垃圾桶找伞的一天，最后发现它在老师办公室。', NULL, NULL, 79);

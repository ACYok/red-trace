package com.example.hzyj.demos.web.Controller;

import com.example.hzyj.demos.web.Mapper.user_mapper;
import com.example.hzyj.demos.web.st.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

// 统一返回JSON格式，避免手动拼接字符串
@RestController
@RequestMapping("/api/user")
public class userController {

    @Autowired
    private user_mapper userMapper;

    // 本地存储根路径（从配置文件读取，便于部署）
    @Value("${avatar.upload.path:./uploads/avatar/}")
    private String LOCAL_UPLOAD_PATH;

    // 前端访问图片的相对路径前缀（无需完整域名，仅需 "/avatar/"）
    private static final String AVATAR_RELATIVE_PATH = "/avatar/";

    // ===================== 原有接口保持不变（仅修复updateAvatar的参数说明） =====================
    @PostMapping("/login")
    public User login(@RequestParam String phone, @RequestParam String password) {
        User user = userMapper.selectByPhone(phone);
        if (user != null && user.getPassword().equals(password)) {
            user.setLast_login_time(LocalDateTime.now());
            userMapper.updateLastLoginTime(user.getUser_id(), user.getLast_login_time());
            user.setPassword(null); // 隐藏密码，避免泄露
            return user;
        }
        return null;
    }

    @PostMapping("/register")
    public int register(@RequestBody User user) {
        User existingUser = userMapper.selectByPhone(user.getPhone());
        if (existingUser != null) {
            return -1; // -1：手机号已注册
        }
        user.setRegister_time(LocalDateTime.now());
        user.setUser_status(0);
        return userMapper.insertUser(user);
    }

    /**
     * 更新用户头像：接收前端传递的“相对路径”（如 /avatar/xxx.png）
     */
    @PutMapping("/avatar")
    public int updateAvatar(@RequestParam int user_id, @RequestParam String avatar_path) {
        return userMapper.updateAvatar(user_id, avatar_path);
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable("id") int user_id) {
        User user = userMapper.selectById(user_id);
        if (user != null) {
            user.setPassword(null);
        }
        return user;
    }

    @PutMapping("/update")
    public int updateUser(@RequestBody User user) {
        return userMapper.updateUser(user);
    }

    @PutMapping("/password")
    public int updatePassword(@RequestParam int user_id, @RequestParam String old_password, @RequestParam String new_password) {
        User user = userMapper.selectById(user_id);
        if (user == null || !user.getPassword().equals(old_password)) {
            return -1; // -1：原密码错误或用户不存在
        }
        return userMapper.updatePassword(user_id, new_password);
    }

    // ===================== 修复：头像上传接口 =====================
    @PostMapping("/uploadAvatarFile")
    public Map<String, Object> uploadAvatarFile(
            @RequestParam("avatarFile") MultipartFile avatarFile,
            @RequestParam("user_id") int userId) {

        // 统一返回结果集（避免手动拼接JSON）
        Map<String, Object> result = new HashMap<>();

        // 1. 校验文件是否为空
        if (avatarFile.isEmpty()) {
            result.put("code", 500);
            result.put("error", "上传的头像文件为空");
            return result;
        }

        // 2. 校验文件类型（仅允许图片格式）
        String originalFileName = avatarFile.getOriginalFilename();
        String fileSuffix = originalFileName.substring(originalFileName.lastIndexOf(".")).toLowerCase();
        if (!fileSuffix.matches("\\.(jpg|jpeg|png|gif)$")) {
            result.put("code", 500);
            result.put("error", "仅支持JPG、PNG、GIF格式的图片");
            return result;
        }

        // 3. 校验文件大小（限制10MB以内）
        long fileSize = avatarFile.getSize();
        if (fileSize > 10 * 1024 * 1024) { // 10MB = 10*1024*1024 Bytes
            result.put("code", 500);
            result.put("error", "图片大小不能超过10MB");
            return result;
        }

        // 4. 生成唯一文件名（避免重名覆盖）
        String uniqueFileName = UUID.randomUUID().toString() + fileSuffix;

        // 5. 确保存储目录存在（不存在则创建）
        File uploadDir = new File(LOCAL_UPLOAD_PATH);
        if (!uploadDir.exists()) {
            boolean isCreated = uploadDir.mkdirs(); // 递归创建目录
            if (!isCreated) {
                result.put("code", 500);
                result.put("error", "无法创建图片存储目录，请检查服务器权限");
                return result;
            }
        }

        try {
            // 6. 保存文件到本地磁盘
            File destFile = new File(uploadDir, uniqueFileName);
            avatarFile.transferTo(destFile);

            // 7. 生成“相对路径”（关键修复：不再包含完整域名，仅 /avatar/xxx.png）
            String avatarPath = AVATAR_RELATIVE_PATH + uniqueFileName;

            // 8. 返回成功结果（code=200，携带相对路径）
            result.put("code", 200);
            result.put("avatarPath", avatarPath);
            return result;

        } catch (IOException e) {
            e.printStackTrace(); // 生产环境建议用日志框架（如Logback）替代printStackTrace
            result.put("code", 500);
            result.put("error", "头像保存失败：" + e.getMessage().substring(0, 50)); // 截断异常信息，避免暴露敏感内容
            return result;
        }
    }
}
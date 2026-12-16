package com.example.hzyj.demos.web.st;


import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import java.time.LocalDateTime;

@Entity
public class User {
    // 用户ID（自增主键，与sdkm的sdkm_id风格一致）
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int user_id;

    // 登录手机号（与前端登录界面输入项对应）
    private String phone;

    // 加密存储的密码
    private String password;

    // 用户姓名
    private String user_name;

    // 头像路径（之前需求新增的字段，保持与sdkm的image_path命名风格一致）
    private String avatar_path;

    // 注册时间
    private LocalDateTime register_time;

    // 最后登录时间
    private LocalDateTime last_login_time;

    // 账号状态（0-正常，1-禁用，与业务状态管理适配）
    private int user_status;

    // -------------------------- 手动GET/SET方法（完全匹配sdkm风格）--------------------------
    public int getUser_id() {
        return user_id;
    }

    public void setUser_id(int user_id) {
        this.user_id = user_id;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getUser_name() {
        return user_name;
    }

    public void setUser_name(String user_name) {
        this.user_name = user_name;
    }

    public String getAvatar_path() {
        return avatar_path;
    }

    public void setAvatar_path(String avatar_path) {
        this.avatar_path = avatar_path;
    }

    public LocalDateTime getRegister_time() {
        return register_time;
    }

    public void setRegister_time(LocalDateTime register_time) {
        this.register_time = register_time;
    }

    public LocalDateTime getLast_login_time() {
        return last_login_time;
    }

    public void setLast_login_time(LocalDateTime last_login_time) {
        this.last_login_time = last_login_time;
    }

    public int getUser_status() {
        return user_status;
    }

    public void setUser_status(int user_status) {
        this.user_status = user_status;
    }
}
package com.example.hzyj.demos.web.Mapper;

import com.example.hzyj.demos.web.st.User;
import org.apache.ibatis.annotations.*;
import java.time.LocalDateTime;

@Mapper
public interface user_mapper {

    // 根据手机号查询用户（登录用）
    @Select("select * from user where phone = #{phone}")
    User selectByPhone(@Param("phone") String phone);

    // 根据ID查询用户
    @Select("select * from user where user_id = #{user_id}")
    User selectById(@Param("user_id") int user_id);

    // 新增用户（注册用）
    @Insert("insert into user (phone, password, user_name, avatar_path, register_time, last_login_time, user_status) " +
            "values(#{phone}, #{password}, #{user_name}, #{avatar_path}, #{register_time}, #{last_login_time}, #{user_status})")
    int insertUser(User user);

    // 更新最后登录时间
    @Update("update user set last_login_time = #{last_login_time} where user_id = #{user_id}")
    int updateLastLoginTime(@Param("user_id") int user_id, @Param("last_login_time") LocalDateTime last_login_time);

    // 更新用户头像
    @Update("update user set avatar_path = #{avatar_path} where user_id = #{user_id}")
    int updateAvatar(@Param("user_id") int user_id, @Param("avatar_path") String avatar_path);

    // 更新用户信息
    @Update("update user set user_name = #{user_name}, phone = #{phone}, avatar_path = #{avatar_path} " +
            "where user_id = #{user_id}")
    int updateUser(User user);

    // 更新密码
    @Update("update user set password = #{new_password} where user_id = #{user_id}")
    int updatePassword(@Param("user_id") int user_id, @Param("new_password") String new_password);
}

package com.example.hzyj.demos.web.Mapper;

import com.example.hzyj.demos.web.st.huati;
import com.example.hzyj.demos.web.st.huatiVO;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface huati_mapper {
    // 分页查询所有话题（关联用户信息）
    @Select("SELECT " +
            "    h.huati_id, " +
            "    h.user_id, " +
            "    h.image_url1, " +
            "    h.image_url2, " +
            "    h.image_url3, " +
            "    h.topic, " +
            "    h.click_number, " +
            "    h.hot_number, " +
            "    h.like_number, " +
            "    h.create_time, " +
            "    h.update_time, " +
            "    u.user_name, " +
            "    u.avatar_path " +
            "FROM " +
            "    huati h " +
            "LEFT JOIN " +
            "    user u ON h.user_id = u.user_id " +
            "ORDER BY h.create_time DESC " +
            "LIMIT #{pageSize} OFFSET #{offset}")
    List<huatiVO> searchAllByPage(
            @Param("pageSize") int pageSize,
            @Param("offset") int offset
    );

    // 根据用户ID分页查询话题
    @Select("select huati_id, user_id, image_url1, image_url2, image_url3, " +
            "topic, click_number, hot_number, like_number, create_time, update_time " +
            "from huati " +
            "where user_id = #{userId} " +
            "order by create_time desc " +
            "LIMIT #{pageSize} OFFSET #{offset}")
    List<huati> searchByUserIdByPage(
            @Param("userId") int userId,
            @Param("pageSize") int pageSize,
            @Param("offset") int offset
    );

    // 查询话题总条数
    @Select("SELECT COUNT(*) FROM huati")
    int countTotal();

    // 根据用户ID查询话题总条数
    @Select("SELECT COUNT(*) FROM huati WHERE user_id = #{userId}")
    int countByUserId(@Param("userId") int userId);

    @Select("SELECT \n" +
            "    h.huati_id, \n" +
            "    h.user_id, \n" +
            "    h.image_url1, \n" +
            "    h.image_url2, \n" +
            "    h.image_url3, \n" +
            "    h.topic, \n" +
            "    h.click_number, \n" +
            "    h.hot_number, \n" +
            "    h.like_number, \n" +
            "    h.create_time, \n" +
            "    h.update_time,\n" +
            "    u.user_name,\n" +
            "    u.avatar_path  \n" +
            "FROM \n" +
            "    huati h\n" +
            "LEFT JOIN \n" +
            "    user u ON h.user_id = u.user_id;")
    public List<huatiVO> searchAll();

    @Select("select huati_id, user_id, image_url1, image_url2, image_url3, " +
            "topic, click_number, hot_number, like_number, create_time, update_time " +
            "from huati where huati_id = #{huatiId}")
    public huati searchById(@Param("huatiId") int huatiId);

    @Select("select huati_id, user_id, image_url1, image_url2, image_url3, " +
            "topic, click_number, hot_number, like_number, create_time, update_time " +
            "from huati where user_id = #{userId} order by create_time desc")
    public List<huati> searchByUserId(@Param("userId") int userId);

    // 关键修复：添加@Options注解获取自增ID
    @Options(useGeneratedKeys = true, keyProperty = "huati_id", keyColumn = "huati_id")
    @Insert("insert into huati (user_id, image_url1, image_url2, image_url3, topic, " +
            "click_number, hot_number, like_number, create_time, update_time) " +
            "values(#{user_id}, #{image_url1}, #{image_url2}, #{image_url3}, #{topic}, " +
            "#{click_number}, #{hot_number}, #{like_number}, #{create_time}, #{update_time})")
    public int add(huati st);

    @Update("update huati set user_id = #{user_id}, image_url1 = #{image_url1}, " +
            "image_url2 = #{image_url2}, image_url3 = #{image_url3}, topic = #{topic}, " +
            "click_number = #{click_number}, hot_number = #{hot_number}, like_number = #{like_number}, " +
            "create_time = #{create_time}, update_time = #{update_time} where huati_id = #{huati_id}")
    public int update(huati st);

    @Delete("delete from huati where huati_id = #{huatiId}")
    public int delete(@Param("huatiId") int huatiId);

    @Update("update huati set click_number = click_number + 1 where huati_id = #{huatiId}")
    public int incrementClick(@Param("huatiId") int huatiId);

    @Update("update huati set hot_number = hot_number + 1 where huati_id = #{huatiId}")
    public int incrementHot(@Param("huatiId") int huatiId);

    @Update("update huati set like_number = like_number + 1 where huati_id = #{huatiId}")
    public int incrementLike(@Param("huatiId") int huatiId);
}

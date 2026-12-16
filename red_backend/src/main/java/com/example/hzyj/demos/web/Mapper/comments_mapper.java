package com.example.hzyj.demos.web.Mapper;

import com.example.hzyj.demos.web.st.comments;
import com.example.hzyj.demos.web.st.commentsVO;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface comments_mapper {
    // 查询所有评论
    @Select("SELECT \n" +
            "    comments.*, \n" +
            "    user.user_name, \n" +
            "    user.avatar_path\n" +
            "FROM \n" +
            "    comments\n" +
            "JOIN \n" +
            "    user ON comments.user_id = user.user_id;")
    List<commentsVO> findAll();

    // 根据ID查询单个评论
    @Select("select * from comments where comments_id = #{commentsId}")
    comments findById(@Param("commentsId") int commentsId);

    // 根据话题ID查询相关评论
    @Select("select * from comments where huati_id = #{huatiId}")
    List<comments> findByHuatiId(@Param("huatiId") int huatiId);

    // 根据用户ID查询相关评论
    @Select("select * from comments where user_id = #{userId}")
    List<comments> findByUserId(@Param("userId") String userId);

    // 新增评论，返回自增ID（已修复语法错误）
    @Insert("insert into comments (huati_id, comment, like_number, create_time, user_id, belong_id) " +
            "values(#{huati_id}, #{comment}, #{like_number}, #{create_time}, #{user_id}, #{belong_id})")
    @Options(useGeneratedKeys = true, keyProperty = "comments_id")
    int insert(comments comment);

    // 更新评论
    @Update("update comments set huati_id = #{huati_id}, comment = #{comment}, " +
            "like_number = #{like_number}, create_time = #{create_time}, user_id = #{user_id}, belong_id = #{belong_id} " +
            "where comments_id = #{comments_id}")
    int update(comments comment);

    // 删除评论
    @Delete("delete from comments where comments_id = #{commentsId}")
    int delete(@Param("commentsId") int commentsId);

    // 递增点赞次数
    @Update("update comments set like_number = like_number + 1 where comments_id = #{commentsId}")
    int incrementLike(@Param("commentsId") int commentsId);

    // 递减点赞次数
    @Update("update comments set like_number = like_number - 1 where comments_id = #{commentsId} and like_number > 0")
    int decrementLike(@Param("commentsId") int commentsId);
}

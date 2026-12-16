package com.example.hzyj.demos.web.Mapper;

import com.example.hzyj.demos.web.st.NoteVO;
import com.example.hzyj.demos.web.st.note;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface note_mapper {
    // 1. 查询所有笔记（新增查询 like_number 字段）
    @Select("select note_id, user_id, note, is_flower_given, is_toast_given, " +
            "is_salute_given, is_candle_given, create_time, belong, belong_id, like_number " +
            "from note")
    List<note> searchAll();

    // 2. 根据ID查询单个笔记（新增查询 like_number 字段）
    @Select("select note_id, user_id, note, is_flower_given, is_toast_given, " +
            "is_salute_given, is_candle_given, create_time, belong, belong_id, like_number " +
            "from note where note_id = #{noteId}")
    note searchById(@Param("noteId") int noteId);

    // 3. 根据belong和belong_id查询（NoteVO需同步添加like_number字段，否则无需修改）
    @Select("SELECT\n" +
            "    u.avatar_path,\n" +
            "    u.user_name,\n" +
            "    n.user_id,\n" +
            "    n.is_flower_given,\n" +
            "    n.note_id,\n" +
            "    n.note,\n" +
            "    n.like_number,\n" +
            "    n.is_toast_given,\n" +
            "    n.is_salute_given,\n" +
            "    n.is_candle_given,\n" +
            "    n.create_time,\n" +
            "    n.like_number  -- 新增：查询点赞数（需NoteVO类同步添加like_number属性）\n" +
            "FROM\n" +
            "    user u\n" +
            "JOIN\n" +
            "    note n ON u.user_id = n.user_id\n" +
            "WHERE\n" +
            "    belong = #{belongVal} \n" +
            "    AND belong_id = #{belongId};")
    List<NoteVO> searchByBelongAndId(
            @Param("belongVal") String belongVal,
            @Param("belongId") Integer belongId);

    // 4. 根据用户ID查询笔记（修复参数名：useId → userId，与实体类user_id对应）
    @Select("select note_id, user_id, note, is_flower_given, is_toast_given, " +
            "is_salute_given, is_candle_given, create_time, belong, belong_id, like_number " +
            "from note where user_id = #{userId}")
    List<note> searchByUserId(@Param("userId") int userId);

    // 5. 按时间范围查询笔记（新增查询 like_number 字段）
    @Select("select note_id, user_id, note, is_flower_given, is_toast_given, " +
            "is_salute_given, is_candle_given, create_time, belong, belong_id, like_number " +
            "from note where create_time between #{startTime} and #{endTime}")
    List<note> searchByTimeRange(@Param("startTime") String startTime, @Param("endTime") String endTime);

    // 6. 新增笔记（新增插入 like_number 字段，初始值设为0）
    @Insert("insert into note (user_id, note, is_flower_given, is_toast_given, " +
            "is_salute_given, is_candle_given, belong_id, belong, like_number) " +
            "values(#{user_id}, #{note}, #{isFlowerGiven}, #{isToastGiven}, " +
            "#{isSaluteGiven}, #{isCandleGiven}, #{belong_id}, #{belong}, 0)") // like_number初始0
    int add(note note);

    // 7. 更新笔记（新增同步更新 like_number 字段）
    @Update("update note set user_id = #{user_id}, note = #{note}, " +
            "is_flower_given = #{isFlowerGiven}, is_toast_given = #{isToastGiven}, " +
            "is_salute_given = #{isSaluteGiven}, is_candle_given = #{isCandleGiven}, " +
            "belong_id=#{belong_id}, like_number = #{like_number} " + // 新增更新点赞数
            "where note_id = #{note_id}")
    int update(note note);

    // 8. 删除笔记（无修改）
    @Delete("delete from note where note_id = #{noteId}")
    int delete(@Param("noteId") int noteId);

    // 9. 更新献花状态（无修改）
    @Update("update note set is_flower_given = #{isFlowerGiven} where note_id = #{noteId}")
    int updateFlowerStatus(@Param("noteId") int noteId, @Param("isFlowerGiven") boolean isFlowerGiven);

    // 10. 更新敬酒状态（无修改）
    @Update("update note set is_toast_given = #{isToastGiven} where note_id = #{noteId}")
    int updateToastStatus(@Param("noteId") int noteId, @Param("isToastGiven") boolean isToastGiven);

    // 11. 更新敬礼状态（无修改）
    @Update("update note set is_salute_given = #{isSaluteGiven} where note_id = #{noteId}")
    int updateSaluteStatus(@Param("noteId") int noteId, @Param("isSaluteGiven") boolean isSaluteGiven);

    // 12. 更新点烛状态（无修改）
    @Update("update note set is_candle_given = #{isCandleGiven} where note_id = #{noteId}")
    int updateCandleStatus(@Param("noteId") int noteId, @Param("isCandleGiven") boolean isCandleGiven);

    // ---------------------- 新增 like_number 专属操作 ----------------------
    /**
     * 点赞数自增（用户点击点赞时调用，每次+1）
     * @param noteId 笔记ID
     * @return 影响行数（1=成功，0=未找到笔记）
     */
    @Update("update note set like_number = like_number + 1 where note_id = #{noteId}")
    int incrementLikeNumber(@Param("noteId") int noteId);

    /**
     * 直接设置点赞数（适用于批量更新或重置点赞数场景）
     * @param noteId 笔记ID
     * @param likeNumber 目标点赞数
     * @return 影响行数
     */
    @Update("update note set like_number = #{likeNumber} where note_id = #{noteId}")
    int setLikeNumber(@Param("noteId") int noteId, @Param("likeNumber") int likeNumber);
}
package com.example.hzyj.demos.web.Controller;

import com.example.hzyj.demos.web.Mapper.note_mapper;
import com.example.hzyj.demos.web.st.NoteVO;
import com.example.hzyj.demos.web.st.note;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/note")
public class note_controller {

    @Autowired
    private note_mapper noteMapper;

    // 1. 查询所有笔记（已包含 like_number 字段，无修改）
    @GetMapping("/all")
    public List<note> getAllNote() {
        return noteMapper.searchAll();
    }

    // 2. 根据 ID 查询单个笔记（已包含 like_number 字段，无修改）
    @GetMapping("/{id}")
    public note getNoteById(@PathVariable("id") int id) {
        return noteMapper.searchById(id);
    }

    // 3. 根据用户 ID 查询笔记（修复参数名：useId → userId，与 Mapper 层一致）
    @GetMapping("/user/{userId}")
    public List<note> getNoteByUserId(@PathVariable("userId") int userId) {
        return noteMapper.searchByUserId(userId);
    }

    // 4. 根据 belong 和 belong_id 查询笔记（已包含 like_number，需 NoteVO 同步新增字段）
    @GetMapping("/belong/{belongVal}/id/{belongId}")
    public List<NoteVO> getNoteByBelongAndId(
            @PathVariable("belongVal") String belongVal,
            @PathVariable("belongId") Integer belongId) {
        try {
            return noteMapper.searchByBelongAndId(belongVal, belongId);
        } catch (Exception e) {
            e.printStackTrace();
            return Collections.emptyList();
        }
    }

    // 5. 根据时间范围查询笔记（已包含 like_number 字段，无修改）
    @GetMapping("/timeRange")
    public List<note> getNotesByTimeRange(
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") String startTime,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") String endTime) {
        return noteMapper.searchByTimeRange(startTime, endTime);
    }

    // 6. 新增笔记（like_number 初始为 0，由 Mapper 层 SQL 自动设置，无修改）
    @PostMapping("/add")
    public int addNote(@RequestBody note note) {
        return noteMapper.add(note);
    }

    // 7. 更新笔记（支持同步更新 like_number，无修改）
    @PutMapping("/update")
    public int updateNote(@RequestBody note note) {
        return noteMapper.update(note);
    }

    // 8. 删除笔记（无修改）
    @DeleteMapping("/{id}")
    public int deleteNote(@PathVariable("id") int id) {
        return noteMapper.delete(id);
    }

    // 9. 更新献花状态（无修改）
    @PutMapping("/updateFlower/{noteId}/{isFlowerGiven}")
    public int updateFlowerStatus(@PathVariable("noteId") int noteId,
                                  @PathVariable("isFlowerGiven") boolean isFlowerGiven) {
        return noteMapper.updateFlowerStatus(noteId, isFlowerGiven);
    }

    // 10. 更新敬酒状态（无修改）
    @PutMapping("/updateToast/{noteId}/{isToastGiven}")
    public int updateToastStatus(@PathVariable("noteId") int noteId,
                                 @PathVariable("isToastGiven") boolean isToastGiven) {
        return noteMapper.updateToastStatus(noteId, isToastGiven);
    }

    // 11. 更新敬礼状态（无修改）
    @PutMapping("/updateSalute/{noteId}/{isSaluteGiven}")
    public int updateSaluteStatus(@PathVariable("noteId") int noteId,
                                  @PathVariable("isSaluteGiven") boolean isSaluteGiven) {
        return noteMapper.updateSaluteStatus(noteId, isSaluteGiven);
    }

    // 12. 更新点烛状态（无修改）
    @PutMapping("/updateCandle/{noteId}/{isCandleGiven}")
    public int updateCandleStatus(@PathVariable("noteId") int noteId,
                                  @PathVariable("isCandleGiven") boolean isCandleGiven) {
        return noteMapper.updateCandleStatus(noteId, isCandleGiven);
    }

    // ---------------------- 新增 like_number（点赞数）相关接口 ----------------------
    /**
     * 点赞数自增（用户点击“点赞”时调用，每次+1）
     * @param noteId 笔记ID
     * @return 影响行数（1=成功，0=未找到笔记）
     */
    @PutMapping("/like/increment/{noteId}")
    public int incrementLikeNumber(@PathVariable("noteId") int noteId) {
        return noteMapper.incrementLikeNumber(noteId);
    }

    /**
     * 直接设置点赞数（适用于后台调整、批量更新等场景）
     * @param noteId 笔记ID
     * @param likeNumber 目标点赞数
     * @return 影响行数
     */
    @PutMapping("/like/set/{noteId}/{likeNumber}")
    public int setLikeNumber(
            @PathVariable("noteId") int noteId,
            @PathVariable("likeNumber") int likeNumber) {
        // 可选：添加参数校验（避免点赞数为负数）
        if (likeNumber < 0) {
            throw new IllegalArgumentException("点赞数不能为负数");
        }
        return noteMapper.setLikeNumber(noteId, likeNumber);
    }
}
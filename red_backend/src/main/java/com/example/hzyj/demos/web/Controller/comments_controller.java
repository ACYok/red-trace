package com.example.hzyj.demos.web.Controller;

import com.example.hzyj.demos.web.Mapper.comments_mapper;
import com.example.hzyj.demos.web.st.comments;
import com.example.hzyj.demos.web.st.commentsVO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/comments")
public class comments_controller {

    @Autowired
    private comments_mapper commentsMapper;

    // 查询所有评论
    @GetMapping("/all")
    public List<commentsVO> findAll() {
        return commentsMapper.findAll();
    }

    // 根据ID查询单个评论
    @GetMapping("/{id}")
    public comments findById(@PathVariable("id") int commentsId) {
        return commentsMapper.findById(commentsId);
    }

    // 根据话题ID查询相关评论
    @GetMapping("/huati/{huatiId}")
    public List<comments> findByHuatiId(@PathVariable("huatiId") int huatiId) {
        return commentsMapper.findByHuatiId(huatiId);
    }

    // 根据用户ID查询相关评论
    @GetMapping("/user/{userId}")
    public List<comments> findByUserId(@PathVariable("userId") String userId) {
        return commentsMapper.findByUserId(userId);
    }

    // 新增评论
    @PostMapping
    public int insert(@RequestBody comments comment) {
        return commentsMapper.insert(comment);
    }

    // 更新评论
    @PutMapping
    public int update(@RequestBody comments comment) {
        return commentsMapper.update(comment);
    }

    // 根据ID删除评论
    @DeleteMapping("/{id}")
    public int delete(@PathVariable("id") int commentsId) {
        return commentsMapper.delete(commentsId);
    }

    // 递增点赞次数
    @PutMapping("/like/{id}")
    public int incrementLike(@PathVariable("id") int commentsId) {
        return commentsMapper.incrementLike(commentsId);
    }

    // 递减点赞次数
    @PutMapping("/unlike/{id}")
    public int decrementLike(@PathVariable("id") int commentsId) {
        return commentsMapper.decrementLike(commentsId);
    }
}

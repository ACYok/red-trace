package com.example.hzyj.demos.web.st;

import java.time.LocalDateTime;

public class comments {
    private int comments_id;
    private int huati_id;
    private String comment;
    private int like_number;
    private LocalDateTime create_time;
    private String user_id;
    private int belong_id;

    public int getHuati_id() {
        return huati_id;
    }

    public void setHuati_id(int huati_id) {
        this.huati_id = huati_id;
    }

    public void setBelong_id(int belong_id) {
        this.belong_id = belong_id;
    }

    public int getBelong_id() {
        return belong_id;
    }

    public void setCreate_time(LocalDateTime create_time) {
        this.create_time = create_time;
    }

    public void setUser_id(String user_id) {
        this.user_id = user_id;
    }

    public String getUser_id() {
        return user_id;
    }

    public LocalDateTime getCreate_time() {
        return create_time;
    }

    public int getLike_number() {
        return like_number;
    }

    public void setLike_number(int like_number) {
        this.like_number = like_number;
    }

    public int getComments_id() {
        return comments_id;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public void setComments_id(int comments_id) {
        this.comments_id = comments_id;
    }
}

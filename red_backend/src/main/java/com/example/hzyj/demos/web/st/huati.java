package com.example.hzyj.demos.web.st;

import java.time.LocalDateTime;

public class huati {
    private int huati_id;
    private int user_id;
    private String image_url1;
    private String image_url2;
    private String image_url3;
    private String topic;
    private int click_number;
    private int hot_number;
    private int like_number;
    private LocalDateTime create_time;
    private LocalDateTime update_time;

    public void setUser_id(int user_id) {
        this.user_id = user_id;
    }

    public void setLike_number(int like_number) {
        this.like_number = like_number;
    }

    public int getLike_number() {
        return like_number;
    }

    public int getClick_number() {
        return click_number;
    }

    public String getImage_url1() {
        return image_url1;
    }

    public String getImage_url2() {
        return image_url2;
    }

    public String getImage_url3() {
        return image_url3;
    }

    public void setImage_url2(String image_url2) {
        this.image_url2 = image_url2;
    }

    public void setImage_url1(String image_url1) {
        this.image_url1 = image_url1;
    }

    public void setImage_url3(String image_url3) {
        this.image_url3 = image_url3;
    }

    public int getHuati_id() {
        return huati_id;
    }

    public int getHot_number() {
        return hot_number;
    }

    public int getUser_id() {
        return user_id;
    }

    public LocalDateTime getCreate_time() {
        return create_time;
    }

    public LocalDateTime getUpdate_time() {
        return update_time;
    }


    public String getTopic() {
        return topic;
    }

    public void setClick_number(int click_number) {
        this.click_number = click_number;
    }

    public void setCreate_time(LocalDateTime create_time) {
        this.create_time = create_time;
    }

    public void setHuati_id(int huati_id) {
        this.huati_id = huati_id;
    }

    public void setHot_number(int hot_number) {
        this.hot_number = hot_number;
    }


    public void setTopic(String topic) {
        this.topic = topic;
    }

    public void setUpdate_time(LocalDateTime update_time) {
        this.update_time = update_time;
    }
}

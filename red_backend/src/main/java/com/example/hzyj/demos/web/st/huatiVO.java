package com.example.hzyj.demos.web.st;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class huatiVO {
    private int huati_id;
    private int user_id;
    private String avatar_path;
    private  String image_url1;
    private  String image_url2;
    private  String image_url3;
    private String user_name;
    private String topic;
    private int click_number;
    private int hot_number;
    private int like_number;
    private LocalDateTime create_time;
    private LocalDateTime update_time;

}
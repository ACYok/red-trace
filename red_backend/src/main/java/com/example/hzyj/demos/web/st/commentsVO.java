package com.example.hzyj.demos.web.st;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class commentsVO {
    private int comments_id;
    private int huati_id;
    private String comment;
    private int like_number;
    private LocalDateTime create_time;
    private String user_id;
    private String avatar_path;
    private String user_name;
    private int belong_id;

}
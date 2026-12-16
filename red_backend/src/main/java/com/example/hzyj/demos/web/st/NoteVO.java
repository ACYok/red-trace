
package com.example.hzyj.demos.web.st;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class NoteVO {
    private String avatar_path;
    private Long user_id;
    private Boolean is_flower_given;
    private Boolean is_toast_given;
    private Boolean is_salute_given;
    private Boolean is_candle_given;
    private LocalDateTime create_time;
    private String user_name;
    private Long note_id;
    private String note;
    private int like_number;
}
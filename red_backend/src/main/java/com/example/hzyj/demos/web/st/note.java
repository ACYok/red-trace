package com.example.hzyj.demos.web.st;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import java.util.Date;

@Entity
public class note {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int note_id;
    private int user_id;  // 属性名是 user_id
    private String note;
    private boolean isFlowerGiven;
    private boolean isToastGiven;
    private boolean isSaluteGiven;
    private boolean isCandleGiven;
    private Date createTime;
    private String belong;
    private int belong_id;
    private int like_number;

    // 其他方法保持不变...

    // 修复：将 getUse_id() 改为 getUser_id()
    public int getUser_id() {  // 正确的 Getter 方法名
        return user_id;
    }

    public int getLike_number() {
        return like_number;
    }

    public void setLike_number(int like_number) {
        this.like_number = like_number;
    }

    // 修复：将 setUse_id() 改为 setUser_id()
    public void setUser_id(int user_id) {  // 正确的 Setter 方法名
        this.user_id = user_id;
    }

    // 其他方法...
    public int getBelong_id() {
        return belong_id;
    }

    public void setBelong_id(int belong_id) {
        this.belong_id = belong_id;
    }

    public void setNote(String note) {
        this.note = note;
    }

    public String getBelong() {
        return belong;
    }

    public void setBelong(String belong) {
        this.belong = belong;
    }

    public String getNote() {
        return note;
    }

    public boolean isCandleGiven() {
        return isCandleGiven;
    }

    public boolean isFlowerGiven() {
        return isFlowerGiven;
    }

    public int getNote_id() {
        return note_id;
    }

    public boolean isSaluteGiven() {
        return isSaluteGiven;
    }

    public boolean isToastGiven() {
        return isToastGiven;
    }

    public void setCandleGiven(boolean candleGiven) {
        isCandleGiven = candleGiven;
    }

    public void setNote_id(int note_id) {
        this.note_id = note_id;
    }

    public void setFlowerGiven(boolean flowerGiven) {
        isFlowerGiven = flowerGiven;
    }

    public void setSaluteGiven(boolean saluteGiven) {
        isSaluteGiven = saluteGiven;
    }

    public void setToastGiven(boolean toastGiven) {
        isToastGiven = toastGiven;
    }

    public Date getCreateTime() {
        return createTime;
    }

    public void setCreateTime(Date createTime) {
        this.createTime = createTime;
    }
}

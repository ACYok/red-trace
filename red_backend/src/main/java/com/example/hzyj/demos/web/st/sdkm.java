package com.example.hzyj.demos.web.st;

import org.springframework.web.bind.annotation.RestController;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
public class sdkm {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int sdkm_id;
    private String sdkm_name;
    private LocalDate birthday;
    private LocalDate dathday;
    private String majorevents;
    private String events;
    private String image_path;
    private int salute_number;
    private int donate_number;
    private int like_number;
    private String province;
    // 新增经度属性，对应数据库的DECIMAL类型
    private BigDecimal longitude;
    // 新增纬度属性，对应数据库的DECIMAL类型
    private BigDecimal latitude;

    // 原有getter和setter方法保持不变
    public void setSalute_number(int salute_number) {
        this.salute_number = salute_number;
    }

    public void setLike_number(int like_number) {
        this.like_number = like_number;
    }

    public void setImage_path(String image_path) {
        this.image_path = image_path;
    }

    public void setDonate_number(int donate_number) {
        this.donate_number = donate_number;
    }

    public String getImage_path() {
        return image_path;
    }

    public int getSalute_number() {
        return salute_number;
    }

    public int getLike_number() {
        return like_number;
    }

    public int getDonate_number() {
        return donate_number;
    }

    public int getSdkm_id() {
        return sdkm_id;
    }

    public String getEvents() {
        return events;
    }

    public String getMajorevents() {
        return majorevents;
    }

    public String getSdkm_name() {
        return sdkm_name;
    }

    public void setDathday(LocalDate dathday) {
        this.dathday = dathday;
    }

    public void setBirthday(LocalDate birthday) {
        this.birthday = birthday;
    }

    public LocalDate getBirthday() {
        return birthday;
    }

    public LocalDate getDathday() {
        return dathday;
    }

    public void setEvents(String events) {
        this.events = events;
    }

    public void setMajorevents(String majorevents) {
        this.majorevents = majorevents;
    }

    public void setSdkm_id(int sdkm_id) {
        this.sdkm_id = sdkm_id;
    }

    public void setSdkm_name(String sdkm_name) {
        this.sdkm_name = sdkm_name;
    }

    public String getProvince() {
        return province;
    }

    public void setProvince(String province) {
        this.province = province;
    }

    // 新增经纬度的getter和setter方法
    public BigDecimal getLongitude() {
        return longitude;
    }

    public void setLongitude(BigDecimal longitude) {
        this.longitude = longitude;
    }

    public BigDecimal getLatitude() {
        return latitude;
    }

    public void setLatitude(BigDecimal latitude) {
        this.latitude = latitude;
    }
}

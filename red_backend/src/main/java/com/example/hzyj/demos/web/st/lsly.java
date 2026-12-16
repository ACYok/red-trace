package com.example.hzyj.demos.web.st;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import java.math.BigDecimal;

@Entity
public class lsly {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int lsly_id;
    private String address;
    private String area;
    private String lsly_name;
    private String profile;
    private String image_path;
    private int salute_number;
    private int donate_number;
    private int like_number;

    // 新增经度属性（对应数据库DECIMAL类型）
    private BigDecimal longitude;
    // 新增纬度属性（对应数据库DECIMAL类型）
    private BigDecimal latitude;


    public int getLsly_id() {
        return lsly_id;
    }

    public int getDonate_number() {
        return donate_number;
    }

    public int getLike_number() {
        return like_number;
    }

    public int getSalute_number() {
        return salute_number;
    }

    public String getAddress() {
        return address;
    }

    public String getImage_path() {
        return image_path;
    }

    public String getLsly_name() {
        return lsly_name;
    }

    public String getArea() {
        return area;
    }

    public String getProfile() {
        return profile;
    }

    public void setProfile(String profile) {
        this.profile = profile;
    }

    public void setArea(String area) {
        this.area = area;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public void setDonate_number(int donate_number) {
        this.donate_number = donate_number;
    }

    public void setImage_path(String image_path) {
        this.image_path = image_path;
    }

    public void setLsly_id(int lsly_id) {
        this.lsly_id = lsly_id;
    }

    public void setLike_number(int like_number) {
        this.like_number = like_number;
    }

    public void setLsly_name(String lsly_name) {
        this.lsly_name = lsly_name;
    }

    public void setSalute_number(int salute_number) {
        this.salute_number = salute_number;
    }

    // 经纬度属性的getter和setter方法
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

package com.example.hzyj.demos.web.st;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import java.time.LocalDate;

@Entity
public class lsml {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int lsml_id;
    private String province;
    private String lsml_name;
    private String profit;
    private LocalDate birthday;
    private LocalDate dathday;
    private String image_path;
    private int salute_number;
    private int flowers_number;
    private int toast_number;
    private int candle_number;
    private String dathplace;

    public void setProvince(String province) {
        this.province = province;
    }

    public String getImage_path() {
        return image_path;
    }

    public String getDathplace() {
        return dathplace;
    }

    public void setDathplace(String dathplace) {
        this.dathplace = dathplace;
    }

    public void setImage_path(String image_path) {
        this.image_path = image_path;
    }

    public String getProvince() {
        return province;
    }

    public int getSalute_number() {
        return salute_number;
    }

    public void setSalute_number(int salute_number) {
        this.salute_number = salute_number;
    }

    public int getLsml_id() {
        return lsml_id;
    }

    public int getCandle_number() {
        return candle_number;
    }

    public int getFlowers_number() {
        return flowers_number;
    }

    public int getToast_number() {
        return toast_number;
    }

    public LocalDate getDathday() {
        return dathday;
    }

    public LocalDate getBirthday() {
        return birthday;
    }

    public void setBirthday(LocalDate birthday) {
        this.birthday = birthday;
    }

    public void setDathday(LocalDate dathday) {
        this.dathday = dathday;
    }

    public String getLsml_name() {
        return lsml_name;
    }

    public String getProfit() {
        return profit;
    }

    public void setCandle_number(int candle_number) {
        this.candle_number = candle_number;
    }

    public void setFlowers_number(int flowers_number) {
        this.flowers_number = flowers_number;
    }

    public void setLsml_id(int lsml_id) {
        this.lsml_id = lsml_id;
    }



    public void setLsml_name(String lsml_name) {
        this.lsml_name = lsml_name;
    }

    public void setProfit(String profit) {
        this.profit = profit;
    }

    public void setToast_number(int toast_number) {
        this.toast_number = toast_number;
    }
}

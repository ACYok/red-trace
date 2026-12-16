package com.example.hzyj.demos.web.st;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class sdkmVO {
    private int sdkm_id;
    // 新增经度属性，对应数据库的DECIMAL类型
    private BigDecimal longitude;
    // 新增纬度属性，对应数据库的DECIMAL类型
    private BigDecimal latitude;
    private String sdkm_name;

}
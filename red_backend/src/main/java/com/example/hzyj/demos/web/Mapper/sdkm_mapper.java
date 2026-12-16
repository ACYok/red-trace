package com.example.hzyj.demos.web.Mapper;

import com.example.hzyj.demos.web.st.sdkm;
import com.example.hzyj.demos.web.st.sdkmVO;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface sdkm_mapper {
    // 查询所有（自动包含新增的经纬度字段）
    @Select("select * from sdkm")
    public List<sdkm> searchAll();

    // 根据ID查询单个（自动包含新增的经纬度字段）
    @Select("select * from sdkm where sdkm_id = #{sdkmId}")
    public sdkm searchById(@Param("sdkmId") int sdkmId);

    // 新增（添加经纬度字段）
    @Insert("insert into sdkm (sdkm_name, birthday, dathday, majorevents, events, image_path, " +
            "salute_number, donate_number, like_number, province, longitude, latitude) " +
            "values(#{sdkm_name}, #{birthday}, #{dathday}, #{majorevents}, #{events}, #{image_path}, " +
            "#{salute_number}, #{donate_number}, #{like_number}, #{province}, #{longitude}, #{latitude})")
    public int add(sdkm st);

    // 更新（添加经纬度字段）
    @Update("update sdkm set sdkm_name = #{sdkm_name}, birthday = #{birthday}, dathday = #{dathday}, " +
            "majorevents = #{majorevents}, events = #{events}, image_path = #{image_path}, " +
            "salute_number = #{salute_number}, donate_number = #{donate_number}, " +
            "like_number = #{like_number}, province = #{province}, " +
            "longitude = #{longitude}, latitude = #{latitude} where sdkm_id = #{sdkm_id}")
    public int update(sdkm st);

    // 删除（不受新字段影响）
    @Delete("delete from sdkm where sdkm_id = #{sdkmId}")
    public int delete(@Param("sdkmId") int sdkmId);

    // 递增致敬次数（不受新字段影响）
    @Update("update sdkm set salute_number = salute_number + 1 where sdkm_id = #{sdkmId}")
    public int incrementSalute(@Param("sdkmId") int sdkmId);

    // 递增捐赠次数（不受新字段影响）
    @Update("update sdkm set donate_number = donate_number + 1 where sdkm_id = #{sdkmId}")
    public int incrementDonate(@Param("sdkmId") int sdkmId);

    // 递增点赞次数（不受新字段影响）
    @Update("update sdkm set like_number = like_number + 1 where sdkm_id = #{sdkmId}")
    public int incrementLike(@Param("sdkmId") int sdkmId);

    // 新增：根据省份查询经纬度、名称和ID
    @Select("select sdkm_id, sdkm_name, longitude, latitude from sdkm where province = #{province}")
    public List<sdkmVO> searchLocationByNameAndProvince(@Param("province") String province);
}
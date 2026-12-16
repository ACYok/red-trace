package com.example.hzyj.demos.web.Mapper;

import com.example.hzyj.demos.web.st.lsly;
import com.example.hzyj.demos.web.st.lslyVO;
import org.apache.ibatis.annotations.*;

import java.util.List;
@Mapper
public interface lsly_mapper {
    // 查询所有（自动包含经纬度字段）
    @Select("select * from lsly ")
    public List<lsly> searchAll();

    // 新增（添加经纬度字段）
    @Insert("insert into lsly (address, lsly_name, profile, image_path, salute_number, " +
            "donate_number, like_number, area, longitude, latitude) " +
            "values(#{address}, #{lsly_name}, #{profile}, #{image_path}, #{salute_number}, " +
            "#{donate_number}, #{like_number}, #{area}, #{longitude}, #{latitude})")
    public int add(lsly st);

    // 根据ID查询单个（自动包含经纬度字段）
    @Select("select * from lsly where lsly_id = #{lslyId}")
    public lsly searchById(@Param("lslyId") String lslyId);

    // 根据area查询该地区下的所有数据（包含全部字段）
    @Select("select * from lsly where area = #{area}")
    public List<lsly> searchByArea(@Param("area") String area);

    // 新增：根据area查询指定字段（lsly_id, lsly_name, longitude, latitude）
    @Select("select lsly_id, lsly_name, longitude, latitude from lsly where area = #{area}")
    public List<lslyVO> searchSpecificFieldsByArea(@Param("area") String area);

    // 更新（添加经纬度字段）
    @Update("update lsly set address = #{address}, lsly_name = #{lsly_name}, profile = #{profile}, " +
            "image_path = #{image_path}, salute_number = #{salute_number}, " +
            "donate_number = #{donate_number}, like_number = #{like_number}, area = #{area}, " +
            "longitude = #{longitude}, latitude = #{latitude} " +
            "where lsly_id = #{lsly_id}")
    public int update(lsly st);

    // 删除（不受新字段影响）
    @Delete("delete from lsly where lsly_id = #{lslyId}")
    public int delete(@Param("lslyId") String lslyId);

    // 递增致敬次数
    @Update("update lsly set salute_number = salute_number + 1 where lsly_id = #{lslyId}")
    public int incrementSalute(@Param("lslyId") String lslyId);

    // 递增捐赠次数
    @Update("update lsly set donate_number = donate_number + 1 where lsly_id = #{lslyId}")
    public int incrementDonate(@Param("lslyId") String lslyId);

    // 递增点赞次数
    @Update("update lsly set like_number = like_number + 1 where lsly_id = #{lslyId}")
    public int incrementLike(@Param("lslyId") String lslyId);
}

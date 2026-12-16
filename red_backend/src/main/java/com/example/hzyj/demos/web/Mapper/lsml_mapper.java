package com.example.hzyj.demos.web.Mapper;

import com.example.hzyj.demos.web.st.lsml;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface lsml_mapper {
    // 查询所有
    @Select("select * from lsml")
    public List<lsml> searchAll();

    // 根据ID查询单个
    @Select("select * from lsml where lsml_id = #{lsmlId}")
    public lsml searchById(@Param("lsmlId") int lsmlId);

    // 根据省份查询
    @Select("select * from lsml where province = #{province}")
    public List<lsml> searchByProvince(@Param("province") String province);

    // 根据姓名查询
    @Select("select * from lsml where lsml_name = #{lsmlName}")
    public List<lsml> searchByName(@Param("lsmlName") String lsmlName);

    // 新增
    @Insert("insert into lsml (province, lsml_name, birthday, dathday, image_path, " +
            "salute_number, flowers_number, toast_number, candle_number, dathplace) " +
            "values(#{province}, #{lsml_name}, #{birthday}, #{dathday}, #{image_path}, " +
            "#{salute_number}, #{flowers_number}, #{toast_number}, #{candle_number}, #{dathplace})")
    public int add(lsml st);

    // 更新
    @Update("update lsml set province = #{province}, lsml_name = #{lsml_name}, image_path = #{image_path}, " +
            "birthday = #{birthday}, dathday = #{dathday}, salute_number = #{salute_number}, flowers_number = #{flowers_number}, " +
            "toast_number = #{toast_number}, candle_number = #{candle_number}, dathplace = #{dathplace} where lsml_id = #{lsml_id}")
    public int update(lsml st);

    // 删除
    @Delete("delete from lsml where lsml_id = #{lsmlId}")
    public int delete(@Param("lsmlId") int lsmlId);

    // 递增敬礼次数
    @Update("update lsml set salute_number = salute_number + 1 where lsml_id = #{lsmlId}")
    public int incrementSalute(@Param("lsmlId") int lsmlId);

    // 递增献花次数
    @Update("update lsml set flowers_number = flowers_number + 1 where lsml_id = #{lsmlId}")
    public int incrementFlowers(@Param("lsmlId") int lsmlId);

    // 递增敬酒次数
    @Update("update lsml set toast_number = toast_number + 1 where lsml_id = #{lsmlId}")
    public int incrementToast(@Param("lsmlId") int lsmlId);

    // 递增点烛次数
    @Update("update lsml set candle_number = candle_number + 1 where lsml_id = #{lsmlId}")
    public int incrementCandle(@Param("lsmlId") int lsmlId);
}

package com.example.hzyj.demos.web.Controller;

import com.example.hzyj.demos.web.Mapper.lsly_mapper;
import com.example.hzyj.demos.web.st.lsly;
import com.example.hzyj.demos.web.st.lslyVO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/lsly")
public class lsly_controller {
    @Autowired
    private lsly_mapper lslymapper;

    // 查询所有记录
    @GetMapping("/all")
    public List<lsly> searchAll() {
        return lslymapper.searchAll();
    }

    // 根据ID查询单个记录
    @GetMapping("/{id}")
    public lsly searchById(@PathVariable("id") String lslyId) {
        return lslymapper.searchById(lslyId);
    }

    // 根据area查询记录（路径参数传递地区信息）
    @GetMapping("/area/{area}")
    public List<lsly> searchByArea(@PathVariable("area") String area) {
        return lslymapper.searchByArea(area);
    }

    // 根据area查询指定字段（lsly_id, lsly_name, longitude, latitude）
    @GetMapping("/area/{area}/fields")
    public List<lslyVO> searchSpecificFieldsByArea(@PathVariable("area") String area) {
        return lslymapper.searchSpecificFieldsByArea(area);
    }

    // 新增记录
    @PostMapping
    public int add(@RequestBody lsly st) {
        return lslymapper.add(st);
    }

    // 更新记录
    @PutMapping
    public int update(@RequestBody lsly st) {
        return lslymapper.update(st);
    }

    // 根据ID删除记录
    @DeleteMapping("/{id}")
    public int delete(@PathVariable("id") String lslyId) {
        return lslymapper.delete(lslyId);
    }

    // 递增致敬次数
    @PutMapping("/salute/{id}")
    public int incrementSalute(@PathVariable("id") String lslyId) {
        return lslymapper.incrementSalute(lslyId);
    }

    // 递增捐赠次数
    @PutMapping("/donate/{id}")
    public int incrementDonate(@PathVariable("id") String lslyId) {
        return lslymapper.incrementDonate(lslyId);
    }

    // 递增点赞次数
    @PutMapping("/like/{id}")
    public int incrementLike(@PathVariable("id") String lslyId) {
        return lslymapper.incrementLike(lslyId);
    }
}

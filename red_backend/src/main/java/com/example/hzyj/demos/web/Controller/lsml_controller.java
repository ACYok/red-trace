package com.example.hzyj.demos.web.Controller;

import com.example.hzyj.demos.web.Mapper.lsml_mapper;
import com.example.hzyj.demos.web.st.lsml;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/lsml")
public class lsml_controller {

    @Autowired
    private lsml_mapper lsmlMapper;

    // 查询所有
    @GetMapping("/all")
    public List<lsml> getAllLsml() {
        return lsmlMapper.searchAll();
    }

    // 根据ID查询单个
    @GetMapping("/{id}")
    public lsml getLsmlById(@PathVariable("id") int id) {
        return lsmlMapper.searchById(id);
    }
    @GetMapping("/name/{name}")
    public List<lsml> getLsmlByName(@PathVariable("name") String name) {
        return lsmlMapper.searchByName(name);
    }
    //根据省份查询
    @GetMapping("/province/{province}")
    public List<lsml> getLsmlByProvince(@PathVariable("province") String province) {
        return lsmlMapper.searchByProvince(province);
    }

    // 新增
    @PostMapping("/add")
    public int addLsml(@RequestBody lsml lsml) {
        return lsmlMapper.add(lsml);
    }

    // 更新
    @PutMapping("/update")
    public int updateLsml(@RequestBody lsml lsml) {
        return lsmlMapper.update(lsml);
    }

    // 删除
    @DeleteMapping("/{id}")
    public int deleteLsml(@PathVariable("id") int id) {
        return lsmlMapper.delete(id);
    }

    // 递增敬礼次数
    @PostMapping("/incrementSalute/{id}")
    public int incrementSalute(@PathVariable("id") int id) {
        return lsmlMapper.incrementSalute(id);
    }

    // 递增献花次数
    @PostMapping("/incrementFlowers/{id}")
    public int incrementFlowers(@PathVariable("id") int id) {
        return lsmlMapper.incrementFlowers(id);
    }

    // 递增敬酒次数
    @PostMapping("/incrementToast/{id}")
    public int incrementToast(@PathVariable("id") int id) {
        return lsmlMapper.incrementToast(id);
    }

    // 递增点烛次数
    @PostMapping("/incrementCandle/{id}")
    public int incrementCandle(@PathVariable("id") int id) {
        return lsmlMapper.incrementCandle(id);
    }
}

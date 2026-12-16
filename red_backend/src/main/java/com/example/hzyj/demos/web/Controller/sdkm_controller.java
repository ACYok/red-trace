package com.example.hzyj.demos.web.Controller;

import com.example.hzyj.demos.web.Mapper.sdkm_mapper;
import com.example.hzyj.demos.web.st.sdkm;
import com.example.hzyj.demos.web.st.sdkmVO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/sdkm")
public class sdkm_controller {

    @Autowired
    private sdkm_mapper sdkmMapper;

    // 查询所有记录
    @GetMapping("/all")
    public List<sdkm> searchAll() {
        return sdkmMapper.searchAll();
    }

    // 根据ID查询单个记录
    @GetMapping("/{id}")
    public sdkm searchById(@PathVariable("id") int sdkmId) {
        return sdkmMapper.searchById(sdkmId);
    }

    // 新增记录
    @PostMapping
    public int add(@RequestBody sdkm st) {
        return sdkmMapper.add(st);
    }

    // 更新记录
    @PutMapping
    public int update(@RequestBody sdkm st) {
        return sdkmMapper.update(st);
    }

    // 根据ID删除记录
    @DeleteMapping("/{id}")
    public int delete(@PathVariable("id") int sdkmId) {
        return sdkmMapper.delete(sdkmId);
    }

    // 递增致敬次数
    @PutMapping("/salute/{id}")
    public int incrementSalute(@PathVariable("id") int sdkmId) {
        return sdkmMapper.incrementSalute(sdkmId);
    }

    // 递增捐赠次数
    @PutMapping("/donate/{id}")
    public int incrementDonate(@PathVariable("id") int sdkmId) {
        return sdkmMapper.incrementDonate(sdkmId);
    }

    // 递增点赞次数
    @PutMapping("/like/{id}")
    public int incrementLike(@PathVariable("id") int sdkmId) {
        return sdkmMapper.incrementLike(sdkmId);
    }

    // 新增：根据省份查询经纬度、名称和ID
    @GetMapping("/location/{province}")
    public List<sdkmVO> searchLocationByNameAndProvince(@PathVariable("province") String province) {
        return sdkmMapper.searchLocationByNameAndProvince(province);
    }
}
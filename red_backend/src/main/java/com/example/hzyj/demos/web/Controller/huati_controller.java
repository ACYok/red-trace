package com.example.hzyj.demos.web.Controller;

import com.example.hzyj.demos.web.Mapper.huati_mapper;
import com.example.hzyj.demos.web.st.huati;
import com.example.hzyj.demos.web.st.huatiVO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/huati")
public class huati_controller {

    @Autowired
    private huati_mapper huatiMapper;

    // ------------------- 关键：与配置文件、WebMvcConfig匹配 -------------------
    // 1. 话题图片的本地存储绝对路径（注入自application.properties）
    @Value("${huati.image.upload.path}")
    private String HUATI_IMAGE_UPLOAD_ABSOLUTE_PATH;

    // 2. 话题图片的前端访问基础URL（与WebMvcConfig的HUATI_IMAGE_REQUEST_PREFIX一致）
    @Value("${huati.image.access.base}")
    private String HUATI_IMAGE_ACCESS_BASE_URL;


    // ===================== 多图片上传接口（核心功能） =====================
    @PostMapping(value = "/uploadImages", consumes = "multipart/form-data")
    public Map<String, Object> uploadImages(
            @RequestParam(value = "image_url1", required = false) MultipartFile image1,
            @RequestParam(value = "image_url2", required = false) MultipartFile image2,
            @RequestParam(value = "image_url3", required = false) MultipartFile image3,
            @RequestParam("huatiId") String huatiIdStr) {

        Map<String, Object> result = new HashMap<>();
        try {
            // 1. 解析并校验话题ID
            int huatiId = parseHuatiId(huatiIdStr, result);
            if (huatiId == -1) return result;

            // 2. 处理上传的图片（异常会抛出，进入catch）
            Map<String, String> imagePaths = new HashMap<>();
            processSingleImage(image1, "image_url1", imagePaths);
            processSingleImage(image2, "image_url2", imagePaths);
            processSingleImage(image3, "image_url3", imagePaths);

            // 3. 校验是否有有效图片
            if (imagePaths.isEmpty()) {
                result.put("code", 400);
                result.put("error", "未上传有效图片（支持 jpg/jpeg/png/gif/webp）");
                return result;
            }

            // 4. 校验话题是否存在
            huati existingHuati = huatiMapper.searchById(huatiId);
            if (existingHuati == null) {
                result.put("code", 404);
                result.put("error", "话题不存在（ID：" + huatiId + "）");
                return result;
            }

            // 5. 更新话题图片路径和时间
            updateHuatiImages(existingHuati, imagePaths);
            int updateCount = huatiMapper.update(existingHuati);

            // 6. 返回结果
            if (updateCount > 0) {
                result.put("code", 200);
                result.put("message", "图片上传成功");
                result.put("imagePaths", imagePaths); // 前端可直接访问的URL
            } else {
                result.put("code", 500);
                result.put("error", "话题图片更新失败（数据库操作异常）");
            }

        } catch (IOException e) {
            // 图片处理异常（目录创建、文件保存等）
            result.put("code", 500);
            result.put("error", "图片处理失败：" + e.getMessage());
            e.printStackTrace();
        } catch (Exception e) {
            // 其他未知异常
            result.put("code", 500);
            result.put("error", "系统异常：" + e.getMessage());
            e.printStackTrace();
        }
        return result;
    }


    // ===================== 私有工具方法（解耦逻辑，便于维护） =====================
    /**
     * 解析话题ID，格式错误返回-1
     */
    private int parseHuatiId(String huatiIdStr, Map<String, Object> result) {
        try {
            return Integer.parseInt(huatiIdStr);
        } catch (NumberFormatException e) {
            result.put("code", 400);
            result.put("error", "话题ID格式错误（需为整数，当前：" + huatiIdStr + "）");
            return -1;
        }
    }

    /**
     * 处理单张图片：校验类型、创建目录、保存文件、生成访问URL
     */
    private void processSingleImage(MultipartFile file, String fieldName, Map<String, String> imagePaths) throws IOException {
        if (file == null || file.isEmpty()) return;

        // 校验文件名
        String originalName = file.getOriginalFilename();
        if (originalName == null) throw new IOException("文件名称为空");

        // 校验文件类型
        String suffix = originalName.substring(originalName.lastIndexOf(".")).toLowerCase();
        if (!suffix.matches("\\.(jpg|jpeg|png|gif|webp)$")) {
            throw new IOException("不支持的文件类型：" + suffix + "（仅允许 jpg/jpeg/png/gif/webp）");
        }

        // 生成唯一文件名（避免覆盖）
        String uniqueFileName = UUID.randomUUID() + suffix;

        // 确保存储目录存在（校验创建结果）
        File uploadDir = new File(HUATI_IMAGE_UPLOAD_ABSOLUTE_PATH);
        if (!uploadDir.exists()) {
            boolean isCreated = uploadDir.mkdirs();
            if (!isCreated) throw new IOException("存储目录创建失败：" + HUATI_IMAGE_UPLOAD_ABSOLUTE_PATH + "（请检查权限）");
        }

        // 保存文件到本地
        File destFile = new File(uploadDir, uniqueFileName);
        file.transferTo(destFile);

        // 生成前端可访问的URL（与WebMvcConfig映射匹配）
        String accessUrl = HUATI_IMAGE_ACCESS_BASE_URL + uniqueFileName;
        imagePaths.put(fieldName, accessUrl);
    }

    /**
     * 更新话题的图片路径（保留原有路径，仅覆盖上传的图片）
     */
    private void updateHuatiImages(huati huati, Map<String, String> imagePaths) {
        huati.setImage_url1(imagePaths.getOrDefault("image_url1", huati.getImage_url1()));
        huati.setImage_url2(imagePaths.getOrDefault("image_url2", huati.getImage_url2()));
        huati.setImage_url3(imagePaths.getOrDefault("image_url3", huati.getImage_url3()));
        huati.setUpdate_time(LocalDateTime.now()); // 更新时间戳
    }


    // ===================== 原有分页查询/CRUD/计数接口（保持不变） =====================
    @GetMapping("/page")
    public Map<String, Object> searchAllByPage(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize) {
        int offset = (pageNum - 1) * pageSize;
        List<huatiVO> huatiList = huatiMapper.searchAllByPage(pageSize, offset);
        int total = huatiMapper.countTotal();

        Map<String, Object> result = new HashMap<>();
        result.put("data", huatiList);
        result.put("total", total);
        result.put("hasMore", offset + pageSize < total);
        return result;
    }

    @GetMapping("/user/{userId}/page")
    public Map<String, Object> searchByUserIdByPage(
            @PathVariable("userId") int userId,
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize) {
        int offset = (pageNum - 1) * pageSize;
        List<huati> huatiList = huatiMapper.searchByUserIdByPage(userId, pageSize, offset);
        int total = huatiMapper.countByUserId(userId);

        Map<String, Object> result = new HashMap<>();
        result.put("data", huatiList);
        result.put("total", total);
        result.put("hasMore", offset + pageSize < total);
        return result;
    }

    @GetMapping("/all")
    public List<huatiVO> searchAll() {
        return huatiMapper.searchAll();
    }

    @GetMapping("/{id}")
    public huati searchById(@PathVariable("id") int huatiId) {
        return huatiMapper.searchById(huatiId);
    }

    @GetMapping("/user/{userId}")
    public List<huati> searchByUserId(@PathVariable("userId") int userId) {
        return huatiMapper.searchByUserId(userId);
    }

    @PostMapping
    public Map<String, Object> add(@RequestBody huati st) {
        Map<String, Object> result = new HashMap<>();
        st.setCreate_time(LocalDateTime.now());
        st.setUpdate_time(LocalDateTime.now());
        int rows = huatiMapper.add(st);
        if (rows > 0) {
            result.put("code", 200);
            result.put("message", "话题创建成功");
            result.put("huatiId", st.getHuati_id());
        } else {
            result.put("code", 500);
            result.put("error", "话题创建失败");
        }
        return result;
    }

    @PutMapping
    public Map<String, Object> update(@RequestBody huati st) {
        Map<String, Object> result = new HashMap<>();
        st.setUpdate_time(LocalDateTime.now());
        int rows = huatiMapper.update(st);
        if (rows > 0) {
            result.put("code", 200);
            result.put("message", "话题更新成功");
        } else {
            result.put("code", 500);
            result.put("error", "话题更新失败");
        }
        return result;
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable("id") int huatiId) {
        Map<String, Object> result = new HashMap<>();
        int rows = huatiMapper.delete(huatiId);
        if (rows > 0) {
            result.put("code", 200);
            result.put("message", "话题删除成功");
        } else {
            result.put("code", 500);
            result.put("error", "话题删除失败");
        }
        return result;
    }

    @PutMapping("/click/{id}")
    public Map<String, Object> incrementClick(@PathVariable("id") int huatiId) {
        Map<String, Object> result = new HashMap<>();
        int rows = huatiMapper.incrementClick(huatiId);
        if (rows > 0) {
            result.put("code", 200);
            result.put("message", "点击量增加成功");
        } else {
            result.put("code", 500);
            result.put("error", "点击量增加失败");
        }
        return result;
    }

    @PutMapping("/hot/{id}")
    public Map<String, Object> incrementHot(@PathVariable("id") int huatiId) {
        Map<String, Object> result = new HashMap<>();
        int rows = huatiMapper.incrementHot(huatiId);
        if (rows > 0) {
            result.put("code", 200);
            result.put("message", "热度增加成功");
        } else {
            result.put("code", 500);
            result.put("error", "热度增加失败");
        }
        return result;
    }

    @PutMapping("/like/{id}")
    public Map<String, Object> incrementLike(@PathVariable("id") int huatiId) {
        Map<String, Object> result = new HashMap<>();
        int rows = huatiMapper.incrementLike(huatiId);
        if (rows > 0) {
            result.put("code", 200);
            result.put("message", "点赞数增加成功");
        } else {
            result.put("code", 500);
            result.put("error", "点赞数增加失败");
        }
        return result;
    }
}
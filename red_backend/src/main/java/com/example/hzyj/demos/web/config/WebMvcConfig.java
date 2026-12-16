package com.example.hzyj.demos.web.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    // ------------------- 原有：头像上传配置 -------------------
    @Value("${avatar.upload.path:./uploads/avatar/}")
    private String AVATAR_UPLOAD_PATH;
    private static final String AVATAR_REQUEST_PREFIX = "/avatar/";

    // ------------------- 新增：话题图片上传配置 -------------------
    // 从配置文件注入话题图片的存储路径（与Controller对应）
    @Value("${huati.image.upload.path:./uploads/huati_images/}")
    private String HUATI_IMAGE_UPLOAD_PATH;
    // 话题图片的前端请求前缀（必须与Controller中的访问URL前缀一致）
    private static final String HUATI_IMAGE_REQUEST_PREFIX = "/api/huati/images/";


    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // ------------------- 原有：头像映射 -------------------
        String avatarLocalPath = "file:" + AVATAR_UPLOAD_PATH.replace("\\", "/");
        registry.addResourceHandler(AVATAR_REQUEST_PREFIX + "**")
                .addResourceLocations(avatarLocalPath)
                .setCachePeriod(3600);
        System.out.println("头像静态资源映射：" + AVATAR_REQUEST_PREFIX + "** -> " + avatarLocalPath);

        // ------------------- 新增：话题图片映射 -------------------
        String huatiImageLocalPath = "file:" + HUATI_IMAGE_UPLOAD_PATH.replace("\\", "/");
        registry.addResourceHandler(HUATI_IMAGE_REQUEST_PREFIX + "**")
                .addResourceLocations(huatiImageLocalPath)
                .setCachePeriod(3600); // 1小时缓存，提升访问性能
        System.out.println("话题图片静态资源映射：" + HUATI_IMAGE_REQUEST_PREFIX + "** -> " + huatiImageLocalPath);
    }
}
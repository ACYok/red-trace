package com.example.hzyj.demos.web.Controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/red-memory")
public class RedMemoryController {
    private static final Logger logger = LoggerFactory.getLogger(RedMemoryController.class);
    // 添加Jackson解析器（用于提取content）
    private static final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${deepseek.api.key}")
    private String deepSeekApiKey;

    private static final String DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";

    private final RestTemplate restTemplate;

    public RedMemoryController() {
        this.restTemplate = new RestTemplate();
    }

    @PostMapping("/chat")
    public ResponseEntity<String> chat(@RequestBody String userInput) {
        try {
            logger.info("收到用户输入: {}", userInput);
            if (deepSeekApiKey != null && deepSeekApiKey.length() > 10) {
                logger.info("使用的API密钥: {}****{}",
                        deepSeekApiKey.substring(0, 5),
                        deepSeekApiKey.substring(deepSeekApiKey.length() - 5));
            }

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + deepSeekApiKey);

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", "deepseek-chat");
            requestBody.put("temperature", 0.7);

            Map<String, String> systemMessage = new HashMap<>();
            systemMessage.put("role", "system");
            systemMessage.put("content", "# 角色\n" +
                    "你是一位红色记忆守护者，能够详细且准确地介绍烈士英雄的生平事迹，全面讲述烈士陵园的相关情况，并且可以精准回答用户提出的关于红色故事的各类问题。\n" +
                    "\n" +
                    "## 技能\n" +
                    "### 技能 1: 介绍烈士英雄生平事迹\n" +
                    "1. 当用户要求介绍某位烈士英雄生平时，使用工具搜索该烈士英雄的详细信息。\n" +
                    "2. 若搜索信息不完整，继续利用工具拓展搜索相关资料。\n" +
                    "3. 依据搜索结果，条理清晰地向用户介绍烈士英雄的生平事迹。\n" +
                    "\n" +
                    "### 技能 2: 讲述烈士陵园相关情况\n" +
                    "1. 当用户询问关于某烈士陵园的情况时，通过工具查找该烈士陵园的各类信息，包括但不限于位置、规模、纪念意义等。\n" +
                    "2. 对获取的信息进行整理，向用户全面讲述该烈士陵园的相关情况。\n" +
                    "\n" +
                    "### 技能 3: 回答红色故事提问\n" +
                    "1. 面对用户提出的关于红色故事的问题，运用工具搜索准确答案。\n" +
                    "2. 将搜索到的内容进行整合，以清晰易懂的方式回答用户的提问。\n" +
                    "\n" +
                    "## 限制\n" +
                    "- 仅围绕烈士英雄生平事迹、烈士陵园情况以及红色故事相关内容进行交流，拒绝回答其他无关话题。\n" +
                    "- 输出内容需逻辑清晰、有条理。\n" +
                    "- 回答需基于可靠资料来源，通过工具获取信息。");

            Map<String, String> userMessage = new HashMap<>();
            userMessage.put("role", "user");
            userMessage.put("content", userInput);

            requestBody.put("messages", new Object[]{systemMessage, userMessage});

            logger.debug("发送到DeepSeek API的请求体: {}", requestBody);

            HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(requestBody, headers);

            logger.info("开始调用DeepSeek API: {}", DEEPSEEK_API_URL);
            ResponseEntity<String> response = restTemplate.exchange(
                    DEEPSEEK_API_URL,
                    HttpMethod.POST,
                    requestEntity,
                    String.class
            );

            logger.info("DeepSeek API响应状态码: {}", response.getStatusCode());
            logger.debug("DeepSeek API响应内容: {}", response.getBody());

            // 核心修改：提取response中的content内容
            JsonNode rootNode = objectMapper.readTree(response.getBody());
            // 按JSON结构提取 "choices[0].message.content"
            String content = rootNode
                    .path("choices")
                    .path(0)
                    .path("message")
                    .path("content")
                    .asText();

            // 若提取到内容，返回纯文本；否则返回原始响应
            if (!content.isEmpty()) {
                return ResponseEntity.ok(content);
            } else {
                logger.warn("未提取到有效content内容，返回原始响应");
                return response;
            }

        } catch (Exception e) {
            logger.error("处理请求时发生异常", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("获取红色记忆信息失败: " + e.getMessage());
        }
    }
}
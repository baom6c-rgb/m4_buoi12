package com.codegym.controller;

import com.codegym.model.BaiViet;
import com.codegym.service.IBaiVietService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/baiviet")
public class BaiVietController {

    @Autowired
    private IBaiVietService service;

    @GetMapping
    public List<BaiViet> list(
            @RequestParam(name = "offset", defaultValue = "0") int offset,
            @RequestParam(name = "limit", defaultValue = "5") int limit) {
        return service.findAllLimit(offset, limit);
    }

    @GetMapping("/search")
    public List<BaiViet> search(@RequestParam(name = "tuKhoa") String tuKhoa) {
        return service.search(tuKhoa);
    }
}

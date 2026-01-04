package com.codegym.service;

import com.codegym.model.BaiViet;

import java.util.List;

public interface IBaiVietService {
    List<BaiViet> findAllLimit(int offset, int limit);
    List<BaiViet> search(String keyword);
}

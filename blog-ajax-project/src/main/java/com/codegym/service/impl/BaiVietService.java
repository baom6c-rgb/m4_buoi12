package com.codegym.service.impl;

import com.codegym.model.BaiViet;
import com.codegym.repository.IBaiVietRepository;
import com.codegym.service.IBaiVietService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BaiVietService implements IBaiVietService {

    @Autowired
    private IBaiVietRepository repo;

    @Override
    public List<BaiViet> findAllLimit(int offset, int limit) {
        return repo.findAllLimit(offset, limit);
    }

    @Override
    public List<BaiViet> search(String keyword) {
        return repo.search(keyword);
    }
}

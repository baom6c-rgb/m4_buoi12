package com.codegym.repository;

import com.codegym.model.BaiViet;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface IBaiVietRepository extends JpaRepository<BaiViet, Long> {

    @Query(value = "SELECT * FROM bai_viet ORDER BY id DESC LIMIT :limit OFFSET :offset", nativeQuery = true)
    List<BaiViet> findAllLimit(@Param("offset") int offset, @Param("limit") int limit);

    @Query("SELECT b FROM BaiViet b WHERE b.tieuDe LIKE %:keyword% OR b.noiDung LIKE %:keyword% ORDER BY b.id DESC")
    List<BaiViet> search(@Param("keyword") String keyword);
}

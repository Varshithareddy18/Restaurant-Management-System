package com.rms.restaurant.repository;

import com.rms.restaurant.entity.Bill;
import java.math.BigDecimal;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface BillRepository extends JpaRepository<Bill, Integer> {

    Optional<Bill> findByOrderOrderId(Integer orderId);

    @Query("SELECT SUM(b.grandTotal) FROM Bill b")
    BigDecimal getTotalRevenue();
}

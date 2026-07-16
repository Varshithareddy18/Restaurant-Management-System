package com.rms.restaurant.controller.api;

import com.rms.restaurant.repository.BillRepository;
import com.rms.restaurant.repository.CustomerRepository;
import com.rms.restaurant.repository.EmployeeRepository;
import com.rms.restaurant.repository.OrderRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class ApiDashboardController {

    private final CustomerRepository customerRepository;
    private final EmployeeRepository employeeRepository;
    private final OrderRepository orderRepository;
    private final BillRepository billRepository;

    public ApiDashboardController(CustomerRepository customerRepository,
                                   EmployeeRepository employeeRepository,
                                   OrderRepository orderRepository,
                                   BillRepository billRepository) {
        this.customerRepository = customerRepository;
        this.employeeRepository = employeeRepository;
        this.orderRepository = orderRepository;
        this.billRepository = billRepository;
    }

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        BigDecimal revenue = billRepository.getTotalRevenue();
        if (revenue == null) {
            revenue = BigDecimal.ZERO;
        }
        return Map.of(
                "customerCount", customerRepository.count(),
                "employeeCount", employeeRepository.count(),
                "orderCount", orderRepository.count(),
                "revenue", revenue
        );
    }
}

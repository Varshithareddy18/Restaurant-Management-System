package com.rms.restaurant.controller;

import com.rms.restaurant.repository.BillRepository;
import com.rms.restaurant.repository.CustomerRepository;
import com.rms.restaurant.repository.EmployeeRepository;
import com.rms.restaurant.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.math.BigDecimal;

@Controller
public class HomeController {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private BillRepository billRepository;

    @GetMapping("/")
    public String home(Model model) {

        model.addAttribute("customerCount", customerRepository.count());

        model.addAttribute("employeeCount", employeeRepository.count());

        model.addAttribute("orderCount", orderRepository.count());

        BigDecimal revenue = billRepository.getTotalRevenue();

        if (revenue == null) {
            revenue = BigDecimal.ZERO;
        }

        model.addAttribute("revenue", revenue);

        return "index";
    }
}

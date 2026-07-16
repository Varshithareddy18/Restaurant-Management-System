package com.rms.restaurant.controller;

import com.rms.restaurant.entity.Order;
import com.rms.restaurant.service.CustomerService;
import com.rms.restaurant.service.EmployeeService;
import com.rms.restaurant.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private CustomerService customerService;

    @Autowired
    private EmployeeService employeeService;

    @GetMapping
    public String viewOrders(Model model) {

        model.addAttribute("orders", orderService.getAllOrders());

        return "orders";
    }

    @GetMapping("/add")
    public String addOrder(Model model) {

        model.addAttribute("order", new Order());

        model.addAttribute("customers",
                customerService.getAllCustomers());

        model.addAttribute("employees",
                employeeService.getAllEmployees());

        return "order-form";
    }

    @PostMapping("/save")
    public String saveOrder(@ModelAttribute Order order) {

        orderService.saveOrder(order);

        return "redirect:/orders";
    }

    @GetMapping("/edit/{id}")
    public String editOrder(@PathVariable Integer id,
                            Model model) {

        model.addAttribute("order",
                orderService.getOrderById(id));

        model.addAttribute("customers",
                customerService.getAllCustomers());

        model.addAttribute("employees",
                employeeService.getAllEmployees());

        return "order-form";
    }

    @GetMapping("/delete/{id}")
    public String deleteOrder(@PathVariable Integer id) {

        orderService.deleteOrder(id);

        return "redirect:/orders";
    }

}
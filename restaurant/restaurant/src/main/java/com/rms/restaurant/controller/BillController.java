package com.rms.restaurant.controller;

import com.rms.restaurant.entity.Bill;
import com.rms.restaurant.service.BillService;
import com.rms.restaurant.service.OrderService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/bills")
public class BillController {

    private final BillService billService;
    private final OrderService orderService;

    public BillController(BillService billService, OrderService orderService) {
        this.billService = billService;
        this.orderService = orderService;
    }

    @GetMapping
    public String viewBills(Model model) {
        model.addAttribute("bills", billService.getAllBills());
        return "bills";
    }

    @GetMapping("/add")
    public String addBill(Model model) {
        prepareForm(model, new Bill());
        return "bill-form";
    }

    @PostMapping("/save")
    public String saveBill(@ModelAttribute Bill bill) {
        billService.saveBill(bill);
        return "redirect:/bills";
    }

    @GetMapping("/edit/{id}")
    public String editBill(@PathVariable Integer id, Model model) {
        Bill bill = billService.getBillById(id);
        if (bill == null) {
            return "redirect:/bills";
        }
        prepareForm(model, bill);
        return "bill-form";
    }

    @GetMapping("/delete/{id}")
    public String deleteBill(@PathVariable Integer id) {
        billService.deleteBill(id);
        return "redirect:/bills";
    }

    private void prepareForm(Model model, Bill bill) {
        model.addAttribute("bill", bill);
        model.addAttribute("orders", orderService.getAllOrders());
    }
}

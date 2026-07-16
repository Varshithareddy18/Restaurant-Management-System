package com.rms.restaurant.controller;

import com.rms.restaurant.entity.Payment;
import com.rms.restaurant.service.OrderService;
import com.rms.restaurant.service.PaymentService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/payments")
public class PaymentController {

    private final PaymentService paymentService;
    private final OrderService orderService;

    public PaymentController(PaymentService paymentService, OrderService orderService) {
        this.paymentService = paymentService;
        this.orderService = orderService;
    }

    @GetMapping
    public String viewPayments(Model model) {
        model.addAttribute("payments", paymentService.getAllPayments());
        return "payments";
    }

    @GetMapping("/add")
    public String addPayment(Model model) {
        prepareForm(model, new Payment());
        return "payment-form";
    }

    @PostMapping("/save")
    public String savePayment(@ModelAttribute Payment payment) {
        paymentService.savePayment(payment);
        return "redirect:/payments";
    }

    @GetMapping("/edit/{id}")
    public String editPayment(@PathVariable Integer id, Model model) {
        Payment payment = paymentService.getPaymentById(id);
        if (payment == null) {
            return "redirect:/payments";
        }
        prepareForm(model, payment);
        return "payment-form";
    }

    @GetMapping("/delete/{id}")
    public String deletePayment(@PathVariable Integer id) {
        paymentService.deletePayment(id);
        return "redirect:/payments";
    }

    private void prepareForm(Model model, Payment payment) {
        model.addAttribute("payment", payment);
        model.addAttribute("orders", orderService.getAllOrders());
    }
}

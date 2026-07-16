package com.rms.restaurant.controller.api;

import com.rms.restaurant.entity.Payment;
import com.rms.restaurant.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
public class ApiPaymentController {

    private final PaymentService paymentService;

    public ApiPaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @GetMapping
    public List<Payment> list() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Payment> get(@PathVariable Integer id) {
        Payment payment = paymentService.getPaymentById(id);
        if (payment == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(payment);
    }

    @PostMapping
    public Payment create(@RequestBody Payment payment) {
        payment.setPaymentId(null);
        paymentService.savePayment(payment);
        return payment;
    }

    @PutMapping("/{id}")
    public Payment update(@PathVariable Integer id, @RequestBody Payment payment) {
        payment.setPaymentId(id);
        paymentService.savePayment(payment);
        return payment;
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        try {
            paymentService.deletePayment(id);
            return ResponseEntity.ok(Map.of("message", "Payment deleted successfully."));
        } catch (Exception e) {
            return ResponseEntity.status(409)
                    .body(Map.of("message", "Cannot delete this payment because of existing related records."));
        }
    }
}

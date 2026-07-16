package com.rms.restaurant.service;

import com.rms.restaurant.entity.Payment;
import com.rms.restaurant.repository.PaymentRepository;
import com.rms.restaurant.repository.OrderRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;

    public PaymentService(PaymentRepository paymentRepository, OrderRepository orderRepository) {
        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
    }

    public List<Payment> getAllPayments() { return paymentRepository.findAll(); }
    public Payment getPaymentById(Integer id) { return paymentRepository.findById(id).orElse(null); }

    public void savePayment(Payment payment) {
        if (payment.getOrder() == null || payment.getOrder().getOrderId() == null) {
            throw new IllegalArgumentException("An order must be selected.");
        }
        BigDecimal amount = payment.getAmount();
        if (amount == null || amount.signum() < 0) {
            throw new IllegalArgumentException("Payment amount cannot be negative.");
        }
        if (payment.getPaymentDate() == null) {
            payment.setPaymentDate(LocalDate.now());
        }
        payment.setOrder(orderRepository.getReferenceById(payment.getOrder().getOrderId()));
        paymentRepository.save(payment);
    }

    public void deletePayment(Integer id) { paymentRepository.deleteById(id); }
}

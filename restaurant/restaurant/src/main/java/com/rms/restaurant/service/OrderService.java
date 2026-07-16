package com.rms.restaurant.service;

import com.rms.restaurant.entity.Order;
import com.rms.restaurant.entity.OrderDetail;
import com.rms.restaurant.repository.OrderDetailRepository;
import com.rms.restaurant.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.rms.restaurant.repository.BillRepository;
import com.rms.restaurant.repository.PaymentRepository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderDetailRepository orderDetailRepository;

    @Autowired
    private BillRepository billRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(Integer id) {
        return orderRepository.findById(id).orElse(null);
    }

    public void saveOrder(Order order) {

        if (order.getOrderDate() == null) {
            order.setOrderDate(LocalDateTime.now());
        }

        if (order.getStatus() == null || order.getStatus().isEmpty()) {
            order.setStatus("Pending");
        }

        orderRepository.save(order);
    }

    public void saveOrderDetail(OrderDetail detail) {
        orderDetailRepository.save(detail);
    }

    @Transactional
    public void deleteOrder(Integer id) {

        billRepository.findByOrderOrderId(id)
                .ifPresent(billRepository::delete);

        paymentRepository.deleteAll(paymentRepository.findByOrderOrderId(id));

        orderDetailRepository.deleteAll(
                orderDetailRepository.findByOrderOrderId(id));

        orderRepository.deleteById(id);
    }

}

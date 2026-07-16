package com.rms.restaurant.service;

import com.rms.restaurant.entity.Bill;
import com.rms.restaurant.repository.BillRepository;
import com.rms.restaurant.repository.OrderRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class BillService {

    private final BillRepository billRepository;
    private final OrderRepository orderRepository;

    public BillService(BillRepository billRepository, OrderRepository orderRepository) {
        this.billRepository = billRepository;
        this.orderRepository = orderRepository;
    }

    public List<Bill> getAllBills() { return billRepository.findAll(); }
    public Bill getBillById(Integer id) { return billRepository.findById(id).orElse(null); }

    public void saveBill(Bill bill) {
        validateBill(bill);
        if (bill.getBillDate() == null) {
            bill.setBillDate(LocalDate.now());
        }
        bill.setOrder(orderRepository.getReferenceById(bill.getOrder().getOrderId()));
        bill.setGrandTotal(bill.getTotalAmount().add(bill.getTax()));
        billRepository.save(bill);
    }

    public void deleteBill(Integer id) { billRepository.deleteById(id); }

    private void validateBill(Bill bill) {
        if (bill.getOrder() == null || bill.getOrder().getOrderId() == null) {
            throw new IllegalArgumentException("An order must be selected.");
        }
        if (isNegative(bill.getTotalAmount()) || isNegative(bill.getTax())) {
            throw new IllegalArgumentException("Total amount and tax cannot be negative.");
        }
    }

    private boolean isNegative(BigDecimal amount) { return amount == null || amount.signum() < 0; }
}

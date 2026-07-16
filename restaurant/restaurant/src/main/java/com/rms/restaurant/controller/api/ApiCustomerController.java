package com.rms.restaurant.controller.api;

import com.rms.restaurant.entity.Customer;
import com.rms.restaurant.service.CustomerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customers")
public class ApiCustomerController {

    private final CustomerService customerService;

    public ApiCustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @GetMapping
    public List<Customer> list(@RequestParam(value = "keyword", required = false) String keyword) {
        if (keyword != null && !keyword.isBlank()) {
            return customerService.searchCustomers(keyword);
        }
        return customerService.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Customer> get(@PathVariable Integer id) {
        Customer customer = customerService.getCustomerById(id);
        if (customer == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(customer);
    }

    @PostMapping
    public Customer create(@RequestBody Customer customer) {
        customer.setCustomerId(null);
        customerService.saveCustomer(customer);
        return customer;
    }

    @PutMapping("/{id}")
    public Customer update(@PathVariable Integer id, @RequestBody Customer customer) {
        customer.setCustomerId(id);
        customerService.saveCustomer(customer);
        return customer;
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        try {
            customerService.deleteCustomer(id);
            return ResponseEntity.ok(Map.of("message", "Customer deleted successfully."));
        } catch (Exception e) {
            return ResponseEntity.status(409)
                    .body(Map.of("message", "Cannot delete customer because this customer has existing orders."));
        }
    }
}

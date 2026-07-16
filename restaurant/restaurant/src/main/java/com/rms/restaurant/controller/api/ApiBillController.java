package com.rms.restaurant.controller.api;

import com.rms.restaurant.entity.Bill;
import com.rms.restaurant.service.BillService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bills")
public class ApiBillController {

    private final BillService billService;

    public ApiBillController(BillService billService) {
        this.billService = billService;
    }

    @GetMapping
    public List<Bill> list() {
        return billService.getAllBills();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Bill> get(@PathVariable Integer id) {
        Bill bill = billService.getBillById(id);
        if (bill == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(bill);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Bill bill) {
        bill.setBillId(null);
        try {
            billService.saveBill(bill);
            return ResponseEntity.ok(bill);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Integer id, @RequestBody Bill bill) {
        bill.setBillId(id);
        try {
            billService.saveBill(bill);
            return ResponseEntity.ok(bill);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        try {
            billService.deleteBill(id);
            return ResponseEntity.ok(Map.of("message", "Bill deleted successfully."));
        } catch (Exception e) {
            return ResponseEntity.status(409)
                    .body(Map.of("message", "Cannot delete this bill because of existing related records."));
        }
    }
}

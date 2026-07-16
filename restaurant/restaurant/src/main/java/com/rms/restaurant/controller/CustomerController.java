package com.rms.restaurant.controller;

import com.rms.restaurant.entity.Customer;
import com.rms.restaurant.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.List;

@Controller
@RequestMapping("/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @GetMapping
    public String viewCustomers(Model model) {
        model.addAttribute("customers", customerService.getAllCustomers());
        return "customers";
    }

    @GetMapping("/add")
    public String addCustomer(Model model) {
        model.addAttribute("customer", new Customer());
        return "customer-form";
    }

    @PostMapping("/save")
    public String saveCustomer(@ModelAttribute Customer customer) {
        customerService.saveCustomer(customer);
        return "redirect:/customers";
    }

    @GetMapping("/edit/{id}")
    public String editCustomer(@PathVariable Integer id, Model model) {

        Customer customer = customerService.getCustomerById(id);

        model.addAttribute("customer", customer);

        return "customer-form";
    }

    @GetMapping("/delete/{id}")
    public String deleteCustomer(@PathVariable Integer id,
                                 RedirectAttributes redirectAttributes) {

        try {
            customerService.deleteCustomer(id);
            redirectAttributes.addFlashAttribute("success",
                    "Customer deleted successfully.");

        } catch (Exception e) {

            redirectAttributes.addFlashAttribute("error",
                    "Cannot delete customer because this customer has existing orders.");

        }

        return "redirect:/customers";
    }

    @GetMapping("/search")
    public String searchCustomers(@RequestParam("keyword") String keyword,
                                  Model model) {

        List<Customer> customers = customerService.searchCustomers(keyword);

        model.addAttribute("customers", customers);

        return "customers";
    }

}
package com.rms.restaurant.controller;

import com.rms.restaurant.entity.User;
import com.rms.restaurant.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class AuthController {

    @Autowired
    private UserService userService;

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/register")
    public String registerPage(Model model) {

        model.addAttribute("user", new User());

        return "register";
    }

    @PostMapping("/register")
    public String register(@ModelAttribute User user,
                           Model model) {

        boolean success = userService.registerUser(user);

        if (!success) {

            model.addAttribute("error",
                    "Username or Email already exists");

            return "register";
        }

        return "redirect:/login";
    }

}
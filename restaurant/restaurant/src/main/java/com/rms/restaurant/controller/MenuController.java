package com.rms.restaurant.controller;

import com.rms.restaurant.entity.Menu;
import com.rms.restaurant.service.CategoryService;
import com.rms.restaurant.service.MenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@Controller
@RequestMapping("/menu")
public class MenuController {

    @Autowired
    private MenuService menuService;

    @Autowired
    private CategoryService categoryService;

    @GetMapping
    public String viewMenu(Model model) {

        model.addAttribute("menuItems",
                menuService.getAllMenuItems());

        return "menu";
    }

    @GetMapping("/add")
    public String addMenu(Model model) {

        model.addAttribute("menu", new Menu());

        model.addAttribute("categories",
                categoryService.getAllCategories());

        return "menu-form";
    }

    @PostMapping("/save")
    public String saveMenu(@ModelAttribute Menu menu) {

        menuService.saveMenuItem(menu);

        return "redirect:/menu";
    }

    @GetMapping("/edit/{id}")
    public String editMenu(@PathVariable Integer id,
                           Model model) {

        model.addAttribute("menu",
                menuService.getMenuItemById(id));

        model.addAttribute("categories",
                categoryService.getAllCategories());

        return "menu-form";
    }

    @GetMapping("/delete/{id}")
    public String deleteMenu(@PathVariable Integer id) {

        menuService.deleteMenuItem(id);

        return "redirect:/menu";
    }

    @GetMapping("/search")
    public String searchMenu(@RequestParam("keyword") String keyword,
                             Model model) {

        List<Menu> menuItems = menuService.searchMenu(keyword);

        model.addAttribute("menuItems", menuItems);

        return "menu";
    }
}
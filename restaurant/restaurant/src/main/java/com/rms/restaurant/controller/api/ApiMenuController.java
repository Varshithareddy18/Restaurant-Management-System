package com.rms.restaurant.controller.api;

import com.rms.restaurant.entity.Menu;
import com.rms.restaurant.service.MenuService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/menu")
public class ApiMenuController {

    private final MenuService menuService;

    public ApiMenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping
    public List<Menu> list(@RequestParam(value = "keyword", required = false) String keyword) {
        if (keyword != null && !keyword.isBlank()) {
            return menuService.searchMenu(keyword);
        }
        return menuService.getAllMenuItems();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Menu> get(@PathVariable Integer id) {
        Menu menu = menuService.getMenuItemById(id);
        if (menu == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(menu);
    }

    @PostMapping
    public Menu create(@RequestBody Menu menu) {
        menu.setItemId(null);
        menuService.saveMenuItem(menu);
        return menu;
    }

    @PutMapping("/{id}")
    public Menu update(@PathVariable Integer id, @RequestBody Menu menu) {
        menu.setItemId(id);
        menuService.saveMenuItem(menu);
        return menu;
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {
        try {
            menuService.deleteMenuItem(id);
            return ResponseEntity.ok(Map.of("message", "Menu item deleted successfully."));
        } catch (Exception e) {
            return ResponseEntity.status(409)
                    .body(Map.of("message", "Cannot delete this menu item because of existing related records."));
        }
    }
}

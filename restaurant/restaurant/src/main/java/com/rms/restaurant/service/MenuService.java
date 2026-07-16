package com.rms.restaurant.service;

import com.rms.restaurant.entity.Menu;
import com.rms.restaurant.repository.MenuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuService {

    @Autowired
    private MenuRepository menuRepository;

    public List<Menu> getAllMenuItems() {
        return menuRepository.findAll();
    }

    public void saveMenuItem(Menu menu) {
        menuRepository.save(menu);
    }

    public Menu getMenuItemById(Integer id) {
        return menuRepository.findById(id).orElse(null);
    }

    public void deleteMenuItem(Integer id) {
        menuRepository.deleteById(id);
    }

    public List<Menu> searchMenu(String keyword) {
        return menuRepository.findByItemNameContainingIgnoreCase(keyword);
    }
}
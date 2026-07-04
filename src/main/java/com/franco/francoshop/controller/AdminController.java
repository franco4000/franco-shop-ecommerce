package com.franco.francoshop.controller;

import com.franco.francoshop.repository.PedidoRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class AdminController {

    private final PedidoRepository pedidoRepository;

    public AdminController(PedidoRepository pedidoRepository) {
        this.pedidoRepository = pedidoRepository;
    }

    @GetMapping("/admin/pedidos/count")
    public Map<String, Long> contarPedidos() {

        Map<String, Long> response = new HashMap<>();
        response.put("total", pedidoRepository.count());

        return response;
    }
}
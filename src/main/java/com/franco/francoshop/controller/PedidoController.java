package com.franco.francoshop.controller;

import com.franco.francoshop.model.Pedido;
import com.franco.francoshop.service.PedidoService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class PedidoController {

    private final PedidoService pedidoService;

    public PedidoController(PedidoService pedidoService) {
        this.pedidoService = pedidoService;
    }

    @PostMapping("/pedidos")
    @ResponseBody
    public Pedido guardarPedido(@RequestBody Pedido pedido) {

        return pedidoService.guardarPedido(pedido);

    }
}
package com.franco.francoshop.service;

import com.franco.francoshop.model.Pedido;
import com.franco.francoshop.repository.PedidoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PedidoService {

    private final PedidoRepository pedidoRepository;

    public PedidoService(PedidoRepository pedidoRepository) {
        this.pedidoRepository = pedidoRepository;
    }

    public Pedido guardarPedido(Pedido pedido) {

        // Estado inicial del pedido
        pedido.setEstado("PENDIENTE");

        // Fecha de creación del pedido
        pedido.setFecha(java.time.LocalDateTime.now());

        return pedidoRepository.save(pedido);
    }

    public List<Pedido> listarPedidos() {
        return pedidoRepository.findAll();
    }

    public long contarPedidos() {
        return pedidoRepository.count();
    }
}
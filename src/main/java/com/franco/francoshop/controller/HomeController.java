package com.franco.francoshop.controller;

import com.franco.francoshop.service.PedidoService;
import com.franco.francoshop.service.ProductoService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    // Servicio que trae los productos desde la base de datos.
    private final ProductoService productoService;

    // Servicio que maneja los pedidos.
    private final PedidoService pedidoService;

    // Spring inyecta ambos servicios automáticamente.
    public HomeController(ProductoService productoService, PedidoService pedidoService) {
        this.productoService = productoService;
        this.pedidoService = pedidoService;
    }

    // Atiende la ruta principal y manda los productos al HTML.
    @GetMapping("/")
    public String inicio(Model model) {
        model.addAttribute("productos", productoService.listarProductos());
        return "index";
    }

    // Atiende la página del carrito.
    @GetMapping("/carrito")
    public String carrito() {
        return "carrito";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/register")
    public String register() {
        return "register";
    }

    @GetMapping("/admin")
    public String admin() {
        return "admin";
    }

    @GetMapping("/admin/pedidos")
    public String pedidos(Model model) {

        model.addAttribute("pedidos", pedidoService.listarPedidos());

        return "pedidos";
    }


}
package com.franco.francoshop.controller;

import com.franco.francoshop.model.Usuario;
import com.franco.francoshop.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin("*")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @PostMapping("/login")
    public Usuario login(@RequestBody Usuario usuario) {
        return usuarioService.login(usuario.getUsername(), usuario.getPassword());
    }

    @PostMapping("/register")
    public Usuario register(@RequestBody Usuario usuario) {

        Usuario nuevoUsuario = usuarioService.register(usuario);

        if (nuevoUsuario == null) {
            return null;
        }

        return nuevoUsuario;
    }
}
package com.franco.francoshop.service;

import com.franco.francoshop.model.Usuario;
import com.franco.francoshop.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // LOGIN
    public Usuario login(String username, String password) {

        Usuario user = usuarioRepository.findByUsername(username);

        if (user != null && user.getPassword().equals(password)) {
            return user;
        }

        return null;
    }

    // REGISTER
    public Usuario register(Usuario usuario) {

        Usuario existente = usuarioRepository.findByUsername(usuario.getUsername());

        if (existente != null) {
            return null;
        }

        // 🔥 NUEVO: asignar rol por defecto
        usuario.setRol("USER");

        return usuarioRepository.save(usuario);
    }
}
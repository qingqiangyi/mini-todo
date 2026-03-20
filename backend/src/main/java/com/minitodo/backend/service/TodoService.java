package com.minitodo.backend.service;

import com.minitodo.backend.model.Todo;

import java.util.List;

public interface TodoService {

    List<Todo> findAll();

    Todo create(String title);

    Todo toggle(Long id);

    void delete(Long id);
}
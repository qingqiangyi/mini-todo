package com.minitodo.backend.service.impl;

import com.minitodo.backend.mapper.TodoMapper;
import com.minitodo.backend.model.Todo;
import com.minitodo.backend.service.TodoService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TodoServiceImpl implements TodoService {

    private final TodoMapper todoMapper;

    public TodoServiceImpl(TodoMapper todoMapper) {
        this.todoMapper = todoMapper;
    }

    @Override
    public List<Todo> findAll() {
        return todoMapper.findAll();
    }

    @Override
    public Todo create(String title) {
        String safeTitle = title == null ? "" : title.trim();
        if (safeTitle.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "title cannot be empty");
        }

        Todo todo = new Todo();
        todo.setTitle(safeTitle);
        todo.setCompleted(false);

        todoMapper.insert(todo);
        return todoMapper.findById(todo.getId());
    }

    @Override
    public Todo toggle(Long id) {
        int updatedRows = todoMapper.toggleCompleted(id);
        if (updatedRows == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "todo not found");
        }

        return todoMapper.findById(id);
    }

    @Override
    public void delete(Long id) {
        int deletedRows = todoMapper.deleteById(id);
        if (deletedRows == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "todo not found");
        }
    }
}
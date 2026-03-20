package com.minitodo.backend.mapper;

import com.minitodo.backend.model.Todo;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface TodoMapper {

    List<Todo> findAll();

    Todo findById(Long id);

    int insert(Todo todo);

    int toggleCompleted(Long id);

    int deleteById(Long id);
}
package com.taskflow.backend.dto;

import com.taskflow.backend.entity.Task.TaskStatus;
import lombok.Data;

@Data
public class TaskRequest {
    private String title;
    private String description;
    private TaskStatus status;
}
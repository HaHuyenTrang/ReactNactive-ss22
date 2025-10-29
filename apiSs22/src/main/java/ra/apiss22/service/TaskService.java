package ra.apiss22.service;

import ra.apiss22.dto.TaskDTO;
import ra.apiss22.entity.Task;

import java.util.List;
import java.util.Optional;

public interface TaskService {
    Task createTask(TaskDTO dto);
    List<Task> getAllTasks();
    Optional<Task> getTaskById(Long id);
    Task updateTask(Long id, TaskDTO dto);
    Task updateTaskStatus(Long id, String status);
    void deleteTask(Long id);
}


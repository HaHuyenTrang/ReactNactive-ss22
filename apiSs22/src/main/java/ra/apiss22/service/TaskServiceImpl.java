package ra.apiss22.service;

import ra.apiss22.dto.TaskDTO;
import ra.apiss22.entity.Priority;
import ra.apiss22.entity.Status;
import ra.apiss22.entity.Task;
import ra.apiss22.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskServiceImpl implements TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Override
    public Task createTask(TaskDTO dto) {
        Task task = new Task();
        task.setName(dto.getName());
        task.setPriority(dto.getPriority());
        task.setDescription(dto.getDescription());
        task.setStatus(Status.PENDING);
        return taskRepository.save(task);
    }

    @Override
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    @Override
    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }

    @Override
    public Task updateTask(Long id, TaskDTO dto) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        task.setName(dto.getName());
        task.setPriority(dto.getPriority());
        task.setDescription(dto.getDescription());
        return taskRepository.save(task);
    }

    @Override
    public Task updateTaskStatus(Long id, String status) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        task.setStatus(Status.valueOf(status.toUpperCase()));
        return taskRepository.save(task);
    }

    @Override
    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new RuntimeException("Task not found");
        }
        taskRepository.deleteById(id);
    }
}


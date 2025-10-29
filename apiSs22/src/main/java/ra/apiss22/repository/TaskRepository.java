package ra.apiss22.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import ra.apiss22.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> { }

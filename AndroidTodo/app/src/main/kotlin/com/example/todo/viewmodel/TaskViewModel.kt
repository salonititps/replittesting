package com.example.todo.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.todo.data.Task
import com.example.todo.data.TaskDatabase
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class TaskViewModel(application: Application) : AndroidViewModel(application) {
    private val taskDao = TaskDatabase.getDatabase(application).taskDao()

    val tasks: StateFlow<List<Task>> = taskDao.getAllTasks()
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5000),
            initialValue = emptyList()
        )

    fun addTask(title: String) {
        if (title.isNotBlank()) {
            viewModelScope.launch {
                val newTask = Task(title = title, isDone = false)
                taskDao.insertTask(newTask)
            }
        }
    }

    fun updateTask(task: Task) {
        viewModelScope.launch {
            taskDao.updateTask(task)
        }
    }

    fun updateTaskTitle(taskId: String, title: String) {
        val task = tasks.value.firstOrNull { it.id == taskId } ?: return
        viewModelScope.launch {
            taskDao.updateTask(task.copy(title = title))
        }
    }

    fun deleteTask(task: Task) {
        viewModelScope.launch {
            taskDao.deleteTask(task)
        }
    }

    fun toggleTaskDone(task: Task) {
        viewModelScope.launch {
            taskDao.updateTask(task.copy(isDone = !task.isDone))
        }
    }
}

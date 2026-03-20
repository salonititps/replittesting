package com.example.todo

import android.app.Application
import com.example.todo.data.TaskDatabase

class TodoApplication : Application() {
    val database: TaskDatabase by lazy { TaskDatabase.getDatabase(this) }
}
